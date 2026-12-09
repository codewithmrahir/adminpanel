/**
 * Client-side Anti-Inspect & DevTools Deterrence
 * Blocks context menu, selection, DevTools/view-source shortcuts, printing,
 * and detects active DevTools via debugger timing + console inspection traps.
 */
(function () {
  "use strict";

  var cfg = window.APP_CONFIG || {};
  if (cfg.blockInspect === false) return;

  var locked = false;

  function blockEvent(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
  }

  // 1. Block Right-Click Context Menu & Dragging
  document.addEventListener("contextmenu", blockEvent, true);
  document.addEventListener("dragstart", blockEvent, true);

  // 2. Block Text Selection & Copy/Cut (except internal Copy Download Link fallback)
  document.addEventListener(
    "selectstart",
    function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute("data-internal-copy") === "1") {
        return true;
      }
      return blockEvent(e);
    },
    true
  );

  document.addEventListener(
    "copy",
    function (e) {
      if (window.__allowInternalCopy) return true;
      return blockEvent(e);
    },
    true
  );

  document.addEventListener("cut", blockEvent, true);

  // 3. Block DevTools, View-Source, Save, and Print Shortcuts
  document.addEventListener(
    "keydown",
    function (e) {
      var key = (e.key || "").toLowerCase();
      var code = e.keyCode || e.which;
      var ctrlOrMeta = e.ctrlKey || e.metaKey;

      // F12
      if (code === 123 || key === "f12") {
        return blockEvent(e);
      }

      // Ctrl+Shift+I / J / C / K / E / M (and Cmd+Option+I / J / C on macOS)
      if (
        (e.ctrlKey && e.shiftKey && ["i", "j", "c", "k", "e", "m"].indexOf(key) !== -1) ||
        (e.metaKey && e.altKey && ["i", "j", "c", "u"].indexOf(key) !== -1)
      ) {
        return blockEvent(e);
      }

      // Ctrl/Cmd + U (View Source), S (Save), P (Print), C (Copy), A (Select All), X (Cut)
      if (ctrlOrMeta && !e.shiftKey && !e.altKey && ["u", "s", "p", "c", "a", "x"].indexOf(key) !== -1) {
        return blockEvent(e);
      }
    },
    true
  );

  // 4. Lockout Overlay when DevTools is actively detected
  function triggerLockout() {
    if (locked) return;
    locked = true;

    try {
      var main = document.querySelector("main");
      var header = document.querySelector("header");
      var footer = document.querySelector("footer");
      if (main) main.style.display = "none";
      if (header) header.style.display = "none";
      if (footer) footer.style.display = "none";
    } catch (err) {}

    if (document.getElementById("devtoolsLockScreen")) return;

    var overlay = document.createElement("div");
    overlay.id = "devtoolsLockScreen";
    overlay.className = "inspect-lock-overlay";
    overlay.innerHTML =
      '<div class="inspect-lock-card">' +
      '<div class="inspect-lock-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32">' +
      '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>' +
      '<path d="M7 11V7a5 5 0 0 1 10 0v4"/>' +
      "</svg>" +
      "</div>" +
      "<h2>Inspect &amp; Developer Tools Blocked</h2>" +
      "<p>Please close Developer Tools / Inspect mode and reload the page to continue.</p>" +
      '<button type="button" id="reloadAfterInspectBtn" class="inspect-reload-btn">Reload Portal</button>' +
      "</div>";

    var mountTarget = document.body || document.documentElement;
    mountTarget.appendChild(overlay);

    var btn = document.getElementById("reloadAfterInspectBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        window.location.reload();
      });
    }
  }

  // 5. Debugger Timing + Console Element Getter Trap
  function runDevToolsCheck() {
    if (locked) return;

    // A) Console getter trap (fires when DevTools Console renders the object)
    var probe = document.createElement("div");
    Object.defineProperty(probe, "id", {
      get: function () {
        triggerLockout();
        return "blocked";
      }
    });

    try {
      console.log("%c", probe);
      console.clear();
    } catch (e) {}

    // B) Debugger pause timing trap (fires when DevTools pauses on debugger)
    var start = performance.now();
    debugger;
    var elapsed = performance.now() - start;
    if (elapsed > 120) {
      triggerLockout();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      runDevToolsCheck();
      setInterval(runDevToolsCheck, 1200);
    });
  } else {
    runDevToolsCheck();
    setInterval(runDevToolsCheck, 1200);
  }
})();
