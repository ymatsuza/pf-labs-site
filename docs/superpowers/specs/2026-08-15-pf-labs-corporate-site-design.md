# PATHFINDER LABS合同会社 コーポレートサイト 設計書

作成日: 2026-08-15

## 1. 目的

1. **取引先・金融機関への信用担保** — 法人としての実在性・所在地・代表者・連絡先を検証可能な形で提示する
2. **名刺代わりの最小構成** — 商談後に URL を渡せば会社の概要と技術的実力が伝わる状態にする

集客・SEO・リード獲得は目的外。問い合わせフォームによるコンバージョン最適化も行わない。

## 2. スコープ外

- 問い合わせフォーム、バックエンド、データベース
- ~~アクセス解析（Google Analytics 等）~~ → **2026-08-20 に方針変更し、GA4（測定 ID `G-QDCDTLGG50`）を全ページに導入**。Cookie 同意バナーは Cookiebot で導入（下記 §4.6 参照）
- ブログ、ニュース、採用ページ
- 多言語対応（日本語のみ）
- ダークモード対応（後述 §6）
- 資本金の掲載（法令上の表示義務なし。合同会社の資本金は登記事項であり、非掲載は隠蔽にあたらない）

## 3. サイト構成

6ページ（コンテンツ5 + プライバシーポリシー）。

| パス | ページ | 役割 |
|---|---|---|
| `/` | トップ | 何をする会社か・信頼の第一印象 |
| `/services.html` | 事業内容 | 提供領域と対応範囲 |
| `/track-record.html` | 代表社員の経歴・実績 | 技術的実力の担保 |
| `/company.html` | 会社概要 | 登記情報の開示 |
| `/contact.html` | お問い合わせ | メール導線 |
| `/privacy-policy.html` | プライバシーポリシー | 法務 |

`/404.html` を別途用意する。

## 4. 各ページの内容

### 4.1 トップ (`index.html`)

- ヒーロー: 社名 + 一文のポジショニング（例「要件定義から運用まで、業務改善とAI活用を一貫して担う受託開発会社です。」）
- 提供領域の3ブロック要約（業務改善 / AI活用 / 開発・運用）→ 各 `services.html` へリンク
- 会社概要の抜粋（商号・所在地・代表社員・設立）→ `company.html` へリンク
- 連絡先 CTA → `contact.html`

### 4.2 事業内容 (`services.html`)

- **業務改善** — 業務プロセスの可視化・課題整理、システム化による省力化
- **AI活用** — 生成AI・AIエージェントの業務適用設計、社内導入と運用ルール策定
- **受託開発** — Web アプリケーション、業務システムの設計・実装・運用
- **対応範囲** — 要件定義 / 設計 / 実装 / インフラ構築 / 運用保守 / 技術コンサルティング
- **得意技術** — PHP, TypeScript/JavaScript, Python, Ruby, SQL / AWS, Azure / Terraform, Docker

### 4.3 代表社員の経歴・実績 (`track-record.html`)

**位置づけを冒頭で明示する。** 見出しは「代表社員 松崎 雄太の経歴」とし、以下の注記をリード文に置く:

> 以下は代表社員個人がこれまでに従事した業務の経歴です。当社設立（2026年10月1日）以前の実績を含みます。守秘義務のため、取引先名および具体的な内部数値は記載していません。

構成:

**サマリ**
- 実務経験 14年
- テックリード / プロジェクトマネージャー 通算8年以上
- ヘルスケア・医療ドメイン 6年
- フロントエンド〜バックエンド〜インフラまで一貫して担当

**主な担当プロジェクト（匿名化）**

| 領域 | 役割 | 概要 |
|---|---|---|
| ヘルスケア領域 SaaS | テックリード兼プロジェクトマネージャー（開発8名 / 全体20名規模） | プロダクト開発の技術統括と進行管理 |
| 大手インターネット企業 | 開発リード / プロダクトマネージャー | 通知基盤の新規立ち上げ、メールサービスの企画・運用 |
| 公的研究事業（医療分野） | 開発担当 | 研究機関との共同によるシステム開発に参画 |
| 社内横断（AI活用） | 導入設計・運用責任者 | AIエージェントの業務適用設計と全社導入。実測分析にもとづき運用コストを8割以上削減 |
| 社内横断（セキュリティ） | 運用設計 | 脆弱性の日次監査体制の構築、クラウド権限設計の是正と監査証跡の整備 |

**技術スキル**（経験年数付きの表）
PHP 14年 / JavaScript・TypeScript 14年 / SQL 14年 / bash 14年 / AWS 6年 / Azure 5年 / Python 4年 / Ruby 4年 / Terraform 3年 / Docker 3年

**資格・その他**
- 応用情報技術者
- OSS 公開: mtg-captions（MIT License）
- 個人開発歴 20年以上

**掲載してはならない情報（実装時の禁止事項）**

以下は職務経歴書に記載があるが、公開サイトには**一切記載しない**:

1. 取引先・勤務先の企業名（株式会社beyondS、ヘルステック研究所、Techpit、Branding Engineer、REPAIRMAN、AMBIST、インテグラル、ヤフー株式会社）
2. 研究事業の固有名（AMED、東北大学）
3. 取引先の内部数値・内部事情
   - AIエージェント運用コストの具体額（月額42万円→6万円、$130.21→$18.87 等）
   - 分析セッション数（259）、対象リポジトリ数（23）、PRマージ率（25%→55%）
   - 本番環境の IAM 権限昇格経路を発見した旨など、取引先のセキュリティ状態を推測させる記述
   - CVE 監査の具体的な検出内容

理由: これらは業務委託契約の守秘義務条項の対象であり、公開は契約違反となる可能性が高い。特に3のセキュリティ関連は、取引先に実害を与えうる。将来、各社から書面で実績掲載の許諾を得た場合に限り、該当社名を実名に差し替える。

### 4.4 会社概要 (`company.html`)

| 項目 | 内容 |
|---|---|
| 商号 | PATHFINDER LABS合同会社 |
| 英文表記 | PATHFINDER LABS LLC |
| 所在地 | 〒300-2635 茨城県つくば市東光台3-21-7 |
| 代表社員 | 松崎 雄太 |
| 設立 | 2026年10月1日 |
| 事業目的 | コンピュータのソフトウェア及びハードウェアの企画、研究、開発、設計、製造、販売、保守、リース、賃貸及び輸出入並びにそれらに関するコンサルティング業務／前号に附帯関連する一切の事業 |
| 事業年度 | 毎年10月1日から翌年9月30日まで |
| 連絡先 | info@pf-labs.org |

郵便番号 300-2635 は 2026-08-15 に松崎さんから提供を受けた値。

事業目的は定款（令和8年8月14日作成）第2条の文言に準拠する。当初「事業内容: ITサービスの提供」としていたが、金融機関・取引先は登記簿の目的欄と会社概要を突き合わせるため、定款どおりの記載に改めた（2026-08-15）。

**事業年度は 2026-08-20 に「毎年10月1日から翌年9月30日まで」へ変更**（松崎さん指示）。設立日 2026年10月1日と期首を揃えることで、第1期が丸12か月になる。

> ⚠️ **定款第15条は変更前の「毎年8月1日から翌年7月31日まで」のまま**。サイトの記載と定款が食い違っている状態なので、**登記申請前に定款第15条を改める必要がある**。合同会社の定款は公証人の認証が不要なため、設立登記前であれば作り直しで対応できる。登記後に変更する場合は総社員の同意による定款変更が必要（事業年度は登記事項ではないため登記申請自体は不要）。

### 4.5 お問い合わせ (`contact.html`)

- `info@pf-labs.org` への mailto 直リンクのみ
- スパム収集対策として、メールアドレスは HTML に平文で書かず JavaScript で組み立てる。JavaScript 無効環境向けに `info [at] pf-labs.org` 形式のフォールバック表記を `<noscript>` で置く
- 返信目安（例: 3営業日以内）を明記

### 4.6 プライバシーポリシー (`privacy-policy.html`)

GA4 の導入（2026-08-20）にともない、Cookie・アクセス解析の記載を実態に合わせて書き換えた。構成:

- 取得する個人情報の範囲: メールでの問い合わせ時に受領する氏名・メールアドレス・問い合わせ内容のみ
- 利用目的: 問い合わせへの回答
- 第三者提供: 法令に基づく場合を除き行わない
- Cookie・アクセス解析: **Google アナリティクス（GA4）を使用**。収集される情報の種類、Google のプライバシーポリシーへのリンク、Cookie 無効化とオプトアウト アドオンによる拒否方法を明記
- **Cookie 同意バナーは Cookiebot（Usercentrics A/S・CBID `642f187f-9883-4865-abcd-74eedc5e815b`）で導入**（2026-08-20）。スクリプトは全ページの `<head>` 先頭（`<meta viewport>` の直後・他スクリプトより前）に配置
- 同意制御は **Google 同意モード v2**（2026-08-20 に手動ブロッキングから変更）。当初は GA4 のタグ 2 本を `type="text/plain" data-cookieconsent="statistics"` でブロックしていたが、この形だと Google 側のタグ検出クローラーが同意しないためタグを認識できず、Search Console / GA の設定画面で「タグが実装されていません」と表示される。実装漏れではないが状態が確認できないため方式を変更した
- 構成: Cookiebot タグの直後に `gtag('consent', 'default', {...})` を置き、`security_storage` を除く全シグナル（`ad_storage` / `ad_user_data` / `ad_personalization` / `analytics_storage` / `functionality_storage` / `personalization_storage`）を `denied`、`wait_for_update: 500` を指定する。あわせて `gtag('set','ads_data_redaction',true)` と `gtag('set','url_passthrough',false)` を宣言する（Cookiebot 管理画面「実装 → Google同意モード（GCM）」が提示する公式スニペットに合わせたもの。同意後は Cookiebot が `ads_data_redaction` を `false` に戻す）。gtag.js は無条件に読み込む
- 同意取得後の `consent update` は **Cookiebot 側が自動で送る**。`uc.js`（v2.129.0）内の `signalGoogleConsentAPI` が `analytics_storage` を statistics 同意に、広告系 3 種を marketing 同意に、`functionality_storage` / `personalization_storage` を preferences 同意に連動させて `dataLayer.push(["consent","update",...])` する。この処理は `consentModeDisabled` フラグが立っていない限り既定で有効（`uc.js` のソースで直接確認）。このフラグを立てられるのはタグ属性 `data-consentmode="disabled"` と URL パラメータ `?consentmode=disabled` だけで、管理画面のトグルは存在しない（`uc.js` のソースで確認。当初「管理画面で無効化されていないか確認」と書いていたのは誤りで撤回済み）
- 同意モード関連のスクリプト 3 本（既定値・gtag.js・config）には `data-cookieconsent="ignore"` を付与する。付けないと Cookiebot がこれらをブロックし、既定値の宣言が届かない
- 同意前は GA4 が Cookie を書かず、cookieless ping のみを送る。同意後に通常計測へ切り替わる
- **配信地域（Cookiebot 管理画面 Configuration → Domains → Design タブ → Compliance の `Territory`）は `All visitors`**（2026-08-20 に `EU and EEA only` から変更）。`EU and EEA only` のままだと日本からの訪問者は `setOutOfRegion('JP')` の扱いになり、バナーが出ないまま全カテゴリが「みなし同意（`method: "implied"`）」になる。プライバシーポリシーの記述と矛盾するため変更した
- 同意ウィジェットは無効なので、同意後に設定を変更する導線をプライバシーポリシー §4 に置く。`CookieConsent.renew()`（Cookiebot の公開 API）を呼ぶリンクで、拒否済み状態からバナーを再表示できることを確認済み
- ✅ **実ブラウザで同意前後の挙動を確認済み**（2026-08-20・chrome-devtools MCP・Cookie なしの隔離コンテキスト）
  - 同意前: `isOutOfRegion: false` / `hasResponse: false` / Cookie ゼロ / dataLayer は `consent default`（`security_storage` 以外 denied）→ `ads_data_redaction true` → `config`
  - 「Allow all」: `method: "explicit"` / `consent update` が全 granted / `ads_data_redaction` が `false` に戻る / `_ga` `_ga_QDCDTLGG50` が生成される
  - 「Deny」: `consent update` が全 denied / `_ga` は生成されず `CookieConsent` のみ
- ⚠️ **バナーが英語表示のまま**（2026-08-20 時点・未解決）。切り分け結果:
  - `Accept-Language: ja` を送ると `cc.js` は `CookieConsentDialog.userCulture = 'ja'` を返す → 言語の**自動検出は動いている**
  - にもかかわらず `cc.js` に含まれる文言は全て英語（`'This website uses cookies'` / `Necessary` / `Allow all` など）。日本語文字はファイル中に 0 件
  - `culture=` パラメータを `de` / `da` / `fr` / `ja` / `zh` / `ko` のいずれで指定しても `userCulture = 'en'` + 英語文言が返る → 日本語固有の問題ではなく、**このドメインに英語のバナー文言しか登録されていない**
  - よってサイト側のタグ属性（`data-culture`）では解決しない。Cookiebot 管理画面で日本語をバナー言語として追加する必要がある
  - ドキュメント上の手順は Configuration → Content タブ →「Add language」で言語を追加し、「Default language」で既定言語を指定する（[Cookiebot Support](https://support.cookiebot.com/hc/en-us/articles/360003793394-How-to-set-the-language-of-the-consent-banner-in-the-Cookiebot-Admin) / [cookieinfo.net](https://www.cookieinfo.net/en/knowledge-base/consent-banner-and-declaration-language-settings/) の記述。support.cookiebot.com は Cloudflare のボット防御で直接取得できず検索スニペット経由のため、実画面のラベルは要確認）
  - ⚠️ **無料プランはバナー言語 1 つのみ**（複数言語はプレミアム機能）。トライアル終了後も日本語を残すなら、日本語を**既定言語**にしておく必要がある
- ⚠️ **Territory 設定がプレミアムトライアル終了後も維持されるかは未確認**（一次情報なし）。第三者のプラン比較記事では geo-targeting はプレミアム機能とされており、無料プランに落ちた際の挙動（全訪問者表示に戻るのか、`EU and EEA only` 相当に戻るのか）は不明。トライアル終了後に `cc.js` を再取得して `setOutOfRegion` の有無を確認すること
- GitHub Pages によるホスティングの都合で、アクセス元 IP 等がホスティング事業者側で記録されうる旨
- 問い合わせ窓口

## 5. 実績掲載の判断基準（恒久ルール）

新しい実績を追加する際は、以下をすべて満たすこと:

1. 取引先を特定できる情報を含まない（社名、サービス名、固有の数値の組み合わせ）
2. 取引先の内部事情・セキュリティ状態を推測させない
3. 「当社の実績」と「代表社員個人の経歴」を混同させない表記になっている

いずれかに反する場合は掲載しない。実名掲載は書面許諾を得た場合に限る。

## 6. デザイン仕様

ミニマル・信頼重視。装飾を足すより余白と情報設計で信頼を作る。配色はロゴ（§7）から抽出した色に揃える。

**カラートークン**

| 用途 | 値 | 出典 |
|---|---|---|
| 背景 | `#ffffff` | — |
| テキスト | `#1f2933` | — |
| アクセント（見出し・リンク・罫線強調） | `#0d3b6f` | ロゴのワードマーク紺 |
| サブアクセント | `#e8903a` | ロゴの「LABS」両脇の橙ダッシュ |
| 罫線・区切り | `#e4e7eb` | — |
| 補助テキスト | `#616e7c` | — |

橙 `#e8903a` は**アクセントとして最小限に使う**（セクション見出し下の短い罫線、現在地ナビの下線程度）。ボタンやリンクの主色には使わない。ロゴ内での使われ方（細いダッシュ2本）と同じ比率感を保つ。

**タイポグラフィ**
- `system-ui, -apple-system, "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif`
- Web フォントは読み込まない（表示速度と外部依存の排除）
- 本文 16px / 行間 1.8

**レイアウト**
- コンテンツ幅 `max-width: 1000px`、中央寄せ
- ブレークポイント 768px。以下で1カラム、グローバルナビは縦積み
- ヘッダー: 左にシンボルマーク（高さ32px）+ 「PATHFINDER LABS合同会社」のテキスト（`/` へのリンク）、右にナビ4項目（事業内容 / 経歴・実績 / 会社概要 / お問い合わせ）。プライバシーポリシーはフッターのみに置く
- フッター: 社名・所在地・コピーライト・プライバシーポリシーへのリンク

**ダークモード非対応**
`prefers-color-scheme: dark` に対する分岐は書かない。白背景固定とする。B2B の与信文脈では配色が閲覧環境で変動しないほうが安全で、印刷・PDF 化した際の見え方も揃う。

## 7. 技術構成

- **ホスティング**: GitHub Pages（public リポジトリ `pf-labs-site`）
- **ビルド**: なし。素の HTML / CSS を直接配信
- **`.nojekyll`**: Jekyll 処理をバイパスする
- **`CNAME`**: `pf-labs.org`
- **CSS**: `assets/css/style.css` 1枚を全ページで共有
- **JavaScript**: mailto 組み立てのみ。フレームワーク・ライブラリは一切使わない

**ヘッダー・フッターの重複について**
素の HTML を選んだ結果、ヘッダーとフッターは6ファイルに重複する。ナビ変更時は6ファイルすべてを直す必要がある。ページ数が固定で更新頻度が低いため、テンプレートエンジンを導入するコストのほうが高いと判断し、重複を受け入れる。

**ディレクトリ構成**

```
pf-labs-site/
├── CNAME
├── .nojekyll
├── index.html
├── services.html
├── track-record.html
├── company.html
├── contact.html
├── privacy-policy.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/style.css
│   └── brand/logo-original.jpeg   # 受領した原本（Web では直接使わない）
├── images/
│   ├── logo.png
│   ├── logo-mark.png
│   ├── ogp.png
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   └── favicon-32.png
├── docs/superpowers/specs/
└── README.md
```

**メタ情報**
- 全ページに固有の `<title>` と `<meta name="description">`
- OGP（`og:title` / `og:description` / `og:image` / `og:url` / `og:type`）と `twitter:card`
- `index.html` に JSON-LD の `Organization` スキーマ（`name` / `url` / `email` / `address` / `foundingDate` / `founder`）。検索結果での実体認識を助け、信用担保の目的に直結する
- `robots.txt` は全許可、`sitemap.xml` へのパスを記載
- `sitemap.xml` に6ページ + 404 を除く全 URL
- 全ページに `favicon-32.png` / `apple-touch-icon.png` / `icon-192.png` へのリンクタグ

**ロゴ**

2026-08-15 に正式ロゴ（JPEG, 1408×768）を受領。原本を `assets/brand/logo-original.jpeg` に保存し、以下の Web 用アセットを生成済み。

| ファイル | サイズ | 用途 |
|---|---|---|
| `images/logo.png` | 529×436 | 縦組みフルロゴ（マーク + PATHFINDER LABS + タグライン）。トップのヒーローとフッターで使用 |
| `images/logo-mark.png` | 358×254 | シンボルマーク単体。ヘッダーで使用 |
| `images/ogp.png` | 1200×630 | OGP 画像。フルロゴを白背景中央に配置 |
| `images/apple-touch-icon.png` | 180×180 | iOS ホーム画面アイコン |
| `images/icon-192.png` | 192×192 | Android / PWA 用アイコン |
| `images/favicon-32.png` | 32×32 | ファビコン |

生成処理: 原本の背景（オフホワイト `#f3f7f8` 前後、JPEG ノイズあり）を輝度と彩度のしきい値でキーイングして透過 PNG 化し、白マット由来のハローを除去するため非乗算アルファで色を復元。その後アルファのバウンディングボックスでトリムした。マーク単体はフルロゴのワードマーク上の余白行（トリム後 y=264〜290）で切り出している。

**ロゴ運用の注意**

- 原本がラスタ（JPEG）で**ベクタ版がない**。ヘッダー32px・ヒーロー最大240px幅の用途では原寸529pxで足りるが、印刷物や大判での使用時はベクタ版の作成が必要になる
- 縦組みロゴはアスペクト比 約1.21:1（縦長寄り）。高さ64px程度のヘッダーバーには収まらないため、ヘッダーはマーク単体 + テキストの組み合わせとする
- タグライン `EXPLORE. INNOVATE. DISCOVER.` はロゴ画像に含まれる。**本文テキストとして重複掲載しない**
- 全ロゴ画像の `alt` は「PATHFINDER LABS合同会社」とする（タグラインは読み上げに含めない）

## 8. 公開手順

DNS の設定はレジストラの管理画面で行う。レジストラ未確認のため、README にはレコードの種類と値のみを記載し、画面操作の手順は書かない。

| 種別 | ホスト | 値 |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<GitHubユーザー名>.github.io` |

GitHub リポジトリ Settings → Pages で Custom domain に `pf-labs.org` を設定し、DNS 伝播後に Enforce HTTPS を有効化する。

**公開タイミング**

サイトには設立年月日として 2026年10月1日 を記載する（当初 2026年9月1日 → 2026-08-19 に変更）。

当初は「設立前に公開すると、まだ存在しない法人が存在するかのような表示になる」として登記後の公開を予定していたが、**2026-08-18 に前倒しで DNS を切り替え、公開済み**。したがって登記までの期間は、設立年月日が未来日のまま公開される状態が続く。

登記完了後に、記載した設立年月日が**実際の登記日と一致するか**を確認する。ずれた場合は `company.html` / `index.html` の JSON-LD `foundingDate` / `privacy-policy.html` の制定日を合わせる。

## 9. 前提と未確定事項

実装は以下の前提で進める。異なる場合は該当箇所を修正する。

| # | 項目 | 前提 | 確認タイミング |
|---|---|---|---|
| 1 | 英文商号 | ~~`PATHFINDER LABS LLC`~~ → **定款に定めなし**（2026-08-15 定款確認済）。`合同会社 = LLC` は標準的な訳のためサイト掲載は継続するが、**契約書・公的書類で「英文商号」として使わない** | 解決済 |
| 2 | 公開日 | ~~2026-10-01 の登記完了後に DNS 切替~~ → **2026-08-18 に前倒しで切替・公開済** | 解決済 |
| 3 | レジストラ | ~~不明~~ → **Squarespace Domains II LLC**（NS: `nsc1`〜`nsc4.squarespacedns.com`）。2026-08-15 whois で確認 | 解決済 |
| 4 | 返信目安 | 3営業日以内 | 実装時 |
| 5 | ベクタ版ロゴ | なし（ラスタのみ）。Web 用途では支障なし | 印刷物が必要になった時点 |

解決済み: 郵便番号（300-2635、2026-08-15 提供）、ロゴ（2026-08-15 受領・§7 参照）。

## 10. 完了条件

- 6ページ + 404 が作成され、全ページ間のリンクが正しく機能する
- 768px 未満で横スクロールが発生しない
- `track-record.html` に §4.3 の禁止事項に該当する記述が一つもない
- 全ページに固有の title / description / OGP / favicon が設定されている
- タグライン `EXPLORE. INNOVATE. DISCOVER.` が本文テキストとして重複していない
- `github.io` の URL で全ページが表示できる
