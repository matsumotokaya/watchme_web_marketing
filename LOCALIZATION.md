# サイトの言語と公開前の確認

## URL と保存

- 日本語は `app/(ja)`、英語は `app/en`、繁体字・簡体字・韓国語は `app/[locale]`。別々のルートレイアウトで HTML の lang を静的に出力する。日本語の下層ページは従来どおり末尾スラッシュなし。日本語以外のトップは `/en/`、`/zh-Hant/`、`/zh-Hans/`、`/ko/`。
- 自動判定は `/` のみ。共有時に日本語を固定するには `/?lang=ja` を使う。`/?lang=en` は英語トップに転送。クエリ指定だけでは保存しない。サイト内から日本語トップへの移動、RSC、識別できるクローラーには日本語を返す。通常の入口は手動選択、Accept-Language の最優先言語の順。中国語は文字体系の指定を優先し、指定がなければ台湾・香港・マカオは繁体字、それ以外は簡体字。未対応言語は英語、ヘッダー自体がない場合は従来の日本語。CDN でルートの応答を言語間で共有しないこと。
- wm-language と wm-analytics（yes/no）は180日。既読の wm-notice は同意に転用しない。フッターで拒否・消去可能。Cloudflare の Cookie なし計測は別。
- GA4 は WKFL → WatchMe → hey-watch.me のみ。同意後、製品サイトの本番ホストでのみ /api/analytics に照会。判定不可時は送信しない。履歴・フォーム等の拡張計測はオフのままにし、パス変更時に page_view を1回送る。クエリとハッシュは含めない。
- QA や社内エージェントは最初に /?wm_internal=1 にアクセスして同じブラウザプロファイルを使う。180日間除外。解除は /?wm_internal=0 。新しいプロファイルでは毎回指定する。WebDriver と識別可能なエージェント UA も除外。
- 回線変更時は hey-watch.me/cdn-cgi/trace の ip 値を改行なしで SHA-256 にかけ、app/api/analytics/route.ts の照合値を更新する。IP 平文やトレース結果は保存しない。再公開後に対象回線から wm-analytics=yes を付けて API が enabled:false になることを確認。

- GA4 キーイベント app_store_click は App Store バッジのクリック単位。link_id は app_store_ に hero / start / menu / footer を付ける。site_language はページ言語。QR 読み取りやインストール完了は含まない。
- Search Console の URL プレフィックスは https://hey-watch.me/ 。所有権維持のため日本語レイアウトの verification.google を残す。サイトマップは /sitemap.xml 。

## 翻訳を追加するとき

1. lib/site.ts の locales、OG ロケール、middleware.ts の判定と matcher に追加。繁体字・簡体字は zh-Hant と zh-Hans を分け、文字体系や地域を判定する前に zh に短縮しない。韓国語は ko。
2. 対応するルートとレイアウト、lib/home-*.ts、lib/pricing.ts、lib/numbers.ts、lib/pages-*.json、活用事例 JSON、lib/content.ts と lib/stories.ts の対応表、lib/ui.ts の共通 UI の訳を用意。翻訳が揃うまで公開言語に含めない。アプリの対応言語とストア配信地域はサイトの言語と別に確認する。
3. 新規ページは lib/site.ts の pages にも登録。英語版の App Store バッジは [Apple の配布素材](https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?releaseDate=0) を使用。
4. npm run build と npm run start の後、別端末で `node tests/locales.mjs http://localhost:3000` を実行。言語追加時はテストの対象数と期待値も更新。ブラウザで同一ページ・アンカーの切替、言語の再訪・消去、モバイルメニュー、フォーム（API をモック）も確認。

## 公開前

- 規約とポリシーの原本、アプリ内表示、改定日、翻訳の位置付けを照合。特に音声削除の起算日、共有後の削除例外、外部サービスへの送信、旧研究協力、免責と管轄を確認。
- 料金は /pricing（components/Pricing.tsx、lib/pricing.ts）だけに書く。変更時は各言語のガイド・規約・ポリシーと突き合わせる。未公開の課金は載せない。旧 /#pricing は components/HomeMotion.tsx が /pricing へ、旧 /#numbers は /company#numbers へ送る。
- 参考の統計は /company（components/Reference.tsx、lib/numbers.ts）。数字と出典を離さない。
- トップの画面は lib/home-*.ts と public/images/lp/ の demo_*（アプリのサンプルの記録）、sample_*（レポートの見本）。アプリの画面が変わったら、platform/docs/marketing/showcase-family.md の手順で撮り直す。実在の人の記録は使わない。
- 公開環境で Cloudflare の通信と Cookie、言語ごとの転送とキャッシュ、ストア配信範囲を再確認。
