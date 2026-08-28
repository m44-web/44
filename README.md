This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 屋根・壁面積計測ツール（/roof-measure）

Googleマップの航空写真上で屋根の輪郭をなぞって面積を自動計測するツールを搭載しています。壁モードでは、壁のラインの長さと高さの入力から外壁面積を概算できます。利用には Google Maps Platform の APIキーが必要です。

1. [Google Cloud Console](https://console.cloud.google.com/) で **Maps JavaScript API** と **Geocoding API** を有効化し、APIキーを発行する
2. プロジェクトルートに `.env.local` を作成し、以下を記載する

   ```bash
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=発行したAPIキー
   ```

3. 開発サーバーを起動（再起動）する

APIキーには HTTPリファラ制限を設定することを推奨します。

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
