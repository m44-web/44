"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { loadGoogleMaps } from "@/lib/google-maps-loader";
import {
  PITCH_OPTIONS,
  formatArea,
  m2ToTsubo,
} from "@/lib/roof-area";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

// 札幌駅周辺を初期表示
const DEFAULT_CENTER = { lat: 43.0687, lng: 141.3508 };

const ROOF_COLOR = "#00D4FF";
const WALL_COLOR = "#FFB020";

type MeasureMode = "roof" | "wall";

type RoofFace = {
  id: number;
  areaM2: number;
};

type WallSegment = {
  id: number;
  lengthM: number;
};

type LoadStatus = "loading" | "ready" | "error" | "no-key";

function vertexIcon(color: string): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 5,
    fillColor: color,
    fillOpacity: 1,
    strokeColor: "#0A0F1E",
    strokeWeight: 2,
  };
}

export function RoofMeasureTool() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const geocoderRef = useRef<google.maps.Geocoder | null>(null);

  // 作図中の頂点・ガイド線・マーカー
  const drawingPointsRef = useRef<google.maps.LatLng[]>([]);
  const drawingLineRef = useRef<google.maps.Polyline | null>(null);
  const drawingMarkersRef = useRef<google.maps.Marker[]>([]);

  // 確定済みの屋根面ポリゴン・壁ライン
  const polygonsRef = useRef<Map<number, google.maps.Polygon>>(new Map());
  const wallLinesRef = useRef<Map<number, google.maps.Polyline>>(new Map());
  const nextIdRef = useRef(1);

  const modeRef = useRef<MeasureMode>("roof");

  const [status, setStatus] = useState<LoadStatus>(
    API_KEY ? "loading" : "no-key",
  );
  const [mode, setMode] = useState<MeasureMode>("roof");
  const [faces, setFaces] = useState<RoofFace[]>([]);
  const [walls, setWalls] = useState<WallSegment[]>([]);
  const [drawingCount, setDrawingCount] = useState(0);
  const [pitchSun, setPitchSun] = useState(0);
  const [wallHeightInput, setWallHeightInput] = useState("6.0");
  const [address, setAddress] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const refreshDrawingLine = useCallback(() => {
    drawingLineRef.current?.setPath(drawingPointsRef.current);
  }, []);

  const addDrawingPoint = useCallback(
    (latLng: google.maps.LatLng) => {
      const map = mapRef.current;
      if (!map) return;

      const color = modeRef.current === "roof" ? ROOF_COLOR : WALL_COLOR;
      drawingPointsRef.current.push(latLng);
      const marker = new google.maps.Marker({
        position: latLng,
        map,
        icon: vertexIcon(color),
        clickable: false,
      });
      drawingMarkersRef.current.push(marker);
      refreshDrawingLine();
      setDrawingCount(drawingPointsRef.current.length);
    },
    [refreshDrawingLine],
  );

  const undoDrawingPoint = useCallback(() => {
    drawingPointsRef.current.pop();
    drawingMarkersRef.current.pop()?.setMap(null);
    refreshDrawingLine();
    setDrawingCount(drawingPointsRef.current.length);
  }, [refreshDrawingLine]);

  const clearDrawing = useCallback(() => {
    drawingPointsRef.current = [];
    drawingMarkersRef.current.forEach((m) => m.setMap(null));
    drawingMarkersRef.current = [];
    refreshDrawingLine();
    setDrawingCount(0);
  }, [refreshDrawingLine]);

  const switchMode = useCallback(
    (next: MeasureMode) => {
      modeRef.current = next;
      setMode(next);
      clearDrawing();
      drawingLineRef.current?.setOptions({
        strokeColor: next === "roof" ? ROOF_COLOR : WALL_COLOR,
      });
    },
    [clearDrawing],
  );

  const completeRoofFace = useCallback(() => {
    const map = mapRef.current;
    const points = drawingPointsRef.current;
    if (!map || points.length < 3) return;

    const id = nextIdRef.current++;
    const polygon = new google.maps.Polygon({
      paths: points,
      map,
      editable: true,
      strokeColor: ROOF_COLOR,
      strokeWeight: 2,
      fillColor: ROOF_COLOR,
      fillOpacity: 0.25,
    });
    polygonsRef.current.set(id, polygon);

    const computeFaceArea = () =>
      google.maps.geometry.spherical.computeArea(polygon.getPath());

    const updateFace = () => {
      const areaM2 = computeFaceArea();
      setFaces((prev) =>
        prev.map((f) => (f.id === id ? { ...f, areaM2 } : f)),
      );
    };

    // 頂点のドラッグ・追加・削除に追従して面積を再計算
    const path = polygon.getPath();
    path.addListener("set_at", updateFace);
    path.addListener("insert_at", updateFace);
    path.addListener("remove_at", updateFace);

    setFaces((prev) => [...prev, { id, areaM2: computeFaceArea() }]);
    clearDrawing();
  }, [clearDrawing]);

  const completeWallSegment = useCallback(() => {
    const map = mapRef.current;
    const points = drawingPointsRef.current;
    if (!map || points.length < 2) return;

    const id = nextIdRef.current++;
    const line = new google.maps.Polyline({
      path: points,
      map,
      editable: true,
      strokeColor: WALL_COLOR,
      strokeWeight: 3,
      strokeOpacity: 0.9,
    });
    wallLinesRef.current.set(id, line);

    const computeLength = () =>
      google.maps.geometry.spherical.computeLength(line.getPath());

    const updateWall = () => {
      const lengthM = computeLength();
      setWalls((prev) =>
        prev.map((w) => (w.id === id ? { ...w, lengthM } : w)),
      );
    };

    const path = line.getPath();
    path.addListener("set_at", updateWall);
    path.addListener("insert_at", updateWall);
    path.addListener("remove_at", updateWall);

    setWalls((prev) => [...prev, { id, lengthM: computeLength() }]);
    clearDrawing();
  }, [clearDrawing]);

  const completeShape = useCallback(() => {
    if (modeRef.current === "roof") {
      completeRoofFace();
    } else {
      completeWallSegment();
    }
  }, [completeRoofFace, completeWallSegment]);

  const removeFace = useCallback((id: number) => {
    polygonsRef.current.get(id)?.setMap(null);
    polygonsRef.current.delete(id);
    setFaces((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const removeWall = useCallback((id: number) => {
    wallLinesRef.current.get(id)?.setMap(null);
    wallLinesRef.current.delete(id);
    setWalls((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const removeAll = useCallback(() => {
    polygonsRef.current.forEach((p) => p.setMap(null));
    polygonsRef.current.clear();
    setFaces([]);
    wallLinesRef.current.forEach((l) => l.setMap(null));
    wallLinesRef.current.clear();
    setWalls([]);
  }, []);

  // 地図の初期化
  useEffect(() => {
    if (!API_KEY) return;
    let cancelled = false;

    // APIキーが無効な場合に Google Maps が呼ぶグローバルフック
    (window as typeof window & { gm_authFailure?: () => void }).gm_authFailure =
      () => setStatus("error");

    loadGoogleMaps(API_KEY)
      .then((g) => {
        if (cancelled || !mapContainerRef.current) return;

        const map = new g.maps.Map(mapContainerRef.current, {
          center: DEFAULT_CENTER,
          zoom: 19,
          mapTypeId: g.maps.MapTypeId.SATELLITE,
          tilt: 0,
          disableDoubleClickZoom: true,
          fullscreenControl: true,
          streetViewControl: false,
          mapTypeControl: true,
          mapTypeControlOptions: {
            mapTypeIds: [g.maps.MapTypeId.SATELLITE, g.maps.MapTypeId.HYBRID],
          },
        });
        mapRef.current = map;
        geocoderRef.current = new g.maps.Geocoder();

        drawingLineRef.current = new g.maps.Polyline({
          map,
          path: [],
          strokeColor: ROOF_COLOR,
          strokeWeight: 2,
          strokeOpacity: 0.9,
        });

        map.addListener("click", (e: google.maps.MapMouseEvent) => {
          if (e.latLng) addDrawingPoint(e.latLng);
        });

        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [addDrawingPoint]);

  const handleSearch = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const geocoder = geocoderRef.current;
      const map = mapRef.current;
      const query = address.trim();
      if (!geocoder || !map || !query) return;

      setSearching(true);
      setSearchError(null);
      try {
        const { results } = await geocoder.geocode({
          address: query,
          region: "JP",
        });
        const location = results[0]?.geometry.location;
        if (!location) {
          setSearchError("住所が見つかりませんでした");
          return;
        }
        map.setCenter(location);
        map.setZoom(20);
      } catch {
        setSearchError("住所が見つかりませんでした");
      } finally {
        setSearching(false);
      }
    },
    [address],
  );

  const pitchFactor =
    PITCH_OPTIONS.find((p) => p.sun === pitchSun)?.factor ?? 1;
  const flatTotalM2 = faces.reduce((sum, f) => sum + f.areaM2, 0);
  const roofTotalM2 = flatTotalM2 * pitchFactor;

  const wallHeightM = Math.max(0, parseFloat(wallHeightInput) || 0);
  const wallTotalLengthM = walls.reduce((sum, w) => sum + w.lengthM, 0);
  const wallTotalM2 = wallTotalLengthM * wallHeightM;

  const minPoints = mode === "roof" ? 3 : 2;

  if (status === "no-key") {
    return (
      <section className="pb-24">
        <Container>
          <Card hover={false} className="max-w-2xl mx-auto">
            <h3 className="text-lg font-bold text-text-primary mb-3">
              Google Maps APIキーが未設定です
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              このツールを利用するには、Google Maps Platform の APIキーが必要です。
              以下の手順で設定してください。
            </p>
            <ol className="list-decimal list-inside text-sm text-text-secondary space-y-2">
              <li>
                Google Cloud Console で「Maps JavaScript API」と「Geocoding
                API」を有効化し、APIキーを発行する
              </li>
              <li>
                プロジェクトルートに <code className="text-accent">.env.local</code>{" "}
                を作成し、
                <code className="text-accent">
                  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=発行したキー
                </code>{" "}
                を記載する
              </li>
              <li>開発サーバーを再起動する</li>
            </ol>
          </Card>
        </Container>
      </section>
    );
  }

  return (
    <section className="pb-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* 地図エリア */}
          <div className="relative rounded-xl overflow-hidden border border-border bg-card-bg min-h-[420px] lg:min-h-[560px]">
            <div ref={mapContainerRef} className="absolute inset-0" />
            {status === "loading" && (
              <div className="absolute inset-0 flex items-center justify-center bg-primary-light">
                <p className="text-text-secondary animate-pulse">
                  地図を読み込んでいます…
                </p>
              </div>
            )}
            {status === "error" && (
              <div className="absolute inset-0 flex items-center justify-center bg-primary-light p-6">
                <p className="text-text-secondary text-center text-sm leading-relaxed">
                  地図の読み込みに失敗しました。
                  <br />
                  APIキーの設定（Maps JavaScript API の有効化・リファラ制限）を
                  ご確認のうえ、ページを再読み込みしてください。
                </p>
              </div>
            )}
          </div>

          {/* 操作パネル */}
          <div className="space-y-4">
            {/* 住所検索 */}
            <Card hover={false}>
              <h3 className="text-sm font-bold text-text-primary mb-3">
                1. 建物を探す
              </h3>
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="例：札幌市中央区北1条西2丁目"
                  className="flex-1 min-w-0 rounded-lg bg-primary-light border border-border px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
                  disabled={status !== "ready"}
                />
                <button
                  type="submit"
                  disabled={status !== "ready" || searching}
                  className="shrink-0 rounded-lg bg-accent text-primary text-sm font-semibold px-4 py-2 hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {searching ? "検索中…" : "検索"}
                </button>
              </form>
              {searchError && (
                <p className="mt-2 text-xs text-red-400">{searchError}</p>
              )}
            </Card>

            {/* 作図操作 */}
            <Card hover={false}>
              <h3 className="text-sm font-bold text-text-primary mb-3">
                2. 地図上をなぞる
              </h3>

              {/* モード切替 */}
              <div
                role="group"
                aria-label="計測モード"
                className="grid grid-cols-2 gap-2 mb-3"
              >
                <button
                  type="button"
                  onClick={() => switchMode("roof")}
                  aria-pressed={mode === "roof"}
                  className={`rounded-lg text-xs font-semibold px-3 py-2 border transition-colors cursor-pointer ${
                    mode === "roof"
                      ? "bg-accent/15 border-accent text-accent"
                      : "border-border text-text-secondary hover:text-text-primary"
                  }`}
                >
                  屋根を測る
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("wall")}
                  aria-pressed={mode === "wall"}
                  className={`rounded-lg text-xs font-semibold px-3 py-2 border transition-colors cursor-pointer ${
                    mode === "wall"
                      ? "bg-[#FFB020]/15 border-[#FFB020] text-[#FFB020]"
                      : "border-border text-text-secondary hover:text-text-primary"
                  }`}
                >
                  壁を測る
                </button>
              </div>

              <p className="text-xs text-text-secondary leading-relaxed mb-3">
                {mode === "roof"
                  ? "航空写真上で屋根の角を順番にクリックしてください。3点以上で面を確定できます。確定後も頂点をドラッグして微調整できます。"
                  : "航空写真上で壁が通るラインを順番にクリックしてください。2点以上で壁を確定できます。壁面積は「なぞった長さ × 壁の高さ」で計算します。"}
              </p>
              <p className="text-xs text-text-secondary mb-3">
                現在の頂点数：
                <span className="text-accent font-semibold">{drawingCount}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={completeShape}
                  disabled={drawingCount < minPoints}
                  className="rounded-lg bg-accent text-primary text-xs font-semibold px-3 py-2 hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {mode === "roof" ? "この面を確定" : "この壁を確定"}
                </button>
                <button
                  type="button"
                  onClick={undoDrawingPoint}
                  disabled={drawingCount === 0}
                  className="rounded-lg border border-border text-text-secondary text-xs px-3 py-2 hover:text-text-primary hover:border-accent/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  1点戻す
                </button>
                <button
                  type="button"
                  onClick={clearDrawing}
                  disabled={drawingCount === 0}
                  className="rounded-lg border border-border text-text-secondary text-xs px-3 py-2 hover:text-text-primary hover:border-accent/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  やり直す
                </button>
              </div>
            </Card>

            {/* 計測結果 */}
            <Card hover={false}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-text-primary">
                  3. 計測結果
                </h3>
                {(faces.length > 0 || walls.length > 0) && (
                  <button
                    type="button"
                    onClick={removeAll}
                    className="text-xs text-text-secondary hover:text-red-400 transition-colors cursor-pointer"
                  >
                    すべて削除
                  </button>
                )}
              </div>

              {/* 屋根 */}
              <h4 className="text-xs font-bold text-accent mb-2">屋根</h4>
              {faces.length === 0 ? (
                <p className="text-xs text-text-secondary mb-3">
                  まだ計測された面はありません。
                </p>
              ) : (
                <ul className="space-y-2 mb-3">
                  {faces.map((face, index) => (
                    <li
                      key={face.id}
                      className="flex items-center justify-between rounded-lg bg-primary-light border border-border px-3 py-2"
                    >
                      <span className="text-xs text-text-secondary">
                        面 {index + 1}
                      </span>
                      <span className="text-sm text-text-primary font-semibold">
                        {formatArea(face.areaM2)} m²
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFace(face.id)}
                        aria-label={`面 ${index + 1} を削除`}
                        className="text-text-secondary hover:text-red-400 transition-colors text-xs cursor-pointer"
                      >
                        削除
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <label
                htmlFor="pitch-select"
                className="block text-xs text-text-secondary mb-1"
              >
                屋根勾配による補正
              </label>
              <select
                id="pitch-select"
                value={pitchSun}
                onChange={(e) => setPitchSun(Number(e.target.value))}
                className="w-full rounded-lg bg-primary-light border border-border px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent cursor-pointer"
              >
                {PITCH_OPTIONS.map((p) => (
                  <option key={p.sun} value={p.sun}>
                    {p.label}
                  </option>
                ))}
              </select>

              <div className="mt-3 rounded-lg bg-primary-light border border-accent/30 p-4 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">
                    水平投影面積
                  </span>
                  <span className="text-sm text-text-primary">
                    {formatArea(flatTotalM2)} m²
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">
                    推定屋根面積（勾配補正後）
                  </span>
                  <span className="text-xl font-bold text-accent">
                    {formatArea(roofTotalM2)} m²
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">坪換算</span>
                  <span className="text-sm text-text-primary">
                    約 {formatArea(m2ToTsubo(roofTotalM2))} 坪
                  </span>
                </div>
              </div>

              {/* 壁 */}
              <h4 className="text-xs font-bold text-[#FFB020] mt-5 mb-2">
                壁（外壁）
              </h4>
              {walls.length === 0 ? (
                <p className="text-xs text-text-secondary mb-3">
                  まだ計測された壁はありません。
                </p>
              ) : (
                <ul className="space-y-2 mb-3">
                  {walls.map((wall, index) => (
                    <li
                      key={wall.id}
                      className="flex items-center justify-between rounded-lg bg-primary-light border border-border px-3 py-2"
                    >
                      <span className="text-xs text-text-secondary">
                        壁 {index + 1}
                      </span>
                      <span className="text-sm text-text-primary font-semibold">
                        {formatArea(wall.lengthM)} m
                      </span>
                      <button
                        type="button"
                        onClick={() => removeWall(wall.id)}
                        aria-label={`壁 ${index + 1} を削除`}
                        className="text-text-secondary hover:text-red-400 transition-colors text-xs cursor-pointer"
                      >
                        削除
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <label
                htmlFor="wall-height"
                className="block text-xs text-text-secondary mb-1"
              >
                壁の高さ（m）
              </label>
              <input
                id="wall-height"
                type="number"
                min="0"
                step="0.1"
                value={wallHeightInput}
                onChange={(e) => setWallHeightInput(e.target.value)}
                className="w-full rounded-lg bg-primary-light border border-border px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent"
              />
              <p className="mt-1 text-[11px] text-text-secondary">
                目安：1階あたり約3m（2階建てなら6m）
              </p>

              <div className="mt-3 rounded-lg bg-primary-light border border-[#FFB020]/30 p-4 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">
                    壁の合計長さ
                  </span>
                  <span className="text-sm text-text-primary">
                    {formatArea(wallTotalLengthM)} m
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">
                    推定壁面積（長さ × 高さ）
                  </span>
                  <span className="text-xl font-bold text-[#FFB020]">
                    {formatArea(wallTotalM2)} m²
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-text-secondary">坪換算</span>
                  <span className="text-sm text-text-primary">
                    約 {formatArea(m2ToTsubo(wallTotalM2))} 坪
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-text-secondary leading-relaxed">
                ※
                航空写真をもとにした簡易計測です。撮影角度や描画精度により実際の寸法と誤差が生じます。
                壁面積は開口部（窓・ドア）を含む概算です。正確な数値は現地調査にてご確認ください。
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
