# pf-labs-site

PATHFINDER LABS合同会社 コーポレートサイト（https://pf-labs.org）のソース。

- 静的 HTML のみ。ビルドステップなし、依存パッケージなし
- ホスティングは GitHub Pages
- 問い合わせフォームは使わない（問い合わせは mailto 直リンクのみ）
- アクセス解析は Google Analytics 4 のみ（`assets/js/analytics.js`。下記「アクセス解析」参照）

設計の根拠は [`docs/superpowers/specs/2026-08-15-pf-labs-corporate-site-design.md`](docs/superpowers/specs/2026-08-15-pf-labs-corporate-site-design.md) を正とする。

## ファイル構成

| パス | 内容 |
| --- | --- |
| `index.html` | トップ |
| `services.html` | 事業内容 |
| `track-record.html` | 経歴・実績 |
| `company.html` | 会社概要 |
| `contact.html` | お問い合わせ |
| `privacy-policy.html` | プライバシーポリシー |
| `404.html` | 404（`noindex`） |
| `assets/css/style.css` | 全ページ共通スタイル |
| `assets/js/analytics.js` | Google Analytics 4 の読み込み（全ページ共通） |
| `assets/brand/logo-original.jpeg` | 受領した元ロゴ（サイトからは参照しない） |
| `assets/brand/logo-mark*.svg` | シンボルのベクタ版（印刷・大判・単色用。下記参照） |
| `assets/brand/logo-mark*.jpg` | 同上の JPEG 書き出し（3000px・350dpi）。SVG 不可の相手向け |
| `assets/brand/icon-square*` | 正方形アイコン（512×512 SVG ＋ 128/256/512 PNG ＋ JPEG） |
| `images/` | ロゴ各サイズ・OGP・favicon（Web はこちらを使う） |
| `CNAME` | Pages のカスタムドメイン設定（`pf-labs.org`） |
| `.nojekyll` | Jekyll 処理の無効化 |
| `robots.txt` / `sitemap.xml` | クローラ向け |

## アクセス解析

Google Analytics 4（gtag.js）を全ページに入れている。読み込みは `assets/js/analytics.js` に集約し、各ページの `<head>` から `<script src="/assets/js/analytics.js" defer>` で参照する。

測定IDは同ファイル冒頭の `GA_MEASUREMENT_ID` の1箇所だけ。有効化の手順:

1. [Google Analytics](https://analytics.google.com/) でアカウント／プロパティを作成する
2. プロパティ内に「ウェブ」データストリームを作成し、URL に `https://pf-labs.org` を指定する
3. 発行された測定ID（`G-` から始まる文字列）を `assets/js/analytics.js` の `GA_MEASUREMENT_ID` に貼り替えてコミットする

`G-XXXXXXXXXX`（プレースホルダ）のままの間は gtag.js を読み込まないので、ID 未設定の状態でデプロイしても計測タグは一切送信されない。`localhost` / `127.0.0.1` / `file://` での閲覧時も同様に読み込まない（ローカル確認がレポートに混ざらないようにするため）。

GA を使う旨・収集する情報・オプトアウト手段は `privacy-policy.html` の「4. Cookie・アクセス解析」に記載している。計測の構成を変えたときはこちらも合わせて更新すること。

## ロゴの使い分け

| 用途 | 使うファイル |
| --- | --- |
| Web（サイト本体・OGP・favicon） | `images/` の PNG |
| 名刺・小サイズ印刷 | `images/logo.png`（529px = 350dpi で 38mm 幅相当。名刺のロゴは 25〜35mm なので足りる） |
| 看板・のぼり・大判 | `assets/brand/logo-mark.svg` |
| 単色運用（社判・白黒 FAX・刻印） | `assets/brand/logo-mark-mono.svg` |
| 濃色背景への白抜き | `assets/brand/logo-mark-white.svg` |
| 正方形アイコン（Slack / GitHub / SNS のアバター等） | `assets/brand/icon-square-navy.svg`（推奨）/ `icon-square.svg` |

SVG は受領した元ロゴ（3D ベベル＋ドロップシャドウ）を**フラット化して手で描き直したもの**で、トレースではない。シルエットと配色は合わせてあるが、立体的な陰影は再現していない。元ロゴと SVG を同一媒体に並べない。

`logo-mark-mono.svg` は `fill="currentColor"`。単体で開くと黒、HTML にインラインで貼れば親の `color` に追従する。

**SVG を受け付けない相手向けに JPEG も同梱**（`logo-mark.jpg` / `logo-mark-mono.jpg` / `logo-mark-white.jpg`）。いずれも 3000×2053px・350dpi 相当（217mm 幅）・品質 95・クロマサブサンプリングなし。JPEG は透過を持てないため背景は塗り込みで、カラーと単色は白、白抜き版はネイビー `#0d3b6f` 固定。**背景を選べる必要がある場合は SVG を渡すこと。** 別サイズが要るときは SVG から作り直す:

```bash
rsvg-convert -w 3000 assets/brand/logo-mark.svg -o /tmp/mark.png
# → PNG を白背景で合成して JPEG 保存（透過を残すなら PNG のまま渡す）
```

### 正方形アイコン

シンボルは横長（アスペクト 1.46）なので、正方形に収めると上下に余白が出る。左右 10% マージンで中央配置した 512×512 の SVG を用意してある。

| ファイル | 内容 |
| --- | --- |
| `icon-square-navy.svg` | ネイビー `#0d3b6f` 背景に白抜き。**小サイズで最も読める。アバター用途はこちら** |
| `icon-square.svg` | 背景透過・グラデーション版 |
| `icon-square{,-navy}-128.png` / `-256.png` / `-512.png` | 上記の PNG 書き出し（背景透過あり） |
| `icon-square{,-navy}.jpg` | 512px の JPEG（白背景で塗り込み） |

別サイズは SVG から作る:

```bash
rsvg-convert -w 64 -h 64 assets/brand/icon-square-navy.svg -o icon-64.png
```

ワードマーク（"PATHFINDER LABS" の文字）はベクタ化していない。書体を特定できていないため、必要になったら書体同定か手描きが要る。

ヘッダーとフッターは 7 ファイルに重複して書いてある。テンプレートエンジンを持たないことを優先した結果なので、**ナビやフッターを変えるときは全 HTML を横断して直す**。

## ローカル確認

```bash
python3 -m http.server 8000
# http://localhost:8000/
```

ルート絶対パス（`/assets/...`）で参照しているため、`file://` で開くと CSS と画像が当たらない。必ず HTTP サーバー経由で確認する。

## 掲載内容のルール（重要）

`track-record.html` は代表社員の職務経歴をもとにしているが、守秘義務があるため以下は**書かない**。

1. 取引先・過去の勤務先の企業名
2. 受託した研究事業の固有名（事業名・研究機関名）
3. 取引先の内部数値（コスト実額、セッション数、リポジトリ数、レビュー指標、脆弱性の具体的な検出内容など）

実名掲載は**各社から書面で許諾を得た場合のみ**。追記・修正時は仕様書 §4.3 を必ず読むこと。

## 公開手順

### 1. GitHub リポジトリを作る

public で作成し、`main` に push する。

### 2. GitHub Pages を有効化

リポジトリの Settings → Pages で以下を設定する。

- Source: `Deploy from a branch`
- Branch: `main` / `/ (root)`
- Custom domain: `pf-labs.org`（`CNAME` ファイルがあるので自動で入る）
- Enforce HTTPS: DNS 伝播後にチェックを入れる

### 3. DNS レコードを設定

**2026-08-18 実施済み。** 当初は登記完了（2026年9月1日）より前に切り替えない方針だったが、前倒しで切り替えた。以下は実施した内容の記録であり、再設定や別ドメインへの移行時の手順として使える。

レジストラは **Squarespace Domains II LLC**（https://domains.squarespace.com）。ネームサーバーは `nsc1`〜`nsc4.squarespacedns.com` なので、レコードは Squarespace の DNS 設定画面（ドメイン → DNS）で操作する。

なお DNS 設定画面には「このドメインは Google Workspace によって管理されます」という警告が出るが、これは DNS の管理元が Google に移っているという意味ではない。ネームサーバーは Squarespace のままなので、編集は Squarespace 側で行う。警告は「このドメインで Gmail を使っているのでレコードを壊すとメールが止まる」という注意喚起。

#### 3-1. Squarespace のパーキング用レコードを削除する

「DNSプリセット」の **`Squarespaceの既定値`** ブロックをゴミ箱アイコンで丸ごと削除する。このプリセット 1 つに以下がまとまっている。

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `198.185.159.144` / `198.185.159.145` / `198.49.23.144` / `198.49.23.145` |
| CNAME | `www` | `ext-sq.squarespace.com` |
| **HTTPS** | `@` | `alpn="h2,http/1.1" ipv4hint="198.185.159.144,..."` |

**`HTTPS` レコード（DNS type 65 / SVCB）を消し忘れないこと。** これを残したまま A レコードだけ GitHub に向けても、HTTPS RR に対応したブラウザ（Chrome / Safari）は `ipv4hint` を優先するため Squarespace のパーキングページに飛び続ける。`dig +short pf-labs.org TYPE65` が空になることで確認する。

`Squarespace Domain Connect` プリセット（`_domainconnect` CNAME）は無害なので残してよい。

**Gmail 用のレコードは絶対に消さない。** 以下は「カスタム レコード」側の別ブロックにあるので、上記プリセットを削除しても影響しない。削除後に残っていることを目視で確認する。

| Type | Name | Value |
| --- | --- | --- |
| MX | `@` | `smtp.google.com`（priority 1） |
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` |
| TXT | `google._domainkey` | `v=DKIM1; k=rsa; p=...` |

#### 3-2. GitHub Pages 用のレコードを追加する

「カスタム レコード」の「レコードを追加」から 5 本追加する。

Apex ドメイン（`pf-labs.org`）に A レコード 4 本:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

`www` サブドメインに CNAME 1 本:

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `www` | `ymatsuza.github.io` |

A レコードは 4 本すべて入れる。GitHub Pages はこの 4 台を Anycast の冗長構成として案内しているので、1 本だけだとその IP が落ちたときにサイトごと落ちる。

IPv6 も設定する場合は GitHub Pages のドキュメントにある AAAA レコード（`2606:50c0:8000::153` 他 3 本）を追加する。

### 4. 確認

```bash
dig +short pf-labs.org A          # 185.199.108-111.153 が 4 本
dig +short pf-labs.org TYPE65     # 空（Squarespace の HTTPS レコードが消えたか）
dig +short www.pf-labs.org        # ymatsuza.github.io.
dig +short pf-labs.org MX         # smtp.google.com（Gmail が生きているか）
curl -sI http://pf-labs.org/ | grep -i server   # Server: GitHub.com
```

Pages 側の状態は API でも確認できる。

```bash
gh api repos/ymatsuza/pf-labs-site/pages
```

`https_certificate.state` が `approved` になれば Let's Encrypt 証明書の発行完了。DNS を向けてから発行までは数分〜1時間程度かかる。発行前は `https://pf-labs.org/` が証明書エラー（`no alternative certificate subject name matches`）になるが異常ではない。

発行後に `Enforce HTTPS` を有効化する。

```bash
gh api --method PUT repos/ymatsuza/pf-labs-site/pages -F https_enforced=true
```

## 更新時のチェック

- [ ] ナビ・フッターを変えたら 7 ファイル全部に反映したか
- [ ] 新規ページを足したら `sitemap.xml` に追加したか（`404.html` は除く）
- [ ] `canonical` / OGP の URL をコピー元のまま放置していないか
- [ ] 掲載内容のルールに触れていないか
