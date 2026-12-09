(function () {
  "use strict";

  var cfg = window.APP_CONFIG || {};
  var toastTimer = null;

  var FEATURE_ICONS = {
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><rect x="2" y="4" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>'
  };

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = val;
  }

  function setHTML(id, val) {
    var el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.innerHTML = val;
  }

  function resolveAbsoluteUrl(rawUrl) {
    if (!rawUrl || rawUrl === "#") return window.location.href;
    if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
    try {
      return new URL(rawUrl, window.location.href).href;
    } catch (e) {
      return rawUrl;
    }
  }

  function showToast(message) {
    var toast = document.getElementById("toastNotification");
    var toastText = document.getElementById("toastMessage");
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  function hydratePage() {
    if (cfg.brandName) {
      document.title = cfg.brandName + " APK — Official Download Portal";
    }

    var favicon = document.getElementById("faviconLink");
    if (favicon && cfg.faviconPath) favicon.href = cfg.faviconPath;

    var headerLogo = document.getElementById("headerLogo");
    var showcaseLogo = document.getElementById("showcaseLogo");
    if (headerLogo && cfg.logoPath) headerLogo.src = cfg.logoPath;
    if (showcaseLogo && cfg.logoPath) showcaseLogo.src = cfg.logoPath;

    setText("brandName", cfg.brandName);
    setText("portalSubtitle", cfg.portalSubtitle);
    setText("liveStatusBadge", cfg.liveStatusBadge);
    setText("headerVersionShort", cfg.versionShort);

    setText("eyebrowBadge", cfg.eyebrowBadge);
    setText("heroTitleWhite", cfg.heroTitleWhite);
    setText("heroTitleGradient", cfg.heroTitleGradient);
    setText("versionSubBadge", cfg.versionSubBadge);
    setHTML("heroDescription", cfg.heroDescription);

    setText("downloadButtonTitle", cfg.downloadButtonTitle);
    setText("downloadButtonSub", cfg.downloadButtonSub);
    setText("telegramButtonTitle", cfg.telegramButtonTitle);
    setText("telegramButtonSub", cfg.telegramButtonSub);
    setText("compatibilityBadge", cfg.compatibilityBadge);
    setText("mirrorBadge", cfg.mirrorBadge);
    setText("copyLinkLabel", cfg.copyLinkLabel);

    setText("showcaseTopBadge", cfg.showcaseTopBadge);
    setText("showcaseLiveBadge", cfg.showcaseLiveBadge);
    setText("showcaseTitle", cfg.showcaseTitle);
    setText("showcaseEdition", cfg.showcaseEdition);
    setText("qrHeading", cfg.qrHeading);
    setText("qrDescription", cfg.qrDescription);
    setText("qrReleaseDate", cfg.releaseDate);
    setText("safetyText", cfg.safetyText);
    setText("safetyBadge", cfg.safetyBadge);

    setText("featuresEyebrow", cfg.featuresEyebrow);
    setText("featuresTitle", cfg.featuresTitle);
    setText("featuresSubtitle", cfg.featuresSubtitle);

    if (cfg.installGuide) {
      setText("mobileTabLabel", cfg.installGuide.mobileTabLabel);
      setText("tvTabLabel", cfg.installGuide.tvTabLabel);
    }

    setText("telegramBannerTitle", cfg.telegramBannerTitle);
    setText("telegramBannerText", cfg.telegramBannerText);
    setText("telegramBannerButtonText", cfg.telegramBannerButton);

    setText("footerDisclaimer", cfg.footerDisclaimer);
    setText("packageInfo", cfg.packageInfo);
    setText("copyrightText", cfg.copyrightText);

    // Wire download & Telegram links
    var downloadLinks = document.querySelectorAll(".js-download-trigger");
    downloadLinks.forEach(function (anchor) {
      anchor.setAttribute("href", cfg.apkUrl || "#");
      if (cfg.apkFileName) anchor.setAttribute("download", cfg.apkFileName);
    });

    ["headerTelegramBtn", "heroTelegramBtn", "telegramBannerBtn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && cfg.telegramUrl) el.href = cfg.telegramUrl;
    });

    renderStats();
    renderMarquee();
    renderFeatures();
    renderInstallSteps("mobile");
    renderQRCode();
  }

  function renderStats() {
    var grid = document.getElementById("statsGrid");
    if (!grid || !Array.isArray(cfg.stats)) return;
    grid.innerHTML = "";
    cfg.stats.forEach(function (stat) {
      var card = document.createElement("div");
      card.className = "stat-card";

      var val = document.createElement("span");
      val.className = "stat-value";
      val.textContent = stat.value;

      var lbl = document.createElement("span");
      lbl.className = "stat-label";
      lbl.textContent = stat.label;

      card.appendChild(val);
      card.appendChild(lbl);
      grid.appendChild(card);
    });
  }

  function renderMarquee() {
    var track = document.getElementById("marqueeTrack");
    if (!track || !Array.isArray(cfg.marqueeItems) || cfg.marqueeItems.length === 0) return;
    track.innerHTML = "";

    // Two identical groups allow seamless -50% CSS marquee looping
    for (var copy = 0; copy < 2; copy++) {
      var group = document.createElement("div");
      group.className = "marquee-group";
      if (copy === 1) group.setAttribute("aria-hidden", "true");

      cfg.marqueeItems.forEach(function (itemText) {
        var item = document.createElement("span");
        item.className = "marquee-item";

        var dot = document.createElement("span");
        dot.className = "marquee-dot";

        var label = document.createElement("span");
        label.textContent = itemText;

        item.appendChild(dot);
        item.appendChild(label);
        group.appendChild(item);
      });

      track.appendChild(group);
    }
  }

  function renderFeatures() {
    var grid = document.getElementById("featuresGrid");
    if (!grid || !Array.isArray(cfg.features)) return;
    grid.innerHTML = "";

    cfg.features.forEach(function (feat) {
      var card = document.createElement("article");
      card.className = "feature-card";

      var iconWrap = document.createElement("div");
      iconWrap.className = "feature-icon icon-" + (feat.accent || "rose");
      iconWrap.innerHTML = FEATURE_ICONS[feat.icon] || FEATURE_ICONS.zap;

      var title = document.createElement("h3");
      title.className = "feature-title";
      title.textContent = feat.title;

      var desc = document.createElement("p");
      desc.className = "feature-desc";
      desc.textContent = feat.description;

      card.appendChild(iconWrap);
      card.appendChild(title);
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  function renderInstallSteps(device) {
    var grid = document.getElementById("stepsGrid");
    if (!grid || !cfg.installGuide) return;
    var steps = device === "tv" ? cfg.installGuide.tvSteps : cfg.installGuide.mobileSteps;
    if (!Array.isArray(steps)) return;

    grid.innerHTML = "";
    grid.setAttribute("aria-labelledby", device === "tv" ? "tabTv" : "tabMobile");

    steps.forEach(function (step, index) {
      var card = document.createElement("article");
      card.className = "step-card";
      card.style.animationDelay = index * 50 + "ms";

      var badge = document.createElement("span");
      badge.className = "step-badge";
      badge.textContent = step.badge;

      var title = document.createElement("h3");
      title.className = "step-title";
      title.textContent = step.title;

      var desc = document.createElement("p");
      desc.className = "step-desc";
      desc.innerHTML = step.description;

      card.appendChild(badge);
      card.appendChild(title);
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  function renderQRCode() {
    var container = document.getElementById("qrCodeContainer");
    if (!container || !window.SimpleQRCode) return;

    var targetUrl =
      cfg.qrTargetUrl && cfg.qrTargetUrl !== "auto"
        ? cfg.qrTargetUrl
        : resolveAbsoluteUrl(cfg.apkUrl);

    container.innerHTML = window.SimpleQRCode.toSVG(targetUrl);
    container.setAttribute("aria-label", "QR code to download " + (cfg.apkFileName || "APK"));
  }

  function bindTabs() {
    var tabs = document.querySelectorAll(".install-tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var device = tab.getAttribute("data-device");
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderInstallSteps(device);
      });

      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          var next = tab.id === "tabMobile" ? document.getElementById("tabTv") : document.getElementById("tabMobile");
          if (next) {
            next.focus();
            next.click();
          }
        }
      });
    });
  }

  function copyDownloadUrl() {
    var fullUrl = resolveAbsoluteUrl(cfg.apkUrl);
    var copyBtn = document.getElementById("copyLinkBtn");
    var copyLabel = document.getElementById("copyLinkLabel");

    function markCopied() {
      if (copyBtn) copyBtn.classList.add("is-copied");
      if (copyLabel) copyLabel.textContent = "Link Copied!";
      showToast("Download link copied: " + fullUrl);
      setTimeout(function () {
        if (copyBtn) copyBtn.classList.remove("is-copied");
        if (copyLabel) copyLabel.textContent = cfg.copyLinkLabel || "Copy Download Link";
      }, 2400);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullUrl).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      var temp = document.createElement("textarea");
      temp.value = fullUrl;
      temp.setAttribute("readonly", "");
      temp.setAttribute("data-internal-copy", "1");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      window.__allowInternalCopy = true;
      try {
        document.execCommand("copy");
        markCopied();
      } catch (e) {
        showToast("Copy failed — URL: " + fullUrl);
      } finally {
        window.__allowInternalCopy = false;
      }
      document.body.removeChild(temp);
    }
  }

  function bindDownloadButtons() {
    var triggers = document.querySelectorAll(".js-download-trigger");
    triggers.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        var url = cfg.apkUrl || "";
        if (!url || url === "#") {
          e.preventDefault();
          showToast("Setup needed: Set your apkUrl inside config.js");
          return;
        }

        // For relative local APK paths served over HTTP(S), verify existence before navigating
        var isRelative = !/^https?:\/\//i.test(url);
        if (isRelative && /^https?:$/i.test(window.location.protocol)) {
          e.preventDefault();
          fetch(url, { method: "HEAD" })
            .then(function (res) {
              if (res.ok) {
                showToast("Starting download: " + (cfg.apkFileName || "APK"));
                var hidden = document.createElement("a");
                hidden.href = url;
                if (cfg.apkFileName) hidden.download = cfg.apkFileName;
                document.body.appendChild(hidden);
                hidden.click();
                document.body.removeChild(hidden);
              } else {
                showToast("Add your .apk file to '" + url + "' or update apkUrl in config.js");
              }
            })
            .catch(function () {
              showToast("Starting download...");
              window.location.href = url;
            });
        } else {
          showToast("Starting download: " + (cfg.apkFileName || "APK"));
        }
      });
    });
  }

  function init() {
    hydratePage();
    bindTabs();
    bindDownloadButtons();

    var copyBtn = document.getElementById("copyLinkBtn");
    var footerCopyBtn = document.getElementById("footerCopyBtn");
    if (copyBtn) copyBtn.addEventListener("click", copyDownloadUrl);
    if (footerCopyBtn) footerCopyBtn.addEventListener("click", copyDownloadUrl);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
