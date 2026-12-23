# 読み筋 棋譜検討室の配布サイト

GitHub Pagesの公開元は main ブランチのルートです。公開先は https://kikkawa-chomu.github.io/shogi-ai-assist-site/ です。

## 配布と更新

- Windows版は、検証済みの `ShogiPV-Windows-v0.2.8.zip` を Releases のタグ `v0.2.8` のアセットに添付します。ZIPにはインストーラー、説明資料、対応ソースを収録しています。バイナリはGitに追加しません。
- ファイルのダウンロードを確認してから `config.js` の `downloads.windows` に `https://github.com/kikkawa-chomu/shogi-ai-assist-site/releases/download/v0.2.8/ShogiPV-Windows-v0.2.8.zip` を設定します。
- Mac版は実機検証を終えたアプリのZIPを添付し、確認したURLを `downloads.mac` に設定します。開発用の更新キットと完成アプリは別です。
- `survey.url` には受付中の回答者用リンクを設定します。リンクが未設定の間は準備中、 `closesAt` の日時を過ぎると受付終了と表示します。フォーム側の受付設定はGoogleフォームで管理します。
- `assets/reading-tree.png` と `assets/rating.png` は同梱テスト棋譜を使った実際の操作画面です。
