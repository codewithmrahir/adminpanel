/**
 * ============================================================================
 *  SMART PORTAL CONFIG — Naya version dalne ke liye sirf upar ka `RELEASE` block badlein!
 * ============================================================================
 *  Baaki poori website (Header, Hero, Buttons, Stats, QR Card, Marquee, Features,
 *  Mobile/TV Install Steps, Footer) apne aap update ho jayegi.
 * ============================================================================
 */
(function () {
  var RELEASE = {
    appName: "MiniTV Pro",                  // App ka poora naam
    appShortName: "MiniTV",                 // Short naam (Hero heading & Telegram banner ke liye)
    versionNumber: "4",                     // Major version number (e.g. "4" -> "5")
    versionFull: "v4.0",                    // Version tag (e.g. "v4.0" -> "v5.0")
    releaseDate: "08 Dec 2026",             // Release date
    apkFileSize: "15.14 MB",                // Nayi APK ka file size
    apkFileName: "Mini Tv_4.0.apk",         // downloads/ folder me rakhi APK file ka exact naam
    apkUrl: "",                             // Khali ("") chhodein = automatic "downloads/" + apkFileName; ya direct https:// CDN/R2 link dalein
    activeInstalls: "2,820+",               // Active installs count
    downloaderCode: "748291",               // Firestick / Android TV Downloader code
    telegramUrl: "https://t.me/gujaratimodder", // Apna Telegram channel link
    logoPath: "assets/logo.svg",            // Logo path (e.g. "assets/logo.png")
    packageId: "com.minitv.pro",            // Android package name
    blockInspect: true                      // Right-click / Inspect / DevTools block (true = ON, false = OFF)
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var vShort = "v" + RELEASE.versionNumber;
  var resolvedApkUrl =
    RELEASE.apkUrl && RELEASE.apkUrl.trim()
      ? RELEASE.apkUrl.trim()
      : encodeURI("downloads/" + RELEASE.apkFileName);

  window.APP_CONFIG = {
    blockInspect: RELEASE.blockInspect !== false,

    // 1. BRAND & HEADER
    brandName: RELEASE.appName,
    portalSubtitle: "OFFICIAL PORTAL • VERSION " + RELEASE.versionNumber,
    logoPath: RELEASE.logoPath,
    faviconPath: RELEASE.logoPath,
    liveStatusBadge: RELEASE.versionFull + " Live",

    // 2. HERO TITLE & DESCRIPTION
    eyebrowBadge: "OFFICIAL VERIFIED RELEASE • BUILD " + RELEASE.versionNumber,
    heroTitleWhite: "Premium",
    heroTitleGradient: RELEASE.appShortName + " APK",
    versionSubBadge:
      "OFFICIAL VERSION " + RELEASE.versionNumber + " • " + RELEASE.versionFull + " PRO",
    heroDescription:
      "Next-generation Live TV experience crafted for <strong>Android Smartphones, Android TV, Google TV &amp; Fire TV Stick</strong>. Instant zero-buffer channel switching, Modern Grid View, TV Remote controls, and 300% Smart Audio Boost.",

    // 3. APK DOWNLOAD & TELEGRAM LINKS
    versionShort: vShort,
    versionFull: RELEASE.versionFull,
    releaseDate: RELEASE.releaseDate,
    apkFileSize: RELEASE.apkFileSize,
    apkFileName: RELEASE.apkFileName,
    apkUrl: resolvedApkUrl,
    downloaderCode: RELEASE.downloaderCode,

    downloadButtonTitle: "Download " + RELEASE.appName + " " + vShort,
    downloadButtonSub:
      "Official APK • " + RELEASE.apkFileSize + " • Direct High-Speed",

    telegramUrl: RELEASE.telegramUrl,
    telegramButtonTitle: "Join Telegram",
    telegramButtonSub: "Official Updates & Support",

    // 4. COMPATIBILITY BADGES & COPY LINK
    compatibilityBadge: "Works on Android Mobile, Android TV & Firestick",
    mirrorBadge: "Direct Mirror (.apk)",
    copyLinkLabel: "Copy Download Link",

    // 5. HERO 4 STAT CARDS
    stats: [
      { value: "Version " + RELEASE.versionNumber, label: RELEASE.versionFull + " Pro Build" },
      { value: RELEASE.apkFileSize, label: "Full HD Package" },
      { value: "100% Safe", label: "Play Protect Clean" },
      { value: RELEASE.activeInstalls, label: "Active Installs" }
    ],

    // 6. RIGHT SHOWCASE & AUTO QR CODE CARD
    showcaseTopBadge: "V" + RELEASE.versionNumber + " PRO",
    showcaseLiveBadge: "UHD LIVE",
    showcaseTitle: RELEASE.appName,
    showcaseEdition: "Mobile + Android TV Universal Edition",
    qrHeading: "Scan with Phone Camera",
    qrDescription:
      "Scan this QR code from any smartphone to download " +
      RELEASE.appName +
      " " +
      vShort +
      " directly in one tap.",
    qrTargetUrl: "auto",
    safetyText: "Google Play Protect Verified & Ad-Free",
    safetyBadge: "VERIFIED SAFE",

    // 7. SCROLLING MARQUEE STRIP
    marqueeItems: [
      "300% VOLUME BOOST",
      "5 LUXURY APP THEMES",
      RELEASE.appName + " VERSION " + RELEASE.versionNumber,
      "ULTRA-FAST CHANNEL SWITCHING",
      "LIVE SPORTS & ENTERTAINMENT HD",
      "MODERN GRID VIEW"
    ],

    // 8. FEATURES ("WHY UPGRADE") SECTION
    featuresEyebrow: "POWER-PACKED UPGRADE",
    featuresTitle: "Why Upgrade to Version " + RELEASE.versionNumber + "?",
    featuresSubtitle:
      "Engineered from the ground up for instant playback, crystal-clear HD/FHD/4K streams, and effortless navigation across mobile and big-screen TVs.",
    features: [
      {
        icon: "zap",
        accent: "rose",
        title: "Instant Channel Switching",
        description:
          "Zero-buffer adaptive streaming engine switches live HD & 4K channels in milliseconds with ultra-low latency."
      },
      {
        icon: "volume",
        accent: "amber",
        title: "300% Smart Audio Boost",
        description:
          "Built-in hardware sound amplifier boosts quiet live broadcasts and sports commentary cleanly without distortion."
      },
      {
        icon: "palette",
        accent: "sky",
        title: "5 Luxury App Themes",
        description:
          "Switch between Obsidian Gold, Midnight Crimson, Sapphire, Emerald, and Classic Dark UI styles in one tap."
      },
      {
        icon: "tv",
        accent: "emerald",
        title: "TV Remote & D-Pad Ready",
        description:
          "100% optimized focus navigation for Android TV, Google TV, and Amazon Fire TV Stick remotes right out of the box."
      },
      {
        icon: "grid",
        accent: "purple",
        title: "Modern Grid & EPG Guide",
        description:
          "Browse live sports, movies, news, and entertainment with a fast modern grid, favorites list, and live schedule."
      },
      {
        icon: "shield",
        accent: "emerald",
        title: "Lightweight & Ad-Free",
        description:
          "Compact " +
          RELEASE.apkFileSize +
          " universal APK package signed cleanly with zero intrusive popups or background bloat."
      }
    ],

    // 9. INTERACTIVE INSTALLATION GUIDE
    installGuide: {
      mobileTabLabel: "Android Phone / Tablet",
      tvTabLabel: "Android TV / Fire TV Stick",
      mobileSteps: [
        {
          badge: "STEP 01",
          title: "Download APK " + vShort,
          description:
            "Tap the <strong>Download " +
            esc(RELEASE.appName) +
            " " +
            esc(vShort) +
            "</strong> button above. If your browser prompts for confirmation, tap <strong>Download anyway</strong>."
        },
        {
          badge: "STEP 02",
          title: "Open & Allow Install",
          description:
            "Tap <strong>Open</strong> once the download finishes (or locate <strong>" +
            esc(RELEASE.apkFileName) +
            "</strong> inside your Downloads folder) and tap <strong>Install</strong>."
        },
        {
          badge: "STEP 03",
          title: "Sign In & Watch Live",
          description:
            "Launch <strong>" +
            esc(RELEASE.appName) +
            "</strong>, enter your Name, User ID &amp; Password, and enjoy non-stop Live TV."
        }
      ],
      tvSteps: [
        {
          badge: "STEP 01",
          title: "Get Downloader App",
          description:
            "Open the Play Store or Amazon Appstore on your TV, install <strong>Downloader</strong>, and enable <strong>Install unknown apps</strong> in Settings."
        },
        {
          badge: "STEP 02",
          title: "Enter Direct Code or URL",
          description:
            "Open Downloader and enter code <strong>" +
            esc(RELEASE.downloaderCode) +
            "</strong> (or paste the direct APK link using the <strong>Copy Download Link</strong> button above)."
        },
        {
          badge: "STEP 03",
          title: "Install & Enjoy on TV",
          description:
            "Once the APK finishes downloading, press <strong>Install</strong> with your TV remote, open the app, sign in, and stream in UHD."
        }
      ]
    },

    // 10. BOTTOM TELEGRAM BANNER
    telegramBannerTitle: "Join Our Official " + RELEASE.appShortName + " Telegram Channel",
    telegramBannerText:
      "Get instant announcements, new APK updates, live event schedules, subscription access, and direct 24/7 support on Telegram.",
    telegramBannerButton: "Join Telegram Channel",

    // 11. FOOTER
    footerDisclaimer:
      "Official Distribution Portal • Universal ARM64 / ARMv7a Android APK",
    packageInfo: "Package: " + RELEASE.packageId + " • Android 6.0+",
    copyrightText: "© 2026 " + RELEASE.appName + ". All rights reserved."
  };
})();
