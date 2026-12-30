/* ==========================================================================
   Privacy policy wording — Read Along
   --------------------------------------------------------------------------
   事实数据（邮箱、日期、App 名、免费页数…）全部在 legal-config.js 顶部；
   这里只放各语言的「措辞」。

   规则：
   - 每种语言的 sections 数量、顺序必须一致（渲染器按顺序走）。
   - 小节里可用的占位符：
       {appName} {developer} {email} {minAge} {freePageCount} {bookCount} {minIOS}
   - 「免责声明」一节带 disclaimer: true，会被渲染成高亮警示卡。
   - 「这个 App 从不做什么」一节带 checklist: true，条目来自 practices。
   - 改了 App 行为，务必三种语言同一提交里一起改，别只改一种。
   ========================================================================== */

window.PRIVACY_TEXT = {

  /* ---------------------------------------------------------------- en --- */
  en: {
    title: "Privacy Policy",
    effective: "Effective",
    updated: "Updated",
    version: "Version",
    supportLink: "Support",
    webVersion: "Web version",
    langLabel: "Language",

    lede: "{appName} is a reading app for children and families. It collects no personal data: no account, no ads, no tracking, and nothing is uploaded to a server.",

    practices: {
      ads: "Advertising or ad SDKs",
      tracking: "Tracking, analytics or profiling",
      thirdParty: "Third-party SDKs or code",
      account: "Accounts, sign-in or profiles",
      upload: "Uploading reading data or device info",
      permissions: "Microphone, camera, photos or location"
    },

    sections: [
      {
        hero: true,
        h: "The short version",
        p: [
          "{appName} is a learn-to-read picture book app for children. The books, pictures and audio recordings are all built into the app, so reading works offline. There is no account, no advertising, no tracking and no analytics. What a child reads and taps stays on the device it happened on."
        ]
      },
      {
        h: "Information we collect",
        p: [
          "None. The app never asks for a name, email address, phone number, birthday or location, and there is no sign-in. We use no analytics or crash-reporting SDKs, and the app has no server of ours to send anything to.",
          "The only time we receive anything is if you choose to email us. Then we get your email address and whatever you write, and we use it only to answer you. We do not add you to any mailing list, and we delete the message once the matter is closed unless the law requires us to keep it."
        ]
      },
      {
        h: "What is saved on your device",
        p: [
          "The app keeps a small set of preferences in its own storage on this device: the learning direction you picked (learning English, simplified Chinese or traditional Chinese), the last page you reached in each book, and local app settings.",
          "It also stores the App Store receipt and purchase status locally so it knows whether the full version is unlocked. This information never leaves the device and is not sent to us. Deleting the app removes it; a purchase you paid for can later be restored through your Apple ID."
        ]
      },
      {
        h: "Audio and the system voice",
        p: [
          "Words and sentences are read aloud from audio recordings bundled with the books. A small number of items that have no recording fall back to the system voice provided by iOS. The app does not use the microphone, does not record your voice, and does not send the text being read to any server of ours. Apple's own terms and privacy policy apply to system services such as the iOS voice."
        ]
      },
      {
        h: "Purchases",
        p: [
          "The app is free to download, and the first {freePageCount} pages of every book are free to read. The remaining pages of all {bookCount} books unlock with a one-time purchase. All payments are handled by Apple through the App Store: we never see your name, card number or billing address. Apple only provides the app with the product and purchase information needed to confirm the purchase and the local price, so that it can unlock what you paid for.",
          "The purchase page can only be reached after passing a parents' gate — a short arithmetic question. Restoring a purchase uses the same Apple ID you bought with. Refunds, payment methods and purchase history are managed by Apple in your Apple ID; the developer cannot charge you or issue refunds directly."
        ]
      },
      {
        h: "Children's privacy",
        p: [
          "{appName} is designed for children and families. Because the app collects no personal information, there is nothing for a child to give away. The purchase page sits behind a parents' gate, and the reading screens contain no ads, no social features and no links to third-party websites or stores.",
          "We do not knowingly collect personal information from anyone, and certainly not from a child under {minAge}. If you believe a child has sent us personal information by email, write to {email} and we will delete it."
        ]
      },
      {
        h: "What this app never does",
        p: [
          "These are not promises about the future; they describe how the app is built today."
        ],
        checklist: true
      },
      {
        h: "Your rights",
        p: [
          "Privacy laws such as the GDPR in Europe and the United Kingdom, the CCPA/CPRA in California and the PIPL in China give you the right to access, correct, export or delete personal data a company holds about you, and to object to its sale or sharing. We hold no personal data about you or your child, and we do not sell or share any. If you have emailed us, you may ask us to delete that correspondence at any time. Purchase records are held by Apple and can be reviewed or deleted in your Apple ID settings."
        ]
      },
      {
        h: "Changes to this policy",
        p: [
          "If a change to the app affects privacy, we update this page and the date at the top. A change that would mean collecting something new is announced inside the app before it takes effect, and asks for your consent where the law requires it."
        ]
      },
      {
        h: "Contact",
        p: [
          "Questions about this policy, or a request about your data? Write to {email} — {developer} reads it. We reply in English and Chinese."
        ]
      },
      {
        h: "Disclaimer",
        disclaimer: true,
        p: [
          "This page describes how {appName} actually behaves. It is not legal advice, and it creates no obligation beyond what applicable law requires.",
          "{appName} is provided “as is”, without warranty of any kind, express or implied, including fitness for a particular purpose. The App Store, iOS, the system voice and other Apple services are run by Apple, not by us; how Apple handles data is covered by Apple's own privacy policy.",
          "To the extent permitted by law, the developer is not liable for indirect, incidental, special or consequential loss arising from use of, or inability to use, the app — including lost reading progress or device data. Reading progress is stored on the device only and may be lost if the app is deleted or the device is replaced. Nothing in this policy limits the rights you have under mandatory consumer protection law in your country or region.",
          "Translations are provided for convenience. If any language version differs, the English version prevails."
        ]
      }
    ]
  },

  /* ----------------------------------------------------------- zh-Hans --- */
  "zh-Hans": {
    title: "隐私政策",
    effective: "生效日期",
    updated: "更新日期",
    version: "版本",
    supportLink: "技术支持",
    webVersion: "网页版",
    langLabel: "语言",

    lede: "{appName} 是一款面向儿童与家庭的阅读 App。我们不收集任何个人数据：没有账号、没有广告、没有追踪，也不向服务器上传任何内容。",

    practices: {
      ads: "广告与广告 SDK",
      tracking: "追踪、统计与用户画像",
      thirdParty: "第三方 SDK 或代码",
      account: "账号、登录与个人资料",
      upload: "上传阅读记录或设备信息",
      permissions: "麦克风、相机、相册与定位权限"
    },

    sections: [
      {
        hero: true,
        h: "一句话版本",
        p: [
          "{appName} 是一款教孩子读绘本的 App。绘本、图片和录音全部内置在 App 里，不联网也能读。没有账号、没有广告、没有追踪，也没有统计分析。孩子读了什么、点了哪里，都只留在当时使用的那台设备上。"
        ]
      },
      {
        h: "我们收集哪些信息",
        p: [
          "不收集任何信息。App 不索取姓名、邮箱、电话、生日或位置，也没有登录。我们没有接入任何统计或崩溃上报 SDK，App 里也没有属于我们的服务器可以发送数据。",
          "唯一会收到信息的情况是你主动给我们发邮件：我们会收到你的邮箱地址和邮件里写的内容，只用于回复你。我们不会把你加入任何邮件列表；事情处理完后会删除邮件，法律要求留存的除外。"
        ]
      },
      {
        h: "设备上保存了什么",
        p: [
          "App 只在自己的本地存储里保存少量偏好设置：你选择的学习方向（学英语、学简体中文或学繁体中文）、每本书上次读到哪一页，以及 App 的本地设置。",
          "App 还会在本地保存 App Store 的购买凭据和购买状态，用来判断完整版是否已解锁。这些信息不会离开设备，也不会发送给我们。删除 App 就会清除这些记录；已经付费购买的权益之后可以通过 Apple ID 恢复。"
        ]
      },
      {
        h: "语音朗读与系统语音",
        p: [
          "单词和句子优先播放随书内置的录音；少数没有录音的词句会改用 iOS 提供的系统语音朗读。App 不使用麦克风，不录制你的声音，也不会把要朗读的文字发送到我们的任何服务器。iOS 语音等系统服务由 Apple 提供，适用 Apple 自己的条款与隐私政策。"
        ]
      },
      {
        h: "内购与付款",
        p: [
          "App 免费下载，每本书的前 {freePageCount} 页都可以免费阅读；全部 {bookCount} 本书的其余页面通过一次买断解锁。所有付款都由 Apple 通过 App Store 处理：我们看不到你的姓名、卡号或账单地址。Apple 只会向 App 提供确认购买和本地价格所需的产品与购买信息，以便解锁你已经付费的内容。",
          "进入购买页前必须先通过家长门——一道简单的算术题。恢复购买需要使用购买时所用的同一个 Apple ID。退款、付款方式和购买记录都在你的 Apple ID 中由 Apple 管理；开发者无法直接向你收款，也无法直接退款。"
        ]
      },
      {
        h: "儿童隐私",
        p: [
          "{appName} 面向儿童与家庭设计。因为 App 不收集任何个人信息，孩子也就没有什么可以泄露。购买页藏在家长门后面；阅读界面没有广告、没有社交功能，也没有指向第三方网站或商店的链接。",
          "我们不会有意收集任何人的个人信息，更不会收集 {minAge} 岁以下儿童的信息。如果你认为有孩子通过邮件把个人信息发给了我们，请写信到 {email}，我们会将其删除。"
        ]
      },
      {
        h: "这个 App 从不做什么",
        p: [
          "这不是对未来的承诺，而是 App 现在的实际做法。"
        ],
        checklist: true
      },
      {
        h: "你的权利",
        p: [
          "欧洲与英国的 GDPR、美国加州的 CCPA/CPRA、中国的《个人信息保护法》等法律赋予你查看、更正、导出、删除企业所持个人数据的权利，以及反对出售或共享个人信息的权利。我们不持有你或你孩子的任何个人数据，也不出售、不共享任何数据。如果你曾给我们发过邮件，可以随时要求我们删除往来邮件。购买记录由 Apple 持有，你可以在 Apple ID 设置中查看或删除。"
        ]
      },
      {
        h: "政策变更",
        p: [
          "如果 App 的改动影响到隐私，我们会更新这一页，并同步修改顶部的日期。如果某项改动意味着要开始收集新的信息，我们会在上线前先在 App 内说明；法律要求取得同意的，会先征得你的同意。"
        ]
      },
      {
        h: "联系我们",
        p: [
          "对本政策有疑问，或想就你的数据提出请求？请写信到 {email}，{developer} 会阅读并回复。中文、英文都可以。"
        ]
      },
      {
        h: "免责声明",
        disclaimer: true,
        p: [
          "本页说明 {appName} 的实际行为，不构成法律意见，也不在适用法律要求之外创设任何义务。",
          "{appName} 按「现状」提供，不附带任何明示或默示的保证，包括对特定用途适用性的保证。App Store、iOS、系统语音及其他 Apple 服务由 Apple 运营，不由我们运营；Apple 如何处理数据，适用 Apple 自己的隐私政策。",
          "在法律允许的范围内，开发者不对因使用或无法使用本 App 而产生的间接、附带、特殊或后果性损失承担责任，包括阅读进度或设备数据的丢失。阅读进度只保存在本机，删除 App 或更换设备后可能丢失。本政策不限制你依据所在国家或地区强制性消费者保护法律所享有的权利。",
          "本页提供多种语言版本以方便阅读；如各语言版本存在差异，以英文版本为准。"
        ]
      }
    ]
  },

  /* ----------------------------------------------------------- zh-Hant --- */
  "zh-Hant": {
    title: "隱私權政策",
    effective: "生效日期",
    updated: "更新日期",
    version: "版本",
    supportLink: "技術支援",
    webVersion: "網頁版",
    langLabel: "語言",

    lede: "{appName} 是一款面向兒童與家庭的閱讀 App。我們不蒐集任何個人資料：沒有帳號、沒有廣告、沒有追蹤，也不向伺服器上傳任何內容。",

    practices: {
      ads: "廣告與廣告 SDK",
      tracking: "追蹤、統計與使用者輪廓",
      thirdParty: "第三方 SDK 或程式碼",
      account: "帳號、登入與個人檔案",
      upload: "上傳閱讀紀錄或裝置資訊",
      permissions: "麥克風、相機、相簿與定位權限"
    },

    sections: [
      {
        hero: true,
        h: "一句話版本",
        p: [
          "{appName} 是一款教孩子讀繪本的 App。繪本、圖片和錄音全部內建在 App 裡，不連網也能讀。沒有帳號、沒有廣告、沒有追蹤，也沒有統計分析。孩子讀了什麼、點了哪裡，都只留在當時使用的那台裝置上。"
        ]
      },
      {
        h: "我們蒐集哪些資訊",
        p: [
          "不蒐集任何資訊。App 不索取姓名、電子郵件、電話、生日或位置，也沒有登入。我們沒有接入任何統計或當機回報 SDK，App 裡也沒有屬於我們的伺服器可以傳送資料。",
          "唯一會收到資訊的情況是你主動寄信給我們：我們會收到你的電子郵件地址和信裡寫的內容，只用於回覆你。我們不會把你加入任何郵件清單；事情處理完後會刪除信件，法律要求留存的除外。"
        ]
      },
      {
        h: "裝置上儲存了什麼",
        p: [
          "App 只在自己的本機儲存空間裡保存少量偏好設定：你選擇的學習方向（學英文、學簡體中文或學繁體中文）、每本書上次讀到哪一頁，以及 App 的本機設定。",
          "App 還會在本機保存 App Store 的購買憑證和購買狀態，用來判斷完整版是否已解鎖。這些資訊不會離開裝置，也不會傳送給我們。刪除 App 就會清除這些紀錄；已經付費購買的權益之後可以透過 Apple ID 回復。"
        ]
      },
      {
        h: "語音朗讀與系統語音",
        p: [
          "單詞和句子優先播放隨書內建的錄音；少數沒有錄音的詞句會改用 iOS 提供的系統語音朗讀。App 不使用麥克風，不錄製你的聲音，也不會把要朗讀的文字傳送到我們的任何伺服器。iOS 語音等系統服務由 Apple 提供，適用 Apple 自己的條款與隱私權政策。"
        ]
      },
      {
        h: "內購與付款",
        p: [
          "App 免費下載，每本書的前 {freePageCount} 頁都可以免費閱讀；全部 {bookCount} 本書的其餘頁面透過一次買斷解鎖。所有付款都由 Apple 透過 App Store 處理：我們看不到你的姓名、卡號或帳單地址。Apple 只會向 App 提供確認購買和本地價格所需的產品與購買資訊，以便解鎖你已經付費的內容。",
          "進入購買頁前必須先通過家長驗證——一道簡單的算術題。回復購買需要使用購買時所用的同一個 Apple ID。退款、付款方式和購買紀錄都在你的 Apple ID 中由 Apple 管理；開發者無法直接向你收款，也無法直接退款。"
        ]
      },
      {
        h: "兒童隱私",
        p: [
          "{appName} 面向兒童與家庭設計。因為 App 不蒐集任何個人資訊，孩子也就沒有什麼可以外流。購買頁藏在家長驗證後面；閱讀介面沒有廣告、沒有社交功能，也沒有指向第三方網站或商店的連結。",
          "我們不會有意蒐集任何人的個人資訊，更不會蒐集 {minAge} 歲以下兒童的資訊。如果你認為有孩子透過郵件把個人資訊寄給了我們，請寫信到 {email}，我們會將其刪除。"
        ]
      },
      {
        h: "這個 App 從不做什麼",
        p: [
          "這不是對未來的承諾，而是 App 現在的實際做法。"
        ],
        checklist: true
      },
      {
        h: "你的權利",
        p: [
          "歐洲與英國的 GDPR、美國加州的 CCPA/CPRA、中國的《個人資訊保護法》等法律賦予你查看、更正、匯出、刪除企業所持個人資料的權利，以及反對出售或共享個人資訊的權利。我們不持有你或你孩子的任何個人資料，也不出售、不共享任何資料。如果你曾寄信給我們，可以隨時要求我們刪除往來郵件。購買紀錄由 Apple 持有，你可以在 Apple ID 設定中查看或刪除。"
        ]
      },
      {
        h: "政策變更",
        p: [
          "如果 App 的改動影響到隱私，我們會更新這一頁，並同步修改頂部的日期。如果某項改動意味著要開始蒐集新的資訊，我們會在上線前先在 App 內說明；法律要求取得同意的，會先徵得你的同意。"
        ]
      },
      {
        h: "聯絡我們",
        p: [
          "對本政策有疑問，或想就你的資料提出請求？請寫信到 {email}，{developer} 會閱讀並回覆。中文、英文都可以。"
        ]
      },
      {
        h: "免責聲明",
        disclaimer: true,
        p: [
          "本頁說明 {appName} 的實際行為，不構成法律意見，也不在適用法律要求之外創設任何義務。",
          "{appName} 按「現狀」提供，不附帶任何明示或默示的保證，包括對特定用途適用性的保證。App Store、iOS、系統語音及其他 Apple 服務由 Apple 營運，不由我們營運；Apple 如何處理資料，適用 Apple 自己的隱私權政策。",
          "在法律允許的範圍內，開發者不對因使用或無法使用本 App 而產生的間接、附帶、特殊或後果性損失承擔責任，包括閱讀進度或裝置資料的遺失。閱讀進度只保存在本機，刪除 App 或更換裝置後可能遺失。本政策不限制你依據所在國家或地區強制性消費者保護法律所享有的權利。",
          "本頁提供多種語言版本以方便閱讀；如各語言版本存在差異，以英文版本為準。"
        ]
      }
    ]
  }
};
