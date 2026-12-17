/* ==========================================================================
   legal.js —— 两个页面共用的一点点胶水
   --------------------------------------------------------------------------
   只做四件事，不碰正文：
     1. 把正文里的 {{字段}} 换成 config.js 里的值
     2. App 内隐藏页面自己的标题（导航栏已经有）
     3. 页脚填年份和邮箱
     4. 日期显示成「2026 年 11 月 19 日」

   正文是直接写在 HTML 里的，所以不加载 JS 也能读到内容；
   这个文件挂掉最多是占位符没替换，不会白屏。
   ========================================================================== */

(function () {
  "use strict";

  var INFO = window.LEGAL || {};

  function value(key) {
    var v = INFO[key];
    return v === undefined || v === null || v === "" ? null : String(v);
  }

  /// 把一段文本里的 {{key}} 全换掉；查不到的字段原样留着，方便一眼发现写错。
  function fill(text) {
    return String(text).replace(/\{\{(\w+)\}\}/g, function (whole, key) {
      var v = value(key);
      return v === null ? whole : v;
    });
  }

  /// 只动文本节点，不碰标签结构，避免把 CSS 里的 {} 当占位符。
  function fillTree(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    var pending = [];
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf("{{") !== -1) pending.push(node);
    }
    pending.forEach(function (n) {
      n.nodeValue = fill(n.nodeValue);
    });

    // 链接地址里也可能有占位符（{{privacyFile}} 之类），文本节点覆盖不到
    var linked = root.querySelectorAll("[href],[src]");
    for (var i = 0; i < linked.length; i++) {
      ["href", "src"].forEach(function (attr) {
        var v = linked[i].getAttribute(attr);
        if (v && v.indexOf("{{") !== -1) linked[i].setAttribute(attr, fill(v));
      });
    }
  }

  /// "2026-11-19" → "2026 年 11 月 19 日"
  function dateText(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!m) return iso || "";
    return m[1] + " 年 " + Number(m[2]) + " 月 " + Number(m[3]) + " 日";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function mount() {
    // App 里由 WKWebView 在页面加载前注入 window.__inApp
    if (window.__inApp) document.documentElement.classList.add("inapp");

    var appName = value("appName") || "本 App";
    document.title = document.title.replace(/\{\{appName\}\}/g, appName);

    fillTree(document.body);

    /* 页脚：© 年份 + 邮箱 + 可选链接 */
    var foot = document.getElementById("footer");
    if (foot) {
      foot.textContent = "";
      foot.appendChild(el("span", null, "© " + new Date().getFullYear() + " " + appName));

      var email = value("contactEmail");
      if (email) {
        foot.appendChild(el("span", "dot", "·"));
        var a = el("a", null, email);
        a.href = "mailto:" + email;
        foot.appendChild(a);
      }

      var site = value("siteURL");
      if (site) {
        foot.appendChild(el("span", "dot", "·"));
        var s = el("a", null, "在线版本");
        s.href = site;
        s.rel = "noopener";
        foot.appendChild(s);
      }

      // 上架前留空，填了才出现；App 内点击会交给系统跳到 App Store
      var store = value("appStoreURL");
      if (store) {
        foot.appendChild(el("span", "dot", "·"));
        var st = el("a", null, "App Store");
        st.href = store;
        st.rel = "noopener";
        foot.appendChild(st);
      }
    }

    /* 日期占位：正文里写 data-date="updatedDate" 的元素自动填成中文日期 */
    var dated = document.querySelectorAll("[data-date]");
    for (var i = 0; i < dated.length; i++) {
      dated[i].textContent = dateText(value(dated[i].getAttribute("data-date")));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
