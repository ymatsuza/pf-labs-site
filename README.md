# pf-labs-site

`https://pf-labs.org` を **`https://arionaut.com` へリダイレクトするだけ**のリポジトリ。

PATHFINDER LABS合同会社は **アリオノート合同会社（ARIONAUT LLC）** に商号変更し、
コーポレートサイトを `arionaut.com` に移転した（2026-08-26 リダイレクト化）。
新サイトのソースは [`ymatsuza/arionaut.com`](https://github.com/ymatsuza/arionaut.com)。

## 仕組み

GitHub Pages は HTTP 301 を返せないため、**クライアントサイドリダイレクト**で実装している。
各 HTML は次の 3 段構えを持つ静的スタブ：

1. `<meta http-equiv="refresh" content="0; url=...">` — JS 無効でも遷移する
2. `<link rel="canonical" href="...">` — 検索エンジンへの正規 URL 通知（fragment は不可なのでページ単位）
3. `<script>location.replace(...)</script>` — 履歴を汚さず即時遷移

リダイレクトは削除ではなく**移転**なので、`noindex` は付けない（付けると評価が新ドメインに引き継がれない）。
`robots.txt` の `Allow: /` と `sitemap.xml`（旧 URL 一覧）も、クローラに再クロールさせて
リダイレクトを検出させるために残してある。

## URL マッピング

| 旧 URL | 遷移先 |
| --- | --- |
| `/` | `https://arionaut.com/` |
| `/services.html` | `https://arionaut.com/#services` |
| `/track-record.html` | `https://arionaut.com/#profile` |
| `/company.html` | `https://arionaut.com/#about` |
| `/contact.html` | `https://arionaut.com/#contact` |
| `/privacy-policy.html` | `https://arionaut.com/privacy.html` |
| その他すべて（`404.html`） | `https://arionaut.com/` |

新サイト側のアンカー ID を変えるときは、この表と各 HTML の遷移先を合わせて直すこと。

## 残してあるもの

- `CNAME`（`pf-labs.org`）— 消すと Pages のカスタムドメインが外れてリダイレクトが死ぬ
- `.nojekyll` / `robots.txt` / `sitemap.xml`
- `images/` — リダイレクトページの favicon で参照。旧 OGP 画像の外部参照も残りうるので保持
- `assets/` `namecard/` `docs/` — 旧サイトのブランド資産・設計文書のアーカイブ。サイトからは参照していない

旧サイトの HTML 本体（GA4・Cookiebot 設置版を含む）は Git 履歴に残っている。
リダイレクト化前の状態は `git log -- index.html` から辿れる。

## 将来的に HTTP 301 にする場合

真の 301 が必要になったら、レジストラ（`pf-labs.org` の権威 DNS は `nsc1-4.squarespacedns.com`）の
ドメイン転送、または NS を Cloudflare に移して Redirect Rule で 301 を返す。
その場合は GitHub Pages 向けの A レコードを撤去することになり、このリポジトリの配信は不要になる。

## ローカル確認

```bash
python3 -m http.server 8000
# http://localhost:8000/ を開くと arionaut.com に飛ぶ
```
