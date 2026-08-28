const CALLBACK_NAME = "__lifevisionInitGoogleMaps";

let loaderPromise: Promise<typeof google> | null = null;

/**
 * Google Maps JavaScript API をシングルトンで読み込む。
 * geometry ライブラリ（面積・距離計算に使用）を同時にロードする。
 */
export function loadGoogleMaps(apiKey: string): Promise<typeof google> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Google Maps はブラウザ上でのみ読み込めます"),
    );
  }

  const w = window as typeof window & {
    google?: typeof google;
    [CALLBACK_NAME]?: () => void;
  };

  if (w.google?.maps?.geometry) {
    return Promise.resolve(w.google);
  }
  if (loaderPromise) {
    return loaderPromise;
  }

  loaderPromise = new Promise((resolve, reject) => {
    w[CALLBACK_NAME] = () => {
      delete w[CALLBACK_NAME];
      resolve(w.google as typeof google);
    };

    const params = new URLSearchParams({
      key: apiKey,
      v: "weekly",
      libraries: "geometry",
      language: "ja",
      region: "JP",
      loading: "async",
      callback: CALLBACK_NAME,
    });

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    script.async = true;
    script.onerror = () => {
      loaderPromise = null;
      reject(new Error("Google Maps の読み込みに失敗しました"));
    };
    document.head.appendChild(script);
  });

  return loaderPromise;
}
