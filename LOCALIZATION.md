# サイトの言語と公開前の確認

## URL と保存

- 日本語は `app/(ja)`、英語は `app/en`、繁体字・簡体字・韓国語は `app/[locale]`。別々のルートレイアウトで HTML の lang を静的に出力する。日本語の下層ページは従来どおり末尾スラッシュなし。日本語以外のトップは `/en/`、`/zh-Hant/`、`/zh-Hans/`、`/ko/`。
- 自動判定は `/` のみ。共有時に日本語を固定するには `/?lang=ja` を使う。`/?lang=en` は英語トップに転送。クエリ指定だけでは保存しない。サイト内から日本語トップへの移動、RSC、識別できるクローラーには日本語を返す。通常の入口は手動選択、Accept-Language の最優先言語の順。中国語は文字体系の指定を優先し、指定がなければ台湾・香港・マカオは繁体字、それ以外は簡体字。未対応言語は英語、ヘッダー自体がない場合は従来の日本語。CDN でルートの応答を言語間で共有しないこと。
- 言語リンクの通常クリックで wm-language、案内を閉じたときに wm-notice をそれぞれ180日保存。初回表示だけでは保存しない。フッターの Cookie 設定から両方を削除できる。消去直後に閉じた場合は案内の既読を保存しない。
- Cloudflare の計測は公開環境側。アプリから計測スクリプトを追加していない。任意計測を追加する場合は、配信側の自動挿入も含め同意まで止め、拒否・撤回を同じ手数で提供する。

## 翻訳を追加するとき

1. lib/site.ts の locales、OG ロケール、middleware.ts の判定と matcher に追加。繁体字・簡体字は zh-Hant と zh-Hans を分け、文字体系や地域を判定する前に zh に短縮しない。韓国語は ko。
2. 対応するルートとレイアウト、lib/home-*.ts、lib/pages-*.json、活用事例 JSON、lib/content.ts と lib/stories.ts の対応表、lib/ui.ts の共通 UI の訳を用意。翻訳が揃うまで公開言語に含めない。アプリの対応言語とストア配信地域はサイトの言語と別に確認する。
3. 新規ページは lib/site.ts の pages にも登録。英語版の App Store バッジは [Apple の配布素材](https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?releaseDate=0) を使用。
4. npm run build と npm run start の後、別端末で `node tests/locales.mjs http://localhost:3000` を実行。言語追加時はテストの対象数と期待値も更新。ブラウザで同一ページ・アンカーの切替、言語の再訪・消去、モバイルメニュー、フォーム（API をモック）も確認。

## 公開前

- 規約とポリシーの原本、アプリ内表示、改定日、翻訳の位置付けを照合。特に音声削除の起算日、共有後の削除例外、外部サービスへの送信、旧研究協力、免責と管轄を確認。
- 料金の変更は共通の components/Home.tsx、lib/home-ja.ts と lib/home-en.ts、ヘッダー・フッター、各言語のガイド・規約・ポリシーで突き合わせる。
- 公開環境で Cloudflare の通信と Cookie、言語ごとの転送とキャッシュ、ストア配信範囲を再確認。
