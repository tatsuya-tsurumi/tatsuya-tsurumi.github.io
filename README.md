# Tatsuya Tsurumi ポートフォリオ

プロフィール、経歴、技術スキル、資格、個人開発を紹介する日本語のシングルページサイトです。HTML、CSS、Vanilla JavaScript、ローカルSVGで構成しています。

## ローカルで確認する

フォルダ内の `index.html` をブラウザーで開きます。HTTPで確認する場合は、Python 3が使える環境で作業フォルダから以下を実行します。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

ブラウザーで [ローカルサイト](http://127.0.0.1:8000/) を開きます。サーバーはターミナルで Ctrl+C を押して停止できます。GitHub Pagesではリポジトリのルートを公開元に指定でき、ビルド工程は不要です。

## ファイル構成

```text
.
├── index.html
├── css/style.css
├── js/main.js
├── js/projects.js
├── assets/images/
│   ├── profile.svg
│   ├── it-news.svg
│   ├── sololio.svg
│   └── favicon.svg
├── README.md
└── .gitignore
```

## 内容を更新する

- プロフィール、経歴、スキル、連絡先は `index.html` の該当セクションを編集します。名前や肩書きを変える場合は、ページタイトルと検索用の説明文も確認します。GitHubのURLを変える場合は、ホーム、開発実績、お問い合わせの3か所を更新します。
- 開発実績は `js/projects.js` の配列を編集します。新しい実績を追加するときは、既存の項目と同じ形式で題名、画像パス、代替テキスト、概要、目的、使用技術、主な機能を記述します。配列の順序がカードの表示順になります。
- 公開日やサービスへのリンクは `release`、開発・運用で担当した内容は `contributions` に記述できます。
- 画像は `assets/images/` に置き、`index.html` からの相対パスで指定します。画像を差し替えたときは、画像の内容に合わせて代替テキストも更新します。
- 配色や余白は `css/style.css` で調整できます。
