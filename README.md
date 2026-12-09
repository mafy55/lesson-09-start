# lesson-09-start（TENKI VIEWER）

React＋AI時代のWeb開発 第9回「気象庁の天気予報を取りに行く」の教材です。

## 起動のしかた

```bash
git clone https://github.com/mafy55/lesson-09-start.git
cd lesson-09-start
npm ci
npm run dev
```

表示された `Local:` のURL（`http://localhost:5173/` など）をブラウザで開きます。

- 前回までのフォルダの中で `git clone` しないでください（1つ上のフォルダで実行します）。
- 前回のサーバーが動いたままのときは、ターミナルで `Ctrl＋C` を押して止めてから起動してください。
- Node.js は 22.22.0 以上が必要です（`node -v` で確認できます）。

## 今日編集するファイル

| ファイル | 書くこと |
|---|---|
| `src/pages/WeatherPage.jsx` | ★1〜★4（4か所） |

ほかのファイルは書き換えません。授業の最後に、`src/data/regions.json` に1件足す実験があります。

## ファイル構成

```text
src/
├── main.jsx               BrowserRouter・StrictMode
├── App.jsx                / と /weather/:code
├── config.js              データの取得先（気象庁／保存版の切り替え）
├── pages/
│   ├── HomePage.jsx       地域の一覧
│   └── WeatherPage.jsx    ★1〜★4 天気予報のページ
├── components/
│   └── RegionList.jsx     地域のカード
├── utils/
│   └── format.js          日付を「12月9日」の形にする関数
└── data/
    └── regions.json       地域名とエリアコード
public/
└── forecast/              気象庁JSONの保存版（通信できないとき用）
```

## 気象庁に接続できないとき

指示があったときだけ、`src/config.js` の `useLiveData` を `false` に変えて保存します。
`public/forecast/` の保存版を読むようになり、画面に「学習用サンプルデータを表示しています」と出ます。

## データについて

- 気象庁の予報データ（JSON）は、気象庁のサイトが表示に使っているデータです。予告なく形が変わることがあります。
- 気象庁ホームページのコンテンツは、公共データ利用規約（第1.0版）に基づいて利用しています。画面には出典を表示しています。

---
