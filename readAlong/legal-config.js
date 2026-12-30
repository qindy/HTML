/* ==========================================================================
   Read Along · legal pages — SHARED FACTS
   --------------------------------------------------------------------------
   改邮箱、开发者名、日期、免费页数、书数量、网址 —— 只改这一个文件。
   privacy.html / support.html / index.html 都从这里取数。
   文案措辞在各页的 *-data.js 里。

   GitHub Pages: 本目录（docs/）可直接作为 Pages 发布目录，
   页面之间全部使用相对链接，本地双击打开和线上访问都能用。
   ========================================================================== */

window.LEGAL_CONFIG = {

  /* ---- 1. 联系方式（改这里） ------------------------------------------- */

  email: "qq595187561@gmail.com",

  /* 开发者 / 工作室署名，出现在隐私政策联系一节和页面底部 */
  developer: {
    en: "Read Along Studio",
    "zh-Hans": "Read Along Studio",
    "zh-Hant": "Read Along Studio"
  },

  /* ---- 2. 生效与更新日期（改这里） ------------------------------------- */

  effectiveDate: "2026-12-30",
  updatedDate: "2026-12-30",
  version: "1.0",

  /* ---- 3. App 事实（改这里，所有语言同步生效） ------------------------- */

  /* App 名称：跟系统/商店里的显示名保持一致 */
  appName: {
    en: "Read Along",
    "zh-Hans": "跟我读",
    "zh-Hant": "跟我讀"
  },

  /* 每本书免费可读的页数（含封面），对应 App 里的 FreeAccess.freePageCount */
  freePageCount: 3,
  /* 书架上的绘本数量 */
  bookCount: 7,
  /* 隐私政策「儿童隐私」一节引用的年龄（COPPA 用 13） */
  minAge: 13,
  /* App 最低系统版本 */
  minIOS: "16.0",

  /* ---- 4. 链接（一般不用改） ------------------------------------------- */

  /* 页面互链：相对路径。App 内置和 GitHub Pages 上都能直接用。 */
  policyURL: "privacy.html",
  supportURL: "support.html",

  /* 可选：GitHub Pages 的完整地址（结尾带斜杠），例如
     "https://yourname.github.io/read-along/"
     留空时页面不显示「网页版」链接；填了之后隐私页/支持页底部会多一个网页版入口。 */
  webURL: "",

  /* 隐私页「这个 App 从不做什么」清单显示哪些条目。
     对应 privacy-data.js 里各语言的 practices 键。哪天真做了某项，删掉对应 id 并改写那一节。 */
  neverDo: ["ads", "tracking", "thirdParty", "account", "upload", "permissions"],

  /* ---- 5. 语言 ---------------------------------------------------------- */

  /* 页面支持的语言。加语言：这里加码 -> NATIVE_NAMES 加名 -> 各 *-data.js 加一整套文案 */
  languages: ["en", "zh-Hans", "zh-Hant"],

  nativeNames: {
    en: "English",
    "zh-Hans": "简体中文",
    "zh-Hant": "繁體中文"
  }
};
