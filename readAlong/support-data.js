/* ==========================================================================
   Support page wording — Read Along
   --------------------------------------------------------------------------
   事实数据（邮箱、App 名、免费页数、书数量、日期…）在 legal-config.js；
   这里只放各语言的措辞。

   规则：
   - 每种语言的 faq 条目数量、顺序必须一致（渲染器按顺序走）。
   - 可用的占位符：{appName} {developer} {email} {minAge} {freePageCount} {bookCount} {minIOS}
   - 只写 App 真的会做的事；功能改了，三种语言同一提交里一起改。
   ========================================================================== */

window.SUPPORT_TEXT = {

  /* ---------------------------------------------------------------- en --- */
  en: {
    title: "Support",
    updated: "Updated",
    langLabel: "Language",

    lede: "Something not working, or a question we haven't answered? Start here. If you still need help, email us — a real person reads it.",

    contactH: "Email us",
    contactP: "Write to {email} and we will reply, usually within a few days. Please include your device model, iOS version and app version so we can help faster.",

    faqH: "Frequently asked questions",
    faq: [
      {
        q: "How do I start reading?",
        a: "On first launch, choose what you are learning — English, simplified Chinese or traditional Chinese. Open a book from the shelf, tap a word or picture to hear it, turn pages with the arrows or a swipe, and use the panel at the bottom to read a whole page in sequence."
      },
      {
        q: "Why are some pages locked?",
        a: "Every book is free to try: the first {freePageCount} pages of each book (cover included) can be read without paying. A one-time purchase unlocks the remaining pages of all {bookCount} books permanently. The price is shown by the App Store in your local currency."
      },
      {
        q: "How do I switch between learning English and learning Chinese?",
        a: "Open Settings and choose under “I'm learning”. That choice controls which language is read aloud, which line appears in the reading panel, and whether Chinese text is shown in simplified or traditional characters. You can change it at any time."
      },
      {
        q: "I bought the full version before. How do I get it back on a new device?",
        a: "Open Settings → Full version → Unlock everything, answer the grown-ups' question, then tap “Restore purchase” at the bottom of the purchase page. Use the same Apple ID you bought with and make sure the device is online. If it still says there is nothing to restore, check that you are signed in with the right Apple ID."
      },
      {
        q: "The price won't load, or the unlock button does nothing.",
        a: "The purchase page asks a short arithmetic question first — that is the parents' gate, and the page opens after a correct answer. Prices come from the App Store and need a network connection: check your connection, reopen the page and try again. If it still fails, send us a screenshot."
      },
      {
        q: "Can my child buy something by accident?",
        a: "The purchase page can only be reached from Settings → Full version or from a locked page (including a locked thumbnail in the page picker), and always after the parents' gate. There are no ads, no outbound store links and no account, so there is nothing else for a child to tap into."
      },
      {
        q: "There is no sound, or only some words have sound.",
        a: "Check the media volume with the volume buttons — the silent switch does not mute this app. Make sure the page is not locked, then tap the word again. Most words and sentences have recorded audio; a few items without a recording are read by the iOS system voice, so their voice sounds different. That is expected."
      },
      {
        q: "Some Chinese sounds different from what I expected.",
        a: "Chinese recordings use standard Mandarin, not a Taiwanese or Cantonese accent, and the characters spoken match the text shown. Traditional Chinese is used when you choose to learn traditional Chinese; where the wording differs between simplified and traditional, each version has its own recording."
      },
      {
        q: "Where is my reading progress stored? What happens if I delete the app?",
        a: "Your learning direction, the last page of each book and the unlock status are kept only on this device. Deleting the app clears them. A purchase is tied to your Apple ID and can be restored with “Restore purchase”."
      },
      {
        q: "Which devices are supported?",
        a: "iPhone and iPad running iOS {minIOS} or later. Reading is designed primarily for portrait on iPhone; on iPad, both portrait and landscape work."
      },
      {
        q: "How do I request a refund or manage my purchase?",
        a: "All payments are processed by Apple. We cannot see your payment details and cannot issue refunds ourselves. Request a refund or view your purchase history at https://reportaproblem.apple.com, or in your Apple ID account settings."
      },
      {
        q: "Does the app need the internet? Does it collect my data?",
        a: "Reading works fully offline after download. A connection is only needed for the App Store to load the price, complete a purchase or restore one. The app collects no personal data: no ads, no analytics, no account. See the privacy policy for details."
      },
      {
        q: "How do I contact you?",
        a: "Email {email}. We reply in English and Chinese. Including the details listed below helps us solve the problem in one round."
      }
    ],

    tipsH: "When you write to us, please include",
    tips: [
      "Device model (for example iPhone 15, iPad Air 11-inch)",
      "iOS version (Settings → General → About)",
      "App version (in the app: Settings → About → Version)",
      "What you did right before the problem appeared, or a screenshot"
    ],

    policyH: "Privacy",
    policyP: "We collect no personal data at all. The full explanation is in the privacy policy.",
    policyLink: "Privacy Policy",

    note: "Support answers describe the current version of {appName} and are provided for help purposes only. If anything here conflicts with the privacy policy on data matters, the privacy policy prevails."
  },

  /* ----------------------------------------------------------- zh-Hans --- */
  "zh-Hans": {
    title: "技术支持",
    updated: "更新于",
    langLabel: "语言",

    lede: "遇到问题，或者有我们还没回答的疑问？先看下面。找不到答案就发邮件给我们，会有真人回复。",

    contactH: "发邮件给我们",
    contactP: "写信到 {email}，我们会回复，通常几天内。麻烦附上设备型号、iOS 版本和 App 版本，这样能更快帮你定位问题。",

    faqH: "常见问题",
    faq: [
      {
        q: "怎么开始读？",
        a: "首次打开时先选「我在学什么」——学英语、学简体中文或学繁体中文。然后在书架点开一本书，点画面里的单词或图案听读音，用顶部箭头或左右滑动翻页，底部面板可以整页连续朗读。"
      },
      {
        q: "为什么有的页面锁住了？",
        a: "每本书都可以免费试读：前 {freePageCount} 页（含封面）不用付费就能读。一次买断即可永久解锁全部 {bookCount} 本书的剩余页面。价格由 App Store 按你所在地区以本地货币显示。"
      },
      {
        q: "怎么在学英语和学中文之间切换？",
        a: "进入「设置」，在「我在学什么」一节里选择。这个选择决定点读播哪种语言、朗读面板显示哪一行，以及中文显示简体还是繁体。随时都可以改。"
      },
      {
        q: "之前买过完整版，换了新设备怎么找回？",
        a: "进入「设置 → 完整版 → 解锁完整版」，答对家长门的问题后，在购买页底部点「恢复购买」。请使用购买时的同一个 Apple ID，并保持设备联网。如果仍提示没有可恢复的购买，请确认登录的是正确的 Apple ID。"
      },
      {
        q: "价格加载不出来，或者点「解锁完整版」没反应？",
        a: "进入购买页前要先答对一道算术题，这是家长门，答对后才会打开购买页。价格需要联网从 App Store 获取：请检查网络后重新打开页面再试。如果还是不行，把截图发给我们。"
      },
      {
        q: "孩子会不会不小心买到？",
        a: "购买页只能从「设置 → 完整版」或锁住的页面（包括选页面板里的锁格）进入，而且都要先通过家长门。App 里没有广告、没有跳转到商店的链接，也没有账号，孩子没有别的入口可以乱点。"
      },
      {
        q: "没有声音，或者只有部分词有声音？",
        a: "先用音量键检查媒体音量——静音拨片不会让这个 App 静音。再确认页面没有被锁住，然后重新点那个词。大部分单词和句子都有录音；少数没有录音的词句会用 iOS 系统语音朗读，音色和录音不同是正常现象。"
      },
      {
        q: "有些中文读音和我想的不一样？",
        a: "中文录音使用普通话，不是台湾或粤语口音，念的字和画面上显示的文字是对应的。选择学繁体中文时显示繁体；简繁说法不同的词，各自配有对应读音的录音。"
      },
      {
        q: "阅读记录存在哪里？删除 App 会怎样？",
        a: "学习方向、每本书上次读到哪一页和解锁状态都只存在这台设备上。删除 App 会清掉这些记录。已经购买的权益绑定在你的 Apple ID 上，可以用「恢复购买」找回。"
      },
      {
        q: "支持哪些设备和系统？",
        a: "iPhone 和 iPad，系统 iOS {minIOS} 或更新版本。iPhone 上以竖屏阅读为主；iPad 上竖屏和横屏都可以。"
      },
      {
        q: "怎么申请退款或管理购买？",
        a: "所有付款都由 Apple 处理。我们看不到你的付款信息，也无法直接退款。请到 https://reportaproblem.apple.com 申请退款或查看购买记录，也可以在 Apple ID 账户设置中管理。"
      },
      {
        q: "App 需要联网吗？会收集我的数据吗？",
        a: "下载后阅读完全离线可用。只有 App Store 加载价格、完成购买或恢复购买时才需要联网。App 不收集任何个人数据：没有广告、没有统计、没有账号。详情见隐私政策。"
      },
      {
        q: "怎么联系你们？",
        a: "发邮件到 {email}，中英文都可以。附上下面的信息能帮我们一次把问题解决。"
      }
    ],

    tipsH: "写信时请一并告诉我们",
    tips: [
      "设备型号（例如 iPhone 15、iPad Air 11 英寸）",
      "iOS 版本（设置 → 通用 → 关于本机）",
      "App 版本（App 内「设置 → 关于 → 版本」）",
      "出问题前你做了什么，或一张截图"
    ],

    policyH: "隐私",
    policyP: "我们不收集任何个人数据。完整说明在隐私政策里。",
    policyLink: "隐私政策",

    note: "本页解答说明 {appName} 当前版本的实际行为，仅用于提供使用帮助。如本页内容与隐私政策在数据事项上不一致，以隐私政策为准。"
  },

  /* ----------------------------------------------------------- zh-Hant --- */
  "zh-Hant": {
    title: "技術支援",
    updated: "更新於",
    langLabel: "語言",

    lede: "遇到問題，或是有我們還沒回答的疑問？先看下面。找不到答案就寄信給我們，會有真人回覆。",

    contactH: "寄信給我們",
    contactP: "寫信到 {email}，我們會回覆，通常幾天內。麻煩附上裝置型號、iOS 版本和 App 版本，這樣能更快幫你找出問題。",

    faqH: "常見問題",
    faq: [
      {
        q: "怎麼開始讀？",
        a: "首次打開時先選「我在學什麼」——學英文、學簡體中文或學繁體中文。然後在書架點開一本書，點畫面裡的單詞或圖案聽讀音，用頂部箭頭或左右滑動翻頁，底部面板可以整頁連續朗讀。"
      },
      {
        q: "為什麼有些頁面鎖住了？",
        a: "每本書都可以免費試讀：前 {freePageCount} 頁（含封面）不用付費就能讀。一次買斷即可永久解鎖全部 {bookCount} 本書的其餘頁面。價格由 App Store 按你所在地區以本地貨幣顯示。"
      },
      {
        q: "怎麼在學英文和學中文之間切換？",
        a: "進入「設定」，在「我在學什麼」一節裡選擇。這個選擇決定點讀播哪種語言、朗讀面板顯示哪一行，以及中文顯示簡體還是繁體。隨時都可以改。"
      },
      {
        q: "之前買過完整版，換了新裝置怎麼找回？",
        a: "進入「設定 → 完整版 → 解鎖完整版」，答對家長驗證的問題後，在購買頁底部點「回復購買」。請使用購買時的同一個 Apple ID，並保持裝置連網。如果仍提示沒有可回復的購買，請確認登入的是正確的 Apple ID。"
      },
      {
        q: "價格載入不出來，或者點「解鎖完整版」沒反應？",
        a: "進入購買頁前要先答對一道算術題，這是家長驗證，答對後才會打開購買頁。價格需要連網從 App Store 取得：請檢查網路後重新打開頁面再試。如果還是不行，把截圖寄給我們。"
      },
      {
        q: "孩子會不會不小心買到？",
        a: "購買頁只能從「設定 → 完整版」或鎖住的頁面（包括選頁面板裡的鎖格）進入，而且都要先通過家長驗證。App 裡沒有廣告、沒有跳轉到商店的連結，也沒有帳號，孩子沒有別的入口可以亂點。"
      },
      {
        q: "沒有聲音，或者只有部分詞有聲音？",
        a: "先用音量鍵檢查媒體音量——靜音撥片不會讓這個 App 靜音。再確認頁面沒有被鎖住，然後重新點那個詞。大部分單詞和句子都有錄音；少數沒有錄音的詞句會用 iOS 系統語音朗讀，音色和錄音不同是正常現象。"
      },
      {
        q: "有些中文讀音和我想的不一樣？",
        a: "中文錄音使用普通話，不是台灣或粵語口音，念的字和畫面上顯示的文字是對應的。選擇學繁體中文時顯示繁體；簡繁說法不同的詞，各自配有對應讀音的錄音。"
      },
      {
        q: "閱讀紀錄存在哪裡？刪除 App 會怎樣？",
        a: "學習方向、每本書上次讀到哪一頁和解鎖狀態都只存在這台裝置上。刪除 App 會清掉這些紀錄。已經購買的權益綁定在你的 Apple ID 上，可以用「回復購買」找回。"
      },
      {
        q: "支援哪些裝置和系統？",
        a: "iPhone 和 iPad，系統 iOS {minIOS} 或更新版本。iPhone 上以直向閱讀為主；iPad 上直向和橫向都可以。"
      },
      {
        q: "怎麼申請退款或管理購買？",
        a: "所有付款都由 Apple 處理。我們看不到你的付款資訊，也無法直接退款。請到 https://reportaproblem.apple.com 申請退款或查看購買紀錄，也可以在 Apple ID 帳戶設定中管理。"
      },
      {
        q: "App 需要連網嗎？會蒐集我的資料嗎？",
        a: "下載後閱讀完全離線可用。只有 App Store 載入價格、完成購買或回復購買時才需要連網。App 不蒐集任何個人資料：沒有廣告、沒有統計、沒有帳號。詳情請見隱私權政策。"
      },
      {
        q: "怎麼聯絡你們？",
        a: "寄信到 {email}，中英文都可以。附上下面的資訊能幫我們一次把問題解決。"
      }
    ],

    tipsH: "寫信時請一併告訴我們",
    tips: [
      "裝置型號（例如 iPhone 15、iPad Air 11 吋）",
      "iOS 版本（設定 → 一般 → 關於本機）",
      "App 版本（App 內「設定 → 關於 → 版本」）",
      "出問題前你做了什麼，或一張截圖"
    ],

    policyH: "隱私",
    policyP: "我們不蒐集任何個人資料。完整說明在隱私權政策裡。",
    policyLink: "隱私權政策",

    note: "本頁解答說明 {appName} 目前版本的實際行為，僅用於提供使用協助。如本頁內容與隱私權政策在資料事項上不一致，以隱私權政策為準。"
  }
};
