/* Remedial UOG 2019 — branded password-reset landing.
   The reset email link opens this page directly (custom action URL:
   https://bereket-gif.github.io/RedUOG/ + mode=resetPassword&oobCode=…).
   Verify the code, set a new 6-number password here, then go straight
   to Sign in. The long one-time code is cleaned out of the address bar
   (kept in history state, so a refresh in this tab still works).
   Also handles ?auth=signin / ?auth=forgot by opening that tab signed out. */
(function () {
  var SITE = "https://bereket-gif.github.io/RedUOG/";
  var params;
  try { params = new URLSearchParams(window.location.search); } catch (e) { return; }

  var authTab = params.get("auth");
  if ((authTab === "signin" || authTab === "forgot") && params.get("mode") !== "resetPassword") {
    try {
      localStorage.removeItem("study-app-token");
      localStorage.removeItem("study-app-firebase-session");
      localStorage.setItem("reduog-auth-mode-v1", authTab);
    } catch (e) {}
    try { history.replaceState(null, "", window.location.pathname); } catch (e) {}
    return;
  }

  var oobCode = params.get("oobCode") || params.get("r") || "";
  if (!oobCode && params.get("reset") && params.get("reset").length > 8) oobCode = params.get("reset");
  var apiKey = params.get("apiKey") || "AIzaSyDznyeIrFs5gqvtOx8uDR0qQBKJjhkUdgo";
  if (!oobCode && params.has("reset")) {
    try {
      var saved = history.state && history.state.reduogReset;
      if (saved) { oobCode = saved.code || ""; apiKey = saved.apiKey || apiKey; }
    } catch (e) {}
  }
  if (params.get("mode") !== "resetPassword" && !oobCode) return;
  if (!oobCode) return;

  var continueUrl = params.get("continueUrl") || "";
  var signinUrl = /^https:\/\/bereket-gif\.github\.io\/RedUOG\//.test(continueUrl) ? continueUrl : SITE + "?auth=signin";
  if (signinUrl.indexOf("auth=signin") === -1) signinUrl += (signinUrl.indexOf("?") === -1 ? "?" : "&") + "auth=signin";
  var forgotUrl = SITE + "?auth=forgot";

  /* Clean, easy address bar: …/RedUOG/?reset  (code stays in history state) */
  try {
    history.replaceState(
      { reduogReset: { code: oobCode, apiKey: apiKey } },
      "",
      window.location.pathname + "?reset"
    );
  } catch (e) {}
  document.title = "Set a new password · Remedial UOG 2019";

  var css = [
    "#reduog-reset{position:fixed;inset:0;z-index:9999;overflow-y:auto;background:#EDF2EE;color:#1C2B23;",
    "font-family:Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}",
    "#reduog-reset *{box-sizing:border-box}",
    "#reduog-reset .band{background:#0B4A35;color:#fff;padding:calc(22px + env(safe-area-inset-top,0px)) 20px 64px}",
    "#reduog-reset .band-in{max-width:560px;margin:0 auto}",
    "#reduog-reset .brand{display:flex;align-items:center;gap:12px}",
    "#reduog-reset .logo{width:52px;height:52px;flex:0 0 52px;border-radius:16px;background:#E8A33D;",
    "display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,.25)}",
    "#reduog-reset .brand-name{font-size:22px;font-weight:900;line-height:1.15}",
    "#reduog-reset .brand-name b{color:#F2C063}",
    "#reduog-reset .brand-sub{font-size:13.5px;font-weight:700;color:#BFE3D2;margin-top:2px}",
    "#reduog-reset .wrap{max-width:560px;margin:-44px auto 0;padding:0 16px calc(40px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}",
    "#reduog-reset .card{background:#fff;border-radius:28px;padding:26px 22px 24px;",
    "box-shadow:0 18px 44px rgba(11,74,53,.18);border:1px solid #DFE8E1}",
    "#reduog-reset .steps{display:flex;align-items:center;gap:6px;margin:0 0 22px}",
    "#reduog-reset .step{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:900;color:#8AA396;white-space:nowrap}",
    "#reduog-reset .step .dot{width:26px;height:26px;flex:0 0 26px;border-radius:50%;background:#EDF2EE;color:#8AA396;",
    "display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900}",
    "#reduog-reset .step.done{color:#0E5A41}",
    "#reduog-reset .step.done .dot{background:#0E5A41;color:#fff}",
    "#reduog-reset .step.now{color:#1C2B23}",
    "#reduog-reset .step.now .dot{background:#E8A33D;color:#1C1503;box-shadow:0 0 0 4px #FBEED3}",
    "#reduog-reset .step-line{flex:1;height:3px;border-radius:3px;background:#DFE8E1;min-width:10px}",
    "#reduog-reset .step-line.done{background:#0E5A41}",
    "#reduog-reset h1{font-size:29px;line-height:1.18;font-weight:900;margin:0 0 8px;letter-spacing:-.01em}",
    "#reduog-reset p{font-size:16px;line-height:1.55;color:#5F7268;margin:0 0 14px}",
    "#reduog-reset .email-chip{display:flex;align-items:center;gap:9px;background:#E9F2EC;border:1px solid #CFE4D6;",
    "border-radius:14px;padding:11px 14px;font-weight:900;color:#0B4A35;font-size:15px;word-break:break-all;margin:0 0 6px}",
    "#reduog-reset .field-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:20px 0 8px}",
    "#reduog-reset label{font-weight:900;font-size:15.5px}",
    "#reduog-reset .show-btn{border:0;background:none;font-family:inherit;font-weight:900;font-size:14px;",
    "color:#0E5A41;cursor:pointer;padding:6px 4px;min-height:36px;text-decoration:underline;text-underline-offset:3px}",
    "#reduog-reset .pin{display:flex;gap:8px}",
    "#reduog-reset .pin input{flex:1;min-width:0;width:100%;height:60px;text-align:center;font-family:inherit;",
    "font-size:26px;font-weight:900;color:#1C2B23;background:#F7F8F5;border:2px solid #DFE8E1;border-radius:16px;padding:0}",
    "#reduog-reset .pin input:focus{outline:none;border-color:#0E5A41;background:#fff;box-shadow:0 0 0 4px #BFE3D2}",
    "#reduog-reset .pin.good input{border-color:#2E9E63;background:#F0FAF3}",
    "#reduog-reset .pin.bad input{border-color:#E0655F;background:#FDF1F0}",
    "#reduog-reset .hint{font-size:14px;font-weight:700;line-height:1.45;margin:10px 0 0;color:#5F7268}",
    "#reduog-reset .hint.good{color:#177245}",
    "#reduog-reset .hint.bad{color:#B3261E}",
    "#reduog-reset .hint.warn{color:#8A5A00}",
    "#reduog-reset .btn{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;border:0;",
    "border-radius:18px;background:#0E5A41;color:#fff;padding:17px 16px;font-size:17.5px;font-weight:900;",
    "font-family:inherit;cursor:pointer;margin-top:24px;text-align:center;text-decoration:none;min-height:58px;",
    "box-shadow:0 10px 22px rgba(14,90,65,.28)}",
    "#reduog-reset .btn:active{transform:translateY(1px)}",
    "#reduog-reset .btn:disabled{opacity:.45;cursor:default;box-shadow:none;transform:none}",
    "#reduog-reset .btn.ghost{background:#fff;color:#0E5A41;border:2px solid #CFE4D6;box-shadow:none;margin-top:12px}",
    "#reduog-reset .msg{border-radius:16px;padding:14px 16px;font-weight:800;line-height:1.5;margin-top:18px;font-size:15px}",
    "#reduog-reset .msg.err{background:#FDE8E8;color:#7F1D1D}",
    "#reduog-reset .note{display:flex;gap:9px;align-items:flex-start;margin-top:20px;font-size:13.5px;",
    "font-weight:700;line-height:1.5;color:#8AA396}",
    "#reduog-reset .note svg{flex:0 0 17px;margin-top:1px}",
    "#reduog-reset .foot{text-align:center;font-size:13px;font-weight:800;color:#8AA396;margin:20px 8px 0;line-height:1.5}",
    "#reduog-reset .center{text-align:center;padding:14px 0 4px}",
    "#reduog-reset .big-icon{width:84px;height:84px;margin:0 auto 18px;border-radius:50%;",
    "display:flex;align-items:center;justify-content:center}",
    "#reduog-reset .big-icon.ok{background:#E5F6EE;color:#177245}",
    "#reduog-reset .big-icon.bad{background:#FDE8E8;color:#B3261E}",
    "#reduog-reset .big-icon.wait{background:#E9F2EC;color:#0E5A41}",
    "#reduog-reset .spin{width:40px;height:40px;border-radius:50%;border:5px solid #BFE3D2;",
    "border-top-color:#0E5A41;animation:reduog-spin .8s linear infinite}",
    "@keyframes reduog-spin{to{transform:rotate(360deg)}}",
    "#reduog-reset .pop{animation:reduog-pop .45s cubic-bezier(.2,1.6,.4,1)}",
    "@keyframes reduog-pop{from{transform:scale(.5);opacity:0}to{transform:scale(1);opacity:1}}",
    "@media (max-width:520px){#reduog-reset .step:not(.now) .step-label{display:none}}",
    "@media (max-width:380px){#reduog-reset .card{padding:22px 16px 20px}",
    "#reduog-reset .pin{gap:6px}#reduog-reset .pin input{height:54px;font-size:23px;border-radius:13px}",
    "#reduog-reset h1{font-size:26px}#reduog-reset .step{font-size:11.5px}}",
    "@media (prefers-reduced-motion:reduce){#reduog-reset .spin{animation-duration:2.4s}",
    "#reduog-reset .pop{animation:none}#reduog-reset .btn:active{transform:none}}"
  ].join("");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var capSvg =
    '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M12 4 2.5 8.6 12 13.2l7.6-3.7V15h2V8.6L12 4Z" fill="#0B4A35"/>' +
    '<path d="M6 11.4v3.9c0 1.7 2.7 3.2 6 3.2s6-1.5 6-3.2v-3.9l-6 2.9-6-2.9Z" fill="#0B4A35"/></svg>';
  var lockSvg =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5" fill="#8AA396"/>' +
    '<path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="#8AA396" stroke-width="2.4" fill="none"/></svg>';
  var mailSvg =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex:0 0 19px">' +
    '<rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="#0E5A41"/>' +
    '<path d="m4.5 7.5 7.5 5.6 7.5-5.6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  var checkSvg =
    '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="m4.5 12.5 5 5 10-11" stroke="currentColor" stroke-width="3.2" ' +
    'stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var alertSvg =
    '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M12 4 2.8 20h18.4L12 4Z" fill="currentColor" opacity=".18"/>' +
    '<path d="M12 9.5V15" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '<circle cx="12" cy="17.6" r="1.7" fill="currentColor"/></svg>';

  function steps(now) {
    var labels = ["Link opened", "New password", "Sign in"];
    var html = '<div class="steps" aria-label="Progress">';
    for (var i = 0; i < 3; i++) {
      var n = i + 1;
      var cls = n < now ? "done" : n === now ? "now" : "";
      var mark = n < now ? "✓" : String(n);
      if (i > 0) html += '<span class="step-line' + (n <= now ? " done" : "") + '"></span>';
      html += '<span class="step ' + cls + '"><span class="dot">' + mark + '</span><span class="step-label">' + labels[i] + "</span></span>";
    }
    return html + "</div>";
  }

  var root = document.createElement("div");
  root.id = "reduog-reset";
  root.setAttribute("role", "main");
  root.innerHTML =
    '<div class="band"><div class="band-in"><div class="brand">' +
    '<span class="logo" aria-hidden="true">' + capSvg + "</span>" +
    '<span><span class="brand-name">Remedial UOG <b>2019</b></span>' +
    '<span class="brand-sub" style="display:block">University of Gondar remedial study</span></span>' +
    "</div></div></div>" +
    '<div class="wrap"><div class="card" id="reduog-reset-card"></div>' +
    '<p class="foot">Remedial UOG 2019 · Library · Lessons · Exams · Buro AI tutor</p></div>';
  document.body.appendChild(root);
  var card = root.querySelector("#reduog-reset-card");

  function esc(t) {
    return String(t).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function goSignin() { window.location.replace(signinUrl); }
  function goForgot() { window.location.replace(forgotUrl); }

  function showChecking() {
    card.innerHTML =
      steps(2) +
      '<div class="center"><div class="big-icon wait"><span class="spin" aria-hidden="true"></span></div>' +
      "<h1>Checking your link…</h1>" +
      "<p>One moment — we are making sure this reset link is still good.</p></div>";
  }
  function showInvalid() {
    card.innerHTML =
      steps(2) +
      '<div class="center"><div class="big-icon bad">' + alertSvg + "</div>" +
      "<h1>This link is not valid anymore</h1>" +
      "<p>Reset links work only once and they expire after a while. " +
      "Ask for a fresh link with your Gmail and use the newest email.</p></div>" +
      '<button type="button" class="btn" id="reduog-reset-again">Request a new link</button>' +
      '<button type="button" class="btn ghost" id="reduog-reset-go">Go to Sign in</button>';
    card.querySelector("#reduog-reset-again").addEventListener("click", goForgot);
    card.querySelector("#reduog-reset-go").addEventListener("click", goSignin);
  }
  function showNetworkError() {
    card.innerHTML =
      steps(2) +
      '<div class="center"><div class="big-icon bad">' + alertSvg + "</div>" +
      "<h1>We could not check your link</h1>" +
      "<p>Your connection may have dropped. Check it, then try again — " +
      "your link is still in this tab.</p></div>" +
      '<button type="button" class="btn" id="reduog-reset-retry">Try again</button>' +
      '<button type="button" class="btn ghost" id="reduog-reset-go">Go to Sign in</button>';
    card.querySelector("#reduog-reset-retry").addEventListener("click", verify);
    card.querySelector("#reduog-reset-go").addEventListener("click", goSignin);
  }

  function callReset(payload) {
    return fetch(
      "https://identitytoolkit.googleapis.com/v1/accounts:resetPassword?key=" + encodeURIComponent(apiKey),
      { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) }
    ).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, data: data };
      });
    });
  }

  function pinRow(name, label) {
    var inputs = "";
    for (var i = 0; i < 6; i++) {
      inputs +=
        '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="1" ' +
        'autocomplete="off" aria-label="' + label + ", number " + (i + 1) + ' of 6">';
    }
    return '<div class="pin" id="reduog-pin-' + name + '">' + inputs + "</div>";
  }

  function wirePin(container, onChange) {
    var boxes = Array.prototype.slice.call(container.querySelectorAll("input"));
    boxes.forEach(function (box, i) {
      box.addEventListener("input", function () {
        box.value = box.value.replace(/\D/g, "").slice(-1);
        if (box.value && i < 5) boxes[i + 1].focus();
        onChange();
      });
      box.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !box.value && i > 0) {
          boxes[i - 1].focus();
          boxes[i - 1].value = "";
          onChange();
          e.preventDefault();
        } else if (e.key === "ArrowLeft" && i > 0) boxes[i - 1].focus();
        else if (e.key === "ArrowRight" && i < 5) boxes[i + 1].focus();
      });
      box.addEventListener("paste", function (e) {
        e.preventDefault();
        var text = "";
        try { text = (e.clipboardData || window.clipboardData).getData("text"); } catch (err) {}
        var digits = String(text || "").replace(/\D/g, "").slice(0, 6);
        digits.split("").forEach(function (d, j) { if (boxes[j]) boxes[j].value = d; });
        var next = Math.min(digits.length, 5);
        boxes[next].focus();
        onChange();
      });
      box.addEventListener("focus", function () { box.select(); });
    });
    return {
      value: function () { return boxes.map(function (b) { return b.value; }).join(""); },
      focus: function () { boxes[0].focus(); },
      setType: function (t) { boxes.forEach(function (b) { b.type = t; }); }
    };
  }

  function showForm(email) {
    card.innerHTML =
      steps(2) +
      "<h1>Set a new password</h1>" +
      "<p>Almost done. Choose a new password of exactly <b>6 numbers</b> for this account:</p>" +
      '<div class="email-chip">' + mailSvg + "<span>" + esc(email) + "</span></div>" +
      '<div class="field-head"><label id="reduog-label-new">New password</label>' +
      '<button type="button" class="show-btn" id="reduog-show" aria-pressed="false">Show numbers</button></div>' +
      pinRow("new", "New password") +
      '<p class="hint" id="reduog-hint-new">6 numbers only — like a PIN you will remember.</p>' +
      '<div class="field-head"><label id="reduog-label-confirm">Write it again</label></div>' +
      pinRow("confirm", "Confirm new password") +
      '<p class="hint" id="reduog-hint-confirm" aria-live="polite"></p>' +
      '<div id="reduog-reset-msg"></div>' +
      '<button type="button" class="btn" id="reduog-reset-save" disabled>Save new password</button>' +
      '<div class="note">' + lockSvg +
      "<span>Only you can use this link, and it works once. " +
      "After saving, we take you straight to Sign in.</span></div>";

    var newPinEl = card.querySelector("#reduog-pin-new");
    var confirmPinEl = card.querySelector("#reduog-pin-confirm");
    var hintNew = card.querySelector("#reduog-hint-new");
    var hintConfirm = card.querySelector("#reduog-hint-confirm");
    var msg = card.querySelector("#reduog-reset-msg");
    var save = card.querySelector("#reduog-reset-save");
    var showBtn = card.querySelector("#reduog-show");
    var shown = false;

    function refresh() {
      var a = newPin.value();
      var b = confirmPin.value();
      var easy = /^(123456|654321|111111|000000|123123|112233)$/.test(a) ||
        (/^(\d)\1{5}$/.test(a));
      if (a.length === 6 && easy) {
        hintNew.textContent = "That one is too easy to guess — choose numbers only you know.";
        hintNew.className = "hint warn";
      } else {
        hintNew.textContent = a.length === 6
          ? "Good — now write the same 6 numbers below."
          : "6 numbers only — like a PIN you will remember. (" + a.length + "/6)";
        hintNew.className = "hint";
      }
      newPinEl.className = "pin" + (a.length === 6 ? " good" : "");
      if (b.length === 0) {
        hintConfirm.textContent = "";
        hintConfirm.className = "hint";
        confirmPinEl.className = "pin";
      } else if (a.length === 6 && b === a) {
        hintConfirm.textContent = "✓ Passwords match.";
        hintConfirm.className = "hint good";
        confirmPinEl.className = "pin good";
      } else if (b.length === 6) {
        hintConfirm.textContent = "These do not match yet — check both rows.";
        hintConfirm.className = "hint bad";
        confirmPinEl.className = "pin bad";
      } else {
        hintConfirm.textContent = "(" + b.length + "/6)";
        hintConfirm.className = "hint";
        confirmPinEl.className = "pin";
      }
      save.disabled = !(a.length === 6 && b === a);
    }

    var newPin = wirePin(newPinEl, refresh);
    var confirmPin = wirePin(confirmPinEl, refresh);
    refresh();
    newPin.focus();

    showBtn.addEventListener("click", function () {
      shown = !shown;
      newPin.setType(shown ? "text" : "password");
      confirmPin.setType(shown ? "text" : "password");
      showBtn.textContent = shown ? "Hide numbers" : "Show numbers";
      showBtn.setAttribute("aria-pressed", shown ? "true" : "false");
    });

    save.addEventListener("click", function () {
      var pw = newPin.value();
      if (!/^\d{6}$/.test(pw) || confirmPin.value() !== pw) { refresh(); return; }
      msg.innerHTML = "";
      save.disabled = true;
      save.textContent = "Saving…";
      callReset({ oobCode: oobCode, newPassword: pw }).then(function (r) {
        if (!r.ok) {
          save.disabled = false;
          save.textContent = "Save new password";
          var code = (r.data && r.data.error && r.data.error.message) || "";
          if (/OOB_CODE|EXPIRED/.test(code)) { showInvalid(); return; }
          msg.innerHTML =
            '<div class="msg err" role="alert">Your password was not changed. ' +
            "Check your connection and tap Save again.</div>";
          return;
        }
        try {
          localStorage.removeItem("study-app-token");
          localStorage.removeItem("study-app-firebase-session");
          localStorage.setItem("reduog-auth-mode-v1", "signin");
        } catch (e) {}
        var left = 3;
        card.innerHTML =
          steps(3) +
          '<div class="center"><div class="big-icon ok pop">' + checkSvg + "</div>" +
          "<h1>Password changed</h1>" +
          "<p>Your new password is saved for <b>" + esc(email) + "</b>. " +
          'Taking you to Sign in in <b id="reduog-count">3</b>… ' +
          "sign in with your Gmail and your new 6 numbers.</p></div>" +
          '<button type="button" class="btn" id="reduog-reset-go">Go to Sign in now</button>';
        card.querySelector("#reduog-reset-go").addEventListener("click", goSignin);
        var timer = setInterval(function () {
          left -= 1;
          var el = card.querySelector("#reduog-count");
          if (el) el.textContent = String(Math.max(left, 0));
          if (left <= 0) { clearInterval(timer); goSignin(); }
        }, 1000);
      }).catch(function () {
        save.disabled = false;
        save.textContent = "Save new password";
        msg.innerHTML =
          '<div class="msg err" role="alert">Could not reach the service. ' +
          "Check your connection and tap Save again — your link is still good.</div>";
      });
    });
  }

  function verify() {
    showChecking();
    callReset({ oobCode: oobCode }).then(function (r) {
      if (!r.ok || !r.data.email) { showInvalid(); return; }
      showForm(r.data.email);
    }).catch(showNetworkError);
  }
  verify();
})();
;
// Remedial UOG 2019 — public (GitHub Pages) backend shim.
// The app UI is the same as the Muse version; its server actions are
// answered here in the browser. Sign-up/sign-in go through Firebase Auth
// (study-app-a9146) and EVERYTHING (profile, progress, weak spots, Buro
// chats, notes, mock exams, admin registry/files/overrides) syncs
// permanently to Firestore under each account — see the cloud sync
// module below. Every sign-up/sign-in also mirrors the account to
// reduogRegistry/{uid}; the admin panel lists EVERY signed-up account
// from Firestore (users/* + reduogRegistry/*), never only the accounts
// created in this browser. That cross-account read needs the Firestore
// rules that let admin@gmail.com read users/reduogRegistry (owner step
// in the Firebase console); until they are published the admin panel
// shows this device's accounts plus a banner saying so, and no data is
// cleared. localStorage stays as the on-device copy. Buro is fully
// online: every reply is generated live by a free public AI endpoint
// from the browser (no key needed), with online research for study
// questions — there is no local/canned tutor.
(function () {
  var DB_KEY = "reduog-db-v1";
  var ADMIN_EMAIL = "admin@gmail.com";
  // Permanent auto-unlock for this one Gmail only: every subject and
  // unit in the account's own stream is unlocked on sign-up and on
  // every existing-account sign-in/reopen/sync. It never adds the
  // other stream, and no stale lock state can turn it back off.
  var AUTO_UNLOCK_EMAIL = "kefyalewworeta01@gmail.com";
  var AUTO_UNLOCK_AT = 4102444800000; // 2100-01-01: permanent stamp
  function isAutoUnlockEmail(email) {
    return String(email || "").trim().toLowerCase() === AUTO_UNLOCK_EMAIL;
  }
  function applyAutoUnlock(a) {
    if (a && isAutoUnlockEmail(a.email)) {
      a.unlockAll = true;
      a.unlockAllAt = Math.max(a.unlockAllAt || 0, AUTO_UNLOCK_AT);
    }
    return a;
  }
  function effectiveUnlockAll(a) {
    return !!a && (isAutoUnlockEmail(a.email) || !!a.unlockAll);
  }
  function normalizeAutoUnlockDb(db) {
    if (!db) return db;
    (db.accounts || []).forEach(applyAutoUnlock);
    var ov = db.adminOverrides && db.adminOverrides[AUTO_UNLOCK_EMAIL];
    if (ov) {
      ov.unlockAll = true;
      ov.unlockAllAt = Math.max(ov.unlockAllAt || 0, AUTO_UNLOCK_AT);
    }
    return db;
  }
  var ADMIN_SALT = "rUOG2019-admin-salt-v1";
  var ADMIN_HASH = "343413e16ee8afa776a5b9b057237ad21344155677bfbdf01333a6a87c4cd084";
  var BLOCKED = "Your account has been blocked. Please contact the Remedial UOG 2019 team.";
  var TTL = 7 * 24 * 3600 * 1000;
  var realFetch = window.fetch.bind(window);

  var lastDbRaw = null;
  function load() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      var db = JSON.parse(raw || "null");
      if (db && db.accounts) { lastDbRaw = raw; return normalizeAutoUnlockDb(db); }
    } catch (e) {}
    return { accounts: [], sessions: {}, files: [], nextFileId: 1, announcements: [] };
  }
  function save(db) {
    try {
      // Never clear saved accounts: refuse to overwrite a stored db that
      // has accounts (or unreadable saved data) with an empty one.
      if (!db.accounts || db.accounts.length === 0) {
        var raw0 = localStorage.getItem(DB_KEY);
        if (raw0 && raw0.length > 2) {
          var prev = null;
          try { prev = JSON.parse(raw0); } catch (e) {}
          if (!prev || (prev.accounts && prev.accounts.length > 0)) return;
        }
      }
      var currentRaw = localStorage.getItem(DB_KEY);
      // Another window (admin or student, same browser) saved while
      // this copy was being changed: merge that exact fresh state in
      // first — newest wins per account, lists unioned, session
      // tombstones respected — so no window ever overwrites another
      // window's lock/unlock, progress, profile or AD-seen change.
      if (currentRaw && lastDbRaw && currentRaw !== lastDbRaw) {
        try {
          var fresh = JSON.parse(currentRaw);
          if (fresh && fresh.accounts) mergeDbInto(db, fresh);
        } catch (e) {}
      }
      pruneSessionTombstones(db);
      normalizeAutoUnlockDb(db);
      var raw = JSON.stringify(db);
      if (raw === currentRaw) { lastDbRaw = raw; return; }
      localStorage.setItem(DB_KEY, raw);
      lastDbRaw = raw;
      // Instant same-browser sync: every other window/tab refreshes
      // from the shared copy at once (BroadcastChannel + storage).
      broadcastLive("db", { hash: hashStr(raw) });
    } catch (e) {}
  }
  function killSession(db, token) {
    if (!token) return;
    if (!db.sessionDeleted) db.sessionDeleted = {};
    db.sessionDeleted[hashStr(String(token))] = Date.now();
    if (db.sessions) delete db.sessions[token];
  }
  function killSessionsFor(db, email, exceptToken) {
    email = String(email || "").toLowerCase();
    Object.keys(db.sessions || {}).forEach(function (t) {
      if (db.sessions[t].email === email && t !== exceptToken) killSession(db, t);
    });
  }
  function pruneSessionTombstones(db) {
    if (!db.sessionDeleted) return;
    var cutoff = Date.now() - TTL;
    Object.keys(db.sessionDeleted).forEach(function (k) {
      if ((db.sessionDeleted[k] || 0) < cutoff) delete db.sessionDeleted[k];
    });
  }
  function hex(buf) {
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }
  async function sha256(text) {
    if (crypto && crypto.subtle) {
      return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
    }
    var h = 0; for (var i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
    return "fallback" + h;
  }
  function rand(n) {
    var a = new Uint8Array(n); crypto.getRandomValues(a); return hex(a.buffer);
  }
  function now() { return new Date().toISOString(); }
  function find(db, email) {
    email = String(email || "").trim().toLowerCase();
    return db.accounts.find(function (a) { return a.email === email; }) || null;
  }
  // Stream comes automatically from the sign-up data: sign-up saves it
  // in the registration (kyc.stream) and the profile, and both sync to
  // Firebase. Login silently uses that stream and opens the Library at
  // once with exactly the student's own subjects — it never blocks or
  // errors on stream confirmation. An old/missing on-device stream is
  // repaired silently in the background from Firebase (account doc,
  // registry mirror, admin override) and the screen refreshes in place.
  function validStream(v) { return v === "natural" || v === "social" ? v : ""; }
  function confirmedStream(a) { return a ? validStream(a.kyc && a.kyc.stream) : ""; }
  function effectiveStream(a) {
    return confirmedStream(a) || validStream(a && a.profile && a.profile.stream) || "natural";
  }
  function accountOut(a) { return { email: a.email, provider: a.provider, role: a.role, blocked: !!a.blocked, unlockAll: effectiveUnlockAll(a),
    stream: effectiveStream(a), streamConfirmed: true }; }
  function log(a, type, detail, subject, correct, durationSecs) {
    a.activity.unshift({ type: type, detail: detail || "", subject: subject || "", correct: correct == null ? null : !!correct, durationSecs: durationSecs == null ? null : durationSecs, createdAt: now() });
    a.activity = a.activity.slice(0, 300);
    a.syncUpdatedAt = Date.now();
  }
  function defaultProfile(a) {
    return {
      name: (a.kyc && a.kyc.fullName) || a.email.split("@")[0] || "Student",
      stream: effectiveStream(a), examYear: "2019", studyTime: "20:00",
      morningReminder: true, sessionReminder: true, streakReminder: true,
      language: "en", theme: "light", scheduleSubjects: [], scheduleDays: [],
      scheduleEndTime: "", sessionMins: 120, scheduleTheme: "green", schedulePinnedUnit: "",
      textSize: "normal", dailyGoal: 20
    };
  }
  function newAccount(email, provider, role) {
    return { email: email, provider: provider, role: role || "student", blocked: false,
      unlockAll: isAutoUnlockEmail(email), unlockAllAt: isAutoUnlockEmail(email) ? AUTO_UNLOCK_AT : 0, createdAt: now(),
      salt: "", hash: "", kyc: null, profile: null, attempts: [], sessions: [], units: [], activity: [],
      syncUpdatedAt: 0, profileUpdatedAt: 0, passwordUpdatedAt: 0,
      lastSeenAt: 0, onlineUntil: 0, announcementSeen: {} };
  }
  function ensureProfile(a) {
    if (!a.profile && a.role !== "admin") a.profile = defaultProfile(a);
    if (a.profile) {
      // Profile carries the sign-up stream; a stale/conflicting value
      // is repaired from registration. Only a truly missing stream
      // falls back to the previous Natural default until the silent
      // background repair restores the exact stream from Firebase.
      var cs = confirmedStream(a);
      if (cs) a.profile.stream = cs;
      else if (!validStream(a.profile.stream)) a.profile.stream = "natural";
    }
  }
  function startSession(db, a) {
    var token = rand(32);
    db.sessions[token] = { email: a.email, exp: Date.now() + TTL };
    return token;
  }
  function requireAccount(db, token) {
    var s = token && db.sessions[token];
    if (token && db.sessionDeleted && db.sessionDeleted[hashStr(String(token))]) s = null;
    if (!s || s.exp < Date.now()) { if (s) killSession(db, token); throw new Error("Please sign in again."); }
    var a = find(db, s.email);
    if (!a) throw new Error("Please sign in again.");
    if (a.blocked && a.role !== "admin") throw new Error(BLOCKED);
    return a;
  }
  function requireAdmin(db, token) {
    var a = requireAccount(db, token);
    if (a.role !== "admin" || a.email !== ADMIN_EMAIL) throw new Error("Admin access only.");
    return a;
  }
  async function setPassword(a, password) {
    a.salt = rand(16); a.hash = await sha256(a.salt + ":" + password); a.provider = "local";
  }
  function saveRegistration(a, args) {
    var digits = String(args.phone || "").replace(/[\s()-]/g, "");
    if (!/^\+?\d{9,15}$/.test(digits)) throw new Error("Enter a valid phone number, e.g. 0911 234 567.");
    var old = a.kyc;
    var stream = validStream(old && old.stream) || validStream(args.stream);
    if (!stream) throw new Error("Choose your stream — Natural Science or Social Science.");
    a.kyc = {
      fullName: [args.firstName, args.secondName, args.lastName].join(" ").trim(),
      phone: args.phone, school: (old && old.school) || "",
      stream: stream, gender: (old && old.gender) || args.gender,
      examYear: (old && old.examYear) || "2019", region: (old && old.region) || "", verified: true
    };
    ensureProfile(a);
    if (a.profile) { a.profile.name = a.kyc.fullName; a.profile.stream = a.kyc.stream; }
    a.profileUpdatedAt = Date.now(); a.syncUpdatedAt = Date.now();
  }
  // Admin read-only views of a student's saved notes / Buro chats.
  // Capped, plain-text copies only — admin can view, never edit, and
  // these never travel back into the student's own notes/chats docs.
  function adminNotesOut(notes) {
    return (Array.isArray(notes) ? notes : [])
      .filter(function (n) { return n && typeof n === "object" && !n.deletedAt; })
      .slice(0, 100).map(function (n) {
      if (!n || typeof n !== "object") return null;
      return { id: n.id, title: String(n.title || ""), body: String(n.body || n.text || ""),
        subject: n.subject || "", folder: n.folder || "", pinned: !!n.pinned,
        color: n.color || "", createdAt: n.createdAt || "", updatedAt: n.updatedAt || "" };
    }).filter(Boolean);
  }
  function adminChatsOut(chats) {
    return (Array.isArray(chats) ? chats : []).slice(0, 30).map(function (ch) {
      if (!ch || typeof ch !== "object") return null;
      return { id: ch.id, title: String(ch.title || ""), subject: ch.subject || "",
        unitTitle: ch.unitTitle || "", createdAt: ch.createdAt || "", updatedAt: ch.updatedAt || "",
        messages: (Array.isArray(ch.messages) ? ch.messages : []).slice(-100).map(function (m) {
          return { role: m && m.role === "user" ? "user" : "assistant",
            content: String((m && m.content) || "") };
        }) };
    }).filter(Boolean);
  }
  function mergeSnapExtras(email, snap) {
    if (!snap) return;
    var hasMock = snap.mockHistory && snap.mockHistory.length;
    var hasNotes = snap.notes && snap.notes.length;
    var hasChats = snap.chats && snap.chats.length;
    if (!hasMock && !hasNotes && !hasChats) return;
    var extras = readExtras(email), changed = false;
    if (hasMock) {
      var mh = unionBy(extras.mockHistory, snap.mockHistory, function (x) {
        return x.id || [x.subjectId, x.year, x.finishedAt].join("|");
      }, 50);
      if (JSON.stringify(mh) !== JSON.stringify(extras.mockHistory)) {
        extras.mockHistory = mh; changed = true;
      }
    }
    if (hasNotes) {
      var mn = mergeById(extras.notes, snap.notes, null, 200);
      if (JSON.stringify(mn) !== JSON.stringify(extras.notes)) {
        extras.notes = mn; changed = true;
      }
    }
    if (hasChats) {
      var mc = mergeById(extras.chats, snap.chats, null, 60);
      if (JSON.stringify(mc) !== JSON.stringify(extras.chats)) {
        extras.chats = mc; changed = true;
      }
    }
    if (changed) writeExtras(email, extras);
  }
  function userOut(a) {
    ensureProfile(a);
    var mh = lsJSON("reduog-mock-history-v1:" + a.email, []);
    return { email: a.email, provider: a.provider, role: a.role, blocked: !!a.blocked, unlockAll: effectiveUnlockAll(a), createdAt: a.createdAt,
      stream: confirmedStream(a), streamConfirmed: !!confirmedStream(a),
      kyc: a.kyc, profile: a.profile, attempts: a.attempts.slice(0, 500), units: a.units,
      sessions: a.sessions, activity: a.activity.slice(0, 100),
      lastSeenAt: a.lastSeenAt || 0, onlineUntil: a.onlineUntil || 0,
      syncUpdatedAt: a.syncUpdatedAt || 0,
      announcementSeen: clone(a.announcementSeen || {}),
      uidKnown: !!a.uid,
      mockHistory: Array.isArray(mh) ? mh.slice(0, 50) : [],
      notes: adminNotesOut(lsJSON("study-notes-" + a.email, [])),
      chats: adminChatsOut(lsJSON("reduog-buro-chats-v1:" + a.email, [])) };
  }


  // ---- Permanent cloud sync (Firebase Firestore, study-app-a9146) ----
  // Everything a student does is saved under their own Firebase account
  // (users/{uid}/sync/*): profile/KYC/schedule/settings, lesson progress
  // and unit locks, attempts (weak spots), study sessions, activity,
  // Buro chat history, notes, mock exam history + in-progress exam.
  // On sign-in (any phone/browser) cloud and local are merged — newer
  // wins per part, lists are unioned, nothing local is ever lost — then
  // changes keep syncing (debounced). Offline: local storage stays the
  // fallback and sync resumes when the network returns.
  // Admin: signing in as admin also signs into Firebase as
  // admin@gmail.com. That Firebase account is created on the first
  // admin sign-in, only after the local admin password check passes,
  // so no console user-creation step is needed; if it already exists
  // with a different password the owner resets it in the console.
  // The admin registry (every student account/progress/
  // activity the admin has seen), library files, blocks, edits,
  // password resets and deletes are stored permanently under the admin
  // account and merged back on any device. Students also mirror a
  // registry copy to reduogRegistry/{uid} and read only their own admin
  // override (reduogAdmin/overrides/{email}) plus public file metadata; those two paths activate as soon as the Firestore
  // rules allow them (they are silently skipped while rules deny them),
  // which is what lets admin see brand-new students from other phones
  // and lets blocks/resets reach the student's own phone.
  var FB_API_KEY = "AIzaSyDznyeIrFs5gqvtOx8uDR0qQBKJjhkUdgo";
  var FB_PROJECT = "study-app-a9146";
  var FB_SESSION_KEY = "study-app-firebase-session";
  var ADMIN_FB_KEY = "reduog-admin-firebase-session";
  var SYNC_META_PREFIX = "reduog-sync-meta-v1:";
  var syncState = {};      // email -> {pulling:Promise, pulledAt:ms, pushedHash:""}
  var pushTimers = {};
  var adminSync = { pulledAt: 0, pulling: null, pushedHash: "" };
  var overrideGeneration = 0;
  // Last known admin-cloud state, for the admin banner + diagnostics.
  var cloudStatus = { adminAuth: null, adminAuthError: "", registryReadable: null,
    usersReadable: null, ownDocReadable: null, liveReadable: null, lastError: "",
    failSince: 0, studentsFromCloud: 0, lastAdminPullAt: 0, lastOkAt: 0 };
  try { window.__reduogCloud = cloudStatus; } catch (e) {}
  // Cloud governor: the free Firestore quota is shared by every
  // student + the admin panel, so polling must never burn it and a
  // failure must never turn into a retry storm (that is what killed
  // the live connection and raised the old "could not reach admin
  // cloud" banner). One success clears the gate; quota (429) pauses
  // polling minutes at a time, network/server failures seconds at a
  // time, both doubling. Cached/on-device data keeps showing the
  // whole time, and coming back online, refocusing the app or
  // tapping the live chip probes again instantly.
  var cloudGate = { pausedUntil: 0, failStreak: 0, quotaStreak: 0, lastFailAt: 0 };
  try { window.__reduogCloudGate = cloudGate; } catch (e) {}
  function cloudPaused() { return Date.now() < cloudGate.pausedUntil; }
  function cloudProbeNow() { cloudGate.pausedUntil = 0; }
  function cloudRetryDelay(base) {
    return Math.max(base || 30000, cloudGate.pausedUntil - Date.now() + 1000);
  }
  function noteCloudOk() {
    cloudStatus.lastOkAt = Date.now();
    cloudGate.failStreak = 0;
    cloudGate.quotaStreak = 0;
    cloudGate.pausedUntil = 0;
  }
  function noteCloudFail(kind) {
    // One outage fails several parallel reads at once; count it
    // once, so a single flaky moment pauses seconds, not a minute.
    if (Date.now() - cloudGate.lastFailAt < 1500) return;
    cloudGate.lastFailAt = Date.now();
    var delay;
    if (kind === "quota") {
      cloudStatus.lastError = "quota";
      delay = Math.min(120000 * Math.pow(2, cloudGate.quotaStreak), 1800000);
      cloudGate.quotaStreak++;
    } else {
      if (kind === "network" && cloudStatus.lastError !== "quota") {
        cloudStatus.lastError = "network";
      }
      delay = Math.min(5000 * Math.pow(2, cloudGate.failStreak), 60000);
      cloudGate.failStreak++;
    }
    delay = Math.round(delay * (0.85 + Math.random() * 0.3));
    cloudGate.pausedUntil = Math.max(cloudGate.pausedUntil, Date.now() + delay);
  }
  function noteFsStatus(status) {
    if (status >= 200 && status < 300 || status === 404) noteCloudOk();
    else if (status === 429) noteCloudFail("quota");
    else if (status >= 500) noteCloudFail("server");
    // 401/403: server reached, access refused for that one path —
    // neither proof the cloud is live nor a reason to pause it.
  }
  // Refresh the visible screen in place (same tab/view) once background
  // data arrives — cloud merge or study/mock parts. Local data is shown
  // immediately; exact merged data replaces it without a loading page.
  try {
    window.__reduogRefreshData = function () {
      try {
        var qc = window.__reduogQueryClient;
        if (qc && qc.invalidateQueries) qc.invalidateQueries();
      } catch (e) {}
    };
  } catch (e) {}
  function refreshUi() {
    // Invalidate the query cache DIRECTLY: core replaces
    // window.__reduogRefreshData with a re-render-only counter (for
    // study/mock parts landing), so calling that alone re-renders the
    // OLD cached state — a live Unlock all / Lock back updated the
    // saved account but the open screen kept showing the opposite
    // lock state until a reload. Refetching getState/admin lists from
    // the on-device copy makes the screen match the saved state at
    // once: locked is locked, unlocked is unlocked, never mixed.
    try {
      var qc = window.__reduogQueryClient;
      if (qc && qc.invalidateQueries) {
        var r = qc.invalidateQueries();
        if (r && r.catch) r.catch(function () {});
      }
    } catch (e) {}
    try { if (window.__reduogRefreshData) window.__reduogRefreshData(); } catch (e) {}
  }
  // ---- Live sync: every window, every browser, every moment ----
  // Same browser: BroadcastChannel + storage events refresh every
  // other window instantly when the shared DB or a student's extras
  // (notes/chats/mock) change — admin panel and student account side
  // by side, each with its own per-window session (see head script).
  // Different browsers/APK: the leader window for each account runs
  // a 2-second live check against Firebase (student: lock/AD/files +
  // own admin override + own sync index; admin: changed student
  // registry entries + presence + other-admin state) and broadcasts
  // the merged result to its sibling windows. One leader per account
  // per browser keeps the checks cheap; pushes debounce at 600ms
  // (student) / 300ms (admin) so a change is in Firebase in about a
  // second and on every other screen within about two.
  var liveTabId = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  var liveChannel = null;
  var liveRefreshTimer = null;
  function broadcastLive(kind, detail) {
    var msg = { kind: kind, tab: liveTabId, at: Date.now(), detail: detail || {} };
    try { if (liveChannel) liveChannel.postMessage(msg); } catch (e) {}
    try { localStorage.setItem("reduog-live-ping-v1", JSON.stringify(msg)); } catch (e) {}
  }
  function broadcastExtras(key, value) {
    try {
      window.dispatchEvent(new CustomEvent("reduog-live-extras",
        { detail: { key: key, newValue: value == null ? null : String(value) } }));
    } catch (e) {}
    broadcastLive("extras", { key: key });
  }
  function refreshUiSoon() {
    if (liveRefreshTimer) return;
    liveRefreshTimer = setTimeout(function () {
      liveRefreshTimer = null;
      refreshUi();
      try { updateAdminCloudBanner(); } catch (e) {}
    }, 60);
  }
  function handleLiveMessage(msg) {
    try {
      if (!msg || msg.tab === liveTabId) return;
      if (msg.kind !== "db" && msg.kind !== "extras") return;
      // The shared copy already holds the exact new state; refetch
      // this window's screens from it in place — no reload, and this
      // window's own account/session is never touched.
      var email = currentSessionEmail();
      if (email && email !== ADMIN_EMAIL) {
        var a = find(load(), email);
        if (a) { try { window.__reduogUnlockAll = effectiveUnlockAll(a); } catch (e) {} }
        checkLocalAnnouncements(email).catch(function () {});
      }
      refreshUiSoon();
      try { apkForceEvaluate(); } catch (e) {}
    } catch (e) {}
  }
  try {
    if (typeof BroadcastChannel !== "undefined") {
      liveChannel = new BroadcastChannel("reduog-live-v1");
      liveChannel.onmessage = function (ev) { handleLiveMessage(ev.data); };
    }
  } catch (e) {}
  try {
    window.addEventListener("storage", function (ev) {
      try {
        if (!ev.key) { refreshUiSoon(); return; }
        if (ev.key === "reduog-live-ping-v1") {
          handleLiveMessage(JSON.parse(ev.newValue || "null"));
        } else if (ev.key === DB_KEY ||
            ev.key.indexOf("reduog-buro-chats-v1:") === 0 ||
            ev.key.indexOf("study-notes-") === 0 ||
            ev.key.indexOf("reduog-mock-history-v1:") === 0 ||
            ev.key.indexOf("reduog-mock-progress-v1:") === 0 ||
            ev.key.indexOf("reduog-exams-ui-v1:") === 0) {
          handleLiveMessage({ kind: ev.key === DB_KEY ? "db" : "extras", tab: "storage" });
        }
      } catch (e) {}
    });
  } catch (e) {}
  // One live-check leader per account per browser: sibling windows
  // receive the leader's merged result by broadcast instead of each
  // polling Firebase. The lease is short, so closing/hiding the
  // leader hands over within seconds.
  function liveLeader(email) {
    email = String(email || "").toLowerCase();
    if (!email) return false;
    var key = "reduog-live-leader-v1:" + email;
    try {
      var cur = JSON.parse(localStorage.getItem(key) || "null");
      var now = Date.now();
      if (cur && cur.tab !== liveTabId && cur.exp > now) return false;
      localStorage.setItem(key, JSON.stringify({ tab: liveTabId, exp: now + 3500 }));
      var check = JSON.parse(localStorage.getItem(key) || "null");
      return !!(check && check.tab === liveTabId);
    } catch (e) { return true; }
  }
  function releaseLiveLeader(email) {
    email = String(email || "").toLowerCase();
    if (!email) return;
    var key = "reduog-live-leader-v1:" + email;
    try {
      var cur = JSON.parse(localStorage.getItem(key) || "null");
      if (cur && cur.tab === liveTabId) localStorage.removeItem(key);
    } catch (e) {}
  }
  // Run cloud work after the current action has saved + returned, so
  // sign-in / first paint never wait on Firebase or Firestore.
  function background(fn) {
    setTimeout(function () { Promise.resolve().then(fn).catch(function () {}); }, 0);
  }
  // Cloud sync after sign-in / refresh waits for a quiet moment so it
  // never blocks the sign-in tap, the first library paint, or typing:
  // Firebase/Firestore merge + push still run automatically, just after
  // the real screen is already showing (and refresh it in place).
  function backgroundIdle(fn) {
    setTimeout(function () {
      var idle = window.requestIdleCallback || function (cb) { return setTimeout(cb, 300); };
      idle(function () { Promise.resolve().then(fn).catch(function () {}); }, { timeout: 2000 });
    }, 800);
  }
  async function studentCloudAfterLogin(email, password, create) {
    var sess = await withTimeout(fbEnsure(email, password, create, false), 9000);
    if (sess) {
      await withTimeout(ensureStudentSync(load(), email, true), 25000);
      var afterPull = find(load(), email);
      if (afterPull && afterPull.role !== "admin" && !confirmedStream(afterPull)) {
        await withTimeout(fetchConfirmedStream(email), 25000);
      }
      await withTimeout(studentPush(email), 12000);
      presenceHeartbeat(email, true).catch(function () {});
      checkAnnouncements(email, true).catch(function () {});
    } else {
      // Offline / unreachable at login: queue it — the online, launch
      // and visibility handlers pull + push automatically later.
      markPendingSync(email);
    }
    refreshUi();
  }
  async function adminCloudAfterLogin(password) {
    // Background only (panel already open): never abandon a slow
    // Firebase sign-in/pull on a timeout race — that left this
    // window marked "not connected" while the session actually
    // landed seconds later, with no retry until a manual refresh.
    // A fresh sign-in also restarts the banner's grace period, so an
    // old failure can never flash an error over the new session.
    cloudStatus.failSince = 0;
    var fb = await fbEnsure(ADMIN_EMAIL, String(password), true, true)
      .catch(function () { return null; });
    cloudStatus.adminAuthError = fb ? "" : (fbEnsure.lastError || "");
    // Pull either way: if this window's Firebase sign-in failed, the
    // pull adopts a fresh admin session another window of the same
    // browser stored, and its retry loop keeps reconnecting by itself
    // instead of leaving this window marked "not connected".
    await ensureAdminSync(load(), true).catch(function () {});
    if (fb || adminCloudConnected()) scheduleAdminPush();
    // Presence + newest student changes right behind the prefetch.
    checkAdminLive(true).catch(function () {});
    refreshUi();
  }
  var rawSetItem = null, rawRemoveItem = null;
  try {
    rawSetItem = Storage.prototype.setItem;
    rawRemoveItem = Storage.prototype.removeItem;
  } catch (e) {}

  function lsGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function lsSet(key, val) { try { (rawSetItem || localStorage.setItem).call(localStorage, key, val); } catch (e) {} }
  function lsRemove(key) { try { (rawRemoveItem || localStorage.removeItem).call(localStorage, key); } catch (e) {} }
  function lsJSON(key, fallback) {
    try { var v = JSON.parse(lsGet(key) || "null"); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function withTimeout(promise, ms) {
    return Promise.race([promise, new Promise(function (res) { setTimeout(function () { res(null); }, ms); })]);
  }
  function hashStr(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return h.toString(36) + "-" + str.length;
  }
  function clone(obj) { return obj == null ? obj : JSON.parse(JSON.stringify(obj)); }

  // ---- sync metadata (per-account local change times + tombstones) ----
  function metaFor(email) {
    var m = lsJSON(SYNC_META_PREFIX + email, null) || {};
    m.chats = m.chats || 0; m.notes = m.notes || 0;
    m.mockHistory = m.mockHistory || 0; m.mockProgress = m.mockProgress || 0;
    m.chatDeleted = m.chatDeleted || {}; m.noteDeleted = m.noteDeleted || {};
    m.lastPush = m.lastPush || 0; m.lastPull = m.lastPull || 0;
    m.registryHash = m.registryHash || ""; m.registryAt = m.registryAt || 0;
    m.adminStateAt = m.adminStateAt || 0;
    m.pendingSync = m.pendingSync || 0;
    return m;
  }
  function saveMeta(email, m) { lsSet(SYNC_META_PREFIX + email, JSON.stringify(m)); }
  // Durable offline queue: every local change (progress, notes, chats,
  // mock, settings) marks pendingSync on-device; it survives closing
  // the app/APK and is cleared only after a successful Firebase push.
  // Online / launch / login / visibility-return run syncStudentNow
  // (pull + merge newest, then push), so queued work syncs by itself
  // whenever internet returns — nothing waits for a manual refresh.
  function markPendingSync(email) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return;
    var m = metaFor(email); m.pendingSync = Date.now(); saveMeta(email, m);
  }
  function clearPendingSync(email, since) {
    var m = metaFor(email);
    if (m.pendingSync && (!since || m.pendingSync <= since)) { m.pendingSync = 0; saveMeta(email, m); }
  }

  // ---- Firebase Auth (REST, same project the app already uses) ----
  function fbReadSession(admin) { return lsJSON(admin ? ADMIN_FB_KEY : FB_SESSION_KEY, null); }
  function fbStoreSession(admin, sess) {
    if (!sess) { lsRemove(admin ? ADMIN_FB_KEY : FB_SESSION_KEY); return; }
    lsSet(admin ? ADMIN_FB_KEY : FB_SESSION_KEY, JSON.stringify(sess));
  }
  async function fbRefresh(admin, sess) {
    if (!sess || !sess.refreshToken) return sess;
    if (sess.expiresAt && sess.expiresAt - Date.now() > 5 * 60 * 1000) return sess;
    try {
      var res = await realFetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(FB_API_KEY), {
        method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: sess.refreshToken })
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok || !data.id_token) {
        // Refresh refused (revoked/expired/deleted account): a token
        // that is still valid keeps working, an expired one must not
        // be handed out as if connected — every cloud read then
        // fails silently and the panel looks device-only forever.
        // Clear this window's dead copy (the shared copy is cleared
        // only when it is the same session) so fbSessionFor can
        // adopt a fresh session another window stored.
        if (sess.expiresAt && sess.expiresAt - Date.now() > 60 * 1000) return sess;
        fbStoreSession(admin, null);
        return null;
      }
      var next = { uid: data.user_id || sess.uid, email: sess.email, idToken: data.id_token,
        refreshToken: data.refresh_token || sess.refreshToken,
        expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000 };
      fbStoreSession(admin, next);
      return next;
    } catch (e) {
      // Offline: keep the stored session for the next attempt, but
      // do not pretend an expired token is connected.
      return sess.expiresAt && sess.expiresAt - Date.now() > 60 * 1000 ? sess : null;
    }
  }
  async function fbAuthCall(endpoint, email, password) {
    var res = await realFetch("https://identitytoolkit.googleapis.com/v1/accounts:" + endpoint + "?key=" + encodeURIComponent(FB_API_KEY), {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok || !data.idToken) {
      var msg = (data.error && data.error.message) || "FIREBASE_AUTH_FAILED";
      var err = new Error(msg); err.fbCode = msg; throw err;
    }
    return { uid: data.localId, email: String(data.email || email).toLowerCase(), idToken: data.idToken,
      refreshToken: data.refreshToken, expiresAt: Date.now() + Number(data.expiresIn || 3600) * 1000 };
  }
  // Sign in to Firebase; optionally create the account if it does not exist yet.
  async function fbEnsure(email, password, create, admin) {
    email = String(email || "").trim().toLowerCase();
    try {
      var sess = await fbAuthCall("signInWithPassword", email, password);
      fbStoreSession(admin, sess);
      fbEnsure.lastError = "";
      return sess;
    } catch (e) {
      if (!create) { fbEnsure.lastError = e.fbCode || e.message || ""; return null; }
      try {
        var created = await fbAuthCall("signUp", email, password);
        fbStoreSession(admin, created);
        fbEnsure.lastError = "";
        return created;
      } catch (e2) { fbEnsure.lastError = e2.fbCode || e2.message || ""; return null; }
    }
  }
  async function fbSessionFor(email, admin) {
    var want = String(email || "").toLowerCase();
    function usable(x) {
      return !!(x && x.uid && x.idToken &&
        (!want || String(x.email || "").toLowerCase() === want));
    }
    var sess = fbReadSession(admin);
    if (usable(sess)) {
      var refreshed = await fbRefresh(admin, sess);
      if (refreshed) return refreshed;
    }
    // This window's copy is missing, for another account, expired or
    // revoked. Adopt the newest shared copy another window of the
    // same browser stored (same account only — a student window can
    // never adopt another student's session, and the admin window
    // adopts only admin@gmail.com), so every window reconnects by
    // itself instead of staying on a dead session.
    try {
      var raw = window.__reduogSharedSessionGet &&
        window.__reduogSharedSessionGet(admin ? ADMIN_FB_KEY : FB_SESSION_KEY);
      var shared = raw ? JSON.parse(raw) : null;
      if (usable(shared) && (!sess || shared.uid !== sess.uid ||
          shared.refreshToken !== sess.refreshToken)) {
        fbStoreSession(admin, shared);
        return fbRefresh(admin, shared);
      }
    } catch (e) {}
    return null;
  }
  async function fbUpdatePassword(sess, newPassword) {
    var res = await realFetch("https://identitytoolkit.googleapis.com/v1/accounts:update?key=" + encodeURIComponent(FB_API_KEY), {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ idToken: sess.idToken, password: newPassword, returnSecureToken: true })
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok || !data.idToken) return null;
    var next = { uid: data.localId || sess.uid, email: sess.email, idToken: data.idToken,
      refreshToken: data.refreshToken || sess.refreshToken,
      expiresAt: Date.now() + Number(data.expiresIn || 3600) * 1000 };
    fbStoreSession(false, next);
    return next;
  }

  // ---- Firestore REST (JSON-string documents, chunked under the 1MiB cap) ----
  function timedFetch(url, init) {
    if (typeof AbortController === "undefined") return realFetch(url, init);
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 12000);
    var opts = Object.assign({}, init || {}, { signal: ctrl.signal });
    return realFetch(url, opts).finally(function () { clearTimeout(timer); });
  }
  function fsUrl(path) {
    return "https://firestore.googleapis.com/v1/projects/" + FB_PROJECT +
      "/databases/(default)/documents/" + path;
  }
  function parseFsDoc(doc) {
    var fields = (doc && doc.fields) || {};
    var text = "";
    if (fields.data && fields.data.stringValue) text = fields.data.stringValue;
    else for (var i = 0; fields["data" + i] && fields["data" + i].stringValue != null; i++) text += fields["data" + i].stringValue;
    var out = { name: (doc && doc.name) || "",
      updatedAt: fields.updatedAt ? Number(fields.updatedAt.integerValue || 0) : 0 };
    if (!text) { out.missing = true; return out; }
    try { out.data = JSON.parse(text); } catch (e) { out.missing = true; }
    return out;
  }
  async function fsGet(path, sess) {
    // No instant retry: the live check / sync scheduler retries with
    // backoff, so one flaky moment costs one read, never two.
    try {
      var res = await timedFetch(fsUrl(path), { headers: { authorization: "Bearer " + sess.idToken } });
      noteFsStatus(res.status);
      if (res.status === 404) return { missing: true };
      if (!res.ok) return { denied: true, status: res.status,
        quota: res.status === 429 };
      var doc = await res.json().catch(function () { return {}; });
      return parseFsDoc(doc);
    } catch (e) {
      noteCloudFail("network");
      return { denied: true, offline: true, status: 0 };
    }
  }
  // Tiny change check: fetch only the updatedAt field of a document.
  async function fsGetUpdatedAt(path, sess) {
    try {
      var res = await timedFetch(fsUrl(path) + "?mask.fieldPaths=updatedAt",
        { headers: { authorization: "Bearer " + sess.idToken } });
      noteFsStatus(res.status);
      fsGetUpdatedAt.lastStatus = res.status;
      if (res.status === 404) return 0;
      if (!res.ok) return null;
      var doc = await res.json().catch(function () { return {}; });
      var fields = doc.fields || {};
      return fields.updatedAt ? Number(fields.updatedAt.integerValue || 0) : 0;
    } catch (e) {
      fsGetUpdatedAt.lastStatus = 0;
      noteCloudFail("network");
      return null;
    }
  }
  // Only documents changed since a watermark (admin live check), so
  // the panel follows every student's progress/profile/AD-seen in
  // seconds without re-reading every account. Returns null when the
  // rules/query deny it — the periodic full pull still covers it.
  async function fsQueryChanged(collectionId, sess, sinceMs, collectionGroup) {
    try {
      var url = "https://firestore.googleapis.com/v1/projects/" + FB_PROJECT +
        "/databases/(default)/documents:runQuery";
      var body = { structuredQuery: {
        from: [{ collectionId: collectionId, allDescendants: !!collectionGroup }],
        where: { fieldFilter: { field: { fieldPath: "updatedAt" },
          op: "GREATER_THAN", value: { integerValue: String(Math.max(0, sinceMs || 0)) } } },
        orderBy: [{ field: { fieldPath: "updatedAt" }, direction: "ASCENDING" }],
        limit: 100
      } };
      var res = await timedFetch(url, { method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + sess.idToken },
        body: JSON.stringify(body) });
      fsQueryChanged.lastStatus = res.status;
      noteFsStatus(res.status);
      if (!res.ok) return null;
      var rows = await res.json().catch(function () { return []; });
      if (!Array.isArray(rows)) return null;
      return rows.filter(function (r) { return r && r.document; })
        .map(function (r) { return parseFsDoc(r.document); });
    } catch (e) {
      fsQueryChanged.lastStatus = 0;
      noteCloudFail("network");
      return null;
    }
  }
  async function fsPatch(path, sess, obj, updatedAt, keepalive) {
    var text = JSON.stringify(obj);
    var fields = { updatedAt: { integerValue: String(updatedAt || Date.now()) },
      email: { stringValue: String(sess.email || "") }, v: { integerValue: "1" } };
    var CHUNK = 150000;
    for (var i = 0; i * CHUNK < text.length; i++) {
      fields["data" + i] = { stringValue: text.slice(i * CHUNK, (i + 1) * CHUNK) };
    }
    try {
      var res = await timedFetch(fsUrl(path), {
        method: "PATCH", keepalive: !!keepalive,
        headers: { "content-type": "application/json", authorization: "Bearer " + sess.idToken },
        body: JSON.stringify({ fields: fields })
      });
      noteFsStatus(res.status);
      fsPatch.lastStatus = res.status;
      return res.ok;
    } catch (e) {
      fsPatch.lastStatus = 0;
      noteCloudFail("network");
      return false;
    }
  }
  // List every document in a collection (paginated, so the admin
  // panel is not capped at the first page of students). The list
  // response already carries each document's contents, so callers
  // use them directly — re-reading every student again one by one
  // doubled the quota cost of every admin pull. Returns null when
  // the read fails (refused, quota or connection), [] when empty.
  async function fsListDocs(path, sess) {
    var docs = [], pageToken = "";
    try {
      for (var page = 0; page < 50; page++) {
        var url = fsUrl(path) + "?pageSize=300" +
          (pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : "");
        var res = await timedFetch(url, { headers: { authorization: "Bearer " + sess.idToken } });
        fsListDocs.lastStatus = res.status;
        noteFsStatus(res.status);
        if (!res.ok) return docs.length ? docs : null;
        var data = await res.json().catch(function () { return {}; });
        (data.documents || []).forEach(function (d) { docs.push(parseFsDoc(d)); });
        pageToken = data.nextPageToken || "";
        if (!pageToken) return docs;
      }
      return docs.length ? docs : null;
    } catch (e) {
      fsListDocs.lastStatus = 0;
      noteCloudFail("network");
      return docs.length ? docs : null;
    }
  }
  async function mapBatch(items, size, fn) {
    var out = new Array(items.length);
    for (var i = 0; i < items.length; i += size) {
      var slice = items.slice(i, i + size);
      var results = await Promise.all(slice.map(function (item, j) { return fn(item, i + j); }));
      results.forEach(function (r, j) { out[i + j] = r; });
    }
    return out;
  }
  // Trim a cloud copy until it fits one Firestore document (local copy untouched).
  function fitCloud(obj, trims) {
    var copy = clone(obj);
    var i = 0;
    while (JSON.stringify(copy).length > 880000 && i < trims.length) { trims[i](copy); i++; }
    return copy;
  }

  // ---- account snapshot / merge ----
  function accountSnapshot(a) {
    applyAutoUnlock(a);
    return { email: a.email, uid: a.uid || "", provider: a.provider, role: a.role, blocked: !!a.blocked,
      unlockAll: effectiveUnlockAll(a), unlockAllAt: a.unlockAllAt || 0,
      createdAt: a.createdAt, kyc: clone(a.kyc), profile: clone(a.profile),
      attempts: clone(a.attempts || []), sessions: clone(a.sessions || []),
      units: clone(a.units || []), activity: clone(a.activity || []), studyResume: clone(a.studyResume || null),
      syncUpdatedAt: a.syncUpdatedAt || 0, profileUpdatedAt: a.profileUpdatedAt || 0,
      passwordUpdatedAt: a.passwordUpdatedAt || 0,
      lastSeenAt: a.lastSeenAt || 0, onlineUntil: a.onlineUntil || 0,
      announcementSeen: clone(a.announcementSeen || {}) };
  }
  function unionBy(local, cloud, keyFn, cap) {
    var seen = {}, out = [];
    (local || []).concat(cloud || []).forEach(function (item) {
      if (!item) return;
      var k = keyFn(item);
      if (seen[k]) return;
      seen[k] = 1; out.push(item);
    });
    return cap ? out.slice(0, cap) : out;
  }
  var UNIT_RANK = { done: 3, completed: 3, in_progress: 2, started: 1, locked: 0 };
  var SESSION_RANK = { done: 3, completed: 3, missed: 2, skipped: 2, planned: 1, pending: 1 };
  function mergeAccount(local, snap, cloudUpdatedAt) {
    if (!snap) return local;
    var cloudProfileAt = snap.profileUpdatedAt || 0;
    var localProfileAt = local.profileUpdatedAt || 0;
    if (snap.uid) local.uid = snap.uid;
    if (snap.createdAt && (!local.createdAt || snap.createdAt < local.createdAt)) local.createdAt = snap.createdAt;
    if (snap.provider && local.provider !== "local") local.provider = snap.provider;
    if (cloudProfileAt > localProfileAt) {
      // Newer profile wins, but an unconfirmed snapshot never erases a
      // confirmed registration/stream already on this device.
      if (snap.kyc && (validStream(snap.kyc.stream) || !confirmedStream(local))) local.kyc = clone(snap.kyc);
      if (snap.profile) local.profile = clone(snap.profile);
      local.blocked = !!snap.blocked;
      local.profileUpdatedAt = cloudProfileAt;
    } else {
      // Local profile newer (e.g. offline settings change): keep it,
      // but still take the confirmed registration/stream from cloud
      // when this device has none — a stale guessed profile stream
      // must never outrank the real stream.
      if (!confirmedStream(local) && snap.kyc && validStream(snap.kyc.stream)) local.kyc = clone(snap.kyc);
      else if (!local.kyc && snap.kyc) local.kyc = clone(snap.kyc);
      if (!local.profile && snap.profile) local.profile = clone(snap.profile);
    }
    if ((snap.unlockAllAt || 0) > (local.unlockAllAt || 0)) {
      local.unlockAll = !!snap.unlockAll;
      local.unlockAllAt = snap.unlockAllAt || 0;
    }
    local.attempts = unionBy(local.attempts, snap.attempts, function (x) {
      return [x.questionId, x.createdAt, x.correct].join("|");
    }, 2000).sort(function (x, y) { return String(y.createdAt || "").localeCompare(String(x.createdAt || "")); });
    local.activity = unionBy(local.activity, snap.activity, function (x) {
      return [x.type, x.detail, x.createdAt].join("|");
    }, 300).sort(function (x, y) { return String(y.createdAt || "").localeCompare(String(x.createdAt || "")); });
    var units = {};
    (local.units || []).concat(snap.units || []).forEach(function (u) {
      if (!u || !u.unitId) return;
      var cur = units[u.unitId];
      if (!cur || (UNIT_RANK[u.status] || 0) > (UNIT_RANK[cur.status] || 0)) units[u.unitId] = clone(u);
    });
    local.units = Object.keys(units).map(function (k) { return units[k]; });
    var sessions = {};
    (local.sessions || []).concat(snap.sessions || []).forEach(function (s) {
      if (!s) return;
      var k = s.date + "|" + s.subject;
      var cur = sessions[k];
      if (!cur || (SESSION_RANK[s.status] || 0) > (SESSION_RANK[cur.status] || 0)) sessions[k] = clone(s);
    });
    local.sessions = Object.keys(sessions).map(function (k) { return sessions[k]; });
    if (snap.studyResume && (!local.studyResume || (snap.studyResume.updatedAt || 0) > (local.studyResume.updatedAt || 0))) local.studyResume = clone(snap.studyResume);
    if (!local.announcementSeen) local.announcementSeen = {};
    Object.keys(snap.announcementSeen || {}).forEach(function (id) {
      local.announcementSeen[id] = Math.max(local.announcementSeen[id] || 0, snap.announcementSeen[id] || 0);
    });
    local.lastSeenAt = Math.max(local.lastSeenAt || 0, snap.lastSeenAt || 0);
    local.onlineUntil = Math.max(local.onlineUntil || 0, snap.onlineUntil || 0);
    local.syncUpdatedAt = Math.max(local.syncUpdatedAt || 0, snap.syncUpdatedAt || 0, cloudUpdatedAt || 0);
    local.passwordUpdatedAt = Math.max(local.passwordUpdatedAt || 0, snap.passwordUpdatedAt || 0);
    applyAutoUnlock(local);
    ensureProfile(local);
    return local;
  }
  function mergeById(local, cloud, deleted, cap) {
    var byId = {};
    (cloud || []).concat(local || []).forEach(function (item) {
      if (!item || item.id == null) return;
      var cur = byId[item.id];
      var itemAt = Date.parse(item.updatedAt) || item.updatedAt || 0;
      var curAt = cur ? (Date.parse(cur.updatedAt) || cur.updatedAt || 0) : -1;
      if (!cur || itemAt >= curAt) byId[item.id] = item;
    });
    var out = Object.keys(byId).map(function (k) { return byId[k]; }).filter(function (item) {
      var delAt = deleted && deleted[item.id];
      var itemAt = Date.parse(item.updatedAt) || item.updatedAt || 0;
      return !delAt || itemAt > delAt;
    });
    out.sort(function (x, y) {
      return (Date.parse(y.updatedAt) || y.updatedAt || 0) - (Date.parse(x.updatedAt) || x.updatedAt || 0);
    });
    return cap ? out.slice(0, cap) : out;
  }
  function mergeDeleted(local, cloud) {
    var out = clone(local || {});
    Object.keys(cloud || {}).forEach(function (k) { out[k] = Math.max(out[k] || 0, cloud[k] || 0); });
    return out;
  }

  // ---- student extras (chats / notes / mock) in localStorage ----
  function extrasKeys(email) {
    return { chats: "reduog-buro-chats-v1:" + email,
      notes: "study-notes-" + email,
      mockHistory: "reduog-mock-history-v1:" + email,
      mockProgress: "reduog-mock-progress-v1:" + email,
      examsUi: "reduog-exams-ui-v1:" + email };
  }
  function readExtras(email) {
    var k = extrasKeys(email);
    return { chats: lsJSON(k.chats, []), notes: lsJSON(k.notes, []),
      mockHistory: lsJSON(k.mockHistory, []),
      mockProgress: lsJSON(k.mockProgress, null), examsUi: lsJSON(k.examsUi, null) };
  }
  function writeExtras(email, extras) {
    var k = extrasKeys(email);
    function put(key, value) {
      var raw = value == null ? null : JSON.stringify(value);
      if (lsGet(key) === raw) return;
      if (raw == null) lsRemove(key); else lsSet(key, raw);
      broadcastExtras(key, raw);
    }
    if (extras.chats) put(k.chats, extras.chats.slice(0, 60));
    if (extras.notes) put(k.notes, extras.notes);
    if (extras.mockHistory) put(k.mockHistory, extras.mockHistory.slice(0, 50));
    put(k.mockProgress, extras.mockProgress || null);
    if (extras.examsUi) put(k.examsUi, extras.examsUi);
  }

  // Merge one db copy into another without losing either side. Used when
  // a slow cloud pull or a long action finishes after newer local changes
  // were saved, so stale copies never clobber fresh data.
  function mergeDbInto(target, source) {
    var overrides = adminOverrides(target);
    Object.keys(source.adminOverrides || {}).forEach(function (email) {
      var cur = overrides[email];
      if (!cur || (source.adminOverrides[email].updatedAt || 0) > (cur.updatedAt || 0)) {
        overrides[email] = clone(source.adminOverrides[email]);
      }
    });
    (source.accounts || []).forEach(function (src) {
      if (overrides[src.email] && overrides[src.email].deleted) return;
      var dst = find(target, src.email);
      if (!dst) { target.accounts.push(clone(src)); return; }
      var dstPasswordAt = dst.passwordUpdatedAt || 0;
      mergeAccount(dst, accountSnapshot(src), src.syncUpdatedAt || 0);
      if ((src.passwordUpdatedAt || 0) > dstPasswordAt) {
        dst.salt = src.salt; dst.hash = src.hash; dst.passwordUpdatedAt = src.passwordUpdatedAt;
      }
      if (src.role === "admin") dst.role = "admin";
    });
    target.accounts = target.accounts.filter(function (a) {
      return !(overrides[a.email] && overrides[a.email].deleted);
    });
    target.sessionDeleted = mergeDeleted(target.sessionDeleted || {}, source.sessionDeleted || {});
    Object.keys(source.sessions || {}).forEach(function (t) {
      if (!target.sessions[t] && !target.sessionDeleted[hashStr(String(t))]) {
        target.sessions[t] = source.sessions[t];
      }
    });
    Object.keys(target.sessions).forEach(function (t) {
      var email = target.sessions[t].email;
      if ((overrides[email] && overrides[email].deleted) ||
          target.sessionDeleted[hashStr(String(t))]) killSession(target, t);
    });
    target.fileDeleted = mergeDeleted(target.fileDeleted || {}, source.fileDeleted || {});
    (source.files || []).forEach(function (f) {
      if (target.fileDeleted[f.id]) return;
      var existing = target.files.find(function (x) { return x.id === f.id; });
      if (!existing) target.files.push(clone(f));
      else if (!existing.url && f.url) Object.assign(existing, clone(f));
    });
    target.files = target.files.filter(function (f) { return !target.fileDeleted[f.id]; });
    mergeAnnouncements(target, source.announcements || []);
    var srcForce = normalizeApkForce(source.apkForceUpdate);
    if (srcForce && (!normalizeApkForce(target.apkForceUpdate) ||
        srcForce.updatedAt > target.apkForceUpdate.updatedAt)) {
      target.apkForceUpdate = srcForce;
    }
    target.nextFileId = Math.max(target.nextFileId || 1, source.nextFileId || 1);
    normalizeAutoUnlockDb(target);
    return target;
  }
  function saveMerged(db, snapshotRaw) {
    var currentRaw = lsGet(DB_KEY);
    if (currentRaw != null && currentRaw !== snapshotRaw) {
      var fresh = load();
      mergeDbInto(fresh, db);
      save(fresh);
      return fresh;
    }
    save(db);
    return db;
  }

  // ---- student pull / push ----
  async function studentPull(db, email, sess) {
    email = String(email).toLowerCase();
    var base = "users/" + encodeURIComponent(sess.uid) + "/sync/";
    var results = await Promise.all([
      fsGet(base + "account", sess), fsGet(base + "chats", sess),
      fsGet(base + "notes", sess), fsGet(base + "mock", sess)
    ]);
    var accountDoc = results[0], chatsDoc = results[1], notesDoc = results[2], mockDoc = results[3];
    if (results.some(function (r) { return r.denied; })) return null;
    db = load();
    var a = find(db, email);
    if (!a) { a = newAccount(email, "firebase"); db.accounts.push(a); }
    if (accountDoc.data) mergeAccount(a, accountDoc.data.account || accountDoc.data, accountDoc.updatedAt);
    ensureProfile(a);
    var meta = metaFor(email);
    var extras = readExtras(email);
    if (chatsDoc.data) {
      meta.chatDeleted = mergeDeleted(meta.chatDeleted, chatsDoc.data.deleted);
      extras.chats = mergeById(extras.chats, chatsDoc.data.chats, meta.chatDeleted, 60);
      meta.chats = Math.max(meta.chats, chatsDoc.updatedAt || 0);
    }
    if (notesDoc.data) {
      meta.noteDeleted = mergeDeleted(meta.noteDeleted, notesDoc.data.deleted);
      extras.notes = mergeById(extras.notes, notesDoc.data.notes, meta.noteDeleted, 0);
      meta.notes = Math.max(meta.notes, notesDoc.updatedAt || 0);
    }
    if (mockDoc.data) {
      extras.mockHistory = unionBy(extras.mockHistory, mockDoc.data.history, function (x) {
        return x.id || [x.subjectId, x.year, x.finishedAt].join("|");
      }, 50).sort(function (x, y) { return String(y.finishedAt || "").localeCompare(String(x.finishedAt || "")); });
      meta.mockHistory = Math.max(meta.mockHistory, mockDoc.updatedAt || 0);
      var cloudProgressAt = mockDoc.data.progressUpdatedAt || 0;
      if (cloudProgressAt > (meta.mockProgress || 0)) {
        extras.mockProgress = mockDoc.data.progress || null;
        extras.examsUi = mockDoc.data.examsUi || extras.examsUi;
        meta.mockProgress = cloudProgressAt;
      }
    }
    writeExtras(email, extras);
    meta.lastPull = Date.now();
    saveMeta(email, meta);
    save(db);
    return a;
  }
  function studentDocs(email, db) {
    var a = find(db, email);
    if (!a) return null;
    var meta = metaFor(email);
    var extras = readExtras(email);
    var account = fitCloud({ account: accountSnapshot(a) }, [
      function (c) { c.account.attempts = c.account.attempts.slice(0, 800); c.account.activity = c.account.activity.slice(0, 150); },
      function (c) { c.account.attempts = c.account.attempts.slice(0, 300); c.account.activity = c.account.activity.slice(0, 60); }
    ]);
    var chats = fitCloud({ chats: extras.chats, deleted: meta.chatDeleted }, [
      function (c) { c.chats = c.chats.slice(0, 30); },
      function (c) { c.chats = c.chats.slice(0, 15).map(function (ch) {
        var copy = clone(ch); copy.messages = (copy.messages || []).slice(-80); return copy; }); }
    ]);
    // Cloud copy only: if notes ever outgrow one cloud doc, pinned and
    // most-recently-edited notes are kept first. The on-device list is
    // never trimmed, reordered or edited by this.
    var notesForCloud = (extras.notes || []).slice().sort(function (x, y) {
      var pin = ((y && y.pinned ? 1 : 0) - (x && x.pinned ? 1 : 0));
      if (pin) return pin;
      return ((Date.parse(y && y.updatedAt) || (y && y.updatedAt) || 0) -
              (Date.parse(x && x.updatedAt) || (x && x.updatedAt) || 0));
    });
    var notes = fitCloud({ notes: notesForCloud, deleted: meta.noteDeleted }, [
      function (c) { c.notes = c.notes.slice(0, 200); },
      function (c) { c.notes = c.notes.slice(0, 100); }
    ]);
    var mock = { history: extras.mockHistory, progress: extras.mockProgress,
      examsUi: extras.examsUi, progressUpdatedAt: meta.mockProgress || 0 };
    var now = Date.now();
    return { account: account, chats: chats, notes: notes, mock: mock,
      accountAt: Math.max(a.syncUpdatedAt || 0, a.profileUpdatedAt || 0, 1),
      chatsAt: Math.max(meta.chats || 0, 1), notesAt: Math.max(meta.notes || 0, 1),
      mockAt: Math.max(meta.mockHistory || 0, meta.mockProgress || 0, 1), now: now };
  }
  function livePayloadFor(docs) {
    return { hashes: {
        account: hashStr(JSON.stringify(docs.account)),
        chats: hashStr(JSON.stringify(docs.chats)),
        notes: hashStr(JSON.stringify(docs.notes)),
        mock: hashStr(JSON.stringify(docs.mock)) },
      accountAt: docs.accountAt, chatsAt: docs.chatsAt,
      notesAt: docs.notesAt, mockAt: docs.mockAt };
  }
  function liveSeenKey(email) { return "reduog-live-seen-v1:" + email; }
  function markLiveSeen(email, docs) {
    try { lsSet(liveSeenKey(email), hashStr(JSON.stringify(livePayloadFor(docs)))); } catch (e) {}
  }
  async function studentPush(email, keepalive) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return false;
    var pushStartedAt = Date.now();
    var acct0 = find(load(), email);
    if (acct0 && acct0.role !== "admin" && !confirmedStream(acct0)) {
      // Never push an unconfirmed/defaulted profile over the real
      // Firebase profile. Registration/stream confirmation schedules
      // a fresh push once the exact stream is known.
      markPendingSync(email);
      return false;
    }
    var sess = await fbSessionFor(email, false);
    if (!sess) { markPendingSync(email); return false; }
    var st0 = syncState[email] || (syncState[email] = {});
    if (!st0.pullOk) {
      await ensureStudentSync(load(), email, false);
      if (!st0.pullOk) {
        markPendingSync(email);
        clearTimeout(pushTimers[email]);
        pushTimers[email] = setTimeout(function () { studentPush(email).catch(function () {}); },
          cloudRetryDelay(30000));
        return false;
      }
    }
    var db = load();
    var docs = studentDocs(email, db);
    if (!docs) return false;
    var hash = hashStr(JSON.stringify([docs.account, docs.chats, docs.notes, docs.mock]));
    var st = syncState[email] || (syncState[email] = {});
    if (!keepalive && st.pushedHash === hash) {
      await registryMirror(email, sess, docs);
      clearPendingSync(email, pushStartedAt);
      return true;
    }
    var base = "users/" + encodeURIComponent(sess.uid) + "/sync/";
    // Batch: write only documents whose content actually changed
    // since the last successful push (per-doc hashes in memory).
    st.docHashes = st.docHashes || {};
    // Tiny live index: the same account on another browser/APK polls
    // only this document every few seconds and pulls the full parts
    // the moment any hash changes — progress, profile/settings,
    // notes, chats and mock stay exact everywhere.
    var livePayload = livePayloadFor(docs);
    var docJobs = [
      ["account", base + "account", docs.account, Math.max(docs.accountAt, docs.now)],
      ["chats", base + "chats", docs.chats, Math.max(docs.chatsAt, docs.now)],
      ["notes", base + "notes", docs.notes, Math.max(docs.notesAt, docs.now)],
      ["mock", base + "mock", docs.mock, Math.max(docs.mockAt, docs.now)],
      ["live", base + "live", livePayload, docs.now]
    ];
    var jobs = [], jobKeys = [];
    docJobs.forEach(function (j) {
      var h = hashStr(JSON.stringify(j[2]));
      if (keepalive || st.docHashes[j[0]] !== h) { jobs.push(fsPatch(j[1], sess, j[2], j[3], keepalive)); jobKeys.push([j[0], h]); }
    });
    if (jobKeys.length && (keepalive || !st.docHashes.parent)) {
      // Parent doc so an admin allowed by the rules can list students.
      jobs.push(fsPatch("users/" + encodeURIComponent(sess.uid), sess,
        { email: email, updatedAt: docs.now }, docs.now, keepalive));
      jobKeys.push(["parent", "1"]);
    }
    var results = jobs.length ? await Promise.all(jobs) : [true];
    results.forEach(function (okDoc, i) { if (okDoc && jobKeys[i]) st.docHashes[jobKeys[i][0]] = jobKeys[i][1]; });
    // The parent users/{uid} doc counts too: it is what lets the admin
    // list this account, so a failed parent write must retry.
    var ok = results.every(Boolean);
    if (!ok) markPendingSync(email);
    if (!ok) {
      st.retries = (st.retries || 0) + 1;
      if (st.retries <= 12) {
        clearTimeout(pushTimers[email]);
        pushTimers[email] = setTimeout(function () { studentPush(email).catch(function () {}); },
          cloudRetryDelay(Math.min(15000 * st.retries, 300000)));
      }
    } else st.retries = 0;
    if (ok) {
      st.pushedHash = hash;
      var meta = metaFor(email); meta.lastPush = Date.now(); saveMeta(email, meta);
      clearPendingSync(email, pushStartedAt);
      markLiveSeen(email, docs);
      await registryMirror(email, sess, docs);
    }
    return ok;
  }
  // Mirror this account to reduogRegistry/{uid} on every change so the
  // admin panel can list every signed-up student. While the Firestore
  // rules still deny that path the write fails silently and is retried
  // on later pushes (throttled), so publishing the rules is enough —
  // the next sign-in/push mirrors the account with no other step.
  async function registryMirror(email, sess, docs) {
    try {
      var snap = clone(docs.account.account);
      snap.uid = sess.uid;
      snap.attempts = (snap.attempts || []).slice(0, 500);
      snap.activity = (snap.activity || []).slice(0, 100);
      snap.mockHistory = (docs.mock.history || []).slice(0, 50);
      snap.notes = adminNotesOut(docs.notes && docs.notes.notes);
      snap.chats = adminChatsOut(docs.chats && docs.chats.chats);
      var fitted = fitCloud({ account: snap }, [
        function (c) { c.account.notes = (c.account.notes || []).slice(0, 30);
          c.account.chats = (c.account.chats || []).slice(0, 10); },
        function (c) { c.account.notes = (c.account.notes || []).slice(0, 10);
          c.account.chats = []; },
        function (c) { c.account.attempts = c.account.attempts.slice(0, 150);
          c.account.activity = c.account.activity.slice(0, 40); },
        function (c) { c.account.attempts = c.account.attempts.slice(0, 40);
          c.account.activity = c.account.activity.slice(0, 15); c.account.mockHistory = [];
          c.account.notes = []; c.account.chats = []; }
      ]);
      var hash = hashStr(JSON.stringify(fitted));
      var meta = metaFor(email);
      if (meta.registryHash === hash) return true;
      meta.registryAt = Date.now(); saveMeta(email, meta);
      var ok = await fsPatch("reduogRegistry/" + encodeURIComponent(sess.uid), sess,
        fitted, Date.now());
      if (ok) { meta = metaFor(email); meta.registryHash = hash; saveMeta(email, meta); }
      return ok;
    } catch (e) { return false; }
  }
  async function maybeApplyAdminState(db, email, sess) {
    var meta = metaFor(email);
    // Avoid repeated reads: admin state is checked at most every
    // 5 minutes per student (sign-in pull still applies it first).
    if (meta.adminStateAt && Date.now() - meta.adminStateAt < 5 * 60 * 1000 && syncState[email] && syncState[email].adminChecked) return;
    meta.adminStateAt = Date.now(); saveMeta(email, meta);
    if (syncState[email]) syncState[email].adminChecked = true;
    db = load();
    var snapshotRaw = lsGet(DB_KEY);
    var a = find(db, email);
    var ovDoc = await fsGet(overrideDocPath(email), sess);
    if (a && ovDoc.data && ovDoc.data.override) {
      await applyOverride(db, a, ovDoc.data.override);
    }
    var filesDoc = await fsGet("reduogAdmin/files", sess);
    if (filesDoc.data) adoptApkForce(db, filesDoc.data.apkForceUpdate);
    if (a && filesDoc.data) {
      var lockEntry = unlockEntryFor(filesDoc.data.unlockStates, email);
      if (lockEntry && (lockEntry.unlockAllAt || 0) >= (a.unlockAllAt || 0)) {
        a.unlockAll = lockEntry.unlockAll;
        a.unlockAllAt = Math.max(a.unlockAllAt || 0, lockEntry.unlockAllAt || 0);
      }
      applyAutoUnlock(a);
    }
    if (filesDoc.data && filesDoc.data.filesMeta && filesDoc.data.filesMeta.length) {
      if (filesDoc.data.fileDeleted) {
        db.fileDeleted = mergeDeleted(db.fileDeleted || {}, filesDoc.data.fileDeleted);
        db.files = db.files.filter(function (f) { return !db.fileDeleted[f.id]; });
      }
      await mergeAdminFiles(db, filesDoc.data.filesMeta, sess, "reduogAdmin/");
    }
    saveMerged(db, snapshotRaw);
  }
  async function applyOverride(db, a, ov) {
    if (!ov) return;
    if (ov.deleted) { a.blocked = true; return; }
    if (typeof ov.blocked === "boolean" && (ov.blockedAt || 0) >= (a.profileUpdatedAt || 0)) {
      a.blocked = ov.blocked;
      a.profileUpdatedAt = Math.max(a.profileUpdatedAt || 0, ov.blockedAt || 0);
    }
    if (ov.kyc && ((ov.updatedAt || 0) >= (a.profileUpdatedAt || 0) || !confirmedStream(a))) {
      a.kyc = Object.assign({}, a.kyc || {}, clone(ov.kyc));
      ensureProfile(a);
      if (a.profile) { a.profile.name = a.kyc.fullName; a.profile.stream = a.kyc.stream; a.profile.examYear = a.kyc.examYear; }
      a.profileUpdatedAt = Math.max(a.profileUpdatedAt || 0, ov.updatedAt || 0);
    }
    if (typeof ov.unlockAll === "boolean" && (ov.unlockAllAt || 0) >= (a.unlockAllAt || 0)) {
      a.unlockAll = ov.unlockAll;
      a.unlockAllAt = Math.max(a.unlockAllAt || 0, ov.unlockAllAt || 0);
    }
    applyAutoUnlock(a);
    if (ov.resetAt && ov.resetAt > (a.passwordUpdatedAt || 0)) {
      await setPassword(a, "123456");
      a.passwordUpdatedAt = ov.resetAt;
      killSessionsFor(db, a.email);
    }
  }
  function scheduleStudentPush(email) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return;
    markPendingSync(email);
    clearTimeout(pushTimers[email]);
    pushTimers[email] = setTimeout(function () {
      studentPush(email).catch(function () {});
    }, 1500);
  }
  // Pull once per page load (sign-in / refresh), merge, then push the merge.
  async function ensureStudentSync(db, email, force) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return null;
    var st = syncState[email] || (syncState[email] = {});
    if (st.pulling) return st.pulling;
    if (!force && st.pulledAt && Date.now() - st.pulledAt < 5 * 60 * 1000) return null;
    st.pulling = (async function () {
      try {
        var sess = await fbSessionFor(email, false);
        if (!sess) return null;
        var a = await studentPull(db, email, sess);
        if (!a) {
          st.pulledAt = 0;
          setTimeout(function () {
            if (!cloudPaused()) ensureStudentSync(load(), email, true);
            else setTimeout(function () { ensureStudentSync(load(), email, true); },
              cloudRetryDelay(30000));
          }, cloudRetryDelay(30000));
          return null;
        }
        // Awaited: a block/reset/edit by the admin must be applied
        // before sign-in completes, not race with it.
        await maybeApplyAdminState(db, email, sess).catch(function () {});
        st.pulledAt = Date.now();
        st.pullOk = true;
        scheduleStudentPush(email);
        refreshUi();
        return find(load(), email) || a;
      } catch (e) { return null; }
      finally { st.pulling = null; }
    })();
    return st.pulling;
  }

  // Silent background repair for an old/missing on-device stream:
  // fetch the Firebase profile (account doc, then registry mirror and
  // admin override) and restore the exact sign-up stream. This is
  // NEVER awaited by login/reopen and never blocks or errors — the
  // Library is already open; when the repair lands the screen
  // refreshes in place with exactly the student's own subjects.
  async function fetchConfirmedStream(email) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return null;
    var cur = find(load(), email);
    if (cur && confirmedStream(cur)) { ensureProfile(cur); return cur; }
    var st = syncState[email] || (syncState[email] = {});
    if (st.streamFetchAt && Date.now() - st.streamFetchAt < 60000) return null;
    st.streamFetchAt = Date.now();
    var sess = await fbSessionFor(email, false);
    if (!sess) return null;
    await withTimeout(ensureStudentSync(load(), email, true), 25000);
    cur = find(load(), email);
    if (cur && confirmedStream(cur)) { ensureProfile(cur); return cur; }
    // Fallbacks if the account document is missing: the registry
    // mirror and the admin override can still hold the registration.
    try {
      var reg = await fsGet("reduogRegistry/" + encodeURIComponent(sess.uid), sess);
      if (reg.data && reg.data.account) {
        var db2 = load(); var a2 = find(db2, email);
        if (!a2) { a2 = newAccount(email, "firebase"); db2.accounts.push(a2); }
        mergeAccount(a2, reg.data.account, reg.updatedAt);
        ensureProfile(a2); save(db2);
        cur = find(load(), email);
        if (cur && confirmedStream(cur)) return cur;
      }
      var ov = await fsGet(overrideDocPath(email), sess);
      if (ov.data && ov.data.override) {
        var db3 = load(); var a3 = find(db3, email);
        if (a3) { await applyOverride(db3, a3, ov.data.override); ensureProfile(a3); save(db3); }
        cur = find(load(), email);
        if (cur && confirmedStream(cur)) return cur;
      }
    } catch (e) {}
    return null;
  }
  // Pull (merge newest, union progress/notes/chats/mock — nothing
  // local is lost) then push the merged state, clearing the durable
  // offline queue. Runs automatically on launch, login, internet
  // returning and returning to the app; throttled when nothing is
  // queued so normal use is never interrupted.
  async function syncStudentNow(email, force) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return false;
    var st = syncState[email] || (syncState[email] = {});
    if (st.syncing) return st.syncing;
    var pending = metaFor(email).pendingSync;
    if (!force && !pending && st.lastSyncNowAt && Date.now() - st.lastSyncNowAt < 5 * 60 * 1000) return true;
    st.syncing = (async function () {
      try {
        var sess = await fbSessionFor(email, false);
        if (!sess) { markPendingSync(email); return false; }
        await withTimeout(ensureStudentSync(load(), email, true), 25000);
        var afterSync = find(load(), email);
        if (afterSync && afterSync.role !== "admin" && !confirmedStream(afterSync)) {
          await withTimeout(fetchConfirmedStream(email), 25000);
        }
        var ok = await withTimeout(studentPush(email), 15000);
        presenceHeartbeat(email, true).catch(function () {});
        checkAnnouncements(email, false).catch(function () {});
        st.lastSyncNowAt = Date.now();
        refreshUi();
        return !!ok;
      } catch (e) { markPendingSync(email); return false; }
      finally { st.syncing = null; }
    })();
    return st.syncing;
  }

  // ---- admin cloud registry / files / overrides ----
  function adminOverrides(db) {
    if (!db.adminOverrides) db.adminOverrides = {};
    return db.adminOverrides;
  }
  function recordOverride(db, email, patch) {
    overrideGeneration++;
    var all = adminOverrides(db);
    var cur = all[email] || {};
    // Monotonic: a tap on a device whose clock is behind the last
    // override still wins over that older copy everywhere.
    Object.assign(cur, patch,
      { updatedAt: Math.max(Date.now(), (cur.updatedAt || 0) + 1) });
    if (isAutoUnlockEmail(email)) {
      cur.unlockAll = true;
      cur.unlockAllAt = Math.max(cur.unlockAllAt || 0, AUTO_UNLOCK_AT);
    }
    all[email] = cur;
    return cur;
  }
  // Publish the unlock/lock state to the doc the student's phone
  // reads live, immediately and in tap order. Each run re-reads the
  // latest saved state at write time, so a slow earlier write can
  // never land after — and undo — a newer Lock back / Unlock all.
  // The old per-student override doc (reduogAdmin/overrides/{email})
  // never worked live, verified against Firebase 2026-12-16: the
  // admin write is rejected (400 INVALID_ARGUMENT — document name
  // with the email) and the student read is denied (403), so a tap
  // flipped only the admin's own screen. Lock state therefore rides
  // in reduogAdmin/files (unlockStates), the student-readable doc
  // announcements already use: student read verified 200.
  var overridePublishChains = {};
  // One student-readable document per student, keyed by the email
  // hash (never the email itself): lock/unlock, block/unban, profile
  // edits, password reset and delete reach that student's every
  // window/browser/APK on the 2-second live check. The old path
  // reduogAdmin/overrides/{email} was not a valid document path.
  function overrideDocPath(email) {
    return "reduogAdmin/override-" + unlockKey(email);
  }
  async function publishOverrideDoc(db, email, sess) {
    var ov = adminOverrides(db)[email];
    if (!ov || !sess) return true;
    var hash = hashStr(JSON.stringify(ov));
    var published = lsJSON("reduog-override-published-v1", {});
    if (published[email] === hash) return true;
    var ok = await fsPatch(overrideDocPath(email), sess,
      { override: ov }, Math.max(Date.now(), ov.updatedAt || 0));
    if (ok) {
      published = lsJSON("reduog-override-published-v1", {});
      published[email] = hash;
      lsSet("reduog-override-published-v1", JSON.stringify(published));
    }
    return ok;
  }
  async function publishChangedOverrides(db, sess) {
    var emails = Object.keys(adminOverrides(db));
    if (!emails.length) return true;
    var results = await mapBatch(emails, 5, function (email) {
      return publishOverrideDoc(db, email, sess).catch(function () { return false; });
    });
    return results.every(Boolean);
  }
  function publishOverrideNow(email) {
    email = String(email || "").toLowerCase();
    if (!email) return Promise.resolve(false);
    var run = async function () {
      var sess = await fbSessionFor(ADMIN_EMAIL, true);
      if (!sess) { scheduleAdminPush(); return false; }
      var db = load();
      var results = await Promise.all([
        publishAnnouncements(db, sess).catch(function () { return false; }),
        publishOverrideDoc(db, email, sess).catch(function () { return false; })
      ]);
      var ok = results.every(Boolean);
      if (!ok) scheduleAdminPush();
      return ok;
    };
    var prev = overridePublishChains[email] || Promise.resolve();
    var next = prev.then(run, run);
    overridePublishChains[email] = next;
    return next;
  }
  function queueOverridePublish(email) {
    var target = String(email || "").toLowerCase();
    setTimeout(function () { publishOverrideNow(target).catch(function () {}); }, 0);
  }
  function registrySnapshot(a, db) {
    var snap = accountSnapshot(a);
    snap.attempts = (snap.attempts || []).slice(0, 500);
    snap.activity = (snap.activity || []).slice(0, 100);
    var ex = readExtras(a.email);
    snap.mockHistory = ex.mockHistory;
    snap.notes = adminNotesOut(ex.notes);
    snap.chats = adminChatsOut(ex.chats);
    return snap;
  }
  async function mergeAdminFiles(db, filesMeta, sess, prefix) {
    if (!db.fileDeleted) db.fileDeleted = {};
    for (var i = 0; i < (filesMeta || []).length; i++) {
      var meta = filesMeta[i];
      if (!meta || db.fileDeleted[meta.id]) continue;
      var existing = db.files.find(function (f) { return f.id === meta.id; });
      if (existing && existing.url) continue;
      var doc = await fsGet(prefix + "file-" + meta.id, sess);
      var file = doc.data && doc.data.file ? doc.data.file : meta;
      if (!file || !file.url) continue;
      if (existing) Object.assign(existing, clone(file));
      else db.files.push(clone(file));
      db.nextFileId = Math.max(db.nextFileId || 1, Number(file.id || 0) + 1);
    }
    db.files.sort(function (x, y) { return String(y.createdAt || "").localeCompare(String(x.createdAt || "")); });
  }
  // ---- Admin announcements / AD + student presence ----
  // Admin sends an announcement (text, warning/info, optional image or
  // PDF) to all students, one stream, or ONE single student (a personal
  // notification). Every AD is view-once and carries an expiry date
  // (2 days by default, admin can pick another length or exact date):
  // after that date a student who has not seen it never receives it.
  // It is saved permanently in
  // Firebase: metadata in the student-readable reduogAdmin/files doc
  // (the same doc that already carries the public library file list),
  // attachment bytes in reduogAdmin/file-<id>-<chunk> docs (each well
  // under the Firestore 1MiB document cap), and the full history in
  // the admin's own cloud state. A student who was offline when it was
  // sent fetches it when they next come online / sign in and sees it
  // full screen once only: a 15-second countdown runs first, then an
  // X close sign appears and the AD stays open until the student taps
  // X (or refreshes after the countdown — seen is already recorded
  // then, so it never re-shows). There is no second countdown and no
  // auto-exit.
  // An optional link (Telegram, YouTube, Facebook, WhatsApp, website)
  // shows as a labelled button at the bottom of the AD; tapping it
  // opens the link externally and never changes the countdown or
  // seen recording. For one-student ADs the link rides inside the
  // encrypted payload, exactly like the title and text.
  // Seen is marked on the account (synced to Firebase) and on this
  // device only when the first countdown finishes (the X appears):
  // refreshing/closing before that shows the AD again next open and
  // does not count as seen. After seen, it never repeats.
  // Expiring an announcement
  // removes it from the student-readable active list at once, so
  // students who have not seen it yet never receive it.
  var ANN_SEEN_PREFIX = "reduog-ann-seen-v1:";
  var ANN_CHUNK = 400000;
  var annState = { checking: false, showing: false, queue: [], lastCheckAt: 0 };
  function announcementsOf(db) {
    if (!db.announcements) db.announcements = [];
    return db.announcements;
  }
  function annTarget(v) {
    return v === "natural" || v === "social" || v === "single" ? v : "all";
  }
  // A single-student AD never puts that student's email in the
  // student-readable doc: only this hashed key travels, and each
  // student matches it against their own email (same trick as the
  // unlock states). The plain email/name stay in the admin history.
  function annTargetKey(email) {
    return hashStr("ann-target:" + String(email || "").toLowerCase());
  }
  function annExpiredByDate(a) {
    return !!(a && a.expiresAt && Date.now() >= a.expiresAt);
  }
  // Stamp publish time + expiry date together: the length counts from
  // the moment students can first see it, even if publishing was queued.
  function annPublishStamp(ann) {
    ann.publishedAt = Date.now();
    if (ann.expireAtChosen) ann.expiresAt = ann.expireAtChosen;
    else if (ann.expireDurationMs) ann.expiresAt = ann.publishedAt + ann.expireDurationMs;
    ann.updatedAt = Date.now();
  }
  function annKind(v) { return v === "warning" || v === "info" ? v : "announcement"; }
  // Optional AD link button: the admin may attach one link (Telegram,
  // YouTube, Facebook, WhatsApp, a website...) with a button label.
  // The student AD shows a clear tappable button with that label at
  // the bottom; tapping opens the link in a new tab/app and never
  // touches the countdown or the seen rule. Only http/https links
  // with a real host are accepted — anything else is refused at send
  // time and ignored at show time, so a bad link can never render.
  function annLinkUrl(v) {
    var raw = String(v || "").trim().slice(0, 500);
    if (!raw || /\s/.test(raw)) return "";
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(raw)) raw = "https://" + raw;
    try {
      var u = new URL(raw);
      if (u.protocol !== "https:" && u.protocol !== "http:") return "";
      if (!u.hostname || u.hostname.indexOf(".") < 0) return "";
      return u.href;
    } catch (e) { return ""; }
  }
  // Social-media placeholder style: label, icon and button colour are
  // detected from the link's domain; the admin's own label wins.
  function annLinkBrand(url) {
    var host = "";
    try { host = new URL(String(url || "")).hostname.toLowerCase(); } catch (e) {}
    if (host === "t.me" || /(^|\.)telegram\./.test(host))
      return { label: "Telegram", icon: "\u2708\uFE0F", color: "#229ED9" };
    if (host === "youtu.be" || /(^|\.)youtube\./.test(host))
      return { label: "YouTube", icon: "\u25B6\uFE0F", color: "#E62117" };
    if (host === "fb.com" || host === "fb.watch" || /(^|\.)facebook\./.test(host))
      return { label: "Facebook", icon: "f", color: "#1877F2" };
    if (host === "wa.me" || /(^|\.)whatsapp\./.test(host))
      return { label: "WhatsApp", icon: "\u260E\uFE0F", color: "#128C7E" };
    if (/(^|\.)instagram\./.test(host))
      return { label: "Instagram", icon: "\uD83D\uDCF7", color: "#C13584" };
    if (/(^|\.)tiktok\./.test(host))
      return { label: "TikTok", icon: "\u266A", color: "#161823" };
    if (host === "x.com" || /(^|\.)twitter\./.test(host))
      return { label: "X", icon: "\uD835\uDD4F", color: "#000000" };
    return { label: "Open link", icon: "\uD83D\uDD17", color: "#0E5A41" };
  }
  function annLinkLabel(url, label) {
    var clean = String(label || "").trim().slice(0, 40);
    return clean || annLinkBrand(url).label;
  }
  // Single-student notifications are encrypted (AES-GCM) with a key
  // derived from that student's own Firebase uid + email, which only
  // their signed-in app (and the admin registry) knows. The shared
  // student-readable doc therefore carries only ciphertext for them:
  // title, text, file name and attachment bytes are unreadable to
  // every other student, even though delivery rides the same doc.
  function annB64(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i += 32768) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    }
    return btoa(s);
  }
  function annUnb64(str) {
    var bin = atob(str), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  async function annCryptoKey(uid, email) {
    var digest = await crypto.subtle.digest("SHA-256",
      new TextEncoder().encode("reduog-ann-v1:" + uid + ":" +
        String(email || "").toLowerCase()));
    return crypto.subtle.importKey("raw", digest, "AES-GCM", false,
      ["encrypt", "decrypt"]);
  }
  async function annEncrypt(uid, email, plain) {
    var key = await annCryptoKey(uid, email);
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv },
      key, new TextEncoder().encode(String(plain)));
    var out = new Uint8Array(12 + cipher.byteLength);
    out.set(iv); out.set(new Uint8Array(cipher), 12);
    return annB64(out);
  }
  async function annDecrypt(uid, email, packed) {
    var raw = annUnb64(packed);
    var key = await annCryptoKey(uid, email);
    var plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: raw.subarray(0, 12) }, key, raw.subarray(12));
    return new TextDecoder().decode(plain);
  }
  function annStudentMeta(a) {
    var single = annTarget(a.target) === "single";
    return { id: a.id,
      title: single ? "" : (a.title || ""), text: single ? "" : (a.text || ""),
      enc: single ? (a.enc || "") : "", kind: annKind(a.kind),
      target: annTarget(a.target),
      targetKey: annTarget(a.target) === "single"
        ? (a.targetKey || (a.targetEmail ? annTargetKey(a.targetEmail) : "")) : "",
      expiresAt: a.expiresAt || 0, viewOnce: true, createdAt: a.createdAt || 0,
      publishedAt: a.publishedAt || 0, fileName: single ? "" : (a.fileName || ""),
      mimeType: a.mimeType || "", sizeBytes: a.sizeBytes || 0,
      chunkCount: a.chunkCount || 0, previewMimeType: a.previewMimeType || "",
      previewChunkCount: a.previewChunkCount || 0,
      linkUrl: single ? "" : annLinkUrl(a.linkUrl),
      linkLabel: single || !annLinkUrl(a.linkUrl) ? ""
        : annLinkLabel(a.linkUrl, a.linkLabel) };
  }
  function annActiveMeta(db) {
    return announcementsOf(db)
      .filter(function (a) {
        return a.status === "active" && a.publishedAt && !annExpiredByDate(a);
      })
      .sort(function (x, y) { return (x.publishedAt || 0) - (y.publishedAt || 0); })
      .map(annStudentMeta);
  }
  function unlockKey(email) { return hashStr("unlock:" + String(email || "").toLowerCase()); }
  function unlockEntryFor(states, email) {
    var entry = states && states[unlockKey(email)];
    return entry && typeof entry.unlockAll === "boolean" ? entry : null;
  }
  // Every student's exact lock state, newest tap wins. Keyed by a
  // hash of the email: a student reads only their own entry and the
  // shared doc never lists student emails.
  function unlockStatesPayload(db) {
    var out = {};
    var ovs = adminOverrides(db);
    Object.keys(ovs).forEach(function (email) {
      var ov = ovs[email];
      if (ov && typeof ov.unlockAll === "boolean") {
        out[unlockKey(email)] = { unlockAll: ov.unlockAll, unlockAllAt: ov.unlockAllAt || 0 };
      }
    });
    (db.accounts || []).forEach(function (a) {
      if (a.role === "admin" || !(a.unlockAllAt > 0)) return;
      var k = unlockKey(a.email);
      if (!out[k] || (a.unlockAllAt || 0) > (out[k].unlockAllAt || 0)) {
        out[k] = { unlockAll: effectiveUnlockAll(a), unlockAllAt: a.unlockAllAt || 0 };
      }
    });
    // Always publish this Gmail as unlocked (hashed key, own stream
    // only in the UI), even before an admin device has pulled the
    // account or if an older device published a lock for it.
    var autoKey = unlockKey(AUTO_UNLOCK_EMAIL);
    out[autoKey] = { unlockAll: true,
      unlockAllAt: Math.max((out[autoKey] && out[autoKey].unlockAllAt) || 0, AUTO_UNLOCK_AT) };
    return out;
  }
  // Force APK update (admin control): when ON, the offline APK is
  // locked full-screen until it updates to the latest website
  // version. The website is NEVER locked. State rides in the
  // student-readable reduogAdmin/files doc (same live channel as
  // lock/unlock + AD), newest updatedAt wins everywhere.
  function normalizeApkForce(v) {
    if (!v || typeof v.enabled !== "boolean") return null;
    return { enabled: v.enabled,
      requiredBuild: String(v.requiredBuild || ""),
      updatedAt: Number(v.updatedAt || 0) };
  }
  function adoptApkForce(db, incoming) {
    var next = normalizeApkForce(incoming);
    if (!next) return false;
    var cur = normalizeApkForce(db && db.apkForceUpdate);
    if (!cur || next.updatedAt > cur.updatedAt) {
      if (db) db.apkForceUpdate = next;
      lsSet("reduog-apk-force-v1", JSON.stringify(next));
      return true;
    }
    return false;
  }
  function annFilesPayload(db) {
    var filesMeta = db.files.map(function (f) {
      return { id: f.id, subjectId: f.subjectId, unitId: f.unitId, title: f.title,
        fileName: f.fileName, mimeType: f.mimeType, sizeBytes: f.sizeBytes, createdAt: f.createdAt };
    });
    return { filesMeta: filesMeta, fileDeleted: db.fileDeleted || {},
      nextFileId: db.nextFileId || 1, announcements: annActiveMeta(db),
      unlockStates: unlockStatesPayload(db),
      apkForceUpdate: normalizeApkForce(db.apkForceUpdate) };
  }
  async function publishAnnouncements(db, sess) {
    if (!sess) return false;
    var payload = annFilesPayload(db);
    // A stale admin device must never wipe lock states it has not
    // pulled yet: merge the published states back in, newest tap
    // (unlockAllAt) winning per student.
    try {
      var existing = await fsGet("reduogAdmin/files", sess);
      var prevForce = normalizeApkForce(existing.data && existing.data.apkForceUpdate);
      if (prevForce && (!payload.apkForceUpdate ||
          prevForce.updatedAt > payload.apkForceUpdate.updatedAt)) {
        payload.apkForceUpdate = prevForce;
      }
      var prev = existing.data && existing.data.unlockStates;
      if (prev) Object.keys(prev).forEach(function (k) {
        var cur = payload.unlockStates[k];
        if (k === unlockKey(AUTO_UNLOCK_EMAIL)) {
          payload.unlockStates[k] = { unlockAll: true,
            unlockAllAt: Math.max((cur && cur.unlockAllAt) || 0,
              prev[k].unlockAllAt || 0, AUTO_UNLOCK_AT) };
          return;
        }
        if (!cur || (prev[k].unlockAllAt || 0) > (cur.unlockAllAt || 0)) {
          payload.unlockStates[k] = prev[k];
        }
      });
    } catch (e) {}
    return fsPatch("reduogAdmin/files", sess, payload, Date.now());
  }
  function annChunks(dataBase64) {
    var out = [];
    var s = String(dataBase64 || "");
    for (var i = 0; i * ANN_CHUNK < s.length; i++) out.push(s.slice(i * ANN_CHUNK, (i + 1) * ANN_CHUNK));
    return out;
  }
  async function writeAnnChunks(sess, ann, dataBase64, suffix, mimeType, fileName) {
    var parts = annChunks(dataBase64);
    for (var i = 0; i < parts.length; i++) {
      var ok = await fsPatch("reduogAdmin/file-" + ann.id + suffix + "-" + i, sess,
        { announcementId: ann.id, index: i, total: parts.length,
          mimeType: mimeType || "", fileName: fileName || "", chunk: parts[i] }, Date.now());
      if (!ok) return false;
    }
    return true;
  }
  async function readAnnChunks(sess, ann, suffix, count) {
    if (!count) return "";
    var idx = [];
    for (var i = 0; i < count; i++) idx.push(i);
    var docs = await mapBatch(idx, 4, function (n) {
      return fsGet("reduogAdmin/file-" + ann.id + suffix + "-" + n, sess);
    });
    var out = "";
    for (var j = 0; j < docs.length; j++) {
      if (!docs[j].data || typeof docs[j].data.chunk !== "string") return null;
      out += docs[j].data.chunk;
    }
    return out;
  }
  function mergeAnnouncements(db, list) {
    if (!Array.isArray(list)) return;
    var all = announcementsOf(db);
    list.forEach(function (src) {
      if (!src || !src.id) return;
      var cur = all.find(function (a) { return a.id === src.id; });
      if (!cur) { all.push(clone(src)); return; }
      var keepTargetEmail = cur.targetEmail, keepTargetName = cur.targetName,
        keepTargetUid = cur.targetUid, keepEnc = cur.enc,
        keepLinkUrl = cur.linkUrl, keepLinkLabel = cur.linkLabel;
      // Expired always wins over active (an expire must never undo),
      // otherwise the newer record wins.
      if (src.status === "expired" && cur.status !== "expired") {
        Object.assign(cur, clone(src));
      } else if ((src.updatedAt || 0) > (cur.updatedAt || 0) && cur.status !== "expired") {
        Object.assign(cur, clone(src));
      } else {
        if (!cur.thumbDataUrl && src.thumbDataUrl) cur.thumbDataUrl = src.thumbDataUrl;
        if (!cur.publishedAt && src.publishedAt) cur.publishedAt = src.publishedAt;
        if (!cur.expiresAt && src.expiresAt) cur.expiresAt = src.expiresAt;
        if (!cur.linkUrl && src.linkUrl) { cur.linkUrl = src.linkUrl; cur.linkLabel = src.linkLabel || cur.linkLabel; }
      }
      if (!cur.targetEmail && keepTargetEmail) cur.targetEmail = keepTargetEmail;
      if (!cur.targetName && keepTargetName) cur.targetName = keepTargetName;
      if (!cur.targetUid && keepTargetUid) cur.targetUid = keepTargetUid;
      if (!cur.enc && keepEnc) cur.enc = keepEnc;
      if (!cur.linkUrl && keepLinkUrl) { cur.linkUrl = keepLinkUrl; cur.linkLabel = keepLinkLabel; }
    });
    all.sort(function (x, y) { return (y.createdAt || 0) - (x.createdAt || 0); });
    db.announcements = all.slice(0, 100);
  }
  // Queued announcements whose attachment already reached Firebase
  // only need the metadata publish, which retries by itself.
  function finalizeQueuedAnnouncements(db) {
    announcementsOf(db).forEach(function (a) {
      if (a.status === "queued" && a.chunksWritten) {
        a.status = "active";
        if (!a.publishedAt) annPublishStamp(a);
        a.publishPending = false;
        a.updatedAt = Date.now();
      }
    });
  }
  function annSeenLocal(email) {
    var v = lsJSON(ANN_SEEN_PREFIX + email, []);
    return Array.isArray(v) ? v : [];
  }
  function annHasSeen(a, email, id) {
    if (a && a.announcementSeen && a.announcementSeen[id]) return true;
    return annSeenLocal(email).indexOf(id) >= 0;
  }
  function markAnnSeen(email, id) {
    try {
      var seen = annSeenLocal(email);
      if (seen.indexOf(id) < 0) { seen.push(id); lsSet(ANN_SEEN_PREFIX + email, JSON.stringify(seen.slice(-200))); }
    } catch (e) {}
    try {
      var db = load();
      var a = find(db, email);
      if (a) {
        if (!a.announcementSeen) a.announcementSeen = {};
        a.announcementSeen[id] = Date.now();
        a.lastSeenAt = Date.now();
        a.onlineUntil = Date.now() + 90000;
        a.syncUpdatedAt = Date.now();
        save(db);
      }
    } catch (e) {}
    scheduleStudentPush(email);
  }
  function annEligibleFor(a, ann) {
    if (!a || a.role === "admin" || a.blocked) return false;
    // Past its expiry date: never delivered, seen or not.
    if (annExpiredByDate(ann)) return false;
    var target = annTarget(ann.target);
    if (target === "single") {
      // Only that one student — matched by hashed key so the shared
      // doc never names them. Works the same on website and APK.
      if (ann.targetKey) return ann.targetKey === annTargetKey(a.email);
      return !!ann.targetEmail &&
        String(ann.targetEmail).toLowerCase() === String(a.email || "").toLowerCase();
    }
    // Sent to the students who had an account when it was published;
    // a brand-new sign-up afterwards does not get old announcements.
    if (ann.publishedAt && a.createdAt && Date.parse(a.createdAt) > ann.publishedAt) return false;
    if (target === "all") return true;
    var stream = confirmedStream(a) || validStream(a.profile && a.profile.stream);
    return stream === target;
  }
  async function fetchActiveAnnouncements(sess) {
    var doc = await fsGet("reduogAdmin/files", sess);
    if (!doc.data) return null;
    return Array.isArray(doc.data.announcements) ? doc.data.announcements : [];
  }
  function validStudentSession(email) {
    try {
      var db = load();
      var token = lsGet("study-app-token");
      var sess = token && db.sessions[token];
      if (!sess || sess.email !== email || sess.exp < Date.now()) return null;
      var a = find(db, email);
      if (!a || a.role === "admin" || a.blocked) return null;
      return a;
    } catch (e) { return null; }
  }
  async function queueAnnouncements(email, sess, list) {
    if (annState.showing || !Array.isArray(list)) return;
    var a = validStudentSession(email);
    if (!a) return;
    annState.queue = list
      .filter(function (ann) { return annEligibleFor(a, ann) && !annHasSeen(a, email, ann.id); })
      .sort(function (x, y) { return (x.publishedAt || 0) - (y.publishedAt || 0); });
    if (annState.queue.length) await showNextAnnouncement(email, sess);
  }
  function localActiveAnnouncements() {
    return announcementsOf(load())
      .filter(function (a) {
        return a.status === "active" && a.publishedAt && !annExpiredByDate(a);
      })
      .map(function (a) {
        var meta = annStudentMeta(a);
        meta._local = true;
        return meta;
      });
  }
  // Same-browser AD: the admin window and this student window share
  // the on-device copy, so a just-sent announcement shows here at
  // once — the cloud copy still delivers it to every other browser.
  async function checkLocalAnnouncements(email) {
    email = String(email || currentSessionEmail() || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL || annState.showing) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    if (!liveLeader(email)) return;
    var list = localActiveAnnouncements();
    if (!list.length) return;
    var sess = await fbSessionFor(email, false).catch(function () { return null; });
    await queueAnnouncements(email, sess, list);
  }
  async function checkAnnouncements(email, force) {
    return checkStudentLive(email, force);
  }
  function annEl(tag, css, text) {
    var el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text != null) el.textContent = text;
    return el;
  }
  async function showNextAnnouncement(email, sess) {
    if (annState.showing) return;
    var ann = annState.queue.shift();
    if (!ann) return;
    annState.showing = true;
    var a = validStudentSession(email);
    if (!a || !annEligibleFor(a, ann) || annHasSeen(a, email, ann.id)) {
      annState.showing = false;
      return showNextAnnouncement(email, sess);
    }
    // Re-check the active list right before showing: if the admin
    // expired it while this student was offline / queued, a student
    // who has not seen it must never receive it.
    var fresh = ann._local
      ? localActiveAnnouncements()
      : await fetchActiveAnnouncements(sess).catch(function () { return null; });
    if (!fresh) {
      annState.queue.unshift(ann);
      annState.showing = false;
      return;
    }
    var still = fresh.find(function (x) { return x.id === ann.id; });
    if (!still) {
      annState.showing = false;
      return showNextAnnouncement(email, sess);
    }
    ann = still;
    if (ann.enc) {
      // Personal notification: only this student's own account can
      // open it. Without their cloud session yet, wait — never mark
      // seen, never show ciphertext.
      try {
        if (!sess || !sess.uid) throw new Error("no-session");
        var opened = JSON.parse(await annDecrypt(sess.uid, email, ann.enc));
        ann = Object.assign({}, ann, { title: opened.title || "",
          text: opened.text || "", fileName: opened.fileName || "",
          linkUrl: opened.linkUrl || "", linkLabel: opened.linkLabel || "" });
      } catch (e) {
        annState.queue.unshift(ann);
        annState.showing = false;
        annState.lastCheckAt = 0;
        setTimeout(function () { checkAnnouncements(email, true); },
          cloudRetryDelay(15000));
        return;
      }
    }
    // Prepare the attachment before the countdown starts, so the full
    // countdown is the announcement itself, not a loading spinner.
    var mediaUrl = "", blobUrl = "", isPdf = ann.mimeType === "application/pdf";
    try {
      if (!sess) {
        // Same-browser announcement before cloud sign-in finished:
        // show the exact text now; the attachment follows the cloud
        // copy on other devices.
      } else if (ann.previewChunkCount) {
        var prev = await readAnnChunks(sess, ann, "-p", ann.previewChunkCount);
        if (prev == null) throw new Error("preview");
        if (ann.enc) prev = await annDecrypt(sess.uid, email, prev);
        mediaUrl = "data:" + (ann.previewMimeType || "image/jpeg") + ";base64," + prev;
        isPdf = false;
      } else if (ann.chunkCount && !isPdf) {
        var img = await readAnnChunks(sess, ann, "", ann.chunkCount);
        if (img == null) throw new Error("image");
        if (ann.enc) img = await annDecrypt(sess.uid, email, img);
        mediaUrl = "data:" + (ann.mimeType || "image/jpeg") + ";base64," + img;
      } else if (ann.chunkCount && isPdf) {
        var pdf = await readAnnChunks(sess, ann, "", ann.chunkCount);
        if (pdf == null) throw new Error("pdf");
        if (ann.enc) pdf = await annDecrypt(sess.uid, email, pdf);
        var bin = atob(pdf);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        blobUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      }
      if (mediaUrl) {
        await new Promise(function (resolve, reject) {
          var im = new Image();
          im.onload = function () { resolve(); };
          im.onerror = reject;
          im.src = mediaUrl;
        });
      }
    } catch (e) {
      // Attachment could not be fetched: do not mark seen, retry when
      // the connection is back so the student still gets it once.
      annState.queue.unshift(ann);
      annState.showing = false;
      annState.lastCheckAt = 0;
      setTimeout(function () { checkAnnouncements(email, true); }, cloudRetryDelay(30000));
      return;
    }
    if (annExpiredByDate(ann)) {
      annState.showing = false;
      return showNextAnnouncement(email, sess);
    }
    var kind = annKind(ann.kind);
    var accent = kind === "warning" ? "#E8A33D" : kind === "info" ? "#38BDF8" : "#2EAF6E";
    var kindLabel = kind === "warning" ? "⚠️ Warning" : kind === "info" ? "ℹ️ Information" : "📣 Announcement";
    var singleForMe = annTarget(ann.target) === "single";
    if (singleForMe) kindLabel = "🔔 Notification";
    // Android web crop fix: size to the DYNAMIC viewport (100dvh) so
    // Chrome's address bar is accounted for — the APK has no browser
    // chrome, which is why the same AD fitted there but cropped on
    // web. Header/countdown stay fixed at the top, the link button
    // stays pinned at the bottom, and only the middle text scrolls.
    var overlay = annEl("div",
      "position:fixed;inset:0;z-index:2147483000;background:#0B100D;color:#EDF4EF;" +
      "height:100vh;height:100dvh;max-height:100dvh;box-sizing:border-box;overflow:hidden;" +
      "display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;" +
      "padding-top:env(safe-area-inset-top,0px);padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))");
    overlay.setAttribute("role", "alertdialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", ann.title || kindLabel);
    overlay.tabIndex = -1;
    var barWrap = annEl("div", "height:6px;background:rgba(255,255,255,.14);flex:none");
    var bar = annEl("div", "height:100%;width:100%;background:" + accent);
    barWrap.appendChild(bar);
    overlay.appendChild(barWrap);
    var head = annEl("div",
      "display:flex;align-items:center;gap:10px;padding:12px 16px;flex:none;" +
      "background:#0B100D;position:relative;z-index:2;box-sizing:border-box");
    head.appendChild(annEl("span",
      "background:" + accent + ";color:#101613;font-weight:900;border-radius:999px;padding:5px 12px;font-size:14px",
      kindLabel));
    if (singleForMe) {
      head.appendChild(annEl("span",
        "background:rgba(255,255,255,.12);color:#EDF4EF;font-weight:900;border-radius:999px;padding:5px 12px;font-size:14px;white-space:nowrap",
        "👁️ View once"));
    }
    head.appendChild(annEl("span", "flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:800;color:#A3B8AB;font-size:14px",
      singleForMe ? "From Remedial UOG 2019 · only for you" : "From Remedial UOG 2019"));
    var count = annEl("span",
      "font-weight:900;font-size:16px;background:rgba(255,255,255,.1);border-radius:999px;padding:5px 12px",
      "15s");
    count.setAttribute("aria-label",
      "You can close this announcement in 15 seconds");
    head.appendChild(count);
    // X close sign: hidden during the 15-second countdown, shown when
    // it ends. Tapping it closes the AD; until then the AD stays open
    // (no second countdown, no auto-exit).
    var closeBtn = annEl("button",
      "display:none;align-items:center;justify-content:center;width:44px;height:44px;" +
      "border:0;border-radius:999px;background:rgba(255,255,255,.14);color:#EDF4EF;" +
      "font-size:22px;font-weight:900;line-height:1;cursor:pointer;flex:none",
      "✕");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close announcement");
    head.appendChild(closeBtn);
    overlay.appendChild(head);
    var mediaBox = null;
    if (mediaUrl || blobUrl) {
      mediaBox = annEl("div",
        "flex:1;min-height:0;display:flex;align-items:center;justify-content:center;" +
        "overflow:auto;background:#E8ECE9;margin:0 12px;border-radius:18px");
      if (mediaUrl) {
        var pic = annEl("img", "max-width:100%;max-height:100%;object-fit:contain;display:block");
        pic.src = mediaUrl;
        pic.alt = ann.title || ann.fileName || "Announcement image";
        mediaBox.appendChild(pic);
      }
      overlay.appendChild(mediaBox);
    }
    var hasMedia = !!(mediaUrl || blobUrl);
    // Scrollable middle only: flex:1 + min-height:0 lets this box take
    // exactly the space between the fixed header and the pinned link
    // button, and overflow-y:auto scrolls the full text inside it.
    var textBox = annEl("div",
      (hasMedia ? "flex:none;max-height:38%" : "flex:1 1 auto") +
      ";min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;" +
      "overscroll-behavior:contain;touch-action:pan-y;box-sizing:border-box;" +
      "display:flex;flex-direction:column;padding:16px 20px 20px;text-align:" +
      (hasMedia ? "left" : "center"));
    // The inner wrapper uses margin:auto, NOT justify-content:center
    // on the scroll box: centred flex content taller than its box is
    // clipped at the top (and spills behind the link button at the
    // bottom) and can never be scrolled into view — that was the
    // Android-web crop. With margin:auto a short AD still sits
    // centred, and a long AD scrolls from its first line to its last.
    var textInner = annEl("div",
      "width:100%;max-width:720px;box-sizing:border-box;margin:" +
      (hasMedia ? "0 auto" : "auto"));
    if (ann.title) {
      textInner.appendChild(annEl("h2",
        "margin:0 0 8px;font-size:26px;line-height:1.2;font-weight:900;overflow-wrap:anywhere", ann.title));
    }
    if (ann.text) {
      var body = annEl("p",
        "margin:0;font-size:18px;line-height:1.55;font-weight:700;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere",
        ann.text);
      textInner.appendChild(body);
    }
    if (ann.fileName) {
      textInner.appendChild(annEl("p",
        "margin:10px 0 0;font-size:14px;font-weight:800;color:#A3B8AB",
        "📎 " + ann.fileName));
    }
    textBox.appendChild(textInner);
    overlay.appendChild(textBox);
    var adLinkUrl = annLinkUrl(ann.linkUrl);
    if (adLinkUrl) {
      var adBrand = annLinkBrand(adLinkUrl);
      var adLinkText = annLinkLabel(adLinkUrl, ann.linkLabel);
      var linkWrap = annEl("div",
        "flex:none;padding:4px 16px 16px;background:#0B100D;position:relative;z-index:2;box-sizing:border-box");
      var linkBtn = annEl("a",
        "display:flex;align-items:center;justify-content:center;gap:10px;" +
        "min-height:58px;padding:14px 22px;border-radius:999px;background:" +
        adBrand.color + ";color:#FFFFFF;font-size:18px;font-weight:900;" +
        "text-decoration:none;text-align:center;word-break:break-word;" +
        "box-shadow:0 10px 28px rgba(0,0,0,.35)");
      linkBtn.href = adLinkUrl;
      linkBtn.target = "_blank";
      linkBtn.rel = "noopener noreferrer";
      linkBtn.setAttribute("aria-label", adLinkText + " (opens in a new tab)");
      var linkIcon = annEl("span", "flex:none;font-size:20px;line-height:1", adBrand.icon);
      linkIcon.setAttribute("aria-hidden", "true");
      linkBtn.appendChild(linkIcon);
      linkBtn.appendChild(annEl("span", "min-width:0", adLinkText));
      var linkArrow = annEl("span", "flex:none;font-size:18px;line-height:1", "\u2197");
      linkArrow.setAttribute("aria-hidden", "true");
      linkBtn.appendChild(linkArrow);
      linkWrap.appendChild(linkBtn);
      overlay.appendChild(linkWrap);
    }
    document.body.appendChild(overlay);
    try { textBox.scrollTop = 0; } catch (e) {}
    try { overlay.focus({ preventScroll: true }); } catch (e) {
      try { overlay.focus(); } catch (e2) {}
      try { textBox.scrollTop = 0; } catch (e3) {}
    }
    var pdfRoot = null;
    var begin = function () {
      // NOT seen yet: refreshing/closing during the countdown shows
      // this AD again on next open. Seen is recorded only when the
      // countdown finishes below (the X appears). After that the AD
      // stays open until the student taps X — or refreshes, in which
      // case seen is already recorded so it never re-shows. There is
      // no second countdown and no auto-exit.
      var closed = false, tick = null;
      var closeAd = function () {
        if (closed) return;
        closed = true;
        if (tick) clearInterval(tick);
        try { if (pdfRoot) pdfRoot.unmount(); } catch (e) {}
        if (blobUrl) { try { URL.revokeObjectURL(blobUrl); } catch (e) {} }
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        annState.showing = false;
        if (annState.queue.length) showNextAnnouncement(email, sess);
      };
      closeBtn.addEventListener("click", closeAd);
      // 15-second countdown. The AD does NOT exit when it ends — the
      // X sign appears instead, and the AD stays until X is tapped.
      var started = Date.now();
      tick = setInterval(function () {
        var left = Math.max(0, 15000 - (Date.now() - started));
        count.textContent = Math.ceil(left / 1000) + "s";
        bar.style.width = (left / 150) + "%";
      }, 100);
      setTimeout(function () {
        if (closed) return;
        clearInterval(tick);
        // Countdown finished: now it counts as seen (account + this
        // device, synced), so it never repeats — whether the student
        // then taps X or refreshes the page. No second countdown:
        // the AD stays open until X is tapped.
        markAnnSeen(email, ann.id);
        count.style.display = "none";
        bar.style.width = "0%";
        closeBtn.style.display = "flex";
        try { closeBtn.focus({ preventScroll: true }); } catch (e) {
          try { closeBtn.focus(); } catch (e2) {}
        }
      }, 15000);
    };
    if (blobUrl && mediaBox) {
      // PDF with no first-page preview: render page 1 with the app's
      // own PDF viewer, and start the countdown once it is visible.
      var startedPdf = false;
      var startOnce = function () { if (!startedPdf) { startedPdf = true; begin(); } };
      var fallback = function () {
        if (startedPdf) return;
        mediaBox.innerHTML = "";
        var frame = annEl("iframe", "width:100%;height:100%;border:0;background:#fff");
        frame.src = blobUrl + "#page=1&toolbar=0&navpanes=0&view=FitH";
        frame.title = ann.title || ann.fileName || "Announcement PDF";
        mediaBox.appendChild(frame);
        setTimeout(startOnce, 600);
      };
      try {
        var loadPdf = window.__reduogLoadPdf;
        Promise.resolve(loadPdf ? loadPdf() : null).then(function () {
          var Viewer = window.__reduogRealE6 || window.e6;
          if (!Viewer || !window.D3 || !window.y) { fallback(); return; }
          var holder = annEl("div", "width:100%;background:#fff");
          mediaBox.innerHTML = "";
          mediaBox.appendChild(holder);
          pdfRoot = window.D3(holder);
          pdfRoot.render(window.y(Viewer, { src: blobUrl, initialPage: 1,
            ariaLabel: ann.title || "Announcement PDF",
            labels: { loading: "Opening the PDF…", loadError: "This PDF could not be opened." } }));
          var waited = 0;
          var poll = setInterval(function () {
            waited += 200;
            var canvas = holder.querySelector("canvas");
            if (canvas && canvas.width > 0 && !canvas.hidden) {
              clearInterval(poll);
              setTimeout(startOnce, 250);
            } else if (waited > 6000) {
              clearInterval(poll);
              startOnce();
            }
          }, 200);
        }).catch(fallback);
      } catch (e) { fallback(); }
    } else {
      begin();
    }
  }
  // Presence heartbeat: while a student is signed in and the app is
  // open, a tiny presence doc under their own Firebase account is
  // refreshed, so the admin panel can show "Online now" and the exact
  // last-active time. Closing / hiding the app marks them offline.
  var presenceLastWrite = {};
  async function presenceHeartbeat(email, online, keepalive) {
    email = String(email || currentSessionEmail() || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return;
    var nowMs = Date.now();
    try {
      var db = load();
      var a = find(db, email);
      if (a && a.role !== "admin") {
        a.lastSeenAt = nowMs;
        a.onlineUntil = online ? nowMs + 150000 : nowMs;
        save(db);
      }
    } catch (e) {}
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    // One presence write a minute is plenty (the stamp stays valid
    // for 150s); writing every 30s from every student burned the
    // shared write quota for no visible gain. Going offline still
    // writes at once, unless the cloud gate is paused — the stamp
    // then simply expires on its own.
    if (online && nowMs - (presenceLastWrite[email] || 0) < 55000) return;
    if (cloudPaused()) return;
    try {
      var sess = await fbSessionFor(email, false);
      if (!sess) return;
      presenceLastWrite[email] = nowMs;
      await fsPatch("users/" + encodeURIComponent(sess.uid) + "/sync/presence", sess,
        { email: email, lastSeenAt: nowMs, onlineUntil: online ? nowMs + 150000 : nowMs },
        nowMs, !!keepalive);
    } catch (e) {}
  }

  // Live unlock/lock check: while a student is signed in and online,
  // re-read ONLY their own admin override every few seconds, so an
  // admin Unlock all / Lock back lands on the open screen by itself —
  // no reload, sign-out or waiting for the next full sync (which is
  // throttled to 5 minutes). Nothing else is touched: stream, subjects,
  // progress and every other field stay exactly as they are, and a
  // stale override older than the last applied one can never re-unlock
  // a student the admin already locked back.
  var unlockLiveState = { checking: false, lastAt: 0, tick: 0, filesHash: "",
    nextAt: 0, lastChangeAt: 0, lastOverrideAt: 0, lastLiveDocAt: 0 };
  async function checkStudentLive(email, force) {
    email = String(email || currentSessionEmail() || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL || unlockLiveState.checking) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    if (cloudPaused()) return;
    if (!force && Date.now() < unlockLiveState.nextAt) return;
    if (!liveLeader(email)) return;
    unlockLiveState.checking = true;
    unlockLiveState.lastAt = Date.now();
    unlockLiveState.tick++;
    // Fast while things are changing (and just after opening), then
    // a calm pace: lock/unlock, AD and block still land within
    // seconds, but an idle open app no longer spends the shared
    // quota that every other student needs to stay live.
    var pace = (Date.now() - unlockLiveState.lastChangeAt < 120000 ||
      unlockLiveState.tick <= 15) ? 4000 : 15000;
    unlockLiveState.nextAt = Date.now() + pace;
    try {
      if (!validStudentSession(email)) return;
      var sess = await fbSessionFor(email, false);
      if (!sess) {
        await checkLocalAnnouncements(email).catch(function () {});
        return;
      }
      // One read per tick: the shared files doc carries lock state,
      // announcements, APK lock and library files. The per-student
      // override (block/profile/reset) and the own-account live
      // index change rarely, so they ride along once a minute /
      // every 20 seconds instead of on every tick.
      var nowMs = Date.now();
      var wantOverride = force || nowMs - unlockLiveState.lastOverrideAt > 60000;
      var wantLiveIndex = force || nowMs - unlockLiveState.lastLiveDocAt > 20000;
      if (wantOverride) unlockLiveState.lastOverrideAt = nowMs;
      if (wantLiveIndex) unlockLiveState.lastLiveDocAt = nowMs;
      var results = await Promise.all([
        fsGet("reduogAdmin/files", sess),
        wantOverride ? fsGet(overrideDocPath(email), sess) : Promise.resolve(null),
        wantLiveIndex
          ? fsGet("users/" + encodeURIComponent(sess.uid) + "/sync/live", sess)
          : Promise.resolve(null)
      ]);
      var filesDoc = results[0], ovDoc = results[1], liveDoc = results[2];
      var db = load();
      var snapshotRaw = lsGet(DB_KEY);
      var a = find(db, email);
      if (!a || a.role === "admin") return;
      var before = JSON.stringify([a.unlockAll, a.unlockAllAt, a.blocked,
        a.profileUpdatedAt, a.passwordUpdatedAt, db.files.map(function (f) { return f.id; })]);
      // Admin override first (block/profile/reset/delete/unlock),
      // then the shared lock state — newest unlockAllAt always wins,
      // so the screen is exactly locked or exactly unlocked.
      if (ovDoc && ovDoc.data && ovDoc.data.override) {
        await applyOverride(db, a, ovDoc.data.override);
      }
      var annList = null;
      if (filesDoc.data) {
        if (adoptApkForce(db, filesDoc.data.apkForceUpdate)) {
          saveMerged(db, snapshotRaw);
          db = load(); a = find(db, email) || a;
        }
        try { apkForceEvaluate(); } catch (e) {}
        var lockEntry = unlockEntryFor(filesDoc.data.unlockStates, email);
        if (lockEntry && (lockEntry.unlockAllAt || 0) >= (a.unlockAllAt || 0)) {
          a.unlockAll = lockEntry.unlockAll;
          a.unlockAllAt = Math.max(a.unlockAllAt || 0, lockEntry.unlockAllAt || 0);
        }
        applyAutoUnlock(a);
        annList = Array.isArray(filesDoc.data.announcements)
          ? filesDoc.data.announcements : [];
        var filesHash = hashStr(JSON.stringify(filesDoc.data.filesMeta || []) +
          JSON.stringify(filesDoc.data.fileDeleted || {}));
        if (filesHash !== unlockLiveState.filesHash) {
          unlockLiveState.filesHash = filesHash;
          if (filesDoc.data.fileDeleted) {
            db.fileDeleted = mergeDeleted(db.fileDeleted || {}, filesDoc.data.fileDeleted);
            db.files = db.files.filter(function (f) { return !db.fileDeleted[f.id]; });
          }
          if (filesDoc.data.filesMeta && filesDoc.data.filesMeta.length) {
            await mergeAdminFiles(db, filesDoc.data.filesMeta, sess, "reduogAdmin/");
          }
        }
      }
      var after = JSON.stringify([a.unlockAll, a.unlockAllAt, a.blocked,
        a.profileUpdatedAt, a.passwordUpdatedAt, db.files.map(function (f) { return f.id; })]);
      if (before !== after) {
        unlockLiveState.lastChangeAt = Date.now();
        a.syncUpdatedAt = Date.now();
        saveMerged(db, snapshotRaw);
        try { window.__reduogUnlockAll = effectiveUnlockAll(a); } catch (e) {}
        refreshUi();
        scheduleStudentPush(email);
      }
      // AD: cloud active list merged with the same-browser copy.
      var localList = localActiveAnnouncements();
      var mergedAnn = (annList || []).slice();
      localList.forEach(function (ann) {
        if (!mergedAnn.some(function (x) { return x.id === ann.id; })) mergedAnn.push(ann);
      });
      if (mergedAnn.length) await queueAnnouncements(email, sess, mergedAnn);
      // Own account changed on another browser/APK (progress,
      // profile/settings, notes, chats, mock): pull + merge exact.
      if (liveDoc && liveDoc.data && liveDoc.data.hashes) {
        var liveHash = hashStr(JSON.stringify(liveDoc.data));
        var seenHash = lsGet(liveSeenKey(email));
        if (seenHash !== liveHash) {
          lsSet(liveSeenKey(email), liveHash);
          var meta = metaFor(email);
          if (seenHash || (liveDoc.updatedAt || 0) > (meta.lastPull || 0) + 2000) {
            await ensureStudentSync(load(), email, true).catch(function () {});
            refreshUi();
          }
        }
      }
    } catch (e) {
    } finally { unlockLiveState.checking = false; }
  }
  async function checkUnlockLive(email) {
    return checkStudentLive(email, false);
  }

  // Watermarks start at "just before the panel opened": the full
  // pull brings every existing student, the live check only needs
  // what changes from now on — querying from zero re-read the whole
  // registry (up to 100 documents) on the first tick.
  var adminLiveState = { checking: false, lastAt: 0, tick: 0, nextAt: 0,
    registryWatermark: Date.now() - 120000, registryHashes: {},
    presenceWatermark: Date.now() - 120000, presenceHashes: {},
    lastPresenceAt: 0, lastAdminDocAt: 0, lastChangeAt: 0 };
  async function checkAdminLive(force) {
    if (adminLiveState.checking) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      updateAdminCloudBanner();
      return;
    }
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    if (currentSessionEmail() !== ADMIN_EMAIL) return;
    if (cloudPaused()) { updateAdminCloudBanner(); return; }
    if (!force && Date.now() < adminLiveState.nextAt) return;
    if (!liveLeader(ADMIN_EMAIL)) return;
    adminLiveState.checking = true;
    adminLiveState.lastAt = Date.now();
    // Fast while students are changing (and just after opening),
    // calmer when the panel is idle — same live feel, half the
    // shared-quota spend of an all-day open panel.
    adminLiveState.nextAt = Date.now() +
      ((Date.now() - adminLiveState.lastChangeAt < 120000 ||
        adminLiveState.tick <= 15) ? 4000 : 12000);
    adminLiveState.tick++;
    try {
      var sess = await fbSessionFor(ADMIN_EMAIL, true);
      if (!sess) {
        // Another window may already be connected (shared status):
        // never show this window an error for a connection that is
        // working in the same browser.
        if (!adoptSharedAdminCloudStatus()) {
          cloudStatus.adminAuth = false;
          noteAdminCloudResult();
        }
        updateAdminCloudBanner();
        return;
      }
      var nowMs = Date.now();
      var wantPresence = force || nowMs - adminLiveState.lastPresenceAt > 30000;
      var wantAdminDoc = force || nowMs - adminLiveState.lastAdminDocAt > 30000;
      if (wantPresence) adminLiveState.lastPresenceAt = nowMs;
      if (wantAdminDoc) adminLiveState.lastAdminDocAt = nowMs;
      // A 5-second overlap (not 30) catches late-arriving writes
      // without re-reading every recently-changed student on every
      // tick — each returned document costs a quota read.
      var results = await Promise.all([
        fsQueryChanged("reduogRegistry", sess,
          Math.max(0, adminLiveState.registryWatermark - 5000), false),
        wantPresence
          ? fsQueryChanged("sync", sess,
              Math.max(0, adminLiveState.presenceWatermark - 5000), true)
          : Promise.resolve(null),
        wantAdminDoc
          ? fsGetUpdatedAt("users/" + encodeURIComponent(sess.uid) + "/sync/admin", sess)
          : Promise.resolve(undefined)
      ]);
      var registryDocs = results[0], presenceDocs = results[1], adminDocAt = results[2];
      // A successful live read proves the cloud connection in this
      // window: clear any earlier "not connected" state at once, so
      // the warning never outlives the connection it reported. The
      // admin-doc check counts even when its timestamp is 0 (request
      // succeeded, document simply has no timestamp yet).
      if (registryDocs || presenceDocs ||
          (adminDocAt !== null && adminDocAt !== undefined)) {
        cloudStatus.adminAuth = true;
        if (registryDocs) cloudStatus.registryReadable = true;
        if (registryDocs || presenceDocs) cloudStatus.liveReadable = true;
        if (adminDocAt !== null && adminDocAt !== undefined) {
          cloudStatus.ownDocReadable = true;
        }
        cloudStatus.lastError = "";
        cloudStatus.lastAdminPullAt = Date.now();
        noteAdminCloudResult();
        updateAdminCloudBanner();
      } else {
        // Nothing read this tick (quota, connection or refusal):
        // keep showing the saved panel, record why, and let the
        // governor pace the silent retry — no error banner.
        var st = fsQueryChanged.lastStatus;
        cloudStatus.lastError = st === 429 ? "quota"
          : (st === 401 || st === 403) ? "denied" : "network";
        noteAdminCloudResult();
        updateAdminCloudBanner();
      }
      var db = load();
      var snapshotRaw = lsGet(DB_KEY);
      var changed = false;
      if (registryDocs) {
        registryDocs.forEach(function (doc) {
          var snap = doc.data && doc.data.account;
          if (!snap || !snap.email) return;
          var email = String(snap.email).toLowerCase();
          if (email === ADMIN_EMAIL) return;
          adminLiveState.registryWatermark = Math.max(
            adminLiveState.registryWatermark,
            Math.min(doc.updatedAt || 0, Date.now() + 5000));
          var hash = hashStr(JSON.stringify(doc.data));
          if (adminLiveState.registryHashes[email] === hash) return;
          adminLiveState.registryHashes[email] = hash;
          var a = find(db, email);
          if (!a) { a = newAccount(email, snap.provider || "firebase"); db.accounts.push(a); }
          mergeAccount(a, snap, snap.syncUpdatedAt || doc.updatedAt || 0);
          mergeSnapExtras(email, snap);
          changed = true;
        });
      }
      if (presenceDocs) {
        presenceDocs.forEach(function (doc) {
          if (!doc.data || !doc.data.email) return;
          if (String(doc.name || "").slice(-14) !== "/sync/presence") return;
          var email = String(doc.data.email).toLowerCase();
          adminLiveState.presenceWatermark = Math.max(
            adminLiveState.presenceWatermark,
            Math.min(doc.updatedAt || 0, Date.now() + 5000));
          var hash = hashStr(JSON.stringify(doc.data));
          if (adminLiveState.presenceHashes[email] === hash) return;
          adminLiveState.presenceHashes[email] = hash;
          var a = find(db, email);
          if (!a) return;
          var lastSeen = Math.max(a.lastSeenAt || 0, doc.data.lastSeenAt || 0);
          var onlineUntil = doc.data.onlineUntil || 0;
          if (lastSeen !== (a.lastSeenAt || 0) || onlineUntil !== (a.onlineUntil || 0)) {
            a.lastSeenAt = lastSeen;
            a.onlineUntil = onlineUntil;
            changed = true;
          }
        });
      }
      if (changed) {
        adminLiveState.lastChangeAt = Date.now();
        // Admin overrides stay exact over student mirrors: a stale
        // mirror can never undo lock/block/profile/delete.
        var ovs = adminOverrides(db);
        for (var email2 in ovs) {
          var target = find(db, email2);
          if (!target) continue;
          if (ovs[email2].deleted) {
            db.accounts = db.accounts.filter(function (x) { return x.email !== email2; });
            killSessionsFor(db, email2);
          } else {
            await applyOverride(db, target, ovs[email2]);
          }
        }
        saveMerged(db, snapshotRaw);
        refreshUi();
      }
      // Another admin browser changed state (lock/AD/files/users):
      // pull the full admin state and broadcast it to sibling windows.
      if (adminDocAt) {
        if (!adminSync.adminDocUpdatedAt) {
          adminSync.adminDocUpdatedAt = adminDocAt;
        } else if (adminDocAt > adminSync.adminDocUpdatedAt + 1000 &&
            Date.now() - (adminSync.lastPushAt || 0) > 3000) {
          adminSync.adminDocUpdatedAt = adminDocAt;
          await ensureAdminSync(load(), true).catch(function () {});
          refreshUi();
        }
      }
    } catch (e) {
    } finally { adminLiveState.checking = false; }
  }

  // Pull EVERY signed-up account into the admin view: the admin's own
  // saved registry, every student's reduogRegistry mirror, and every
  // users/{uid}/sync/account document. Sources are merged (newer wins,
  // lists unioned) and nothing local is removed except accounts the
  // admin deleted. If the Firestore rules still deny the cross-account
  // reads, the local/own-registry accounts still show and cloudStatus
  // records the denial for the admin banner — data is never cleared.
  async function adminPull(db) {
    var sess = await fbSessionFor(ADMIN_EMAIL, true);
    if (!sess) {
      if (!adoptSharedAdminCloudStatus()) {
        cloudStatus.adminAuth = false;
        noteAdminCloudResult();
      }
      updateAdminCloudBanner();
      return false;
    }
    cloudStatus.adminAuth = true;
    var doc = await fsGet("users/" + encodeURIComponent(sess.uid) + "/sync/admin", sess);
    // Only a refusal proves access is gone; quota/connection failures
    // keep the last known state (saved panel keeps showing).
    if (!doc.denied) cloudStatus.ownDocReadable = true;
    else if (doc.status === 401 || doc.status === 403) {
      cloudStatus.ownDocReadable = false;
    }
    if (doc.updatedAt) adminSync.adminDocUpdatedAt = doc.updatedAt;
    var state = doc.data || {};
    var registry = clone(state.registry || {});
    var overrides = state.overrides || {};
    function take(snap, updatedAt) {
      if (!snap || !snap.email) return;
      if (updatedAt) {
        adminLiveState.registryWatermark = Math.max(
          adminLiveState.registryWatermark,
          Math.min(updatedAt, Date.now() + 5000));
      }
      var email = String(snap.email).toLowerCase();
      if (email === ADMIN_EMAIL) return;
      snap.email = email;
      var prev = registry[email];
      if (!prev) { registry[email] = snap; return; }
      var newer = (updatedAt || 0) > (prev.syncUpdatedAt || 0) ||
        (snap.syncUpdatedAt || 0) > (prev.syncUpdatedAt || 0);
      var keep = newer ? snap : prev, other = newer ? prev : snap;
      keep.notes = mergeById(keep.notes, other.notes, null, 100);
      keep.chats = mergeById(keep.chats, other.chats, null, 30);
      keep.mockHistory = unionBy(keep.mockHistory, other.mockHistory, function (x) {
        return x.id || [x.subjectId, x.year, x.finishedAt].join("|");
      }, 50);
      keep.attempts = unionBy(keep.attempts, other.attempts, function (x) {
        return [x.questionId, x.createdAt, x.correct].join("|");
      }, 500);
      keep.activity = unionBy(keep.activity, other.activity, function (x) {
        return [x.type, x.detail, x.createdAt].join("|");
      }, 100);
      if (!keep.uid && other.uid) keep.uid = other.uid;
      keep.lastSeenAt = Math.max(keep.lastSeenAt || 0, other.lastSeenAt || 0);
      keep.onlineUntil = Math.max(keep.onlineUntil || 0, other.onlineUntil || 0);
      keep.announcementSeen = Object.assign({}, other.announcementSeen || {}, keep.announcementSeen || {});
      // Lock state is decided ONLY by unlockAllAt: a stale student
      // mirror pushed after the admin locked/unlocked (newer sync
      // time, older unlockAllAt) must never flip the panel back.
      if ((other.unlockAllAt || 0) > (keep.unlockAllAt || 0)) {
        keep.unlockAll = !!other.unlockAll;
        keep.unlockAllAt = other.unlockAllAt || 0;
      }
      if (isAutoUnlockEmail(email)) {
        keep.unlockAll = true;
        keep.unlockAllAt = Math.max(keep.unlockAllAt || 0,
          other.unlockAllAt || 0, AUTO_UNLOCK_AT);
      }
      registry[email] = keep;
    }
    mergeAnnouncements(db, state.announcements || []);
    adoptApkForce(db, state.apkForceUpdate);
    // Recover active announcements from the student-readable doc too
    // (e.g. metadata published but the admin-state push was cut
    // off) — only when the admin state has none, to save the read.
    var annDoc = (state.announcements || []).length
      ? { data: null }
      : await fsGet("reduogAdmin/files", sess);
    if (annDoc.data && Array.isArray(annDoc.data.announcements)) {
      mergeAnnouncements(db, annDoc.data.announcements.map(function (a) {
        return Object.assign({}, a, { status: "active" });
      }));
    }
    if (annDoc.data) adoptApkForce(db, annDoc.data.apkForceUpdate);
    // Quota-safe: listing the whole registry costs one read per
    // student, so do it at most every 5 minutes — the live
    // changed-query already delivers everything newer in between.
    // First pull after sign-in/load always lists (prefetch).
    var registryDocs, registryListStatus;
    if (adminSync.lastRegistryListAt &&
        Date.now() - adminSync.lastRegistryListAt < 5 * 60 * 1000) {
      registryDocs = [];
      registryListStatus = 200;
    } else {
      registryDocs = await fsListDocs("reduogRegistry", sess);
      registryListStatus = fsListDocs.lastStatus;
      if (registryDocs && registryDocs.length) adminSync.lastRegistryListAt = Date.now();
    }
    // Only a refusal (401/403) marks the list unreadable; quota or a
    // connection failure keeps the last known good state.
    if (registryDocs) cloudStatus.registryReadable = true;
    else if (registryListStatus === 401 || registryListStatus === 403) {
      cloudStatus.registryReadable = false;
    }
    if (registryDocs) {
      registryDocs.forEach(function (rd) {
        if (rd.data && rd.data.account) take(rd.data.account, rd.updatedAt);
      });
    }
    // The users/* walk (2+ reads per student) is only a backup for
    // accounts with no registry mirror. When the registry reads
    // fine it already carries every student, so walk users at most
    // every 30 minutes — or at once when the registry failed.
    var wantUsers = !registryDocs ||
      (registryDocs.length === 0 && !adminSync.lastRegistryListAt) ||
      Date.now() - (adminSync.lastUsersPullAt || 0) > 12 * 60 * 60 * 1000;
    var userIds = null;
    if (wantUsers) {
      var userDocsList = await fsListDocs("users", sess);
      if (userDocsList) {
        adminSync.lastUsersPullAt = Date.now();
        userIds = userDocsList.map(function (d) {
          return decodeURIComponent(String(d.name || "").split("/").pop() || "");
        }).filter(Boolean);
      }
      if (userDocsList) cloudStatus.usersReadable = true;
      else if (fsListDocs.lastStatus === 401 || fsListDocs.lastStatus === 403) {
        cloudStatus.usersReadable = false;
      }
    }
    cloudStatus.lastError = (cloudStatus.registryReadable ||
        cloudStatus.usersReadable || cloudStatus.ownDocReadable)
      ? "" : (registryListStatus === 429 || fsListDocs.lastStatus === 429 ||
          doc.status === 429)
        ? "quota"
        : (registryListStatus === 401 || registryListStatus === 403 ||
            fsListDocs.lastStatus === 401 || fsListDocs.lastStatus === 403)
          ? "denied" : "network";
    if (userIds) {
      var studentIds = userIds.filter(function (id) { return id !== sess.uid; });
      var userDocs = await mapBatch(studentIds, 10, async function (id) {
        var presenceDoc = await fsGet("users/" + encodeURIComponent(id) + "/sync/presence", sess);
        var presence = presenceDoc.data || null;
        var ud = await fsGet("users/" + encodeURIComponent(id) + "/sync/account", sess);
        if (ud.data && ud.data.account) ud.data.account.uid = id;
        if (ud.data && ud.data.account && presence) {
          ud.data.account.lastSeenAt = Math.max(ud.data.account.lastSeenAt || 0, presence.lastSeenAt || 0);
          ud.data.account.onlineUntil = presence.onlineUntil || ud.data.account.onlineUntil || 0;
        }
        if (ud.data && ud.data.account && ud.data.account.email) return ud;
        // Account doc missing: the parent doc still proves the sign-up.
        var pd = await fsGet("users/" + encodeURIComponent(id), sess);
        if (pd.data && pd.data.email) {
          return { data: { account: { email: pd.data.email, uid: id, provider: "firebase",
            role: "student", blocked: false, createdAt: "", kyc: null, profile: null,
            attempts: [], sessions: [], units: [], activity: [],
            syncUpdatedAt: pd.updatedAt || 0, profileUpdatedAt: 0 } },
            updatedAt: pd.updatedAt || 0 };
        }
        return ud;
      });
      userDocs.forEach(function (ud) {
        if (ud.data && ud.data.account) take(ud.data.account, ud.updatedAt);
      });
    }
    cloudStatus.studentsFromCloud = Object.keys(registry).length;
    cloudStatus.lastAdminPullAt = Date.now();
    // Nothing readable at all in THIS pull: keep local data exactly
    // as it is and do not let a later push overwrite the cloud
    // registry. (Judged by the actual results, not the last-known
    // banner state above, which survives transient failures.)
    if (doc.denied && !registryDocs && !userIds) {
      noteAdminCloudResult();
      updateAdminCloudBanner();
      return false;
    }
    db = load();
    var snapshotRaw = lsGet(DB_KEY);
    mergeAnnouncements(db, state.announcements || []);
    adoptApkForce(db, state.apkForceUpdate);
    if (annDoc.data) adoptApkForce(db, annDoc.data.apkForceUpdate);
    if (annDoc.data && Array.isArray(annDoc.data.announcements)) {
      mergeAnnouncements(db, annDoc.data.announcements.map(function (a) {
        return Object.assign({}, a, { status: "active" });
      }));
    }
    Object.keys(registry).forEach(function (email) {
      if (email === ADMIN_EMAIL) return;
      var snap = registry[email];
      var a = find(db, email);
      if (!a) { a = newAccount(email, snap.provider || "firebase"); db.accounts.push(a); }
      mergeAccount(a, snap, snap.syncUpdatedAt || 0);
      mergeSnapExtras(email, snap);
    });
    var localOverrides = adminOverrides(db);
    Object.keys(overrides).forEach(function (email) {
      var cur = localOverrides[email];
      if (!cur || (overrides[email].updatedAt || 0) > (cur.updatedAt || 0)) {
        localOverrides[email] = clone(overrides[email]);
      }
    });
    if (state.fileDeleted) {
      db.fileDeleted = mergeDeleted(db.fileDeleted || {}, state.fileDeleted);
      db.files = db.files.filter(function (f) { return !db.fileDeleted[f.id]; });
    }
    if (state.nextFileId) db.nextFileId = Math.max(db.nextFileId || 1, state.nextFileId);
    if (state.filesMeta && state.filesMeta.length) {
      await mergeAdminFiles(db, state.filesMeta, sess, "users/" + encodeURIComponent(sess.uid) + "/sync/");
    }
    for (var email2 in localOverrides) {
      var target = find(db, email2);
      if (!target) continue;
      if (localOverrides[email2].deleted) {
        db.accounts = db.accounts.filter(function (x) { return x.email !== email2; });
        killSessionsFor(db, email2);
      } else {
        await applyOverride(db, target, localOverrides[email2]);
      }
    }
    saveMerged(db, snapshotRaw);
    adminSync.pulledAt = Date.now();
    adminSync.pullOk = true;
    noteAdminCloudResult();
    publishAdminCloudStatus(true);
    updateAdminCloudBanner();
    return true;
  }

  async function adminPush(keepalive) {
    var sess = await fbSessionFor(ADMIN_EMAIL, true);
    if (!sess) return false;
    if (!adminSync.pullOk) {
      await ensureAdminSync(load(), false);
      if (!adminSync.pullOk) {
        clearTimeout(pushTimers.__admin);
        pushTimers.__admin = setTimeout(function () { adminPush().catch(function () {}); },
          cloudRetryDelay(30000));
        return false;
      }
    }
    var db = load();
    finalizeQueuedAnnouncements(db);
    var registry = {};
    db.accounts.forEach(function (a) {
      if (a.role === "admin" || a.email === ADMIN_EMAIL) return;
      registry[a.email] = registrySnapshot(a, db);
    });
    // Never clear the permanent admin data: an empty local registry
    // (fresh browser, pull not merged yet) must not overwrite the cloud.
    if (Object.keys(registry).length === 0 &&
        Object.keys(adminOverrides(db)).length === 0 &&
        db.files.length === 0 && announcementsOf(db).length === 0 &&
        !normalizeApkForce(db.apkForceUpdate) &&
        !Object.keys(db.fileDeleted || {}).length) return true;
    var filesMeta = db.files.map(function (f) {
      return { id: f.id, subjectId: f.subjectId, unitId: f.unitId, title: f.title,
        fileName: f.fileName, mimeType: f.mimeType, sizeBytes: f.sizeBytes, createdAt: f.createdAt };
    });
    var state = fitCloud({ registry: registry, overrides: adminOverrides(db),
      apkForceUpdate: normalizeApkForce(db.apkForceUpdate),
      announcements: announcementsOf(db).slice(0, 100),
      filesMeta: filesMeta, fileDeleted: db.fileDeleted || {}, nextFileId: db.nextFileId || 1 }, [
      function (c) { Object.keys(c.registry).forEach(function (e) {
        c.registry[e].notes = (c.registry[e].notes || []).slice(0, 30);
        c.registry[e].chats = (c.registry[e].chats || []).slice(0, 10); }); },
      function (c) { Object.keys(c.registry).forEach(function (e) {
        c.registry[e].notes = (c.registry[e].notes || []).slice(0, 10);
        c.registry[e].chats = []; }); },
      function (c) { Object.keys(c.registry).forEach(function (e) {
        c.registry[e].attempts = c.registry[e].attempts.slice(0, 150);
        c.registry[e].activity = c.registry[e].activity.slice(0, 40); }); },
      function (c) { Object.keys(c.registry).forEach(function (e) {
        c.registry[e].attempts = c.registry[e].attempts.slice(0, 40);
        c.registry[e].activity = c.registry[e].activity.slice(0, 15);
        c.registry[e].mockHistory = []; }); },
      function (c) { Object.keys(c.registry).forEach(function (e) {
        c.registry[e].attempts = c.registry[e].attempts.slice(0, 10);
        c.registry[e].activity = c.registry[e].activity.slice(0, 5); }); },
      function (c) { Object.keys(c.registry).forEach(function (e) {
        c.registry[e].attempts = []; c.registry[e].activity = [];
        c.registry[e].notes = []; c.registry[e].chats = [];
        c.registry[e].sessions = []; c.registry[e].units = []; }); },
      function (c) { (c.announcements || []).forEach(function (a) { delete a.thumbDataUrl; }); }
    ]);
    var hash = hashStr(JSON.stringify(state) + JSON.stringify(normalizeApkForce(db.apkForceUpdate)) + db.files.map(function (f) { return f.id; }).join(",") +
      announcementsOf(db).map(function (a) { return a.id + a.status + (a.updatedAt || 0); }).join(","));
    // Student-readable lock state FIRST — before the big admin
    // state and library files: unlock/lock is the one thing the
    // student's phone reads live, so it must land even if the admin
    // signs out or closes the app right after tapping it. It rides
    // in reduogAdmin/files (unlockStates, email-hashed keys); the
    // old per-student override docs were rejected by Firebase on
    // write (400) and denied to students on read (403) — verified
    // live 2026-12-16 — so they are no longer written. The registry
    // itself stays admin-only. publishAnnouncements re-reads the
    // latest saved state and merges published states newest-first,
    // so an older push can never overwrite a newer Lock back /
    // Unlock all.
    var overridesHash = hashStr(JSON.stringify(unlockStatesPayload(load())) +
      JSON.stringify(normalizeApkForce(load().apkForceUpdate)));
    var overridesOk = true;
    if (keepalive || adminSync.overridesPushedHash !== overridesHash) {
      var publishResults = await Promise.all([
        publishAnnouncements(load(), sess).catch(function () { return false; }),
        publishChangedOverrides(load(), sess).catch(function () { return false; })
      ]);
      overridesOk = publishResults.every(Boolean);
      if (overridesOk) adminSync.overridesPushedHash = overridesHash;
    }
    // Skip the state write only when it is known pushed AND the
    // lock state above is known published — a failed publish (e.g.
    // Lock back) must retry, never be hidden by hashes.
    if (!keepalive && adminSync.pushedHash === hash && overridesOk) return true;
    var adminWriteAt = Date.now();
    var ok = await fsPatch("users/" + encodeURIComponent(sess.uid) + "/sync/admin",
      sess, state, adminWriteAt, keepalive);
    if (ok) {
      adminSync.adminDocUpdatedAt = adminWriteAt;
      adminSync.lastPushAt = Date.now();
    }
    // Library file contents, one document per file (data URLs can be large).
    for (var i = 0; i < db.files.length; i++) {
      var f = db.files[i];
      if (!f.url) continue;
      await fsPatch("users/" + encodeURIComponent(sess.uid) + "/sync/file-" + f.id,
        sess, { file: f }, Date.now(), keepalive);
      // Copy students can read once the rules allow it.
      await fsPatch("reduogAdmin/file-" + f.id, sess, { file: f }, Date.now()).catch(function () {});
    }
    // Docs students may read: ONLY their own override and the public
    // library file list. The registry above stays in the admin-only
    // document and is never written to a student-readable path.
    // Already published above (or unchanged by hash): publishing
    // again here cost an extra read + write on every admin push.
    var annPublished = overridesOk;
    if (annPublished) overridesOk = true;
    if (annPublished) {
      var changed = false;
      announcementsOf(db).forEach(function (a) {
        if (a.publishPending) { a.publishPending = false; changed = true; }
      });
      if (changed) save(db);
    }
    if (!ok || !overridesOk) {
      adminSync.retries = (adminSync.retries || 0) + 1;
      if (adminSync.retries <= 12) {
        clearTimeout(pushTimers.__admin);
        pushTimers.__admin = setTimeout(function () { adminPush().catch(function () {}); },
          cloudRetryDelay(Math.min(15000 * adminSync.retries, 300000)));
      }
    } else adminSync.retries = 0;
    if (ok) adminSync.pushedHash = hash;
    return ok;
  }
  function scheduleAdminPush() {
    clearTimeout(pushTimers.__admin);
    pushTimers.__admin = setTimeout(function () { adminPush().catch(function () {}); }, 300);
  }
  // Connected means the admin cloud is actually working in this
  // browser: a live session plus ANY successful admin cloud read —
  // the student lists, the admin's own saved registry, or the live
  // student check. While that is true there is no error to show,
  // even if one particular list check is refused; the full pull
  // below keeps retrying that list silently in the background.
  function adminListReadable() {
    return cloudStatus.registryReadable === true ||
      cloudStatus.usersReadable === true;
  }
  function adminCloudConnected() {
    return cloudStatus.adminAuth === true &&
      (adminListReadable() || cloudStatus.ownDocReadable === true ||
        cloudStatus.liveReadable === true);
  }
  // Share the connected state with every other window of the same
  // browser, so an admin window that opened before the connection
  // landed never keeps showing a stale "not connected" error while
  // its sibling window is already synced second-to-second.
  var ADMIN_CLOUD_STATUS_KEY = "reduog-admin-cloud-status-v1";
  var adminCloudStatusPublishedAt = 0;
  function publishAdminCloudStatus(force) {
    try {
      if (!adminCloudConnected()) return;
      var now = Date.now();
      if (!force && now - adminCloudStatusPublishedAt < 30000) return;
      adminCloudStatusPublishedAt = now;
      lsSet(ADMIN_CLOUD_STATUS_KEY, JSON.stringify({ at: now, adminAuth: true,
        registryReadable: cloudStatus.registryReadable,
        usersReadable: cloudStatus.usersReadable,
        ownDocReadable: cloudStatus.ownDocReadable,
        liveReadable: cloudStatus.liveReadable, lastOkAt: cloudStatus.lastOkAt || 0,
        studentsFromCloud: cloudStatus.studentsFromCloud || 0 }));
    } catch (e) {}
  }
  function adoptSharedAdminCloudStatus() {
    try {
      var shared = lsJSON(ADMIN_CLOUD_STATUS_KEY, null);
      if (!shared || !shared.at || Date.now() - shared.at > 120000) return false;
      if (!(shared.registryReadable || shared.usersReadable ||
          shared.ownDocReadable || shared.liveReadable)) return false;
      cloudStatus.adminAuth = true;
      if (shared.registryReadable) cloudStatus.registryReadable = true;
      if (shared.usersReadable) cloudStatus.usersReadable = true;
      if (shared.ownDocReadable) cloudStatus.ownDocReadable = true;
      if (shared.liveReadable) cloudStatus.liveReadable = true;
      cloudStatus.studentsFromCloud = Math.max(
        cloudStatus.studentsFromCloud || 0, shared.studentsFromCloud || 0);
      cloudStatus.failSince = 0;
      cloudStatus.lastError = "";
      if (shared.lastOkAt) {
        cloudStatus.lastOkAt = Math.max(cloudStatus.lastOkAt || 0, shared.lastOkAt);
      }
      return true;
    } catch (e) { return false; }
  }
  // Record each connection result: success clears the failure clock
  // and shares the good state; failure starts the clock the banner
  // waits on, so a slow first connection never flashes an error.
  function noteAdminCloudResult() {
    if (adminCloudConnected()) {
      cloudStatus.failSince = 0;
      publishAdminCloudStatus(false);
    } else if (!cloudStatus.failSince) {
      cloudStatus.failSince = Date.now();
    }
  }
  async function ensureAdminSync(db, force) {
    if (adminSync.pulling) return adminSync.pulling;
    if (!force && adminSync.pulledAt && Date.now() - adminSync.pulledAt < 45 * 1000) return null;
    adminSync.pulling = (async function () {
      try {
        var ok = await adminPull(db);
        if (ok) { scheduleAdminPush(); refreshUi(); }
        // Student list not readable yet (slow network, stale session
        // in this window, list refused): retry by itself with backoff
        // while the admin panel is open — never wait for a manual
        // refresh or the 3-minute safety net, and stop the moment the
        // list reads. Even a missing/expired session retries: another
        // window may store a fresh one, or the connection may return.
        // The retry is silent while the cloud otherwise works; the
        // banner appears only if nothing connects for a while.
        noteAdminCloudResult();
        if (adminListReadable()) {
          adminSync.retryDelay = 0;
          clearTimeout(adminSync.retryTimer);
        } else if (currentSessionEmail() === ADMIN_EMAIL) {
          adminSync.retryDelay = Math.min(
            adminSync.retryDelay ? adminSync.retryDelay * 2 : 30000, 600000);
          clearTimeout(adminSync.retryTimer);
          adminSync.retryTimer = setTimeout(function () {
            if (currentSessionEmail() === ADMIN_EMAIL &&
                document.visibilityState !== "hidden") {
              ensureAdminSync(load(), true).catch(function () {});
              checkAdminLive(true).catch(function () {});
            }
          }, cloudRetryDelay(adminSync.retryDelay));
        }
        updateAdminCloudBanner();
        return ok;
      } catch (e) { return false; }
      finally { adminSync.pulling = null; }
    })();
    return adminSync.pulling;
  }

  // No front cloud chip/banner/status in admin (owner order): sync
  // is backend-only and silent. This only removes a leftover chip
  // from an older build; callers keep working unchanged.
  function updateAdminCloudBanner() {
    try {
      var existing = document.getElementById("reduog-admin-cloud-banner");
      if (existing) existing.remove();
    } catch (e) {}
  }
  // Another window connected: adopt its state and flip the chip
  // here at once, without waiting for this window's next check.
  try {
    window.addEventListener("storage", function (ev) {
      try {
        if (ev.key === ADMIN_CLOUD_STATUS_KEY &&
            adoptSharedAdminCloudStatus()) {
          cloudStatus.lastOkAt = Date.now();
        }
      } catch (e) {}
    });
  } catch (e) {}

  // ---- Force APK update lock (APK ONLY, never the website) ----
  // Admin turns it ON in the control centre: every offline APK older
  // than the latest website version is locked full-screen with an
  // Update now button until it updates; then it unlocks by itself.
  // Turning it OFF unlocks every APK live. The website (any browser)
  // is never locked, and the admin account is never locked, so the
  // admin can always get in and turn it off. State arrives live via
  // reduogAdmin/files (2-second student check + same-browser
  // broadcast) and is cached on-device, so a locked APK stays locked
  // offline / signed out until it updates or the admin turns it off.
  var apkForceLatest = "";        // latest website build seen
  var apkForceLatestAt = 0;
  var apkForceLatestChecked = false;
  var apkForceLockEl = null;
  var apkForceAutoTried = false;
  var apkForceNativeOkEpoch = 0;
  var apkForceNativeVersion = "";  // version native updater confirmed
  var apkForcePollAt = 0;
  var apkForcePolling = false;
  function isApkApp() {
    try {
      return !!((window.ReduogApp &&
          typeof window.ReduogApp.checkForUpdates === "function") ||
        location.hostname === "reduog.local");
    } catch (e) { return false; }
  }
  function compareBuilds(a, b) {
    var pa = String(a || "").split(/[.-]/), pb = String(b || "").split(/[.-]/);
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var x = i < pa.length ? parseInt(pa[i], 10) || 0 : 0;
      var y = i < pb.length ? parseInt(pb[i], 10) || 0 : 0;
      if (x !== y) return x - y;
    }
    return 0;
  }
  function apkForceState() {
    var cached = normalizeApkForce(lsJSON("reduog-apk-force-v1", null));
    var inDb = null;
    try { inDb = normalizeApkForce(load().apkForceUpdate); } catch (e) {}
    if (inDb && (!cached || inDb.updatedAt > cached.updatedAt)) {
      lsSet("reduog-apk-force-v1", JSON.stringify(inDb));
      return inDb;
    }
    return cached;
  }
  // Each admin ON tap is a new epoch (its updatedAt). An APK stays
  // locked for that epoch until it has run Update now / updated
  // AFTER the tap — including APKs already on the latest version,
  // which previously never locked at all (current == required), so
  // the switch looked broken. Clearing is remembered per epoch, so
  // the next OFF -> ON locks every APK again.
  function apkForceEpochValue(key) {
    var v = lsJSON(key, null);
    return v && Number(v.epoch) ? Number(v.epoch) : 0;
  }
  function apkForceSetEpoch(key, epoch) {
    if (epoch) lsSet(key, JSON.stringify({ epoch: epoch, at: Date.now() }));
    else { try { localStorage.removeItem(key); } catch (e) {} }
  }
  // The native updater knows the version actually installed on the
  // phone. When it confirms "already have the latest (X)" / "Updated
  // to X", trust X over the running page's build token: a stale
  // token must never keep an updated APK locked.
  function apkForceNoteNativeVersion(msg) {
    var m = String(msg || "").match(/(\d{4}-\d{2}-\d{2}\.\d+)/);
    if (!m) return;
    apkForceNativeVersion = m[1];
    try {
      if (compareBuilds(m[1], window.__reduogBuild || "") > 0) {
        window.__reduogBuild = m[1];
        window.ReduogBuild = m[1];
      }
    } catch (e) {}
  }
  function fetchLatestBuild() {
    if (Date.now() - apkForceLatestAt < 30000) return;
    apkForceLatestAt = Date.now();
    try {
      realFetch("https://bereket-gif.github.io/RedUOG/index.html?t=" + Date.now(),
        { cache: "no-store" })
        .then(function (res) { return res.ok ? res.text() : ""; })
        .catch(function () { return ""; })
        .then(function (text) {
          if (/name="reduog-build"/.test(String(text || ""))) return text;
          return realFetch("https://raw.githubusercontent.com/bereket-gif/RedUOG/main/index.html?t=" + Date.now(),
            { cache: "no-store" })
            .then(function (res) { return res.ok ? res.text() : ""; })
            .catch(function () { return ""; });
        })
        .then(function (text) {
          var m = String(text || "").slice(0, 65536)
            .match(/name="reduog-build" content="([^"]+)"/);
          if (m && m[1]) {
            apkForceLatest = m[1];
            apkForceLatestChecked = true;
            apkForceEvaluate();
          }
        }).catch(function () {});
    } catch (e) {}
  }
  // The lock state must reach the APK even signed out or without a
  // student Firebase session (the 2-second student live check needs
  // both, so a signed-out APK never received ON/OFF at all). Poll
  // the same student-readable doc directly: with the signed-in
  // session when there is one, otherwise a plain public read.
  async function pollApkForceState(force) {
    if (!isApkApp() || apkForcePolling) return;
    // The student live check already adopts this state; this poll
    // is the signed-out APK backup, so a calm pace is enough.
    if (!force && Date.now() - apkForcePollAt < 45000) return;
    if (!force && cloudPaused()) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    apkForcePolling = true;
    apkForcePollAt = Date.now();
    try {
      var email = currentSessionEmail();
      var sess = null;
      try {
        if (email === ADMIN_EMAIL) sess = await fbSessionFor(ADMIN_EMAIL, true);
        else if (email) sess = await fbSessionFor(email, false);
      } catch (e) {}
      var doc = null;
      if (sess) doc = await fsGet("reduogAdmin/files", sess);
      if (!doc || !doc.data) {
        try {
          var res = await timedFetch(fsUrl("reduogAdmin/files"), {});
          noteFsStatus(res.status);
          if (res.ok) doc = parseFsDoc(await res.json().catch(function () { return {}; }));
        } catch (e) {}
      }
      if (doc && doc.data && doc.data.apkForceUpdate) {
        var db = load();
        if (adoptApkForce(db, doc.data.apkForceUpdate)) save(db);
      }
    } catch (e) {
    } finally {
      apkForcePolling = false;
      apkForceEvaluate();
    }
  }
  function hideApkForceLock() {
    apkForceAutoTried = false;
    if (apkForceLockEl && apkForceLockEl.parentNode) {
      apkForceLockEl.parentNode.removeChild(apkForceLockEl);
    }
    apkForceLockEl = null;
  }
  function showApkForceLock(current, target, behind) {
    if (typeof document === "undefined" || !document.body) return;
    if (!apkForceLockEl) {
      apkForceLockEl = document.createElement("div");
      apkForceLockEl.id = "reduog-apk-force-lock";
      apkForceLockEl.setAttribute("role", "alertdialog");
      apkForceLockEl.setAttribute("aria-label", "Update required");
      apkForceLockEl.style.cssText = "position:fixed;inset:0;z-index:2147483646;" +
        "background:radial-gradient(700px 420px at 85% -10%,rgba(232,163,61,.22),transparent 60%)," +
        "linear-gradient(180deg,#0A2E22,#07150F);color:#EDF4EF;display:flex;" +
        "align-items:center;justify-content:center;padding:24px;" +
        "font-family:Nunito,system-ui,sans-serif;text-align:center";
      apkForceLockEl.innerHTML =
        '<div style="max-width:420px;width:100%">' +
        '<div aria-hidden="true" style="font-size:56px;line-height:1">🔒</div>' +
        '<h1 style="margin:16px 0 0;font-size:28px;font-weight:900;line-height:1.15">Update required</h1>' +
        '<p style="margin:12px 0 0;font-size:16px;font-weight:700;line-height:1.55;color:#CDE8D8">' +
        'A new version of Remedial UOG 2019 is ready. Update the app to continue — ' +
        'your account, progress and downloads stay safe.</p>' +
        '<p id="reduog-apk-force-versions" style="margin:14px 0 0;font-size:14px;font-weight:800;color:#E8A33D"></p>' +
        '<button type="button" id="reduog-apk-force-update" style="margin-top:22px;width:100%;' +
        'min-height:56px;border:0;border-radius:18px;background:#E8A33D;color:#1C1503;' +
        'font-size:18px;font-weight:900;cursor:pointer">⬆️ Update now</button>' +
        '<p id="reduog-update-status" role="status" style="margin:14px 0 0;min-height:20px;' +
        'font-size:14px;font-weight:700;color:#A7E8C5"></p>' +
        '<p style="margin:8px 0 0;font-size:13px;font-weight:600;color:#8FA89A">' +
        'Connect to the internet, then tap Update now. The app unlocks by itself after updating.</p>' +
        '</div>';
      document.body.appendChild(apkForceLockEl);
      var btn = apkForceLockEl.querySelector("#reduog-apk-force-update");
      btn.onclick = function () { runApkForceUpdate(); };
    }
    var v = apkForceLockEl.querySelector("#reduog-apk-force-versions");
    if (v) v.textContent = "Your version " + (window.__reduogDisplayVersion ? window.__reduogDisplayVersion(current) : (current || "—")) +
      "  →  New version " + (target && window.__reduogDisplayVersion ? window.__reduogDisplayVersion(target) : (target || "latest"));
    // Start the update check by itself, behind or already latest:
    // an APK that has updated to the latest version unlocks
    // immediately on that confirmation, with no extra tap needed.
    if (!apkForceAutoTried) {
      apkForceAutoTried = true;
      setTimeout(function () {
        if (apkForceLockEl) runApkForceUpdate();
      }, 900);
    }
  }
  function runApkForceUpdate() {
    var state = apkForceState();
    if (state && state.enabled) {
      apkForceSetEpoch("reduog-apk-force-pending-v1", state.updatedAt);
    }
    apkForceLatestAt = 0;
    fetchLatestBuild();
    var status = document.getElementById("reduog-update-status");
    if (status) status.textContent = "Checking for updates…";
    try {
      var p = window.__reduogCheckForUpdates
        ? window.__reduogCheckForUpdates() : null;
      if (p && p.then) p.then(function (r) {
        if (r && (r.status === "current" ||
            /already have the latest|updated to/i.test(r.message || ""))) {
          apkForceNoteNativeVersion(r.message || r.latest || r.current);
          var st = apkForceState();
          if (st) apkForceNativeOkEpoch = st.updatedAt;
          apkForceEvaluate();
        }
        if (r && r.message && status &&
            !/checking/i.test(status.textContent || "")) {
          status.textContent = r.message;
        }
        setTimeout(apkForceEvaluate, 1500);
        setTimeout(apkForceEvaluate, 4000);
      }).catch(function () {});
    } catch (e) {}
    // Native updater reloads the app itself when the new version
    // lands; the pending epoch survives the reload and clears the
    // lock once the new version is running. Re-check in case it
    // finished without a reload.
    setTimeout(apkForceEvaluate, 8000);
    setTimeout(apkForceEvaluate, 20000);
  }
  // Native updater status ("already have the latest" / "Updated
  // to …") also proves the update check ran for the pending epoch.
  try {
    var prevUpdateStatus = window.__reduogUpdateStatus;
    window.__reduogUpdateStatus = function (msg) {
      try {
        if (/already have the latest|updated to/i.test(String(msg || ""))) {
          apkForceNoteNativeVersion(msg);
          var pending = apkForceEpochValue("reduog-apk-force-pending-v1");
          var stNow = apkForceState();
          apkForceNativeOkEpoch = pending ||
            (stNow ? stNow.updatedAt : 0);
          // Updated to the latest version: unlock right now.
          apkForceEvaluate();
          setTimeout(apkForceEvaluate, 600);
        }
      } catch (e) {}
      if (prevUpdateStatus) prevUpdateStatus(msg);
    };
  } catch (e) {}
  function apkForceEvaluate() {
    try {
      if (!isApkApp()) { hideApkForceLock(); return; }   // website: never
      pollApkForceState(false);
      if (currentSessionEmail() === ADMIN_EMAIL) {       // admin: never
        hideApkForceLock(); return;
      }
      var state = apkForceState();
      if (!state || !state.enabled) {
        apkForceSetEpoch("reduog-apk-force-pending-v1", 0);
        hideApkForceLock(); return;
      }
      var epoch = state.updatedAt || 0;
      if (epoch && apkForceEpochValue("reduog-apk-force-cleared-v1") >= epoch) {
        hideApkForceLock(); return;  // already updated for this ON tap
      }
      fetchLatestBuild();
      var current = String(window.__reduogBuild || "");
      var target = state.requiredBuild || "";
      if (apkForceLatest && compareBuilds(apkForceLatest, target) > 0) {
        target = apkForceLatest;
      }
      var upToDate = !!(current && target && compareBuilds(current, target) >= 0);
      // Unlock immediately once this APK is on the latest version,
      // however that is confirmed: the native updater reporting the
      // installed version, an online check showing the running build
      // is the latest live build, or an update run after the ON tap.
      var nativeUpToDate = !!(apkForceNativeVersion && target &&
        compareBuilds(apkForceNativeVersion, target) >= 0);
      var confirmedLatest = !!(upToDate && apkForceLatestChecked &&
        apkForceLatest && compareBuilds(current, apkForceLatest) >= 0);
      if (epoch && (nativeUpToDate || confirmedLatest ||
          (upToDate &&
            apkForceEpochValue("reduog-apk-force-pending-v1") === epoch &&
            (apkForceLatestChecked || apkForceNativeOkEpoch === epoch)))) {
        apkForceSetEpoch("reduog-apk-force-cleared-v1", epoch);
        apkForceSetEpoch("reduog-apk-force-pending-v1", 0);
        hideApkForceLock();
        return;
      }
      showApkForceLock(current, target, !upToDate);
    } catch (e) {}
  }
  try {
    setTimeout(apkForceEvaluate, 600);
    setInterval(apkForceEvaluate, 2000);
    window.addEventListener("online", function () {
      pollApkForceState(true);
      apkForceEvaluate();
    });
    window.addEventListener("focus", apkForceEvaluate);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) apkForceEvaluate();
    });
    // Same-browser admin toggle (another window) lands at once.
    window.addEventListener("storage", function (ev) {
      if (ev.key === "reduog-apk-force-v1") apkForceEvaluate();
    });
  } catch (e) {}

  // Watch the app's own localStorage writes (chats, notes, mock exam) so
  // every change syncs, with tombstones so deletions stay deleted.
  function installStorageWatch() {
    if (!rawSetItem || installStorageWatch.done) return;
    installStorageWatch.done = true;
    var watched = [
      { prefix: "reduog-buro-chats-v1:", kind: "chats" },
      { prefix: "study-notes-", kind: "notes" },
      { prefix: "reduog-mock-history-v1:", kind: "mockHistory" },
      { prefix: "reduog-mock-progress-v1:", kind: "mockProgress" },
      { prefix: "reduog-exams-ui-v1:", kind: "mockProgress" }
    ];
    function match(key) {
      for (var i = 0; i < watched.length; i++) {
        if (String(key).indexOf(watched[i].prefix) === 0) {
          return { kind: watched[i].kind,
            email: String(key).slice(watched[i].prefix.length).toLowerCase() };
        }
      }
      return null;
    }
    function noteChange(key, oldVal, newVal) {
      var m = match(key);
      if (!m || !m.email || m.email === ADMIN_EMAIL) return;
      try {
        var meta = metaFor(m.email);
        meta[m.kind] = Date.now();
        if (m.kind === "chats" || m.kind === "notes") {
          var oldList = [], newList = [];
          try { oldList = JSON.parse(oldVal || "[]") || []; } catch (e) {}
          try { newList = JSON.parse(newVal || "[]") || []; } catch (e) {}
          var newIds = {};
          newList.forEach(function (x) { if (x && x.id != null) newIds[x.id] = 1; });
          var deleted = m.kind === "chats" ? meta.chatDeleted : meta.noteDeleted;
          oldList.forEach(function (x) {
            if (x && x.id != null && !newIds[x.id]) deleted[x.id] = Date.now();
          });
          newList.forEach(function (x) { if (x && x.id != null) delete deleted[x.id]; });
        }
        saveMeta(m.email, meta);
        scheduleStudentPush(m.email);
        broadcastExtras(key, newVal);
      } catch (e) {}
    }
    try {
      Storage.prototype.setItem = function (key, value) {
        var oldVal = null;
        try { oldVal = this.getItem(key); } catch (e) {}
        var result = rawSetItem.call(this, key, value);
        noteChange(key, oldVal, value);
        return result;
      };
      Storage.prototype.removeItem = function (key) {
        var oldVal = null;
        try { oldVal = this.getItem(key); } catch (e) {}
        var result = rawRemoveItem.call(this, key);
        noteChange(key, oldVal, null);
        return result;
      };
    } catch (e) {}
  }
  installStorageWatch();

  // Flush pending sync when the page is hidden/closed or back online.
  function flushSync() {
    var seen = {};
    Object.keys(pushTimers).forEach(function (key) {
      seen[key] = 1;
      if (key === "__admin") { adminPush(true).catch(function () {}); }
      else studentPush(key, true).catch(function () {});
    });
    // Queued offline work with no live timer still flushes on hide.
    try {
      var db = load(); var token = lsGet("study-app-token");
      var sess = token && db.sessions[token];
      if (sess && sess.email !== ADMIN_EMAIL && !seen[sess.email] && metaFor(sess.email).pendingSync) {
        studentPush(sess.email, true).catch(function () {});
      }
    } catch (e) {}
  }
  function currentSessionEmail() {
    try {
      var db = load(); var token = lsGet("study-app-token");
      var sess = token && db.sessions[token];
      return sess ? sess.email : "";
    } catch (e) { return ""; }
  }
  try {
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        flushSync();
        releaseLiveLeader(currentSessionEmail());
        presenceHeartbeat(currentSessionEmail(), false, true).catch(function () {});
      } else {
        var db = load();
        var token = lsGet("study-app-token");
        var sess = token && db.sessions[token];
        cloudProbeNow();
        if (sess && sess.email === ADMIN_EMAIL) {
          ensureAdminSync(db, false);
          checkAdminLive(true).catch(function () {});
        } else if (sess) {
          syncStudentNow(sess.email, false);
          presenceHeartbeat(sess.email, true).catch(function () {});
          checkStudentLive(sess.email, true).catch(function () {});
        }
      }
    });
    window.addEventListener("pagehide", function () {
      flushSync();
      releaseLiveLeader(currentSessionEmail());
      presenceHeartbeat(currentSessionEmail(), false, true).catch(function () {});
    });
    window.addEventListener("focus", function () {
      cloudProbeNow();
      var email = currentSessionEmail();
      if (email === ADMIN_EMAIL) checkAdminLive(true).catch(function () {});
      else if (email) checkStudentLive(email, true).catch(function () {});
    });
    window.addEventListener("pageshow", function (ev) {
      if (!ev.persisted) return;
      cloudProbeNow();
      var email = currentSessionEmail();
      if (email === ADMIN_EMAIL) checkAdminLive(true).catch(function () {});
      else if (email) checkStudentLive(email, true).catch(function () {});
    });
    // Internet returned: pull + merge newest, then push every queued
    // offline change automatically (website and APK alike).
    window.addEventListener("online", function () {
      cloudProbeNow();
      var email = currentSessionEmail();
      if (email === ADMIN_EMAIL) {
        ensureAdminSync(load(), true);
        checkAdminLive(true).catch(function () {});
      } else if (email) {
        syncStudentNow(email, true);
        presenceHeartbeat(email, true).catch(function () {});
        checkStudentLive(email, true).catch(function () {});
      }
    });
    window.addEventListener("offline", function () {
      updateAdminCloudBanner();
    });
    // Safety net: while work is queued and we are online, retry sync
    // even if the online event was missed (common in WebViews/APK).
    setInterval(function () {
      try {
        if (typeof navigator !== "undefined" && navigator.onLine === false) return;
        if (cloudPaused()) return;
        var email = currentSessionEmail();
        if (email && email !== ADMIN_EMAIL) {
          if (metaFor(email).pendingSync) syncStudentNow(email, false);
          if (document.visibilityState !== "hidden") {
            presenceHeartbeat(email, true).catch(function () {});
            // Full-sync safety net (the live check is the fast
            // path): catches anything a missed live index or a
            // skewed device clock could delay, without re-reading
            // every document every minute.
            var st = syncState[email] || {};
            if (!st.lastSyncNowAt || Date.now() - st.lastSyncNowAt > 300000) {
              syncStudentNow(email, true);
            }
          }
        } else if (email === ADMIN_EMAIL &&
            document.visibilityState !== "hidden" &&
            Date.now() - (cloudStatus.lastAdminPullAt || 0) > 600000) {
          ensureAdminSync(load(), true);
        }
      } catch (e) {}
    }, 30000);
    // Live sync driver (each check paces itself: seconds while
    // things change, calmer when idle, paused with backoff on
    // quota/connection failure): student
    // windows follow lock/unlock, AD, block/profile/reset and their
    // own progress from other browsers; the admin panel follows
    // every student's progress/profile/AD-seen and other-admin
    // changes. One leader window per account per browser polls;
    // sibling windows update instantly by broadcast.
    setInterval(function () {
      try {
        if (typeof navigator !== "undefined" && navigator.onLine === false) return;
        if (document.visibilityState === "hidden") return;
        var email = currentSessionEmail();
        if (email === ADMIN_EMAIL) {
          updateAdminCloudBanner();
          checkAdminLive(false).catch(function () {});
        } else if (email) checkStudentLive(email, false).catch(function () {});
      } catch (e) {}
    }, 2000);
    // First load with a cached admin session: backend prefetch of
    // the registry starts immediately, before the panel opens, so
    // it opens with data. Silent retry handles quota/connection.
    if (currentSessionEmail() === ADMIN_EMAIL) {
      ensureAdminSync(load(), false).catch(function () {});
      checkAdminLive(true).catch(function () {});
    }
  } catch (e) {}


  // ---- Buro, fully online ----
  // Every Buro reply — greetings, explanations, Explain more, Continue,
  // Next topic, questions, answers, Amharic, writing, code, everything —
  // is generated live by an online AI endpoint from the full chat
  // context. There is no on-device/canned/template tutor and no local
  // lesson text. For study questions Buro first searches online
  // (Wikipedia + DuckDuckGo) and gives the model those research notes,
  // so Explain more goes deeper with new facts, a new angle and new
  // examples instead of repeating the same idea in the same words.
  // Replies are similarity-checked against everything Buro already
  // said; a repeat is rejected and retried online with a different
  // angle. If every online route fails after retries, Buro only asks
  // the student to try again — never a canned answer.
  var NEXT_LINE = "What next? Continue / Explain more / Ask me a question / Next topic";
  var AM_NEXT_LINE = "ቀጥሎ ምን እንስራ? መቀጠል / በተጨማሪ ማስረዳት / ጥያቄ መጠየቅ / ቀጣይ ርዕስ";

  // Intent helpers only (they classify the student's message; they
  // never produce answer text).
  function hasAmharic(t) { return /[ሀ-፿]/.test(String(t || "")); }
  function isAmharicRequest(text) {
    var t = String(text || "").trim();
    var low = t.toLowerCase();
    if (/\b(amharic|amarigna|amharigna|amh)\b/.test(low)) return true;
    if (/አማርኛ/.test(t)) return true;
    if (/^(please\s+)?translate\s+(it|this|that|the above|previous|your\s+(last\s+)?(message|explanation|answer))(\s+please)?[.!?]*$/.test(low)) return true;
    return false;
  }

  // Amharic written in Latin letters (romanized Amharic, e.g.
  // "manewu yeserash?", "selam endet nesh"): still Amharic. Buro must
  // answer in the normal Amharic alphabet, never in Latin letters.
  function isLatinAmharic(text) {
    var t = String(text || "").toLowerCase();
    if (hasAmharic(t)) return false;
    var words = t.replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean);
    if (!words.length) return false;
    // Unambiguous romanized Amharic: one hit is enough.
    var strong = { selam:1, manewu:1, manew:1, manesh:1, maneh:1, manen:1,
      yeserash:1, yeseresh:1, yesereh:1, yesera:1, endet:1, endemen:1,
      endemin:1, endemenesh:1, endemeneh:1, ameseginalehu:1,
      ameseginalesh:1, amesegnalehu:1, tadiyas:1, guadenya:1,
      guadenyaye:1, egziabher:1, tsalot:1, mezmur:1 };
    // Weak words also occur in English/other contexts (ante, hulu,
    // minim, lela, fikir, eshi, woy, abet, keza, ante...): they only
    // count together, or alone in a very short message with no
    // English question words around them (2026-12-26 re-audit).
    var weak = { betam:1, konjo:1, yene:1, yanchi:1, yante:1, ante:1,
      anchi:1, eko:1, newu:1, nesh:1, neh:1, nachu:1, alesh:1, aleh:1,
      temari:1, tigil:1, lela:1, hulu:1, behuala:1, fikir:1, dehna:1,
      ahun:1, eshi:1, esh:1, woy:1, abet:1, simesh:1, simeh:1,
      yisema:1, tesema:1, minim:1, keza:1, wedaj:1, tseda:1 };
    var english = { what:1, is:1, are:1, explain:1, how:1, why:1,
      the:1, a:1, an:1, of:1, to:1, in:1, define:1, difference:1,
      between:1, please:1, tell:1, me:1, about:1, give:1, example:1,
      meaning:1, means:1, does:1, do:1, can:1, you:1 };
    var strongHits = 0, weakHits = 0, englishHits = 0;
    words.forEach(function (w) {
      if (strong[w]) strongHits++;
      if (weak[w]) weakHits++;
      if (english[w]) englishHits++;
    });
    if (strongHits >= 1) return true;
    if (weakHits >= 2) return true;
    return weakHits === 1 && englishHits === 0 && words.length <= 3;
  }
  function isEnglishRequest(text) {
    var t = String(text || "").trim();
    var low = t.toLowerCase();
    if (/\b(in|to|into)\s+english\b/.test(low) || /^english(\s+please)?[.!?]*$/.test(low)
      || /\b(answer|reply|speak|write|explain)\s+(in\s+)?english\b/.test(low) || /\benglish\s+only\b/.test(low)) return true;
    if (/እንግሊዝኛ/.test(t) && /(በ|ወደ|ተርጉም|አስረዳ|ንገረኝ)/.test(t)) return true;
    return false;
  }
  function amharicCommand(text) {
    var t = String(text || "").trim();
    if (!hasAmharic(t)) return "";
    if (/ቀጣይ.*ርዕስ|ሌላ\s+ርዕስ/.test(t)) return "Next topic";
    if (/ጥያቄ.*(ጠይቅ|ጠይቀ|መጠየቅ|ስጠኝ|አምጣ|ላክ)/.test(t)) return "Ask me a question";
    if (/(በተጨማሪ|ተጨማሪ|በዝርዝር).*(አስረዳ|ማስረዳት|ግለጽ|ንገረኝ)/.test(t)) return "Explain more";
    if (/^(እባክህ\s+|እባክሽ\s+)?(ቀጥል|ቀጥይ|ቀጥሉ|ቀጥለህ|ቀጥለሽ|መቀጠል)/.test(t)) return "Continue";
    return "";
  }
  function isExplainMore(text) {
    var low = String(text || "").toLowerCase().trim();
    var t = String(text || "").trim();
    // "More in amh" / "more" / "full detail" (2026-12-26 screenshot)
    // mean CONTINUE with new, deeper content in that language — never
    // re-send the previous reply. They were classified as a plain
    // Amharic request, took the small fast-lane token budget, were
    // exempt from the repeat check, and came back as an exact,
    // truncated copy of the answer before.
    return /^(please\s+)?(more|deep|detail|more examples|explain more|more detail|full detail|full explanation|complete detail|complete explanation|detailed explanation|deeper|deep explain|explain deep|explain deeply|deep explanation|make it deep( explain)?|go deep|in depth)(\s+please)?(\s+(in|to|into)\s+(amh|amharic|amarigna|amharigna|english))?(\s+please)?[.!?]*$/.test(low)
      || /^(in\s+)?(amh|amharic|amarigna|amharigna|english)\s+(more|full detail|deep explain|explain more|more detail)[.!?]*$/.test(low)
      || /\b(explain more|deep explain|explain (it )?(deep|deeply|in depth|in full)|make it deep|go deeper|more deeply|full detail|full explanation|complete explanation|detailed explanation|in full detail)\b/.test(low)
      || /(በጥልቀት|ጥልቅ).*(አስረዳ|ግለጽ|ንገረኝ)|(በ)?ዝርዝር\s+(አስረዳ|ግለጽ|ንገረኝ)/.test(t)
      || /^(እባክህ\s+|እባክሽ\s+)?(ተጨማሪ|ሙሉ\s+ዝርዝር|በሙሉ\s+ዝርዝር|ሙሉ\s+ማብራሪያ|በዝርዝር)(\s+(በአማርኛ|አስረዳ|ግለጽ|ንገረኝ))?[.!?።]*$/.test(t)
      || /(ሙሉ|በሙሉ|ተጨማሪ).*(ዝርዝር|ማብራሪያ|አስረዳ|ግለጽ)/.test(t)
      || amharicCommand(text) === "Explain more";
  }
  function isFullDetail(text) {
    return /\b(full detail|full explanation|complete detail|complete explanation|detailed explanation|in full detail|explain in full)\b/i.test(String(text || ""))
      || /(ሙሉ|በሙሉ).*(ዝርዝር|ማብራሪያ)/.test(String(text || ""));
  }
  function isExplainOnly(text) {
    var low = String(text || "").toLowerCase();
    return /do not ask me a question|don't ask me a question|dont ask me a question|do not ask[^.]*\bquestion\b|just explain|explain only|only explain|no questions? yet|without asking (me )?a question/.test(low)
      || /i am studying[\s\S]*buro, please/.test(low)
      || /full detail|explain this exact question|why my choice was wrong|why the correct answer is correct/.test(low);
  }
  function isAskQuestion(text) {
    var low = String(text || "").toLowerCase().trim();
    if (isExplainOnly(text) || /do not ask|don't ask|dont ask|no questions? yet/.test(low)) return false;
    return /^(please\s+|can you\s+)?(ask me a question|give me a (practice\s+)?question|quiz me|practice question)\b/.test(low)
      || amharicCommand(text) === "Ask me a question";
  }
  function isGeneralTask(text) {
    var low = String(text || "").toLowerCase();
    if (/\b(write|compose|draft)\b.*\b(essay|poem|letter|story|paragraph|speech|email|cv|resume|notes?|caption|message|wish|code|program)\b/.test(low)) return true;
    if (/\b(essay|poem|poetry|letter|story|paragraph|composition|speech|email|cv|resume)\b/.test(low)
      && /\b(write|make|create|give|need|want|about|on|for)\b/.test(low)) return true;
    if (/\b(code|program|programme|script)\b/.test(low)) return true;
    if (/\b(python|javascript|java|c\+\+|html)\b/.test(low) && /\b(write|make|create|how|function|example)\b/.test(low)) return true;
    if (/\btranslat/.test(low) || /how do you say/.test(low)) return true;
    if (/study plan|revision plan|timetable|summar/.test(low)) return true;
    if (/\b(recipe|cook|business idea|advice|tips for|birthday wish|joke)\b/.test(low)) return true;
    return false;
  }
  // Identity questions: who created Buro / made this website / about
  // Buro — English, Amharic and romanized Amharic variants.
  function isIdentityQuestion(text) {
    var t = String(text || "").trim();
    var low = t.toLowerCase();
    if (/\b(who|what)\b[^?]*\b(create[sd]?|made|make[sd]?|built|build[sd]?|developed|develop[sd]?|designed|design[sd]?|owns?|creator|developer|founder)\b[^?]*\b(you|u|buro|this (website|site|app|web ?site)|the (website|site|app))\b/.test(low)) return true;
    if (/\bwho are you\b|\bwhat are you\b|\babout (you|yourself|buro|this (website|site|app))\b|\byour (creator|developer|maker|owner|name)\b/.test(low)) return true;
    if (/ማን\s*(ፈጠረ|ሰራ|ሠራ|አዘጋጀ)/.test(t) || /(ስለ\s*(አንተ|አንቺ|ቡሮ|ድረ-?ገጹ))/.test(t)
      || /ማን\s*(ነህ|ነሽ|ነዎት)/.test(t) || /(ድረ-?ገጽ|ድረገጽ|ዌብሳይት)[^?]*ማን/.test(t)) return true;
    if (/\b(man|mann)\s+(fetere|feteresh|fetereh|sera|serash|serah|yeserash|yeseraw|yeserah)\b/.test(low)) return true;
    if (/\b(anchin|anchi|anten|ante|anchen)\b[^?]*\b(yeserash|yeseraw|feteresh|feterew|serash)\b/.test(low)) return true;
    if (/\b(yeserash|feteresh|serash)\s+(manew|man\s*new|mann)\b/.test(low)) return true;
    return false;
  }
  function stripNextLines(t) {
    return String(t || "")
      .replace(/\n*\s*What next\? Continue \/ Explain more \/ Ask me a question \/ Next topic\s*$/i, "")
      .replace(/\n*\s*ቀጥሎ ምን እንስራ\?[^\n]*$/, "")
      .trim();
  }
  // Buro answer formatting: real paragraphs, blank lines, headings,
  // lists, steps, A-D choices and code — never one long block. This
  // only re-spaces the reply text; it never changes its meaning.
  // Amharic replies only: drop H1-style markdown heading lines
  // (# ... in Ethiopic). English headings are untouched.
  function stripAmharicHeadings(text) {
    return String(text || "").split("\n").filter(function (line) {
      return !/^\s*#{1,6}\s+.*[\u1200-\u137F]/.test(line);
    }).join("\n").replace(/\n{3,}/g, "\n\n");
  }
  function formatBuroText(text) {
    var t = stripAmharicHeadings(String(text || "")).replace(/\r\n?/g, "\n").replace(/ /g, " ");
    var parts = t.split(/(```[\s\S]*?(?:```|$))/g);
    return parts.map(function (part) {
      if (/^```/.test(part)) return part.trim();
      var x = part;
      // Headings and labelled sections glued after a sentence get
      // their own paragraph.
      x = x.replace(/([.!?።])\s+(#{1,6}\s+)/g, "$1\n\n$2");
      x = x.replace(/([.!?።])\s+(\*\*[^*\n]{2,60}:\*\*)/g, "$1\n\n$2");
      x = x.replace(/([.!?።])\s+((?:Step\s+\d+|Example|Worked example|Definition|Formula|Key point|Remember|Note|Exam tip|Common mistake|Answer|Solution|Why it matters|In simple words)\s*:)/gi, "$1\n\n$2");
      // Bullets glued onto the end of a line get their own line.
      x = x.replace(/([.!?:;])\s+([•▪])\s+/g, "$1\n$2 ");
      // A-D choices glued together: each choice on its own line.
      if (/(^|\s)A[.)]\s/.test(x) && /(^|\s)B[.)]\s/.test(x) && /(^|\s)C[.)]\s/.test(x)) {
        x = x.replace(/\s+([A-D][.)])\s+(?=\S)/g, "\n$1 ");
      }
      // Numbered steps glued together: each step on its own line.
      if (/(^|\s)1[.)]\s/.test(x) && /(^|\s)2[.)]\s/.test(x) && /(^|\s)3[.)]\s/.test(x)) {
        x = x.replace(/([.!?:;])\s+(\d{1,2}[.)])\s+(?=[A-Zሀ-፿])/g, "$1\n$2 ");
      }
      // A very long wall of text becomes short paragraphs of about
      // three sentences, separated by blank lines.
      x = x.split(/\n{2,}/).map(function (para) {
        var p = para.trim();
        if (p.length < 520 || /\n/.test(p)) return para;
        if (/^([-*•#>]|\d+[.)]|[A-D][.)])\s/.test(p)) return para;
        var sents = p.split(/(?<=[.!?።])\s+(?=[A-Zሀ-፿"“])/);
        if (sents.length < 5) return para;
        var groups = [], cur = [];
        sents.forEach(function (sen) {
          cur.push(sen);
          if (cur.length >= 3) { groups.push(cur.join(" ")); cur = []; }
        });
        if (cur.length) {
          if (cur.length === 1 && groups.length) groups[groups.length - 1] += " " + cur[0];
          else groups.push(cur.join(" "));
        }
        return groups.join("\n\n");
      }).join("\n\n");
      x = x.split("\n").map(function (l) { return l.replace(/[ \t]+$/, ""); }).join("\n");
      return x.replace(/\n{3,}/g, "\n\n");
    }).join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  // Remove anything the model repeated inside its own reply: whole
  // duplicated message, repeated paragraphs and repeated sentences.
  // Line breaks, paragraphs, lists and code are always preserved —
  // sentences are only de-duplicated inside their own line.
  function dedupeReply(text) {
    var t = String(text || "").replace(/\s*\[key:[A-D]\]/gi, "").trim();
    for (var cut = Math.floor(t.length / 2); cut > 20; cut--) {
      var a = t.slice(0, cut).trim(), b = t.slice(cut).trim();
      if (a && a === b) { t = a; break; }
    }
    var seenPara = {}, paras = [];
    t.split(/\n{2,}/).forEach(function (para) {
      var k = para.trim().toLowerCase();
      if (k && seenPara[k] && !/^```/.test(para.trim())) return;
      seenPara[k] = 1; paras.push(para);
    });
    t = paras.join("\n\n");
    var seenSent = {}, inCode = false;
    t = t.split("\n").map(function (line) {
      if (/^\s*```/.test(line)) { inCode = !inCode; return line; }
      if (inCode) return line;
      if (/^\s*([-*•▪#>]|\d+[.)]|[A-D][.)])\s/.test(line) || line.length < 80) return line;
      return line.split(/(?<=[.!?።])\s+/).filter(function (sent) {
        var k = sent.trim().toLowerCase().replace(/\s+/g, " ");
        if (k.length < 40) return true;
        if (seenSent[k]) return false;
        seenSent[k] = 1; return true;
      }).join(" ");
    }).join("\n");
    return formatBuroText(t);
  }

  // Render a Buro answer as real paragraphs / headings / lists /
  // steps / choices / code (bold and inline code included), using
  // the app's own element helpers passed in from the chat screen.
  // Old saved answers that were stored as one long line are
  // re-spaced by formatBuroText above, so history reads well too.
  function buroInline(text, y, keyPrefix) {
    var nodes = [], rest = String(text), n = 0;
    var re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*[^*\s]\*|\*[^*\s]\*)/;
    while (rest) {
      var m = rest.match(re);
      if (!m) { nodes.push(rest); break; }
      if (m.index > 0) nodes.push(rest.slice(0, m.index));
      var tok = m[0];
      if (tok.slice(0, 2) === "**") nodes.push(y("strong", { children: tok.slice(2, -2) }, keyPrefix + "b" + (n++)));
      else if (tok.charAt(0) === "`") nodes.push(y("code", { children: tok.slice(1, -1) }, keyPrefix + "c" + (n++)));
      else nodes.push(y("em", { children: tok.slice(1, -1) }, keyPrefix + "i" + (n++)));
      rest = rest.slice(m.index + tok.length);
    }
    return nodes;
  }
  window.__buroRender = function (text, y, C) {
    try {
      var t = formatBuroText(String(text || "").replace(/\s*\[key:[A-D]\]/gi, ""));
      var lines = t.split("\n"), blocks = [], i = 0, key = 0, inlineSeq = 0;
      function inline(str) { return buroInline(str, y, "k" + (inlineSeq++) + "-"); }
      while (i < lines.length) {
        var line = lines[i];
        if (!line.trim()) { i++; continue; }
        if (/^```/.test(line.trim())) {
          var code = []; i++;
          while (i < lines.length && !/^```/.test(lines[i].trim())) { code.push(lines[i]); i++; }
          i++;
          blocks.push(y("pre", { children: y("code", { children: code.join("\n") }) }, "bk" + (key++)));
          continue;
        }
        var h = line.match(/^\s*(#{1,6})\s+(.*)$/);
        if (h) { blocks.push(y(h[1].length <= 2 ? "h3" : "h4", { children: inline(h[2].trim()) }, "bk" + (key++))); i++; continue; }
        if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { blocks.push(y("hr", {}, "bk" + (key++))); i++; continue; }
        if (/^\s*[-*•▪]\s+/.test(line)) {
          var items = [];
          while (i < lines.length && /^\s*[-*•▪]\s+/.test(lines[i])) {
            items.push(y("li", { children: inline(lines[i].replace(/^\s*[-*•▪]\s+/, "")) }, "li" + items.length)); i++;
          }
          blocks.push(y("ul", { children: items }, "bk" + (key++))); continue;
        }
        if (/^\s*\d{1,2}[.)]\s+/.test(line)) {
          var nitems = [], start = parseInt(line, 10);
          while (i < lines.length && /^\s*\d{1,2}[.)]\s+/.test(lines[i])) {
            nitems.push(y("li", { children: inline(lines[i].replace(/^\s*\d{1,2}[.)]\s+/, "")) }, "li" + nitems.length)); i++;
          }
          blocks.push(y("ol", { start: start > 1 ? start : undefined, children: nitems }, "bk" + (key++))); continue;
        }
        if (/^\s*\|.*\|\s*$/.test(line)) {
          var rows = [];
          while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
            if (!/^\s*\|[\s:|-]+\|\s*$/.test(lines[i])) {
              rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }).join("  ·  "));
            }
            i++;
          }
          blocks.push(y("pre", { children: rows.join("\n") }, "bk" + (key++))); continue;
        }
        var para = [];
        while (i < lines.length && lines[i].trim()
          && !/^```/.test(lines[i].trim())
          && !/^\s*(#{1,6})\s+/.test(lines[i])
          && !/^\s*[-*•▪]\s+/.test(lines[i])
          && !/^\s*\d{1,2}[.)]\s+/.test(lines[i])
          && !/^\s*\|.*\|\s*$/.test(lines[i])) {
          para.push(lines[i].trim()); i++;
        }
        if (!para.length) { i++; continue; }
        if (para.length === 1 && /^\*\*[^*]+:?\*\*:?$/.test(para[0])) {
          blocks.push(y("h4", { children: inline(para[0].replace(/:$/, "")) }, "bk" + (key++))); continue;
        }
        var children = [];
        para.forEach(function (pl, idx) {
          if (idx > 0) children.push(y("br", {}, "br" + idx));
          var nodes = inline(pl);
          if (/^[A-D][.)]\s+/.test(pl)) children.push(y("span", { className: "buro-choice", children: nodes }, "ch" + idx));
          else nodes.forEach(function (nd) { children.push(nd); });
        });
        blocks.push(y("p", { children: children }, "bk" + (key++)));
      }
      return blocks.length ? blocks : t;
    } catch (e) {
      return String(text || "");
    }
  };

  // ---- Repeat detection ----
  // Word 4-gram shingles + repeated sentences, compared against every
  // previous Buro reply (the closing choices line does not count).
  function buroWords(t) {
    return stripNextLines(String(t || "")).toLowerCase()
      .replace(/[^a-z0-9ሀ-፿ ]+/g, " ").split(/\s+/)
      .filter(function (w) { return w.length > 2; });
  }
  function shingleSet(words) {
    var set = {};
    for (var i = 0; i + 4 <= words.length; i++) set[words.slice(i, i + 4).join(" ")] = 1;
    return set;
  }
  function similarityToPrevious(text, prevReplies) {
    var words = buroWords(text);
    if (words.length < 25 || !prevReplies.length) return { score: 0, repeated: [] };
    var mine = shingleSet(words), mineCount = Object.keys(mine).length || 1;
    var mySentences = stripNextLines(text).split(/(?<=[.!?።])\s+/)
      .map(function (s) { return s.trim(); }).filter(function (s) { return s.length >= 45; });
    var best = 0, repeated = [];
    prevReplies.forEach(function (prev) {
      var prevShingles = shingleSet(buroWords(prev)), hit = 0;
      Object.keys(mine).forEach(function (s) { if (prevShingles[s]) hit++; });
      var score = hit / mineCount;
      var prevNorm = " " + stripNextLines(prev).toLowerCase().replace(/\s+/g, " ") + " ";
      mySentences.forEach(function (s) {
        if (prevNorm.indexOf(s.toLowerCase().replace(/\s+/g, " ")) >= 0
          && repeated.indexOf(s) < 0) repeated.push(s);
      });
      if (repeated.length) score = Math.max(score, 0.3 + 0.15 * repeated.length);
      if (score > best) best = score;
    });
    return { score: best, repeated: repeated.slice(0, 3) };
  }

  // ---- Online research (real search, just now) ----
  function researchQuery(args, allMsgs, lastMsg) {
    var topic = "";
    if (/^next (topic|lesson|chapter)\b/i.test(String(lastMsg || "").trim())) {
      return String(args.unitTitle || args.subject || "").trim().slice(0, 140);
    }
    var quoted = String(lastMsg || "").match(/topic "([^"]+)"/i)
      || String(lastMsg || "").match(/[Qq]uestion: "([^"]+)"/);
    if (quoted) topic = quoted[1];
    if (!topic) {
      for (var i = allMsgs.length - 1; i >= 0; i--) {
        var m = allMsgs[i];
        if (!m || m.role !== "user") continue;
        var c = String(m.content || "").trim();
        if (!c || isExplainMore(c) || amharicCommand(c) || isAmharicRequest(c) || isEnglishRequest(c)
          || /^(continue|next topic|go on|next|ask me a question|yes|no|ok|okay)[.! ]*$/i.test(c)
          || /^[a-d]\.?$/i.test(c)) continue;
        topic = c; break;
      }
    }
    topic = topic
      .replace(/i am studying[\s\S]*$/i, " ")
      .replace(/^(please\s+)?(buro[, ]+)?(explain( more)?|teach me|tell me about|what is|what are|why is|why does|how does|how do|define|describe)\s+/i, "")
      .replace(/\b(in simple words|step by step|please|buro)\b/gi, " ")
      .replace(/\s+/g, " ").trim().slice(0, 140);
    if (topic.length < 3) topic = String(args.unitTitle || args.subject || "").trim();
    return topic;
  }
  async function fetchJsonWithTimeout(url, ms) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms) : null;
    try {
      var res = await realFetch(url, { signal: ctrl ? ctrl.signal : undefined });
      if (timer) clearTimeout(timer);
      if (!res.ok) return null;
      return await res.json().catch(function () { return null; });
    } catch (e) { if (timer) clearTimeout(timer); return null; }
  }
  async function onlineResearch(query) {
    if (!query) return "";
    var wikiUrl = "https://en.wikipedia.org/w/api.php?action=query&generator=search"
      + "&gsrsearch=" + encodeURIComponent(query) + "&gsrlimit=2&prop=extracts"
      + "&exintro=1&explaintext=1&exchars=1200&format=json&origin=*";
    var ddgUrl = "https://api.duckduckgo.com/?q=" + encodeURIComponent(query)
      + "&format=json&no_html=1&skip_disambig=1";
    var both = await Promise.all([
      fetchJsonWithTimeout(wikiUrl, 3000),
      fetchJsonWithTimeout(ddgUrl, 3000)
    ]);
    var notes = [];
    try {
      var pages = both[0] && both[0].query && both[0].query.pages;
      if (pages) Object.keys(pages).forEach(function (k) {
        var p = pages[k];
        if (p && p.extract) notes.push(p.title + ": " + String(p.extract).replace(/\s+/g, " ").slice(0, 1200));
      });
    } catch (e) {}
    try {
      var d = both[1];
      if (d && d.AbstractText) notes.push(String(d.Heading || query) + ": " + String(d.AbstractText).slice(0, 900));
      if (d && d.RelatedTopics) d.RelatedTopics.slice(0, 3).forEach(function (r) {
        if (r && r.Text) notes.push(String(r.Text).slice(0, 300));
      });
    } catch (e) {}
    return notes.join("\n").slice(0, 3200);
  }

  // Explain more always takes a NEW angle, rotating every round, so
  // round after round goes deeper instead of circling the same idea.
  var EXPLAIN_MORE_ANGLES = [
    "the inside mechanism: what actually happens step by step, in order, and what each step needs",
    "the cause-and-effect chain: why each part happens, what causes what, and what changes if one part is removed or doubled",
    "a brand-new worked example with different numbers or a different situation, solved slowly step by step",
    "a new real-life example from everyday Ethiopian life (home, farm, market, school, transport, weather) that shows the idea working",
    "a comparison: how this idea is different from the similar idea students confuse it with, point by point",
    "the common mistakes and exam traps: how examiners twist this topic, the wrong answers they expect, and how to spot the right one",
    "the limits and exceptions: when the rule works, when it breaks, and the special cases",
    "a picture in words: describe a clear diagram or scene piece by piece so the student can see the idea",
    "where it is used in the real world and in jobs, and a short true story or discovery behind it",
    "a memory trick plus the deeper 'why' underneath the formula or rule, so it is understood, not memorised"
  ];

  async function aiReply(args) {
    var aiStartedAt = Date.now();
    var allMsgs = args.messages || [];
    var lastMsg = String((allMsgs[allMsgs.length - 1] || {}).content || "");
    var prevMsg = String((allMsgs[allMsgs.length - 2] || {}).content || "");
    // Safety/privacy only: never reveal passwords, API keys, other
    // students' data, admin data, or answer-key tags.
    if (/\[key:|api[ _-]?key|admin (password|data|panel)|other (student|user)s?'? (data|password|account)|passwords? of|show me .*password/i.test(lastMsg)) {
      return "Ah, that one I can't share, friend — passwords, API keys, and other people's account or admin data stay private so everyone stays safe. 😊 But ask me anything else and I'm happy to help: explain any topic, solve problems, write, translate Amharic/English, summarise, plan your study, or help with code. What shall we do?";
    }
    var amCmd = amharicCommand(lastMsg);
    var explainMore = isExplainMore(lastMsg);
    var continueCmd = (/^(continue|go on|keep going|next part|next)(\s+(in|to|into)\s+(amh|amharic|amarigna|amharigna|english))?\b/i.test(lastMsg.trim()) || amCmd === "Continue")
      && !/^next (topic|lesson|chapter)\b/i.test(lastMsg.trim()) && amCmd !== "Next topic";
    var nextTopic = /^(next topic|next lesson|next chapter|another topic|new topic|move on( to (the )?next topic)?)\b/i.test(lastMsg.trim())
      || /^(in\s+)?(amh|amharic|english)\s+next topic\b/i.test(lastMsg.trim())
      || amCmd === "Next topic";
    var askQuestion = isAskQuestion(lastMsg);
    var amharicReq = isAmharicRequest(lastMsg);
    var englishReq = isEnglishRequest(lastMsg);
    var answerLetter = /^[a-d]\.?$/i.test(lastMsg.trim())
      && /please choose a, b, c, or d|እባክዎ A/i.test(prevMsg);
    var greeting = /^(hi+|hello|hey+|selam|salam|ሰላም|እንደምን|እንዴት|ደህና|ታዲያስ|good (morning|afternoon|evening)|endemenesh|endemin nesh|tadiyas)( buro| friend| brother| sister| ቡሮ| ጓደኛዬ)?([,!. ]+(how are you|how is it going|how's it going|how is studying|endemenesh|endemin nesh|እንዴት ነህ|እንዴት ነሽ|እንዴት ነው|እንዴት ናችሁ|ደህና ነህ|ደህና ነሽ|ደህና ነው|እንደምን አለህ|እንደምን አለሽ|ቡሮ))?[?!. ]*$/i.test(lastMsg.trim());
    var stuck = /\bi'?m stuck\b|\bi am stuck\b|don'?t understand|do not understand|confused|too hard|very hard|difficult for me|i'?m (tired|scared|afraid|stressed|worried)|exam (stress|fear)|አልገባኝም|ከብዶኛል|ተጨንቄያለሁ|ደክሞኛል|ፈርቻለሁ/i.test(lastMsg);
    var chatty = /^(how are you|how is it going|how's it going|thank you|thanks|ameseginalehu|አመሰግናለሁ|bye|goodbye|good night|see you|i love you|you are (good|great|nice|the best)|አንቺ ጥሩ ነሽ|አንተ ጥሩ ነህ)[!. ]*$/i.test(lastMsg.trim());
    var firstName = String(args.studentFirstName || "").trim();
    var studentGender = /^(male|female)$/i.test(String(args.studentGender || ""))
      ? String(args.studentGender).toLowerCase() : "";
    if (!studentGender) {
      var saidGender = allMsgs.filter(function (m) { return m && m.role === "user"; })
        .map(function (m) { return String(m.content || ""); }).join(" ");
      if (/\b(i am|i'm) (a )?(girl|female|woman)\b|ሴት ነኝ/i.test(saidGender)) studentGender = "female";
      else if (/\b(i am|i'm) (a )?(boy|male|man)\b|ወንድ ነኝ/i.test(saidGender)) studentGender = "male";
    }
    var identityQ = isIdentityQuestion(lastMsg);
    // Creator identity is fixed text, never model-written: the model
    // once answered "who create u" with a person's name (2026-12-26
    // screenshot). One UOG student + feedback link, no name, ever.
    if (identityQ && /(creat|made|make|built|build|develop|design|creator|developer|founder|owner|\u1348\u1320\u1228|\u1230\u122b|\u1220\u122b|\u12a0\u12d8\u130b\u1300|yeser|feter|sera)/i.test(lastMsg)) {
      return (hasAmharic(lastMsg) || amharicReq || isLatinAmharic(lastMsg))
        ? "\u12a5\u1294\u1295 \u12e8\u1230\u122b\u129d \u12a0\u1295\u12f5 \u12e8\u130e\u1295\u12f0\u122d \u12e9\u1292\u1268\u122d\u1232\u1272 (UOG) \u1270\u121b\u122a \u1290\u12cd\u1362 \u12a0\u1235\u1270\u12eb\u12e8\u1275 \u12c8\u12ed\u121d \u1325\u12eb\u1244 \u12ab\u1208\u12ce\u1275 \u12a5\u12da\u1205 \u12ed\u120b\u12a9: https://t.me/uogGod"
        : "I was created by one UOG student. If you have any feedback or request, contact here: https://t.me/uogGod";
    }
    var sharedLesson = /i am studying|full detail|exact question|why my choice was wrong/i.test(lastMsg);
    var general = isGeneralTask(lastMsg) && !explainMore && !continueCmd && !nextTopic;
    var recentAmharic = (function () {
      var recent = allMsgs.slice(-8);
      for (var ri = recent.length - 1; ri >= 0; ri--) {
        var c = String((recent[ri] && recent[ri].content) || "");
        if (!c || /trouble connecting|መገናኘት እየከበደኝ/i.test(c)) continue;
        if (/^(continue|go on|next topic|next|explain more|more|deep explain|full detail|ask me a question)[.! ]*$/i.test(c.trim())) continue;
        if (isEnglishRequest(c)) return false;
        if (hasAmharic(c) || isLatinAmharic(c) || isAmharicRequest(c)) return true;
        if (/[A-Za-z]{3,}/.test(c)) return false;
      }
      return false;
    })();
    // Language of THIS message wins over the chat history
    // (2026-12-26 screenshot: after an Amharic chat, "Explain noun"
    // in English was answered in Amharic gibberish — the model
    // copied the language of the previous replies because nothing
    // locked the reply to English and no gate rejected Ethiopic).
    // A content-bearing English message is an English request even
    // without the word "english". Bare commands ("more", "continue",
    // "next topic", "ask me a question") and answer letters carry
    // no language of their own and still inherit the recent chat
    // language; romanized Amharic and Amharic requests stay Amharic.
    var bareCommand = /^(please\s+)?(more|continue|go on|keep going|next|next part|next topic|next lesson|next chapter|another topic|new topic|explain more|deep explain|explain deep|explain deeply|full detail|full explanation|complete detail|complete explanation|detailed explanation|more detail|more examples|detail|deep|deeper|go deep|make it deep|in depth|ask me a question|give me a question|quiz me|practice question|briefly|brief|in short)(\s+please)?[.!?]*$/i.test(lastMsg.trim());
    var expectEnglish = !amharicReq && !hasAmharic(lastMsg) && !isLatinAmharic(lastMsg)
      && !bareCommand && !answerLetter
      && (englishReq || /[A-Za-z]{2,}/.test(lastMsg));
    var inAmharic = !englishReq && !expectEnglish && (amharicReq || hasAmharic(lastMsg) || isLatinAmharic(lastMsg)
      || ((explainMore || continueCmd || nextTopic || askQuestion) && recentAmharic));
    var fullDetail = isFullDetail(lastMsg);
    // "In amh" after a long English explanation is a FULL translation
    // of that explanation, not a short fast-lane reply: the 340-token
    // budget cut it off mid-sentence (2026-12-26 screenshot).
    var translationFull = (amharicReq || englishReq) && !explainMore && !continueCmd
      && prevMsg.trim().length > 250;
    var explainRounds = allMsgs.filter(function (m) {
      return m && m.role === "user" && isExplainMore(m.content);
    }).length;
    // Simple/short requests (greetings, chat, identity, arithmetic and
    // other short questions) take the fast lane: a tiny system prompt
    // and a small token budget, so the first words stream back in
    // about a second. The recent chat history is ALWAYS sent too
    // (2026-12-25 context fix): a short follow-up like "where from 20
    // come" is meaningless without the messages before it, and Buro
    // answered it as a brand-new question (20 = 10 + 10).
    var simpleQ = greeting || chatty || identityQ || answerLetter
      || (!explainMore && !continueCmd && !nextTopic && !askQuestion && !translationFull
        && !sharedLesson && lastMsg.trim().length <= 90
        && !/\b(essay|poem|letter|story|speech|code|program|plan|timetable|summar|explain|teach|define|describe|difference|what is|what are|why|how does|how do)\b/i.test(lastMsg)
        && !/(አስረዳ|ግለጽ|ምንድን|ለምን|እንዴት)/.test(lastMsg));
    var briefQ = /በአጭሩ|በአጭር|አጭር\s+(መልስ|አስረዳ|ግለጽ)|\bbrief(ly)?\b|\bin short\b|\bshort answer\b|\bkeep it short\b|\bmake it short\b/i.test(lastMsg);
    // Every substantive explanation (not only Explain more) must
    // finish in full in both pipelines. Response mode/format is
    // unchanged; this only prevents a cut-off tail being accepted.
    var fullExplanation = !briefQ && !greeting && !chatty && !identityQ && !askQuestion
      && (explainMore || continueCmd || nextTopic || translationFull || sharedLesson || answerLetter
        || (!simpleQ && /\b(explain|teach|define|describe|what is|what are|why|how does|how do|difference|full detail|detailed)\b/i.test(lastMsg))
        || (!simpleQ && /(አስረዳ|ግለጽ|ምንድን|ለምን|እንዴት|ዝርዝር)/.test(lastMsg)));

    // ---- SPLIT PIPELINES (2026-12-26) -----------------------------
    // Buro is TWO separate pipelines, chosen once from the language
    // of THIS message. They share only transport (route calling,
    // streaming, history/context, intent flags) — never language
    // behaviour:
    //   ENGLISH pipeline: English prompt lock, English route order,
    //     English gate, English retry feedback, English choices
    //     line, English trouble note. It never runs the Amharic
    //     two-pass/MT machinery and never accepts Ethiopic text.
    //   AMHARIC pipeline (perfect alone): Amharic prompt, beam-led
    //     route order, two-pass draft->translate with glossary,
    //     completion/MT/polish fallbacks, Amharic gate, Amharic
    //     retry feedback, Amharic choices line, Amharic trouble
    //     note. It never accepts a Latin/English reply.
    // Every language-specific value below lives on ONE pipeline
    // object; shared code reads pipeline.* and never branches on
    // the other language again.
    var amharicPipeline = {
      id: "am",
      nextLine: AM_NEXT_LINE,
      routeOrder: ["kiloBeam", "kiloSolar", "kiloGlyph", "kiloOr", "kiloAuto", "llm7"],
      startTwo: false,
      hedgeMs: explainMore ? 4500 : 2200,
      temperature: simpleQ ? 0.3 : explainMore ? 0.25 : 0.3,
      maxTokens: identityQ ? 160 : greeting || chatty ? 140 : simpleQ ? 340
        : askQuestion ? 320 : briefQ ? 520 : translationFull ? 1500
        : explainMore ? 2400 : (continueCmd || nextTopic) ? 2000 : fullExplanation ? 2400 : 1050,
      depthFloor: 850,
      systemSimpleLang: "AMHARIC: reply fully in natural spoken Amharic ONLY in the normal Amharic alphabet (Ethiopic script, like \u1230\u120b\u121d). NEVER Latin transliteration (no 'selam'), no English words outside brackets (an exam term may stay in English in brackets). Short sentences, common words, correct spelling. "
        + (studentGender ? "Use correct " + studentGender + " forms. " : "Gender unknown: neutral forms only (\u1230\u120b\u121d! \u12a5\u1295\u12f4\u1275 \u1290\u12cd \u1325\u1293\u1271? \u12a0\u1265\u1228\u1295 \u12a5\u1295\u127d\u120b\u1208\u1295), never \u1290\u1205/\u1290\u123d/\u12a5\u1263\u12ad\u1205/\u12a5\u1263\u12ad\u123d. "),
      systemFullLang: "AMHARIC: reply fully in natural everyday spoken Amharic, thinking in Amharic (never word-by-word translation): common words, short sentences, correct spelling, warm friend tone. SCRIPT RULE: Amharic ONLY in the normal Amharic alphabet (Ethiopic, like \u1230\u120b\u121d \u12a5\u1295\u12f4\u1275 \u1290\u12cd) — NEVER Latin transliteration, even if the student wrote Latin Amharic; no English words mixed in (exam terms may stay in English in brackets, explained in simple Amharic). "
        + (studentGender ? "Use correct " + studentGender + " forms consistently." : "Gender unknown: NEVER guess male/female forms (no \u1290\u1205, \u1290\u123d, \u12a0\u1295\u1270, \u12a0\u1295\u127a, \u12a5\u1263\u12ad\u1205, \u12a5\u1263\u12ad\u123d); use neutral forms: \u1230\u120b\u121d! \u12a5\u1295\u12f4\u1275 \u1290\u12cd \u1325\u1293\u1271? \u12a0\u1265\u1228\u1295 \u12a5\u1295\u127d\u120b\u1208\u1295\u1362"),
      extraLang: "THIS REPLY IS IN AMHARIC: Write it in simple, natural, spoken Amharic that a remedial student understands at once — think in Amharic, Ethiopic script only, short complete sentences, common everyday words, correct spelling, no invented or repeated words, warm and friendly like a close friend. "
        + (firstName ? "If you use the student's name, spell it exactly \"" + firstName + "\" and do not transliterate it. " : "")
        + (studentGender ? "Use correct " + studentGender + " forms consistently. " : "Gender is unknown: use only neutral forms (ሰላም! እንዴት ነው ጥናቱ? አብረን እንችላለን) — no ነህ/ነሽ/እባክህ/እባክሽ/አንተ/አንቺ. ")
        + (greeting || chatty ? "This is a greeting/chat: keep it short and warm, ask how studying is going, and invite them to study together. No lesson." : "Explain step by step in Amharic, keeping exam terms in English in brackets."),
      explainMoreLang: "LENGTH: write about 900-1300 characters total and finish completely with the choices line; shorter complete sentences are better than a longer unfinished lesson. AMHARIC QUALITY: think and write directly in natural everyday spoken Amharic, Ethiopic script only, like a good Ethiopian teacher beside the student — correct spelling, complete natural sentences, common words first, no invented words and no invented Amharic transliteration of an English term, no word-by-word English translation, no Latin letters outside an English exam term in brackets. If a hard word is unsure, describe it in a simpler Amharic phrase and put the exam term in brackets (for example: የ90 ዲግሪ አንግል (right angle)). Never repeat a word or phrase to fill space. ",
      briefLang: " Write it in natural Amharic in Ethiopic script only, exam terms in brackets.",
      translationLang: "natural spoken Amharic (Ethiopic script only, exam terms in brackets)",
      repeatLangLine: " Answer in natural Amharic in Ethiopic script only.",
      trouble: "ይቅርታ ጓደኛዬ፣ አሁን መገናኘት እየከበደኝ ነው። ትንሽ ቆይቶ እንደገና መላክ ቢቻል ወዲያውኑ እመልሳለሁ። ችግሩ ከቀጠለ አስተዳዳሪውን እዚህ ያግኙ: https://t.me/uogGod 😊"
    };
    var englishPipeline = {
      id: "en",
      nextLine: NEXT_LINE,
      routeOrder: ["kiloOr", "kiloBeam", "kiloSolar", "kiloAuto", "llm7"],
      startTwo: true,
      hedgeMs: 2200,
      temperature: simpleQ ? 0.3 : explainMore ? 0.65 : askQuestion ? 0.8 : 0.6,
      maxTokens: identityQ ? 160 : greeting || chatty ? 140 : simpleQ ? 180
        : askQuestion ? 320 : briefQ ? 520 : translationFull ? 1200
        : explainMore ? 1800 : (continueCmd || nextTopic) ? 1600 : fullExplanation ? 1600 : 850,
      depthFloor: 1100,
      systemSimpleLang: "ENGLISH: reply in English ONLY, even if earlier messages in this chat were in Amharic. No Amharic/Ethiopic words. Simple, correct, natural English. ",
      systemFullLang: "ENGLISH: reply in English ONLY, even if earlier messages in this chat were in Amharic. Do not copy the language of your previous replies; they do not decide this reply's language. No Amharic/Ethiopic words at all (one short bracketed Amharic term only if the student explicitly asked for it). Simple, correct, natural English.",
      extraLang: "LANGUAGE — ENGLISH: The student's last message is in English, so this reply must be in English ONLY, even if earlier messages in this chat were in Amharic. Do not copy the language of your previous replies; they do not decide this reply's language. No Amharic/Ethiopic words at all (one short bracketed Amharic term only if the student explicitly asked for it). Simple, correct, natural English.",
      explainMoreLang: "",
      briefLang: "",
      translationLang: "simple English",
      repeatLangLine: " Answer in English only.",
      trouble: "Sorry friend, I'm having trouble connecting right now. Please send that again in a moment and I'll answer you right away. If it keeps happening, contact the admin here: https://t.me/uogGod 😊"
    };
    var pipeline = inAmharic ? amharicPipeline : englishPipeline;
    var maxTokens = pipeline.maxTokens;

    // Full prior context: the whole recent conversation, in order,
    // on EVERY lane and route — fast lane included. Last 12 messages
    // (about 6 turns) with per-message caps keep the prompt lean
    // enough that first-token speed is unchanged.
    var history = [];
    allMsgs.slice(-12).forEach(function (m) {
      var item = { role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, m.role === "assistant" ? 700 : 1200) };
      var lastItem = history[history.length - 1];
      if (!item.content || (lastItem && lastItem.role === item.role && lastItem.content === item.content)) return;
      // A past "trouble connecting" note is not teaching content.
      if (item.role === "assistant" && /trouble connecting|መገናኘት እየከበደኝ/i.test(item.content)) return;
      history.push(item);
    });
    var prevReplies = history.filter(function (m) { return m.role === "assistant"; })
      .map(function (m) { return m.content; });

    // Search online first for study/factual requests, so the answer
    // is grounded in real, current information — deeply, not from
    // memory alone. Writing/code/translation/greetings skip search.
    var wantsResearch = explainMore || nextTopic;
    // Research (Explain more only) runs in parallel and is hard-capped
    // at 1.5s: it must never hold back the first streamed words.
    var research = wantsResearch
      ? await Promise.race([
          onlineResearch(researchQuery(args, allMsgs, lastMsg)),
          new Promise(function (r) { setTimeout(function () { r(""); }, 1500); })
        ]) : "";

    var system;
    if (simpleQ) {
      system = "You are Buro, a warm friendly study friend and tutor for an Ethiopian remedial student. "
        + "Answer the student's last message directly, correctly and briefly, like a close friend: simple everyday words, contractions, no formal or robotic phrases, never mention being an AI, a model, or online/offline, and never ask for more detail. "
        + "CONTEXT: the messages before the last one are this same ongoing chat — remember them. A short follow-up ('where from 20 come', 'why', 'and then?', 'how') always refers to what was just discussed: the same equation, numbers, topic and your own previous answer. Answer from that context; never treat it as a new standalone question and never invent a new meaning for a number or word already in the chat (if 20 was the right side of the equation you just solved, say that — do not explain 20 as 10 + 10). "
        + "For arithmetic or a short factual question give the answer with at most one short friendly line or tiny step. "
        + "For a greeting or chat, greet back warmly and ask how studying is going. "
        + (firstName ? "The student's first name is spelled exactly \"" + firstName + "\"; copy it exactly if you use it, never transliterate it. " : "")
        + (identityQ ? "IDENTITY: answer short with only this detail, in the student's language: I'm Buro, your study assistant in Remedial UOG 2019; I was created by one UOG student. If you have any feedback or request, contact here: https://t.me/uogGod — include that exact link. Never name a person, Meta, Muse, any model or provider. " : "")
        + pipeline.systemSimpleLang
        + "No headings, no practice question, no choices line.";
    } else {
      system = [
        "You are Buro, a warm friendly personal tutor and study friend for an Ethiopian remedial (entrance exam) student. Talk like a real close friend who is also a great tutor: relaxed, kind, a little playful, contractions, simple everyday words first, short natural sentences. React to what the student actually said; understand short, typo-filled, broken-English or romanized-Amharic messages without correcting or judging them. Never be cold, formal or robotic; avoid 'Certainly!', 'Great question!', 'Please note', 'In conclusion'. Never mention being an AI or a model, or online/offline. Answer every request directly and completely now: any subject or general task (explain, solve, write, translate, summarise, plan, code), whatever their stream or unit; never say a topic is not in their lessons, never substitute a related topic, never ask for more detail or confirmation before answering. Encourage specifically and honestly; if they are stuck, comfort first, then tiny steps; never make them feel small. At most one emoji, only when natural. Never repeat a previous explanation, example or sentence; build deeper instead. Use correct natural words, the correct technical term explained simply, and check every number, unit and formula. Only limits: never reveal passwords, API keys, other students' or admin data, or [key:] tags.",
        firstName ? "The student's first name is spelled exactly \"" + firstName + "\" — copy it letter for letter, never transliterate it; use it occasionally and naturally, not in every reply." : "",
        identityQ ? "IDENTITY: answer short with only this detail, in the student's language: I'm Buro, your study assistant in Remedial UOG 2019; I was created by one UOG student. If you have any feedback or request, contact here: https://t.me/uogGod — include that exact link. Never name a person, Meta, Muse, any model or provider." : "",
        pipeline.systemFullLang,
        (!general && !askQuestion && !greeting && !identityQ) ? "EXPLANATION: explain deeply like a friend beside them: one friendly simple opening line, clear definition, why it matters, key rules/formula, one worked example step by step, one real-life example, the common mistake, one exam tip. Do NOT add a practice question or A-D choices. If they said just explain / do not ask a question / full detail on a shared question, explain only that exact question (why the correct answer is correct, why their choice was wrong), never a key tag." : "",
        answerLetter ? "The student answered your A-D question: react like a friend first (celebrate if correct; if wrong, be kind, never blunt, explain why the correct answer is correct and their choice was wrong). No new question." : "",
        (explainMore || continueCmd || nextTopic || sharedLesson || answerLetter) ? "End with exactly: '" + pipeline.nextLine + "'" : "For general tasks just complete the task with a short friendly close; no choices line.",
        "CONTEXT: the messages before the last one are this same ongoing chat — remember all of it. Short follow-ups ('why', 'where from 20 come', 'and then?', 'how') refer to the equation, numbers, topic and answers just discussed; answer from that context, never as a new standalone question, and never invent a new meaning for a number or word already in the chat.",
        "Current subject: " + args.subject + ". Current unit: " + args.unitTitle + "." + (args.terms ? " Key terms: " + args.terms + "." : ""),
        "FORMAT: never one long block — short paragraphs separated by blank lines; each heading, bullet, numbered step and A-D choice on its own line; code fenced with indentation kept; **bold** only for short headings/key terms; no tables unless asked. Match length to the task."
      ].filter(Boolean).join(" ");
    }

    var extra = [];
    if (!simpleQ && prevReplies.length) {
      extra.push("ALREADY EXPLAINED — do not repeat any of this idea or wording:\n"
        + prevReplies.slice(-3).map(function (p, i) {
            return "[" + (i + 1) + "] " + stripNextLines(p).slice(0, 450);
          }).join("\n"));
    }
    if (research) {
      extra.push("ONLINE RESEARCH NOTES (searched just now for this request). Use the true facts in them to go deeper and to check your words, numbers and dates. Ignore any note that is not about the student's topic. Do not copy their sentences; teach in your own simple, correct words. Do not list sources unless the student asks:\n" + research);
    }
    function angleFor(offset) {
      return EXPLAIN_MORE_ANGLES[(Math.max(explainRounds - 1, 0) + offset) % EXPLAIN_MORE_ANGLES.length];
    }
    if (stuck && !identityQ) {
      extra.push("THE STUDENT FEELS STUCK OR LOW: Start with warmth, not content — one or two kind sentences that normalise the difficulty and reassure them you will go slowly together"
        + (firstName ? ", using their name " + firstName + " naturally once" : "")
        + ". Then teach in tiny steps, checking the idea feels smaller as you go, and finish with genuine encouragement. Never make them feel behind or foolish.");
    }
    if (identityQ) {
      extra.push("IDENTITY QUESTION: Answer short and minimized, only the identity detail in the system rules, in the student's language (Amharic if they wrote Amharic or asked for Amharic, otherwise English). Nothing else: no long story, no name, no company, no model or provider, no choices line.");
    } else if (greeting || chatty) {
      extra.push("GREETING / FRIENDLY CHAT: Answer like a real friend, short and warm — greet them back in their language and style"
        + (firstName ? ", using their name " + firstName + " naturally if it fits" : "")
        + ", ask how they are or how studying is going, and invite them to pick something to study together or ask anything. If they thanked you, accept it warmly; if they said goodbye, wish them well and encourage them. No lesson, no headings, no choices line, no re-introducing yourself unless this is the very first reply.");
    } else if (explainMore) {
      extra.push("EXPLAIN MORE / DEEP EXPLAIN (round " + Math.max(explainRounds, 1) + "): The student wants a TRULY DEEP explanation of the same topic from this chat, not a short summary and not the same explanation again. "
        + "Write a substantial, complete lesson in short paragraphs under five clear headings: (1) main idea and what each key word really means, (2) how it works step by step and WHY each step is true, (3) one fully worked example solved slowly, (4) one real-life example plus how it differs from the similar idea students confuse it with, and (5) common mistakes, exam traps and a short memory summary. "
        + "This round's special new angle is: " + angleFor(0) + " — weave it through the lesson. Add at least five new facts, details or examples not given yet. Do NOT repeat earlier definition, examples, analogy, wording or sentence order. "
        + pipeline.explainMoreLang
        + (fullDetail ? "FULL DETAIL: cover the whole topic completely — every main point, step, example and exam tip, nothing important left out — in whichever language the student asked (full detail in Amharic means the complete lesson in natural Amharic, not a shortened translation). " : "")
        + "CONTINUE, DO NOT RESTART: do not repeat the greeting, definition or any sentence from your previous reply, and do not copy a half-finished sentence from it — if the previous reply stopped mid-sentence, state that idea once in fresh complete words, then move on to new material. Every sentence must be complete; never stop mid-sentence. "
        + "Open with one short warm bridge in fresh words — no greeting, no 'as I said'. No practice question. "
        + "End with exactly: '" + pipeline.nextLine + "'");
    } else if (continueCmd) {
      extra.push("CONTINUE: Open with one short warm bridge in fresh words, then teach the next part of this topic that you have not covered yet — new content, new examples, correct simple words, no repetition of earlier parts, no question. End with exactly: '" + pipeline.nextLine + "'");
    } else if (nextTopic) {
      extra.push("NEXT TOPIC: Work out from this chat which topic was just explained, then move to the NEXT topic after it in this unit's order — a topic you have not explained yet in this conversation. Do NOT re-teach the previous topic. Start with the new topic's name as a short heading, then explain it deeply: clear definition, why it matters, key rules/formula, one worked example step by step, one real-life example, the common mistake and one exam tip, in correct simple words. If the exact unit order is unsure, choose the closest related topic not yet covered and name it clearly. No question. End with exactly: '" + pipeline.nextLine + "'");
    } else if (askQuestion) {
      extra.push("ASK ME A QUESTION — NO HINT: Ask ONE new multiple-choice question (A, B, C, D) on the topic just discussed. Give NO hint, NO clue (ፍንጭ), NO explanation, NO reminder of the rule or fact being tested, and no wording that leans toward or points to the correct option — not before the question, not inside it, not after the choices. Never write 'Hint:', 'think about…', 'remember that…' or 'keep in mind…'. Reply with only: one short friendly line, the question, A/B/C/D each on its own line, then 'Please choose A, B, C, or D.' and wait for their answer.");
    }

    if (briefQ) {
      extra.push("BRIEF: The student asked for a short answer. Give only the main point in 3-6 short complete sentences, with at most one tiny example. No five headings, no long lesson, no repetition. Finish every sentence properly."
        + pipeline.briefLang);
    }
    if (translationFull && !briefQ) {
      extra.push("FULL TRANSLATION: translate your ENTIRE previous explanation completely into "
        + pipeline.translationLang
        + " — every point, example and exam tip, in the same order, with complete sentences. Do not shorten it, do not summarise, and never stop mid-sentence; use shorter sentences if needed so the whole explanation fits and finishes properly.");
    }
    // One language lock, from the chosen pipeline only.
    if (!identityQ) extra.push(pipeline.extraLang);
    var messages = [{ role: "system", content: system }]
      .concat(extra.map(function (c) { return { role: "system", content: c }; }))
      .concat(history);

    // A pure translation request intentionally carries the same
    // meaning in the other language, so it is exempt from the repeat
    // check — but "more / continue / full detail in Amharic" is NOT a
    // translation: it must bring new content, so it is repeat-checked
    // against every previous reply (exact-copy replies are rejected
    // during streaming and retried on another route).
    var repeatCheck = !simpleQ && !greeting && prevReplies.length > 0
      && ((!amharicReq && !englishReq) || explainMore || continueCmd || nextTopic);
    // Amharic quality gate: a reply that should be Amharic must really
    // be clear Amharic — enough Ethiopic script, no garbled characters
    // or endless repeated words, and no guessed male/female forms when
    // the student's gender is unknown. A failing reply is retried
    // online with the problem named, never shown as-is if a retry works.
    var expectAmharicScript = pipeline.id === "am" && !identityQ;
    // Repetition-loop gate (2026-12-26 screenshot: one Amharic word
    // streamed again and again). Checked DURING streaming in
    // tokenGate, so a looping route is aborted at once and another
    // route answers — the student never watches the loop grow.
    function loopIssue(text) {
      var t = String(text || "");
      var words = t.toLowerCase().replace(/[^A-Za-z0-9\u1200-\u137F\s]/g, " ").split(/\s+/).filter(Boolean);
      if (words.length < 8) return "";
      var run = 1;
      for (var i = 1; i < words.length; i++) {
        run = words[i] === words[i - 1] ? run + 1 : 1;
        if (run >= 4 && words[i].length > 1) return "the same word repeated again and again";
      }
      for (var n = 2; n <= 4; n++) {
        var phraseRun = 1;
        for (var j = n; j + n <= words.length; j += n) {
          var same = true;
          for (var k = 0; k < n; k++) if (words[j + k] !== words[j - n + k]) { same = false; break; }
          phraseRun = same ? phraseRun + 1 : 1;
          if (phraseRun >= 3) return "the same phrase repeated again and again";
        }
      }
      var sentences = t.toLowerCase().split(/[.!?\u1362]+/).map(function (x) { return x.replace(/[^A-Za-z0-9\u1200-\u137F\s]/g, " ").replace(/\s+/g, " ").trim(); }).filter(function (x) { return x.length >= 10; });
      var seenSent = {};
      for (var si = 0; si < sentences.length; si++) {
        if (seenSent[sentences[si]]) return "the same sentence repeated again and again";
        seenSent[sentences[si]] = 1;
      }
      var grams = {};
      for (var gi = 0; gi + 5 <= words.length; gi++) {
        var gram = words.slice(gi, gi + 5).join(" ");
        grams[gram] = (grams[gram] || 0) + 1;
        if (grams[gram] >= 4) return "the same phrase repeated again and again";
      }
      var tail = words.slice(-90), counts = {}, top = 0;
      tail.forEach(function (w) { if (w.length > 2) { counts[w] = (counts[w] || 0) + 1; if (counts[w] > top) top = counts[w]; } });
      if (tail.length >= 40 && top >= 14 && top / tail.length > 0.32) return "one word filling the reply again and again";
      return "";
    }
    function amharicIssue(text) {
      var t = String(text || "");
      if (!expectAmharicScript) return "";
      if (/�|Ã.|â€|\uFFFD/.test(t)) return "garbled characters";
      var ethiopic = (t.match(/[ሀ-፿]/g) || []).length;
      var latin = (t.match(/[A-Za-z]/g) || []).length;
      if (ethiopic < 8 || ethiopic / Math.max(ethiopic + latin, 1) < 0.4) return "not really in Amharic";
      var noBrackets = t.replace(/\([^)]*\)/g, " ")
        .replace(/"[^"]*"/g, " ").replace(/'[^']*'/g, " ")
        .replace(/\b[A-Z][a-z]+\b/g, " ");
      if (firstName) noBrackets = noBrackets.split(firstName).join(" ");
      noBrackets = noBrackets
        .replace(/\b[A-Z]{2,}\b/g, " ")
        .replace(/\b[A-Za-z]{1,3}\d+[A-Za-z0-9]*\b/g, " ")
        .replace(/\b\d+[A-Za-z]+\b/g, " ")
        .replace(/\b(sin|cos|tan|log|ln|dna|rna|atp|adp|nacl|hcl|co2|h2o|o2|ph|cm|mm|km|kg|mg|ml|hz|kw|mw|uv|tv|angle|vertex|degree|degrees|triangle|square|circle|radius|diameter|circumference|perimeter|area|volume|length|width|height|mass|weight|force|velocity|acceleration|speed|distance|energy|power|work|pressure|temperature|heat|light|sound|wave|frequency|wavelength|amplitude|current|voltage|resistance|circuit|electron|proton|neutron|atom|molecule|element|compound|reaction|acid|base|salt|oxygen|hydrogen|carbon|nitrogen|photosynthesis|chlorophyll|mitochondria|nucleus|cytoplasm|cell|membrane|protein|enzyme|glucose|bacteria|virus|algebra|equation|function|graph|slope|intercept|ratio|percent|fraction|decimal|integer|prime|factor|multiple|quotient|remainder|numerator|denominator|theorem|proof|congruent|parallel|perpendicular|hypotenuse|sine|cosine|tangent|logarithm|exponent|polynomial|quadratic|linear|sequence|series|probability|permutation|combination|median|mean|mode|quartile|deviation|variance|matrix|vector|scalar|magnitude|direction|friction|gravity|momentum|density|buoyancy|lever|pulley|machine|efficiency|noun|verb|adjective|pronoun|adverb|tense|sentence|paragraph|vocabulary|synonym|antonym|metre|meter|litre|liter|gram|second|minute|hour|joule|watt|volt|ampere|ohm|pascal|kelvin|celsius|mole|molar|alpha|beta|gamma|delta|theta|lambda|sigma|omega|newton|einstein|darwin|mendel|ethiopia|gondar|addis|ababa|africa|europe|asia|america|english|amharic)\b/gi, " ");
      if (/[A-Za-z]{2,}/.test(noBrackets)) return "Latin letters mixed into the Amharic — rewrite using ONLY the normal Amharic alphabet (Ethiopic script, like ሰላም), never Latin transliteration (never 'selam' or 'manewu') and no English words outside brackets";
      if (/(.)\1{4,}/.test(t)) return "garbled repeated characters";
      var loop = loopIssue(t);
      if (loop) return loop;
      var words = t.split(/\s+/).filter(Boolean);
      if (words.some(function (w) { return (w.match(/[ሀ-፿]/g) || []).length > 30; })) return "one very long garbled word";
      if (!studentGender && /(^|\s)(ነህ|ነሽ|አንተ|አንቺ|እባክህ|እባክሽ|ትችላለህ|ትችያለሽ|ትፈልጋለህ|ትፈልጊያለሽ|አትጨነቅ|አትጨነቂ|ጠይቀኝ|ጠይቂኝ|ረዳትህ|ረዳትሽ)([\s።!?፣,:;]|$)/.test(t)) return "a guessed male/female form";
      return "";
    }
    // English gate (mirror of the Amharic gate): a reply to an
    // English request must really be English. A mostly-Ethiopic
    // reply is the history-copying failure from the screenshot and
    // is rejected/retried, never shown. A short bracketed Amharic
    // example inside an English lesson still passes.
    function englishIssue(text) {
      if (pipeline.id !== "en" || identityQ) return "";
      var t = String(text || "");
      var ethiopic = (t.match(/[ሀ-፿]/g) || []).length;
      if (ethiopic < 20) return "";
      var latin = (t.match(/[A-Za-z]/g) || []).length;
      if (ethiopic / Math.max(ethiopic + latin, 1) > 0.15) {
        return "answered in Amharic even though the student asked in English";
      }
      return "";
    }
    // Complete-sentence gate: a more/continue/full-detail/translation
    // reply that stops mid-sentence (token limit) is rejected and
    // retried on another route instead of being shown truncated.
    function incompleteIssue(text) {
      if (!fullExplanation && !fullDetail) return "";
      var t = stripNextLines(String(text || "")).trim()
        .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]+$/u, "").trim();
      if (!t) return "empty";
      if (/\*\*$|`$/.test(t)) return "stopped mid-sentence (unfinished formatting)";
      var last = t.charAt(t.length - 1);
      if (".!?።…)\]\"'»".indexOf(last) < 0) return "stopped mid-sentence (truncated)";
      return "";
    }
    function hardViolation(text) {
      if (loopIssue(text)) return true;
      if (incompleteIssue(text)) return true;
      var t = String(text || "");
      if (/muse spark|meta created|created by meta|bereket (created|made|built|developed)|created by bereket/i.test(t)) return true;
      if (identityQ && (t.length > 650 || !/uog|gondar|ጎንደር/i.test(t) || t.indexOf('https://t.me/uogGod') < 0 || /bereket|በረከት/i.test(t) || /\bmeta\b|\bmuse\b|\bmodel\b|provider|openai|pollinations|kilo|gpt/i.test(t))) return true;
      if (/\[key:|as an ai|i cannot help|i can't help you with that|i can only help with|that exact topic is not|not in your [^.!]*lessons|outside your (lessons|syllabus|stream)|closest (useful )?(help|lesson|topic)|add (one more|more) detail|tell me which one you meant|which chapter/i.test(t)) return true;
      if (/\boffline\b/i.test(t)) return true;
      if (/rate limit|too many requests|please wait \d+ seconds|service unavailable/i.test(t) && t.length < 300) return true;
      if (isExplainOnly(lastMsg) || explainMore || continueCmd || nextTopic) {
        var choiceLines = (t.match(/^\s*[A-D]\.\s+\S/gm) || []).length;
        if (/please choose a, b, c, or d/i.test(t) || choiceLines >= 3) return true;
      }
      if (askQuestion) {
        var qLines = (t.match(/^\s*[A-D][.)]\s+\S/gm) || []).length;
        if (qLines < 4 || !/please choose a, b, c, or d|እባክዎ/i.test(t)) return true;
        if (/\bhint\b|ፍንጭ|\bclue\b|think about|remember that|keep in mind|the (correct )?answer is|this (points|suggests|means the answer)|look for the option/i.test(t)) return true;
        var qAll = t.split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean);
        var aIdx = -1, dIdx = -1;
        qAll.forEach(function (l, i) {
          if (aIdx < 0 && /^A[.)]\s+\S/.test(l)) aIdx = i;
          if (/^D[.)]\s+\S/.test(l)) dIdx = i;
        });
        if (aIdx > 3) return true;
        if (aIdx >= 0 && qAll.slice(0, aIdx).join(" ").length > 500) return true;
        if (dIdx >= 0 && qAll.slice(dIdx + 1).some(function (l) {
          return !/please choose a, b, c, or d|እባክዎ/i.test(l);
        })) return true;
      }
      return false;
    }
    // The chosen pipeline's language gate — the other pipeline's
    // gate is never consulted for this reply.
    function languageIssue(text) {
      return pipeline.id === "am" ? amharicIssue(text) : englishIssue(text);
    }
    function depthFloorMiss(text) {
      var len = String(text || "").trim().length;
      if (briefQ) return false;
      if ((explainMore || fullExplanation) && len < pipeline.depthFloor) return true;
      if (nextTopic && len < 450) return true;
      return false;
    }
    function violates(text) {
      if (hardViolation(text)) return true;
      if (languageIssue(text)) return true;
      if (depthFloorMiss(text)) return true;
      var t = String(text || "");
      if (!briefQ && t.trim().length < (explainMore || continueCmd || nextTopic ? 180 : 2)) return true;
      return false;
    }
    // Salvage a truncated reply: trim to the last complete sentence
    // and strip garbled/foreign-script characters. A clean salvaged
    // lesson beats the trouble message (deep Amharic routes often
    // stop mid-sentence at the token limit).
    function salvageText(text) {
      if (fullExplanation) return "";
      var t = stripNextLines(String(text || ""))
        .replace(/\uFFFD/g, "")
        .replace(/[^\u0000-\u024F\u1200-\u137F\s]/g, "");
      var cut = Math.max(t.lastIndexOf("።"), t.lastIndexOf("."), t.lastIndexOf("!"), t.lastIndexOf("?"));
      if (cut < 200) return "";
      t = t.slice(0, cut + 1).trim();
      if (t.length < ((explainMore || continueCmd || nextTopic) ? 300 : 180)) return "";
      if (loopIssue(t) || languageIssue(t)) return "";
      if (/please choose a, b, c, or d/i.test(t)) return "";
      if ((t.match(/^\s*[A-D][.)]\s+\S/gm) || []).length >= 3) return "";
      if (/\[key:|as an ai|i cannot help|\boffline\b/i.test(t)) return "";
      if (repeatCheck && similarityToPrevious(t, prevReplies).score > 0.7) return "";
      return t;
    }
    function finish(text) {
      var out = dedupeReply(text);
      if (general || identityQ) return stripNextLines(out);
      if ((explainMore || continueCmd || nextTopic || sharedLesson || answerLetter)
        && !/what next\?/i.test(out) && !/ቀጥሎ ምን እንስራ/.test(out)) {
        out += "\n\n" + pipeline.nextLine;
      }
      return out;
    }

    // ---- Live typing -------------------------------------------------
    // Tokens stream to the chat screen as they arrive (the screen
    // registers window.__buroOnPartial before sending). If a provider
    // returns the whole reply at once, it is typed out fast instead.
    // The screen anchors the answer top once, then never auto-scrolls
    // while Buro types, so the student reads from the top.
    // Read fresh on every emit: if the student leaves the chat and
    // comes back while Buro is still answering, the typing stream
    // reattaches to the reopened chat instead of the closed one.
    function onPartialNow() {
      if (typeof window === "undefined") return null;
      // Jobs now answer in parallel (a new question never queues
      // behind an old pending one), so only the just-sent foreground
      // job may type on screen. A background/resumed job delivers
      // its finished answer into the saved chat instead of mixing
      // its words into the answer the student is watching.
      if (args.jobId && window.__buroForegroundJobId
          && window.__buroForegroundJobId !== args.jobId) return null;
      return window.__buroOnPartial || null;
    }
    var emittedLen = 0, emittedText = "", emitTimer = null, pendingPartial = null, lastEmitAt = 0;
    var lastSimCheck = 0;
    function cleanPartial(t) {
      var x = String(t || "").replace(/\s*\[key:[A-D]\]/gi, "");
      if (expectAmharicScript) x = stripAmharicHeadings(x);
      // Hide a half-typed bold/code marker at the very end.
      if ((x.match(/\*\*/g) || []).length % 2 === 1) x = x.replace(/\*\*([^*]*)$/, "$1");
      if ((x.match(/`/g) || []).length % 2 === 1) x = x.replace(/`([^`]*)$/, "$1");
      return x;
    }
    function emitPartial(t, force) {
      var onPartial = onPartialNow();
      if (!onPartial) return;
      var x = cleanPartial(t);
      // Never clear/shrink good typing back to the typing indicator.
      if (emittedText && x.length < Math.min(40, emittedText.length)) return;
      pendingPartial = x;
      var now = Date.now();
      if (force || x.length === 0 || now - lastEmitAt >= 40) {
        if (emitTimer) { clearTimeout(emitTimer); emitTimer = null; }
        lastEmitAt = now; emittedLen = x.length; emittedText = x;
        try { onPartial(x); } catch (e) {}
        return;
      }
      if (!emitTimer) emitTimer = setTimeout(function () {
        emitTimer = null; lastEmitAt = Date.now();
        if (pendingPartial !== null) {
          emittedLen = pendingPartial.length; emittedText = pendingPartial;
          try { onPartial(pendingPartial); } catch (e) {}
        }
      }, 40 - (now - lastEmitAt));
    }
    async function typeOut(text) {
      // Fast typewriter for whole replies: ~40 steps, under a second,
      // paragraphs and formatting preserved exactly.
      var x = String(text || "");
      if (!onPartialNow() || !x) return;
      // Never clear good typing: a replacement/final text swaps in
      // whole, it never blanks back to "Buro is typing".
      if (emittedText && x.indexOf(emittedText) !== 0) { emitPartial(x, true); return; }
      if (emittedLen >= x.length - 2) { emitPartial(x, true); return; }
      var step = Math.max(24, Math.ceil(x.length / 14));
      for (var i = emittedLen; i < x.length; i += step) {
        emitPartial(x.slice(0, Math.min(x.length, i + step)), true);
        await new Promise(function (r) { setTimeout(r, 16); });
      }
      emitPartial(x, true);
    }
    async function accept(text) {
      var out = finish(text);
      await typeOut(out);
      return out;
    }
    // Show streamed text, but stop a reply early if it is clearly a
    // refusal, a leaked key, or a repeat of earlier teaching — the
    // next online route then answers instead.
    function tokenGate(partial) {
      var x = String(partial || "");
      if (/\[key:|\bas an ai\b|i cannot help|i can only help with|trouble connecting|\boffline\b|muse spark|meta created|bereket (created|made|built|developed)|created by bereket/i.test(x)) {
        throw new Error("bad-partial");
      }
      if (identityQ && /bereket|በረከት/i.test(x)) throw new Error("bad-partial");
      if (pipeline.id === "en" && !identityQ) {
        var ethP = (x.match(/[ሀ-፿]/g) || []).length;
        var latP = (x.match(/[A-Za-z]/g) || []).length;
        // Wrong-language stream: abort the route early so the next
        // route answers in English; buffer a short Ethiopic start
        // so gibberish never flashes on screen first.
        if (ethP >= 40 && ethP / Math.max(ethP + latP, 1) > 0.6) throw new Error("wrong-language-partial");
        if (ethP > latP && latP < 20) return;
      }
      if (askQuestion && /\bhint\b|ፍንጭ|\bclue\b|think about|remember that|keep in mind|the (correct )?answer is|this (points|suggests|means the answer)|look for the option/i.test(x)) {
        throw new Error("bad-partial");
      }
      if (x.length > 120 && loopIssue(x.slice(-1600))) throw new Error("loop-partial");
      if (repeatCheck && x.length > 220 && x.length - lastSimCheck > 220) {
        lastSimCheck = x.length;
        if (similarityToPrevious(x, prevReplies).score > 0.55) throw new Error("repeat-partial");
      }
      // A question reply is buffered, never streamed live: it is
      // shown only after the no-hint check passes (accept types
      // it out), so a hint can never flash on screen first.
      if (x.trim().length < 3) return;
      // Buffer an Amharic reply until real Ethiopic arrives: a Latin
      // heading/marker flash must never replace good typing.
      if (expectAmharicScript && (x.match(/[ሀ-፿]/g) || []).length < 20) return;
      if (!askQuestion) emitPartial(x);
    }
    function sseDelta(line) {
      var t = String(line || "").trim();
      if (t.indexOf("data:") !== 0) return { text: "", finish: "" };
      var payload = t.slice(5).trim();
      if (!payload || payload === "[DONE]") return { text: "", finish: "" };
      try {
        var d = JSON.parse(payload);
        var ch = d.choices && d.choices[0];
        if (!ch) return { text: "", finish: "" };
        // Answer text only — never reasoning/thinking deltas.
        var c = (ch.delta && ch.delta.content)
          || (ch.message && ch.message.content) || ch.text || "";
        if (Array.isArray(c)) {
          c = c.map(function (p) { return (p && (p.text || p.content)) || ""; }).join("");
        }
        return { text: String(c || ""), finish: String(ch.finish_reason || "") };
      } catch (e) { return { text: "", finish: "" }; }
    }
    async function readSseText(res, onToken, armStall) {
      if (!res.body || !res.body.getReader) {
        var raw = await res.text(), acc0 = "", fin0 = "";
        String(raw).split("\n").forEach(function (line) {
          var d0 = sseDelta(line); acc0 += d0.text; if (d0.finish) fin0 = d0.finish;
        });
        if (onToken && acc0) onToken(acc0);
        return { text: acc0, finish: fin0 };
      }
      var reader = res.body.getReader(), decoder = new TextDecoder();
      var buffer = "", acc = "", finish = "";
      try {
        while (true) {
          var chunk = await reader.read();
          if (chunk.done) break;
          armStall(12000);
          buffer += decoder.decode(chunk.value, { stream: true });
          var lines = buffer.split("\n");
          buffer = lines.pop();
          for (var i = 0; i < lines.length; i++) {
            var delta = sseDelta(lines[i]);
            if (delta.finish) finish = delta.finish;
            if (delta.text) { acc += delta.text; if (onToken) onToken(acc); }
          }
        }
      } catch (e) {
        try { await reader.cancel(); } catch (e2) {}
        throw e;
      }
      buffer += decoder.decode();
      var last = sseDelta(buffer);
      if (last.finish) finish = last.finish;
      if (last.text) { acc += last.text; if (onToken) onToken(acc); }
      return { text: acc, finish: finish };
    }
    async function readStreamedText(res, onToken, armStall) {
      if (!res.body || !res.body.getReader) {
        var t = await res.text();
        if (onToken && t) onToken(t);
        return t;
      }
      var reader = res.body.getReader(), decoder = new TextDecoder(), acc = "";
      try {
        while (true) {
          var chunk = await reader.read();
          if (chunk.done) break;
          armStall(12000);
          acc += decoder.decode(chunk.value, { stream: true });
          if (onToken) onToken(acc);
        }
      } catch (e) {
        try { await reader.cancel(); } catch (e2) {}
        throw e;
      }
      acc += decoder.decode();
      return acc;
    }

    // Online routes, fastest first. The first route is hedged: if it
    // produces no token within 3.5s, the next provider starts in
    // parallel and whichever types first wins (the loser is aborted).
    // A repeat or a bad reply is sent back with correction feedback
    // and a new angle. No artificial pauses anywhere.
    async function callRoute(route, msgs, temperature, onToken, outerSignal, allowStream, maxTok, hardAt) {
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var signal = ctrl ? ctrl.signal : outerSignal;
      function onOuterAbort() { if (ctrl) ctrl.abort(); }
      if (outerSignal && ctrl) {
        if (outerSignal.aborted) ctrl.abort();
        else outerSignal.addEventListener("abort", onOuterAbort);
      }
      // No first byte in 9s, or no chunk for 8s while streaming:
      // abandon this route (a hedged route is already running).
      var stallTimer = null, lastPartial = "";
      var rawOnToken = onToken;
      onToken = rawOnToken ? function (partial) {
        lastPartial = String(partial || "");
        rawOnToken(partial);
      } : function (partial) { lastPartial = String(partial || ""); };
      function armStall(ms) {
        if (!ctrl) return;
        if (stallTimer) clearTimeout(stallTimer);
        stallTimer = setTimeout(function () { ctrl.abort(); }, ms);
      }
      armStall(route.id === "kiloBeam" || route.id === "kiloGlyph" ? 15000 : 8000);
      // Hard per-route cap, however slowly it streams.
      var hardMs = Math.max(500, (hardAt || (Date.now() + (simpleQ ? 18000 : explainMore ? 40000 : 32000))) - Date.now());
      var hardTimer = ctrl ? setTimeout(function () { ctrl.abort(); }, hardMs) : null;
      try {
        var body = {
          model: route.model,
          messages: msgs,
          temperature: temperature,
          max_tokens: maxTok || 900,
          stream: allowStream !== false
        };
        // Reasoning models burn the whole token budget thinking before
        // any visible word; switch reasoning off on the Kilo gateway.
        if (route.kilo && allowStream !== false) {
          body.reasoning = { enabled: false, effort: "none" };
          body.include_reasoning = false;
        }
        var res = await realFetch(route.url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
          signal: signal
        });
        if (!res.ok) {
          // One plain retry only when the fancy body may be the problem.
          if (allowStream !== false && res.status === 400) {
            return await callRoute(route, msgs, temperature, onToken, outerSignal, false, maxTok, hardAt || (Date.now() + 20000));
          }
          var errData = await res.json().catch(function () { return {}; });
          var wait = parseInt(res.headers.get("retry-after") || "", 10);
          if (!wait && errData && errData.error) {
            wait = parseInt(errData.error.retry_after || errData.retry_after || "", 10) || 0;
          }
          if (!wait) {
            var wm = JSON.stringify(errData).match(/retry (?:after|in) (\d+)\s*s|wait (\d+) seconds/i);
            wait = wm ? parseInt(wm[1] || wm[2], 10) : 0;
          }
          return { text: "", wait: wait, status: res.status };
        }
        armStall(route.id === "kiloBeam" || route.id === "kiloGlyph" ? 15000 : 8000);
        var ctype = (res.headers.get("content-type") || "").toLowerCase();
        var text = "", finishReason = "";
        if (ctype.indexOf("text/event-stream") >= 0) {
          var sse = await readSseText(res, onToken, armStall);
          text = sse.text; finishReason = sse.finish;
        } else if (ctype.indexOf("application/json") >= 0) {
          var data = await res.json().catch(function () { return {}; });
          text = data && data.choices && data.choices[0] && data.choices[0].message
            ? String(data.choices[0].message.content || "").trim() : "";
          finishReason = data && data.choices && data.choices[0]
            ? String(data.choices[0].finish_reason || "") : "";
          if (text && onToken) onToken(text);
        } else {
          text = await readStreamedText(res, onToken, armStall);
          if (/^\s*\{/.test(text)) {
            try {
              var parsed = JSON.parse(text);
              text = parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].message
                ? String(parsed.choices[0].message.content || "") : "";
            } catch (e) { text = ""; }
          }
        }
        return { text: String(text || "").trim(), wait: 0, status: 200, truncated: finishReason === "length" };
      } catch (e) {
        // A stalled/aborted stream keeps its good partial text: it is
        // salvaged/shown, never discarded back to "Buro is typing".
        return { text: lastPartial.trim(), wait: 0, status: 0, truncated: true };
      } finally {
        if (stallTimer) clearTimeout(stallTimer);
        if (hardTimer) clearTimeout(hardTimer);
        if (outerSignal && ctrl) outerSignal.removeEventListener("abort", onOuterAbort);
      }
    }
    // ---- Fastest live online routes (measured 2026-12-25) ---------
    // Kilo openrouter/free first token ~0.8-1.2s, Solar Mini ~1s;
    // kilo-auto slower (random reasoning model); LLM7 slow/limited,
    // last fallback only. Dead routes removed: GLM free (404),
    // Pollinations (402 free limit), gen.pollinations (401 key).
    // No private key anywhere. The two fastest race in parallel and
    // the first visible token wins (losers aborted); if neither types
    // within 2.2s the next route hedges in. Cooldowns never make a
    // student wait: a long-cooling route is skipped while others are
    // available, and used anyway if it is all that is left.
    var ROUTES = {
      kiloBeam: { id: "kiloBeam", bucket: "kiloBeam", kilo: true, url: "https://api.kilo.ai/api/gateway/chat/completions", model: "reflection/beam-contributor" },
      kiloGlyph:{ id: "kiloGlyph", bucket: "kiloGlyph", kilo: true, url: "https://api.kilo.ai/api/gateway/chat/completions", model: "stealth/glyph-cluster" },
      kiloOr:   { id: "kiloOr", bucket: "kiloOr", kilo: true, url: "https://api.kilo.ai/api/gateway/chat/completions", model: "openrouter/free" },
      kiloSolar:{ id: "kiloSolar", bucket: "kiloSolar", kilo: true, url: "https://api.kilo.ai/api/gateway/chat/completions", model: "upstage/solar-mini-4-5-free" },
      kiloAuto: { id: "kiloAuto", bucket: "kiloAuto", kilo: true, url: "https://api.kilo.ai/api/gateway/chat/completions", model: "kilo-auto/free" },
      llm7:     { id: "llm7", bucket: "llm7", url: "https://api.llm7.io/v1/chat/completions", model: "default" }
    };
    function coolMap() {
      try { return JSON.parse(localStorage.getItem("reduog-buro-cool-v1") || "{}"); }
      catch (e) { return {}; }
    }
    function setCool(bucket, seconds) {
      if (!bucket || !(seconds > 0)) return;
      try {
        var all = coolMap();
        all[bucket] = Math.max(all[bucket] || 0, Date.now() + Math.min(seconds, 21600) * 1000);
        localStorage.setItem("reduog-buro-cool-v1", JSON.stringify(all));
      } catch (e) {}
    }
    function coolLeft(bucket) {
      return Math.max(0, ((coolMap()[bucket] || 0) - Date.now()) / 1000);
    }
    function buildPlan() {
      // Route order belongs to the pipeline: Amharic is beam-led
      // (best Ethiopic), English is fastest-first.
      var order = pipeline.routeOrder.map(function (id) { return ROUTES[id]; });
      var fresh = order.filter(function (r) { return coolLeft(r.bucket) <= 120; });
      return fresh.length ? fresh : order;
    }
    function noteResult(route, result) {
      var st = result.status || 0;
      if (result.text) return;
      if (st === 402 || st === 429) setCool(route.bucket, Math.min(Math.max(result.wait || 60, 60), 3600));
      else if (st === 401 || st === 403 || st === 404) setCool(route.bucket, 21600);
      else if (st >= 500) setCool(route.bucket, 60);
    }


    // ---- Two-pass Amharic (v1.2.2, measured 2026-12-26) ----------
    // Direct Amharic generation on the old free routes invented words
    // and looped. reflection/beam-contributor was by far the best
    // free Amharic model in live tests (correct natural Ethiopic,
    // ~10s), stealth/glyph-cluster second (~45s). So for a real
    // Amharic lesson: pass 1 drafts the teaching in simple English
    // (models reason best there), pass 2 translates that exact draft
    // into natural Amharic with a fixed glossary. Google Translate's
    // free endpoint (CORS-open) is only a fallback draft for a beam
    // polish pass. Every result must pass the same quality gates;
    // any failure falls through to the normal race below.
    async function googleTranslateAm(text) {
      var chunks = [], cur = "";
      String(text).split(/\n{2,}/).forEach(function (p) {
        if ((cur + "\n\n" + p).length > 1100 && cur) { chunks.push(cur); cur = p; }
        else cur = cur ? cur + "\n\n" + p : p;
      });
      if (cur) chunks.push(cur);
      var parts = await Promise.all(chunks.map(async function (chunk) {
        var url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=am&dt=t&q="
          + encodeURIComponent(chunk);
        var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
        try {
          var res = await realFetch(url, ctrl ? { signal: ctrl.signal } : undefined);
          if (!res.ok) return "";
          var data = await res.json().catch(function () { return null; });
          if (!data || !Array.isArray(data[0])) return "";
          return data[0].map(function (seg) { return seg && seg[0] ? seg[0] : ""; }).join("");
        } catch (e) { return ""; } finally { if (timer) clearTimeout(timer); }
      }));
      if (parts.some(function (x) { return !x; })) return "";
      return parts.join("\n\n").trim();
    }
    function amharicQualityOk(text, draftLen) {
      var t = String(text || "").trim();
      if (!t || hardViolation(t) || loopIssue(t)) return false;
      if (repeatCheck && similarityToPrevious(t, prevReplies).score > 0.6) return false;
      var eth = (t.match(/[ሀ-፿]/g) || []).length;
      var lat = (t.match(/[A-Za-z]/g) || []).length;
      // Full, not weak/short: a translation must carry most of the
      // draft. Latin exam examples in brackets/quotes are fine and
      // must not reject an otherwise good Beam translation into
      // retries + a short machine-translation fallback.
      var minLen = draftLen ? Math.max(220, draftLen * 0.55) : 220;
      return t.length >= minLen && eth >= 80 && eth / Math.max(eth + lat, 1) >= 0.5;
    }
    // AMHARIC PIPELINE ONLY: two-pass draft -> translate -> complete
    // -> MT/polish. The English pipeline never enters this function.
    // Returns the accepted Amharic reply, or "" to fall through to
    // the Amharic race (same pipeline, direct Amharic routes).
    async function amharicTwoPassPipeline() {
      if (simpleQ || greeting || chatty || identityQ || askQuestion) return "";
      try {
        // One shared budget for the whole Amharic pipeline: it can
        // never stack 30s+40s+retry+glyph into minutes of typing.
        var amDeadline = aiStartedAt + 35000;
        var draftText = "";
        if (translationFull) {
          // "in amh" already has the English lesson in chat: translate
          // THAT directly. Re-drafting it first doubled the wait.
          draftText = stripNextLines(prevMsg).trim();
        } else {
          var draftMsgs = messages.concat([{ role: "user", content:
            "INTERNAL DRAFT STEP: Write the complete answer to my last message in SIMPLE ENGLISH ONLY (no Amharic yet), exactly as it should be taught: same headings, paragraphs, steps, examples, numbers and formulas. Short clear sentences. TOTAL 900-1300 characters maximum, five short headings, complete — a compact full lesson, never longer. Do not repeat previous replies. "
            + ((explainMore || continueCmd || nextTopic) ? "End with exactly: '" + NEXT_LINE + "'" : "No choices line.") }]);
          // Fast English draft: Solar + Beam race, first good draft
          // wins and the loser is aborted (no sequential retries).
          var draftCtrls = [new AbortController(), new AbortController()];
          var draftDone = false;
          draftText = await new Promise(function (resolve) {
            var pending = 2;
            [ROUTES.kiloSolar, ROUTES.kiloBeam].forEach(function (route, i) {
              callRoute(route, draftMsgs, 0.35, null, draftCtrls[i].signal, true,
                explainMore ? 2400 : 1800, Math.min(amDeadline - 12000, Date.now() + 18000))
                .then(function (r) {
                  var t = r && r.text ? r.text.trim() : "";
                  if (!draftDone && t.length >= 180 && !loopIssue(t) && !(r && r.truncated)
                      && /[.!?።…\]\"']\s*$/.test(stripNextLines(t).trim())) {
                    draftDone = true;
                    draftCtrls.forEach(function (c, j) { if (j !== i) { try { c.abort(); } catch (e) {} } });
                    resolve(t);
                  } else if (--pending === 0 && !draftDone) resolve("");
                }).catch(function () { if (--pending === 0 && !draftDone) resolve(""); });
            });
          });
        }
        if (draftText.length >= 180 && !loopIssue(draftText)) {
          var gloss = "GLOSSARY (use these Amharic words, exam term in brackets): angle=አንግል (angle), vertex=የመገናኛ ነጥብ (vertex), right angle=የ90 ዲግሪ አንግል (right angle), acute=ከ90 ዲግሪ ያነሰ አንግል (acute angle), obtuse=ከ90 ዲግሪ የበለጠ አንግል (obtuse angle), straight line=ቀጥታ መስመር (straight line), degree=ዲግሪ (degree), photosynthesis=ፎቶሲንተሲስ (photosynthesis), chlorophyll=ክሎሮፊል (chlorophyll), glucose=ግሉኮዝ (glucose), oxygen=ኦክሲጅን (oxygen), carbon dioxide=ካርቦን ዳይኦክሳይድ (carbon dioxide), cell=ሴል (cell), force=ኃይል (force), velocity=ፍጥነት (velocity), equation=እኩልታ (equation), example=ምሳሌ, common mistake=የተለመደ ስህተት, exam tip=የፈተና ምክር, main idea=ዋና ሐሳብ. ";
          var translateMsgs = [
            { role: "system", content: "You are an expert English-to-Amharic translator and Ethiopian school teacher. Translate meaning, never word by word. Write natural everyday spoken Amharic in Ethiopic script only, correct spelling, short complete sentences, warm friend tone. Never invent words; if unsure, describe simply and put the English exam term in brackets. Keep every paragraph, step, number, formula and example from the draft, in the same order, complete — never shorten, never add a practice question. Never output markdown headings (no # lines, no H1-style heading lines) in Amharic; start directly with the lesson text. any English example word stays only in brackets. "
              + (studentGender ? "Use correct " + studentGender + " forms. " : "Gender unknown: neutral forms only, no ነህ/ነሽ/አንተ/አንቺ/እባክህ/እባክሽ. ")
              + (firstName ? "Spell the student's name exactly \"" + firstName + "\" if used. " : "") + gloss },
            { role: "user", content: "Translate this complete English lesson into natural Amharic. Replace any English choices line with exactly: '" + AM_NEXT_LINE + "'\n\n" + draftText }
          ];
          // A translation is accepted only when it carries the WHOLE
          // draft: not cut off by the route, ending in a complete
          // sentence, and long enough to cover the English. If the
          // tail is missing, translate only that missing tail and
          // append it — never show a salvaged partial translation.
          function translationComplete(text, truncated) {
            var t = stripAmharicHeadings(stripNextLines(String(text || ""))).trim();
            if (!t || truncated || !amharicQualityOk(t, draftText.length)) return false;
            if (t.length < draftText.length * 0.62) return false;
            var last = t.charAt(t.length - 1);
            return ".!?።…)\]\"'»".indexOf(last) >= 0;
          }
          async function finishTranslation(result) {
            var out = stripNextLines(String((result && result.text) || "")).trim();
            var truncated = !!(result && result.truncated);
            var verifiedComplete = false;
            // Already whole but failing a quality gate: leave it to
            // the existing MT/polish fallback, do not append anything.
            var cleanOut = stripAmharicHeadings(out).trim();
            if (!truncated && cleanOut.length >= draftText.length * 0.62
              && ".!?።…)\]\"'»".indexOf(cleanOut.charAt(cleanOut.length - 1)) >= 0) {
              return translationComplete(out, false) ? out : "";
            }
            for (var attempt = 0; attempt < 3 && out && !translationComplete(out, truncated); attempt++) {
              var before = out;
              var cleanBefore = stripAmharicHeadings(before).trim();
              if (!truncated && cleanBefore.length >= draftText.length * 0.62
                && ".!?።…)\]\"'»".indexOf(cleanBefore.charAt(cleanBefore.length - 1)) >= 0) break;
              var lastLine = before.split("\n").pop().trim();
              var joiner = /[.!?።…)\]"'»]$/.test(before) || lastLine.length < 70 ? "\n\n" : " ";
              var contMsgs = [
                { role: "system", content: translateMsgs[0].content
                  + "COMPLETION ONLY: compare the complete English with the Amharic so far. If the Amharic already translates everything, reply with exactly '" + AM_NEXT_LINE + "' and nothing else. Otherwise translate ONLY the part of the English that is still missing, starting exactly where the Amharic stopped (finish its last sentence first if it stopped mid-sentence), through the very end of the English. Never repeat any sentence already translated." },
                { role: "user", content: "COMPLETE ENGLISH:\n" + draftText
                  + "\n\nAMHARIC SO FAR:\n" + before
                  + "\n\nTranslate only the missing remainder into natural Amharic, complete to the end. Replace any English choices line with exactly: '" + AM_NEXT_LINE + "'" }
              ];
              var cont = await callRoute(ROUTES.kiloBeam, contMsgs, 0.15,
                function (partial) { tokenGate(before + joiner + partial); }, null, true,
                Math.min(6000, Math.max(2400, Math.ceil(draftText.length * 1.8))),
                amDeadline + 45000);
              var add = stripNextLines(String((cont && cont.text) || "")).trim();
              // A gate-aborted continuation stream returns the whole
              // combined typing text; keep only its new tail.
              if (add.indexOf(before) === 0) add = add.slice(before.length).trim();
              if (!add) break;
              if (add === AM_NEXT_LINE) { verifiedComplete = true; truncated = false; break; }
              for (var k = Math.min(240, add.length, before.length); k >= 30; k--) {
                if (before.slice(-k) === add.slice(0, k)) { add = add.slice(k).trim(); break; }
              }
              if (!add) break;
              out = before + joiner + add;
              truncated = !!(cont && cont.truncated);
            }
            if (translationComplete(out, truncated)) return out;
            // The translator compared both texts and confirmed nothing
            // is missing: accept a quality-passing complete ending
            // even if Amharic simply came out more compact.
            var clean = stripAmharicHeadings(stripNextLines(out)).trim();
            if (verifiedComplete && amharicQualityOk(clean, draftText.length)
              && ".!?።…)\]\"'»".indexOf(clean.charAt(clean.length - 1)) >= 0) return out;
            return "";
          }
          // Google MT runs IN PARALLEL as the fast fallback (ready in
          // ~2s, 6s timeout) while Beam streams the good translation
          // live to the chat — typing starts with its first token and
          // is never cleared again.
          var mtPromise = googleTranslateAm(draftText).catch(function () { return ""; });
          var tr = await callRoute(ROUTES.kiloBeam, translateMsgs, 0.15,
            function (partial) { tokenGate(partial); }, null, true,
            Math.min(6000, Math.max(explainMore ? 3800 : 3000, Math.ceil(draftText.length * 2.2))),
            amDeadline);
          var completeTr = await finishTranslation(tr);
          if (completeTr) return await accept(completeTr);
          var mt = await mtPromise;
          if (mt && mt.length >= 180 && translationComplete(mt, false)) return await accept(mt);
          // Last fast fallback only if time remains: one Beam polish.
          if (mt && mt.length >= 180 && Date.now() < amDeadline - 6000) {
            var polishMsgs = [
              { role: "system", content: translateMsgs[0].content + "You are given a rough machine translation plus the English original. Rewrite it as correct natural Amharic that says exactly what the English says." },
              { role: "user", content: "ENGLISH ORIGINAL:\n" + draftText + "\n\nROUGH AMHARIC:\n" + mt + "\n\nRewrite the rough Amharic correctly and completely. Replace any choices line with exactly: '" + AM_NEXT_LINE + "'" }
            ];
            var pol = await callRoute(ROUTES.kiloBeam, polishMsgs, 0.15,
              function (partial) { tokenGate(partial); }, null, true,
              Math.min(6000, Math.max(explainMore ? 3800 : 3000, Math.ceil(draftText.length * 2.2))),
              amDeadline + 15000);
            var completePol = await finishTranslation(pol);
            if (completePol) return await accept(completePol);
          }
          // Google MT translated every chunk of the draft (it returns
          // nothing if any chunk failed), so a quality-passing MT
          // result is whole — prefer it over any partial typing.
          if (mt && mt.length >= 180 && amharicQualityOk(mt, draftText.length * 0.9)) {
            return await accept(mt);
          }
          // Good typing already on screen stays only if it is the
          // complete translation, never a salvaged partial.
          if (emittedText && emittedText.length >= 180
            && translationComplete(emittedText, false)) {
            return await accept(emittedText);
          }
        }
      } catch (e) { /* fall through to the Amharic race */ }
      return "";
    }


    var plan = buildPlan();
    var best = null, bestScore = Infinity, fallback = null, fallbackScore = -1;
    // Hard overall deadline: typing can never run forever.
    var deadline = aiStartedAt + (simpleQ ? 25000 : explainMore ? 65000 : 50000);
    var cancelled = false, activeRaceAbort = null;
    try {
      window.__buroAbortByJob = window.__buroAbortByJob || {};
      if (args.jobId) {
        window.__buroAbortByJob[args.jobId] = function () {
          cancelled = true;
          if (activeRaceAbort) activeRaceAbort();
        };
      }
      window.__buroAbortCurrent = function (jobId) {
        var map = window.__buroAbortByJob || {};
        if (jobId) { if (map[jobId]) map[jobId](); return; }
        Object.keys(map).forEach(function (k) { map[k](); });
      };
      if (args.jobId && window.__buroCancelledJobs && window.__buroCancelledJobs[args.jobId]) cancelled = true;
    } catch (e) {}
    var temperature = pipeline.temperature;

    // Race the fastest routes: first two start together, first visible
    // token wins and losers are aborted; if no token in 2.2s the next
    // route hedges in (and so on). A route whose stream fails the
    // safety/repeat gate is dropped and a still-running route can win.
    function raceRoutes(routes, msgs) {
      return new Promise(function (resolve) {
        var ctrls = {}, dead = {}, started = 0, finished = 0;
        var winner = null, done = false, hedgeTimer = null, lastStatus = 0;
        var hardTimer = setTimeout(function () {
          finish(null, { text: "", wait: 0, status: 0 });
        }, Math.max(500, deadline - Date.now()));
        activeRaceAbort = function () { finish(null, { text: "", wait: 0, status: 0 }); };
        function abortOthers(keepId) {
          routes.forEach(function (r) {
            if (r.id !== keepId && ctrls[r.id]) { try { ctrls[r.id].abort(); } catch (e) {} }
          });
        }
        function finish(route, result) {
          if (done) return;
          done = true;
          if (hedgeTimer) clearInterval(hedgeTimer);
          clearTimeout(hardTimer);
          if (activeRaceAbort) activeRaceAbort = null;
          abortOthers(route ? route.id : null);
          resolve({ route: route, result: result });
        }
        function maybeDone() {
          if (!winner && started >= routes.length && finished >= started) {
            finish(null, { text: "", wait: 0, status: lastStatus });
          }
        }
        function startNext() {
          if (done || started >= routes.length) return;
          var route = routes[started++];
          var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          ctrls[route.id] = ctrl;
          function onToken(partial) {
            if (done || dead[route.id] || !partial) return;
            if (!winner) winner = route.id;
            if (winner !== route.id) return;
            try {
              tokenGate(partial);
            } catch (e) {
              dead[route.id] = 1;
              if (winner === route.id) winner = null;
              /* never clear good typing */
              if (ctrl) { try { ctrl.abort(); } catch (e2) {} }
              startNext();
              return;
            }
            if (partial.length >= 60) abortOthers(route.id);
          }
          callRoute(route, msgs, temperature, onToken, ctrl ? ctrl.signal : null, true, maxTokens)
            .then(function (result) {
              finished++;
              if (result.status) lastStatus = result.status;
              noteResult(route, result);
              if (done) return;
              if (result.text && !dead[route.id] && (!winner || winner === route.id)) {
                winner = route.id;
                finish(route, result);
                return;
              }
              if (winner === route.id) { winner = null; /* never clear good typing */ }
              if (!winner) startNext();
              maybeDone();
            });
        }
        startNext();
        if (pipeline.startTwo) startNext();
        hedgeTimer = setInterval(function () {
          if (done) { clearInterval(hedgeTimer); return; }
          if (!winner) startNext();
          maybeDone();
        }, pipeline.hedgeMs);
      });
    }

    // If a full explanation is cut off, keep the good typing and
    // append ONLY its missing ending (same response mode), up to
    // three times, instead of restarting or showing a cut tail.
    async function completeExplanation(route, text, truncated) {
      var out = String(text || "").trim(), wasTruncated = !!truncated;
      for (var attempt = 0; attempt < 3 && out && (wasTruncated || incompleteIssue(out)); attempt++) {
        if (Date.now() >= deadline || cancelled) break;
        var before = out;
        var joiner = /[.!?።…)\]\"']$/.test(before) ? "\n\n" : " ";
        var contMsgs = messages.concat([
          { role: "assistant", content: before },
          { role: "user", content: "COMPLETION ONLY: Continue exactly where that explanation stopped and finish the WHOLE explanation in full detail. Do not restart, do not repeat any sentence already given, do not change the response mode, format or language. Finish every remaining point, example and exam tip, end every sentence properly, and do not stop mid-sentence."
            + (pipeline.id === "am" ? " Continue in natural Amharic in Ethiopic script only, exam terms in brackets, no Amharic heading." : " Continue in English only.")
            + ((explainMore || continueCmd || nextTopic) ? " End with exactly: '" + pipeline.nextLine + "'" : "") }
        ]);
        var cont = await callRoute(route, contMsgs, temperature,
          function (partial) { tokenGate(before + joiner + partial); }, null, true,
          pipeline.id === "am" ? 3000 : 1800, deadline + 30000);
        var add = String((cont && cont.text) || "").trim();
        if (add.indexOf(before) === 0) add = add.slice(before.length).trim();
        for (var k = Math.min(240, add.length, before.length); k >= 30; k--) {
          if (before.slice(-k) === add.slice(0, k)) { add = add.slice(k).trim(); break; }
        }
        if (!add) break;
        out = before + joiner + add;
        wasTruncated = !!(cont && cont.truncated);
      }
      return { text: out, truncated: wasTruncated };
    }

    // Shared race ENGINE only (transport): prompts, gates, route
    // order, feedback and trouble text all come from the pipeline.
    async function racePipeline() {
    var remaining = plan.slice();
    var races = 0, retriedSame = false, nullRetries = 0;
    while (remaining.length && races < 5 && Date.now() < deadline && !cancelled) {
      races++;
      /* never clear good typing */
      lastSimCheck = 0;
      var raced = await raceRoutes(remaining, messages);
      if (cancelled) return null;
      if (!raced.route) {
        // Race produced nothing: try the routes that have not answered
        // yet, then one retry of the same routes, before send-again.
        if (remaining.length > 2) {
          remaining = remaining.slice(2);
          continue;
        }
        if (nullRetries < 1 && Date.now() < deadline) {
          nullRetries++;
          continue;
        }
        break;
      }
      remaining = remaining.filter(function (r) { return r.id !== raced.route.id; });
      var text = raced.result.text;
      if (!text) continue;
      if (fullExplanation && (raced.result.truncated || incompleteIssue(text))
          && !loopIssue(text) && !languageIssue(text)) {
        var completed = await completeExplanation(raced.route, text, raced.result.truncated);
        text = completed.text; raced.result.truncated = completed.truncated;
        if (cancelled) return null;
      }
      if (!raced.result.truncated && !violates(text)) {
        var sim = repeatCheck ? similarityToPrevious(text, prevReplies) : { score: 0, repeated: [] };
        if (sim.score < bestScore) { bestScore = sim.score; best = text; }
        if (sim.score <= 0.22) return await accept(text);
        if (best && best.length >= 850 && bestScore <= 0.5) {
          /* never clear good typing */
          return await accept(best);
        }
        if (!remaining.length) break;
        messages = messages.concat([{ role: "user", content:
          "That reply repeated what you already explained"
          + (sim.repeated.length ? ", including: \"" + sim.repeated.join("\" \"") + "\"" : "")
          + ". Do not use those sentences, examples or ideas again. Answer my last message again, deeper, "
          + "from this new angle instead: " + angleFor(remaining.length)
          + ". Use fresh, correct, simple words and at least three new details or examples you have not given yet, keeping your warm, friendly friend tone."
          + pipeline.repeatLangLine
          + ((explainMore || continueCmd || nextTopic)
            ? " End with exactly: '" + pipeline.nextLine + "'" : "")
        }]);
        continue;
      }
      if (!askQuestion && !identityQ && !hardViolation(text)
          && !raced.result.truncated && text.length >= 180
          && !/please choose a, b, c, or d/i.test(text)
          && (text.match(/^\s*[A-D][.)]\s+\S/gm) || []).length < 3
          && (!repeatCheck || similarityToPrevious(text, prevReplies).score <= 0.6)
          && (pipeline.id === "am" ? (languageIssue(text) || depthFloorMiss(text)) : depthFloorMiss(text))) {
        var fbScore = (languageIssue(text) ? 0 : 10000) + text.length;
        if (fbScore > fallbackScore) { fallbackScore = fbScore; fallback = text; }
      }
      if (!askQuestion && !identityQ) {
        var salvaged = salvageText(text);
        if (salvaged && 5000 + salvaged.length > fallbackScore) {
          fallbackScore = 5000 + salvaged.length;
          fallback = salvaged;
        }
      }
      // A clean, deep-enough fallback is shown now instead of burning
      // every remaining route (and the deadline) chasing perfection.
      if (fallback && fallback.length >= (fullExplanation ? pipeline.depthFloor : 700)
          && (fallbackScore >= 10000 || fallbackScore >= 5000)) {
        /* never clear good typing */
        return await accept(fallback);
      }
      if (!remaining.length) {
        // Every route answered badly: one more feedback retry on the
        // last route instead of giving up into the trouble message.
        if (!retriedSame && races < 5 && Date.now() < deadline) {
          retriedSame = true;
          remaining = [raced.route];
        } else break;
      }
      var enIssue = englishIssue(text);
      var amIssue = amharicIssue(text) || loopIssue(text);
      var incIssue = raced.result.truncated ? "stopped mid-sentence (truncated)" : incompleteIssue(text);
      messages = messages.concat([{ role: "user", content: incIssue
        ? "That reply " + incIssue + " before finishing. Answer my last message again COMPLETELY: new content only, do not repeat or restart your previous reply, use shorter complete sentences so everything fits, finish every sentence properly, and do not stop in the middle of a sentence."
          + (pipeline.id === "am" ? " Answer in natural Amharic in Ethiopic script only, exam terms in brackets." : " Answer in English only.")
          + ((explainMore || continueCmd || nextTopic)
            ? " End with exactly: '" + pipeline.nextLine + "'" : "")
        : enIssue
        ? "That reply " + enIssue + ". I asked in English, so rewrite the whole answer to my last message in English ONLY — simple, correct, natural English, no Amharic/Ethiopic words, and do not copy the language of your earlier replies in this chat. Keep the same teaching format and finish every sentence properly."
          + ((explainMore || continueCmd || nextTopic)
            ? " End with exactly: '" + NEXT_LINE + "'" : "")
        : amIssue
        ? "That reply had a problem: " + amIssue + ". Rewrite the whole answer to my last message completely, with no repeated word or phrase, in simple, natural, spoken Amharic ONLY in the normal Amharic alphabet (Ethiopic script) — never Latin transliteration, no English words outside brackets. "
          + (studentGender ? "Use correct " + studentGender + " forms. " : "Do not guess male or female: neutral forms only. ")
          + (firstName ? "Spell my name exactly \"" + firstName + "\" if you use it. " : "")
          + "Keep exam terms in English in brackets and follow the format rules exactly."
        : (askQuestion
          ? "That reply gave a hint or leaned toward the answer with the question. Ask me ONE multiple-choice question again (A, B, C, D) with NO hint, NO clue, NO explanation and no wording pointing to the correct option: only one short friendly line, the question, the four choices each on its own line, then 'Please choose A, B, C, or D.' Keep your warm, friendly friend tone."
          : "That reply did not answer my request correctly. Answer my last message itself, completely and directly, "
        + "in correct, simple words: do not substitute a related topic, do not ask me to add detail, "
        + "do not repeat previous replies, keep your warm, friendly friend tone, and follow the format rules for this request exactly.") }]);
    }
    if (cancelled) return null;
    // The least-repeating online reply, if it is close enough to fresh.
    if (best && bestScore <= (explainMore || continueCmd ? 0.5 : 0.45)) { /* never clear good typing */ return await accept(best); }
    // A clean, complete reply that only missed the depth/language
    // floor beats the trouble message after every retry is used.
    if (fallback) { /* never clear good typing */ return await accept(fallback); }
    // Good typing already shown is never replaced by the trouble
    // message: its salvaged complete form is the answer.
    if (emittedText && emittedText.length >= 180) {
      var salvagedFinal = salvageText(emittedText);
      if (salvagedFinal) return await accept(salvagedFinal);
      if (!hardViolation(emittedText) && !loopIssue(emittedText) && !languageIssue(emittedText)
          && !incompleteIssue(emittedText)) return await accept(emittedText);
    }
    // Every online route failed or kept repeating: ask to try again,
    // in this pipeline's language. Never a canned or local answer.
    return pipeline.trouble;
    }

    // ---- Pipeline entry points: fully separate -------------------
    async function englishPipelineReply() {
      // English alone: direct English race. No two-pass, no MT,
      // no Amharic gate/prompt/choices line can reach this path.
      return await racePipeline();
    }
    async function amharicPipelineReply() {
      // Amharic alone, perfected: two-pass first; only if it cannot
      // produce a complete quality reply does the Amharic race run
      // (beam-led direct Amharic, Amharic gate/feedback/trouble).
      var twoPass = await amharicTwoPassPipeline();
      if (twoPass) return twoPass;
      return await racePipeline();
    }
    return pipeline.id === "am" ? await amharicPipelineReply() : await englishPipelineReply();
  }


  // The cloud pull merges into a fresh local copy while an action is
  // running. Merge that copy back into the action's db before saving
  // and pushing, so the push can never overwrite newer cloud data
  // (profile, KYC, blocked state) with the action's older copy.
  function mergeFreshInto(db) {
    try { mergeDbInto(db, load()); } catch (e) {}
    return db;
  }

  // ---- Buro answers finish in the background ----
  // Sending a question first saves it as a pending job on the device,
  // then Buro answers independently of the chat screen: going back to
  // the lesson, opening another part of the site or switching chats
  // never stops the answer. When it is ready it is written straight
  // into the saved chat and pushed to Firebase by the normal student
  // sync, so it is waiting in the chat whenever the student returns.
  // If the website itself was closed while Buro was answering, the
  // saved job is picked up again automatically on the next open, the
  // answer is generated in the background and delivered to the same
  // chat — the student never has to ask twice.
  var buroJobsRunning = {};   // jobId -> Promise, this tab only
  function buroPendingKey(email) { return "reduog-buro-pending-v1:" + email; }
  function buroReadPending(email) {
    var list = lsJSON(buroPendingKey(email), []);
    return Array.isArray(list) ? list.filter(function (j) {
      return j && j.id && Array.isArray(j.messages) && j.messages.length;
    }) : [];
  }
  function buroWritePending(email, list) {
    if (!list.length) { lsRemove(buroPendingKey(email)); return; }
    lsSet(buroPendingKey(email), JSON.stringify(list.slice(-5)));
  }
  function buroSaveJob(email, job) {
    var list = buroReadPending(email).filter(function (j) { return j.id !== job.id; });
    list.push(job);
    buroWritePending(email, list);
  }
  function buroClearJob(email, jobId) {
    buroWritePending(email, buroReadPending(email).filter(function (j) { return j.id !== jobId; }));
  }
  function buroMsgEq(a, b) {
    return !!a && !!b && a.role === b.role &&
      String(a.content || "") === String(b.content || "");
  }
  // Where does this job's question sit inside a saved chat? The chat
  // may hold more earlier messages than the job (only the last 40 are
  // sent to Buro), so the job's messages are matched against the
  // chat's tail first, then by the last two messages. Returns
  // { chat, idx } — idx is the question's index — or null.
  function buroFindJobChat(chats, job) {
    var jm = job.messages, i, k;
    for (i = 0; i < chats.length; i++) {
      var msgs = (chats[i] && chats[i].messages) || [];
      if (msgs.length < jm.length) continue;
      var off = msgs.length - jm.length, ok = true;
      for (k = 0; k < jm.length; k++) {
        if (!buroMsgEq(msgs[off + k], jm[k])) { ok = false; break; }
      }
      if (ok) return { chat: chats[i], idx: msgs.length - 1 };
    }
    var last = jm[jm.length - 1], prev = jm[jm.length - 2];
    for (i = 0; i < chats.length; i++) {
      var list = (chats[i] && chats[i].messages) || [];
      for (k = list.length - 1; k >= 0; k--) {
        if (buroMsgEq(list[k], last) &&
            (!prev || k === 0 || buroMsgEq(list[k - 1], prev))) {
          return { chat: chats[i], idx: k };
        }
      }
    }
    return null;
  }
  function buroJobDelivered(email, job) {
    var chats = lsJSON(extrasKeys(email).chats, []);
    if (!Array.isArray(chats)) return false;
    var found = buroFindJobChat(chats, job);
    if (!found) return false;
    var next = found.chat.messages[found.idx + 1];
    return !!(next && next.role === "assistant");
  }
  // Put the finished answer into the saved chat (right after its
  // question) and sync it to Firebase, whether or not the chat screen
  // is open. If the chat screen is open it refreshes from this write.
  function buroDeliverReply(email, job, reply) {
    try {
      var key = extrasKeys(email).chats;
      var chats = lsJSON(key, []);
      if (!Array.isArray(chats)) chats = [];
      var found = buroFindJobChat(chats, job);
      var nowIso = new Date().toISOString();
      if (found) {
        var next = found.chat.messages[found.idx + 1];
        if (next && next.role === "assistant") return; // already delivered
        found.chat.messages.splice(found.idx + 1, 0,
          { role: "assistant", content: reply });
        found.chat.messages = found.chat.messages.slice(-200);
        found.chat.updatedAt = nowIso;
        chats = [found.chat].concat(chats.filter(function (c) { return c !== found.chat; }));
      } else {
        // The chat is not on this device (deleted, or the site was
        // closed before it saved): bring it back with the answer
        // rather than losing the reply.
        var firstUser = job.messages.filter(function (m) { return m.role === "user"; })[0];
        var title = firstUser
          ? String(firstUser.content || "").replace(/\s+/g, " ").trim() : "";
        chats.unshift({
          id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
          title: title.length > 90 ? title.slice(0, 90) + "…" : (title || "New chat"),
          messages: job.messages.concat([{ role: "assistant", content: reply }]).slice(-200),
          subject: job.subject || "", unitTitle: job.unitTitle || "",
          unitFocus: job.unitFocus || "", terms: job.terms || "",
          createdAt: job.startedAt ? new Date(job.startedAt).toISOString() : nowIso,
          updatedAt: nowIso
        });
      }
      chats = chats.slice(0, 60);
      var raw = JSON.stringify(chats);
      lsSet(key, raw);
      broadcastExtras(key, raw);
      scheduleStudentPush(email);
    } catch (e) {}
  }
  function buroRunJob(email, job, buroArgs, foreground) {
    if (buroJobsRunning[job.id]) return buroJobsRunning[job.id];
    // Claim the job for this tab (heartbeat below) so another tab or
    // window does not answer the same question twice; if this tab
    // closes, the claim goes stale and the next open resumes the job.
    job.claimTab = liveTabId;
    job.claimAt = Date.now();
    buroSaveJob(email, job);
    var heartbeat = setInterval(function () {
      var list = buroReadPending(email);
      var cur = list.filter(function (j) { return j.id === job.id; })[0];
      if (cur && cur.claimTab === liveTabId) {
        cur.claimAt = Date.now();
        buroWritePending(email, list);
      }
    }, 5000);
    buroArgs = Object.assign({}, buroArgs, { jobId: job.id });
    // Start NOW, in parallel with any other pending job: a question
    // the student just sent must never wait behind an old resumed
    // job (that queue was the stuck-typing / no-response bug). The
    // foreground job owns the on-screen typing stream; background
    // jobs deliver into their saved chat when ready.
    if (foreground) {
      try { window.__buroForegroundJobId = job.id; } catch (e) {}
    }
    var clearForeground = function () {
      try {
        if (window.__buroForegroundJobId === job.id) {
          window.__buroForegroundJobId = null;
        }
      } catch (e) {}
    };
    var run = function () {
      if (window.__buroCancelledJobs && window.__buroCancelledJobs[job.id]) return null;
      return aiReply(buroArgs);
    };
    var p = Promise.resolve().then(run, run).then(function (reply) {
      clearForeground();
      clearInterval(heartbeat);
      delete buroJobsRunning[job.id];
      if (reply === null || (window.__buroCancelledJobs && window.__buroCancelledJobs[job.id])) {
        buroClearJob(email, job.id);
        try {
          window.dispatchEvent(new CustomEvent("reduog-buro-job-done",
            { detail: { email: email, jobId: job.id } }));
        } catch (e) {}
        return null;
      }
      reply = String(reply || "").replace(/\s*\[key:[A-D]\]/gi, "");
      buroDeliverReply(email, job, reply);
      buroClearJob(email, job.id);
      try {
        window.dispatchEvent(new CustomEvent("reduog-buro-job-done",
          { detail: { email: email, jobId: job.id } }));
      } catch (e) {}
      return reply;
    }, function (err) {
      clearForeground();
      clearInterval(heartbeat);
      delete buroJobsRunning[job.id];
      job.tries = (job.tries || 0) + 1;
      if (job.tries >= 3) buroClearJob(email, job.id);
      else {
        job.claimTab = "";
        job.claimAt = 0;
        buroSaveJob(email, job);
        setTimeout(function () { buroResumePending(email); }, 30000);
      }
      try {
        window.dispatchEvent(new CustomEvent("reduog-buro-job-done",
          { detail: { email: email, jobId: job.id } }));
      } catch (e) {}
      throw err;
    });
    buroJobsRunning[job.id] = p;
    p.catch(function () {}); // background job: never an unhandled rejection
    return p;
  }
  function buroArgsForJob(email, job) {
    var a = null;
    try { a = find(load(), email); } catch (e) {}
    var firstName = a
      ? String((a.kyc && a.kyc.fullName) || (a.profile && a.profile.name) || "")
          .trim().split(/\s+/)[0].replace(/[^A-Za-zሀ-፿'-]/g, "")
      : "";
    if (/^student$/i.test(firstName)) firstName = "";
    if (firstName) firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
    return { stream: job.stream, subject: job.subject, unitTitle: job.unitTitle,
      unitFocus: job.unitFocus, terms: job.terms, messages: job.messages,
      studentFirstName: firstName,
      studentGender: (a && a.kyc && a.kyc.gender) || "" };
  }
  var buroResumeTimers = {};
  // Pick up any saved job that has no answer yet — after closing the
  // website mid-answer, coming back online, or refocusing the tab.
  function buroResumePending(email) {
    email = String(email || "").toLowerCase();
    if (!email || email === ADMIN_EMAIL) return;
    buroReadPending(email).forEach(function (job) {
      if (buroJobsRunning[job.id]) return;
      if (buroJobDelivered(email, job)) { buroClearJob(email, job.id); return; }
      var claimAge = Date.now() - (job.claimAt || 0);
      if (job.claimTab && job.claimTab !== liveTabId && claimAge < 15000) {
        // Another tab/window is answering this right now; check back
        // in case that tab closes before the answer lands.
        if (!buroResumeTimers[email]) {
          buroResumeTimers[email] = setTimeout(function () {
            buroResumeTimers[email] = null;
            buroResumePending(email);
          }, 16000 - claimAge);
        }
        return;
      }
      buroRunJob(email, job, buroArgsForJob(email, job));
    });
  }
  try {
    // The chat screen asks this when it opens: is Buro still answering
    // the last question in this chat (sent before leaving/closing)?
    window.__buroPendingFor = function (email, lastUserContent) {
      try {
        email = String(email || "").toLowerCase();
        return buroReadPending(email).some(function (job) {
          var last = job.messages[job.messages.length - 1];
          return last && last.role === "user" &&
            String(last.content || "") === String(lastUserContent || "") &&
            !buroJobDelivered(email, job);
        });
      } catch (e) { return false; }
    };
    window.__buroResumePending = buroResumePending;
    // Stop button: abort the running race, drop the pending job so it
    // never resumes or delivers later, and clear typing at once.
    window.__buroCancel = function (email, lastUserContent) {
      try {
        email = String(email || "").toLowerCase();
        window.__buroCancelledJobs = window.__buroCancelledJobs || {};
        var jobs = buroReadPending(email);
        var keep = [];
        jobs.forEach(function (job) {
          var last = job.messages[job.messages.length - 1];
          if (!lastUserContent || (last && String(last.content || "") === String(lastUserContent))) {
            window.__buroCancelledJobs[job.id] = 1;
            if (window.__buroAbortCurrent) window.__buroAbortCurrent(job.id);
          } else keep.push(job);
        });
        buroWritePending(email, keep);
        if (!lastUserContent && window.__buroAbortCurrent) {
          window.__buroAbortCurrent(null);
        }
      } catch (e) {}
    };
    window.addEventListener("online", function () {
      buroResumePending(currentSessionEmail());
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") {
        buroResumePending(currentSessionEmail());
      }
    });
    // Reopen after closing the site mid-answer: resume at once.
    setTimeout(function () { buroResumePending(currentSessionEmail()); }, 1200);
  } catch (e) {}


  var actions = {
    signUp: async function (db, args) {
      var email = String(args.email).trim().toLowerCase();
      if (email === ADMIN_EMAIL) throw new Error("This email is reserved. Sign in instead.");
      if (!/^\d{6}$/.test(args.password || "")) throw new Error("Password must be exactly 6 numbers.");
      if (!validStream(args.stream)) throw new Error("Choose your stream — Natural Science or Social Science.");
      if (find(db, email)) throw new Error("An account with this email already exists. Sign in instead.");
      var a = newAccount(email, "local"); db.accounts.push(a);
      await setPassword(a, args.password);
      a.passwordUpdatedAt = Date.now();
      saveRegistration(a, args); applyAutoUnlock(a); log(a, "signed_up", email);
      var token = startSession(db, a);
      // Enter immediately. Firebase account creation, cloud merge and
      // the Firestore push (users/{uid} + reduogRegistry mirror, so the
      // admin panel can list this account) run in the background; if the
      // cloud copy is blocked, the refreshed state shows the block.
      backgroundIdle(function () { return studentCloudAfterLogin(email, args.password, true); });
      return { token: token, account: accountOut(a) };
    },
    saveRegistration: async function (db, args) {
      var a = requireAccount(db, args.token); saveRegistration(a, args);
      scheduleStudentPush(a.email);
      return { ok: true };
    },
    signIn: async function (db, args) {
      var email = String(args.email).trim().toLowerCase();
      if (email === ADMIN_EMAIL) {
        if ((await sha256(ADMIN_SALT + ":" + args.password)) !== ADMIN_HASH) throw new Error("Wrong password. Try again.");
        var admin = find(db, email);
        if (!admin) { admin = newAccount(email, "local", "admin"); db.accounts.push(admin); }
        admin.role = "admin"; admin.blocked = false; admin.provider = "local";
        log(admin, "admin_signed_in", email);
        // Permanent admin cloud (Firebase admin@gmail.com, created on
        // first sign-in with the same password; if it exists with a
        // different password the banner says so) and the full registry
        // pull run in the background — the panel opens at once with
        // this device's data and refreshes in place when cloud lands.
        var adminToken = startSession(db, admin);
        // Backend sync starts NOW, at first sign-in, before the panel
        // opens — never idle-delayed. The panel itself opens at once
        // with the cached registry and refreshes in place as the
        // prefetch lands; failures retry silently in the background.
        adminCloudAfterLogin(args.password).catch(function () {});
        return { token: adminToken, account: accountOut(admin) };
      }
      var a = find(db, email);
      var localOk = !!(a && a.hash && (await sha256(a.salt + ":" + args.password)) === a.hash);
      if (localOk && a.blocked) throw new Error(BLOCKED);
      if (!localOk) {
        // New phone/browser, or password changed on another device:
        // verify with Firebase, restore everything, keep local copy in step.
        var fbSess = await withTimeout(fbEnsure(email, args.password, false, false), 9000);
        if (!fbSess) {
          if (!a || !a.hash) throw new Error("No account with this email. Create an account first.");
          throw new Error("Wrong password. Try again.");
        }
        if (!a) { a = newAccount(email, "firebase"); db.accounts.push(a); }
        await setPassword(a, args.password);
        a.passwordUpdatedAt = Date.now();
        ensureProfile(a); applyAutoUnlock(a);
        if (a.blocked) throw new Error(BLOCKED);
        log(a, "signed_in", email);
        var tokenIn = startSession(db, a);
        // Enter now (Library, own stream from sign-up/profile). Cloud
        // restore — including silent stream repair if this device had
        // none — continues in the background and refreshes in place.
        backgroundIdle(function () { return studentCloudAfterLogin(email, args.password, false); });
        return { token: tokenIn, account: accountOut(a) };
      }
      // Local sign-in: password already verified on this device, so
      // enter immediately (Library, own stream from sign-up/profile,
      // works offline). Firebase merge, silent stream repair and the
      // queued push run in the background and refresh in place.
      applyAutoUnlock(a);
      log(a, "signed_in", email);
      var tokenLocal = startSession(db, a);
      backgroundIdle(function () { return studentCloudAfterLogin(email, args.password, true); });
      return { token: tokenLocal, account: accountOut(a) };
    },
    firebaseSignIn: async function (db, args) {
      var res = await realFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(args.apiKey), {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ idToken: args.idToken })
      });
      var data = await res.json().catch(function () { return {}; });
      var user = data.users && data.users[0];
      if (!res.ok || !user || !user.email) throw new Error("Sign-in could not be verified. Try again.");
      var email = user.email.toLowerCase();
      if (email === ADMIN_EMAIL) throw new Error("Admin must sign in with the admin password.");
      var a = find(db, email);
      if (!a) { a = newAccount(email, "firebase"); db.accounts.push(a); }
      if (a.blocked) throw new Error(BLOCKED);
      ensureProfile(a);
      // Sign-up passes the chosen registration (incl. stream) so it is
      // saved atomically with the account before entering.
      if (args.registration && validStream(args.registration.stream) && !confirmedStream(a)) {
        saveRegistration(a, args.registration);
      }
      var existingSess = fbReadSession(false);
      if (!existingSess || existingSess.uid !== user.localId) {
        fbStoreSession(false, { uid: user.localId, email: email, idToken: args.idToken,
          refreshToken: existingSess && existingSess.email === email ? existingSess.refreshToken : "",
          expiresAt: Date.now() + 50 * 60 * 1000 });
      }
      // Enter at once with the sign-up/profile stream; the background
      // sync below silently repairs an old/missing stream from
      // Firebase and refreshes the Library in place.
      applyAutoUnlock(a);
      log(a, "signed_in", email);
      var tokenFb = startSession(db, a);
      backgroundIdle(async function () {
        await withTimeout(ensureStudentSync(load(), email, true), 25000);
        var afterFb = find(load(), email);
        if (afterFb && !confirmedStream(afterFb)) {
          await withTimeout(fetchConfirmedStream(email), 25000);
        }
        await withTimeout(studentPush(email), 12000);
        refreshUi();
      });
      return { token: tokenFb, account: accountOut(a) };
    },
    signOut: async function (db, args) {
      var sess = args.token && db.sessions[args.token];
      if (sess && sess.email === ADMIN_EMAIL) background(function () { return withTimeout(adminPush(), 6000); });
      else if (sess) background(function () {
        return presenceHeartbeat(sess.email, false).then(function () {
          return withTimeout(studentPush(sess.email), 6000);
        });
      });
      killSession(db, args.token);
      return { ok: true };
    },
    changePassword: async function (db, args) {
      var a = requireAccount(db, args.token);
      if (a.email === ADMIN_EMAIL) throw new Error("The admin password cannot be changed here.");
      if (!/^\d{6}$/.test(args.newPassword || "")) throw new Error("New password must be exactly 6 numbers.");
      var ok = a.hash && (await sha256(a.salt + ":" + args.currentPassword)) === a.hash;
      if (!ok && args.apiKey && args.firebaseIdToken) {
        try {
          var res = await realFetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(args.apiKey), {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ idToken: args.firebaseIdToken })
          });
          var data = await res.json().catch(function () { return {}; });
          ok = !!(data.users && data.users[0] && data.users[0].email.toLowerCase() === a.email);
        } catch (e) { ok = false; }
      }
      if (!ok) throw new Error("Current password is not correct. Your password was not changed.");
      await setPassword(a, args.newPassword);
      a.passwordUpdatedAt = Date.now();
      killSessionsFor(db, a.email, args.token);
      // Keep the Firebase password in step so the new password works on
      // every phone/browser (and the old one stops working everywhere).
      var fbSess = await fbSessionFor(a.email, false);
      if (!fbSess || (args.firebaseIdToken && fbSess.idToken !== args.firebaseIdToken)) {
        fbSess = await fbEnsure(a.email, args.currentPassword, false, false) || fbSess;
      }
      if (fbSess) await withTimeout(fbUpdatePassword(fbSess, args.newPassword), 9000);
      else await withTimeout(fbEnsure(a.email, args.newPassword, true, false), 9000);
      log(a, "password_changed", a.email);
      scheduleStudentPush(a.email);
      return { ok: true };
    },
    getState: async function (db, args) {
      var empty = { blocked: false, unlockAll: false, account: null, kyc: null, profile: null, attempts: [], sessions: [], units: [], activity: [],
        stream: "", streamConfirmed: false };
      try { window.__reduogUnlockAll = false; } catch (e) {}
      if (!args.token) return empty;
      var a;
      try { a = requireAccount(db, args.token); }
      catch (e) { return e.message === BLOCKED ? Object.assign({}, empty, { blocked: true }) : empty; }
      ensureProfile(a);
      // Reopen/refresh returns instantly with the sign-up/profile
      // stream (offline included); the fetch wrapper's background sync
      // silently repairs an old/missing stream and refreshes in place.
      try { window.__reduogUnlockAll = effectiveUnlockAll(a); } catch (e) {}
      return { blocked: false, unlockAll: effectiveUnlockAll(a), account: accountOut(a), kyc: a.kyc, profile: a.profile,
        stream: effectiveStream(a), streamConfirmed: true,
        attempts: a.attempts.slice(0, 2000), sessions: a.sessions, units: a.units, activity: a.activity.slice(0, 200), studyResume: a.studyResume || null };
    },
    saveProfile: async function (db, args) {
      var a = requireAccount(db, args.token);
      var p = Object.assign({}, args); delete p.token;
      if (confirmedStream(a)) { p.name = a.kyc.fullName; p.stream = confirmedStream(a); }
      else p.stream = effectiveStream(a);
      a.profile = p; a.profileUpdatedAt = Date.now(); log(a, "profile_saved", p.name); scheduleStudentPush(a.email);
      return { ok: true };
    },
    saveStudyResume: async function (db, args) {
      var a = requireAccount(db, args.token);
      a.studyResume = { subjectId: String(args.subjectId || ""), unitId: String(args.unitId || ""),
        stepIndex: Math.max(0, Math.floor(Number(args.stepIndex) || 0)),
        phase: ["definition", "question", "done"].indexOf(args.phase) >= 0 ? args.phase : "definition",
        selected: args.selected == null ? null : Number(args.selected),
        selectedByPart: Array.isArray(args.selectedByPart) ? args.selectedByPart.slice(0, 40) : [],
        answers: Array.isArray(args.answers) ? args.answers.slice(0, 40) : [],
        updatedAt: Date.now() };
      scheduleStudentPush(a.email);
      return { ok: true, studyResume: a.studyResume };
    },
    recordAttempt: async function (db, args) {
      var a = requireAccount(db, args.token);
      var lastAtt = (a.attempts || [])[0];
      if (lastAtt && lastAtt.questionId === args.questionId && lastAtt.correct === !!args.correct && Date.now() - new Date(lastAtt.createdAt).getTime() < 2000) return { ok: true, deduped: true };
      a.attempts.unshift({ questionId: args.questionId, subject: args.subject, topic: args.topic, correct: !!args.correct, createdAt: now() });
      log(a, "attempt", args.detail || args.topic, args.subject, !!args.correct);
      scheduleStudentPush(a.email);
      return { ok: true };
    },
    logActivity: async function (db, args) {
      var a = requireAccount(db, args.token);
      log(a, args.type, args.detail, args.subject, null, args.durationSecs);
      scheduleStudentPush(a.email);
      return { ok: true };
    },
    setSession: async function (db, args) {
      var a = requireAccount(db, args.token);
      var s = a.sessions.find(function (x) { return x.date === args.date && x.subject === args.subject; });
      if (s) s.status = args.status; else a.sessions.push({ date: args.date, subject: args.subject, status: args.status });
      a.syncUpdatedAt = Date.now(); scheduleStudentPush(a.email);
      return { ok: true };
    },
    setUnit: async function (db, args) {
      var a = requireAccount(db, args.token);
      var u = a.units.find(function (x) { return x.unitId === args.unitId; });
      if (u) u.status = args.status; else a.units.push({ unitId: args.unitId, status: args.status });
      log(a, "unit_" + args.status, args.unitId);
      scheduleStudentPush(a.email);
      return { ok: true };
    },
    adminListUsers: async function (db, args) {
      requireAdmin(db, args.token);
      updateAdminCloudBanner();
      var users = db.accounts.map(userOut).sort(function (x, y) {
        return String(y.createdAt || "").localeCompare(String(x.createdAt || ""));
      });
      var students = db.accounts.filter(function (a) { return a.role !== "admin"; });
      var announcements = announcementsOf(db).map(function (ann) {
        var eligible = students.filter(function (a) {
          var probe = Object.assign({}, ann, { blocked: false });
          return annEligibleFor(Object.assign({}, a, { blocked: false }), probe);
        });
        var seenStudents = students
          .filter(function (a) { return a.announcementSeen && a.announcementSeen[ann.id]; })
          .map(function (a) {
            return { name: (a.kyc && a.kyc.fullName) || (a.profile && a.profile.name) || a.email,
              email: a.email, seenAt: a.announcementSeen[ann.id] };
          })
          .sort(function (x, y) { return (y.seenAt || 0) - (x.seenAt || 0); });
        var autoExpired = ann.status === "active" && annExpiredByDate(ann);
        return Object.assign({}, annStudentMeta(ann), {
          status: autoExpired ? "expired" : (ann.status || "active"),
          expiredAt: ann.expiredAt || (autoExpired ? ann.expiresAt : 0),
          autoExpired: autoExpired,
          targetEmail: ann.targetEmail || "", targetName: ann.targetName || "",
          linkUrl: annLinkUrl(ann.linkUrl),
          linkLabel: annLinkUrl(ann.linkUrl) ? annLinkLabel(ann.linkUrl, ann.linkLabel) : "",
          publishPending: !!ann.publishPending,
          thumbDataUrl: ann.thumbDataUrl || "",
          seenCount: seenStudents.length, eligibleCount: eligible.length,
          lastSeenAt: seenStudents.length ? seenStudents[0].seenAt : 0,
          seenStudents: seenStudents
        });
      }).sort(function (x, y) { return (y.createdAt || 0) - (x.createdAt || 0); });
      return { users: users, announcements: announcements, cloud: clone(cloudStatus) };
    },
    adminSendAnnouncement: async function (db, args) {
      requireAdmin(db, args.token);
      var title = String(args.title || "").trim().slice(0, 120);
      var text = String(args.text || "").trim().slice(0, 1000);
      var dataBase64 = String(args.dataBase64 || "");
      var previewBase64 = String(args.previewBase64 || "");
      var mimeType = String(args.mimeType || "");
      var linkUrlRaw = String(args.linkUrl || "").trim();
      var linkUrl = annLinkUrl(linkUrlRaw);
      if (linkUrlRaw && !linkUrl) {
        throw new Error("That link does not look right. Paste a full link like https://t.me/yourchannel, or remove it.");
      }
      var linkLabel = linkUrl ? annLinkLabel(linkUrl, args.linkLabel) : "";
      if (!title && !text && !dataBase64 && !linkUrl) {
        throw new Error("Write a title or message, choose an image or PDF, or add a link first.");
      }
      if (dataBase64 && !/^(image\/(png|jpeg|webp|gif)|application\/pdf)$/.test(mimeType)) {
        throw new Error("Choose an image (PNG, JPG, WebP or GIF) or a PDF file.");
      }
      // Attachment caps keep every Firestore document safely under
      // its 1MiB limit (bytes are stored in 400k-character chunks).
      var sizeBytes = Math.floor(dataBase64.length * 0.75);
      if (mimeType === "application/pdf" && sizeBytes > 5 * 1024 * 1024) {
        throw new Error("That PDF is too big. Please send a PDF under 5 MB.");
      }
      if (mimeType.indexOf("image/") === 0 && sizeBytes > 900 * 1024) {
        throw new Error("That image is still too big after compression. Please choose a smaller image.");
      }
      var target = annTarget(args.target);
      var targetStudent = null;
      if (target === "single") {
        var wanted = String(args.targetEmail || "").trim().toLowerCase();
        targetStudent = db.accounts.find(function (a) {
          return a.role !== "admin" && String(a.email || "").toLowerCase() === wanted;
        }) || null;
        if (!targetStudent) {
          throw new Error("Choose the one student this notification is for first.");
        }
        if (!targetStudent.uid) {
          throw new Error("That student has not opened the app online yet, so a private notification cannot be locked to their account. Ask them to open the app once while online, then send again — nothing was delivered.");
        }
      }
      // Expiry date for every AD: an exact chosen date, or a length
      // (2 days unless the admin picked another). View-once always.
      var expireAtChosen = Number(args.expiresAt || 0);
      var expireDurationMs = 0;
      if (expireAtChosen) {
        if (!(expireAtChosen > Date.now() + 5 * 60 * 1000) ||
            expireAtChosen > Date.now() + 90 * 24 * 3600 * 1000) {
          throw new Error("Pick an expiry date in the future, within the next 90 days.");
        }
      } else {
        var expireDays = Number(args.expireDays || 2);
        if (!(expireDays > 0)) expireDays = 2;
        expireDurationMs = Math.min(Math.max(expireDays, 1 / 24), 30) * 24 * 3600 * 1000;
      }
      var sess = await fbSessionFor(ADMIN_EMAIL, true);
      if (!sess) {
        throw new Error("Admin cloud is not connected, so the announcement was not sent. " +
          "Check the connection and send again — nothing was delivered.");
      }
      var ann = {
        id: String(Date.now()) + String(Math.floor(Math.random() * 900 + 100)),
        title: title, text: text, kind: annKind(args.kind), target: target,
        targetEmail: targetStudent ? targetStudent.email : "",
        targetName: targetStudent
          ? ((targetStudent.kyc && targetStudent.kyc.fullName) ||
             (targetStudent.profile && targetStudent.profile.name) ||
             targetStudent.email) : "",
        targetKey: targetStudent ? annTargetKey(targetStudent.email) : "",
        targetUid: targetStudent ? targetStudent.uid : "", enc: "",
        expireDurationMs: expireDurationMs, expireAtChosen: expireAtChosen,
        expiresAt: 0, viewOnce: true,
        status: "queued", createdAt: Date.now(), publishedAt: 0, expiredAt: 0,
        updatedAt: Date.now(), fileName: String(args.fileName || "").slice(0, 160),
        mimeType: dataBase64 ? mimeType : "", sizeBytes: dataBase64 ? sizeBytes : 0,
        chunkCount: dataBase64 ? annChunks(dataBase64).length : 0,
        previewMimeType: previewBase64 ? "image/jpeg" : "",
        previewChunkCount: previewBase64 ? annChunks(previewBase64).length : 0,
        thumbDataUrl: String(args.thumbDataUrl || "").slice(0, 60000),
        linkUrl: linkUrl, linkLabel: linkLabel,
        chunksWritten: false, publishPending: false
      };
      if (targetStudent) {
        // Lock the words (and below, the file) to that one account.
        ann.enc = await annEncrypt(targetStudent.uid, targetStudent.email,
          JSON.stringify({ title: title, text: text,
            fileName: ann.fileName, linkUrl: linkUrl, linkLabel: linkLabel }));
        if (dataBase64) {
          dataBase64 = await annEncrypt(targetStudent.uid,
            targetStudent.email, dataBase64);
        }
        if (previewBase64) {
          previewBase64 = await annEncrypt(targetStudent.uid,
            targetStudent.email, previewBase64);
        }
        ann.chunkCount = dataBase64 ? annChunks(dataBase64).length : 0;
        ann.previewChunkCount = previewBase64
          ? annChunks(previewBase64).length : 0;
      }
      announcementsOf(db).unshift(ann);
      // Attachment bytes first, then the student-readable metadata:
      // a student can never fetch a half-uploaded announcement.
      var chunksOk = true;
      if (dataBase64) {
        chunksOk = await writeAnnChunks(sess, ann, dataBase64, "", mimeType, ann.fileName);
      }
      if (chunksOk && previewBase64) {
        chunksOk = await writeAnnChunks(sess, ann, previewBase64, "-p", "image/jpeg", ann.fileName);
      }
      if (!chunksOk) {
        db.announcements = announcementsOf(db).filter(function (a) { return a.id !== ann.id; });
        throw new Error("The file could not be uploaded, so the announcement was not sent. " +
          "Check the connection and send again.");
      }
      ann.chunksWritten = true;
      ann.status = "active";
      annPublishStamp(ann);
      var published = await publishAnnouncements(db, sess);
      if (!published) {
        ann.status = "queued";
        ann.publishedAt = 0;
        ann.expiresAt = 0;
        ann.publishPending = true;
        scheduleAdminPush();
        return { ok: true, queued: true, id: ann.id,
          message: "Announcement saved. It will be delivered automatically as soon as the cloud connection is back." };
      }
      scheduleAdminPush();
      return { ok: true, queued: false, id: ann.id, expiresAt: ann.expiresAt,
        targetEmail: ann.targetEmail, targetName: ann.targetName };
    },
    adminExpireAnnouncement: async function (db, args) {
      requireAdmin(db, args.token);
      var ann = announcementsOf(db).find(function (a) { return a.id === String(args.id); });
      if (!ann) throw new Error("Announcement not found.");
      if (ann.status === "expired") return { ok: true, alreadyExpired: true };
      ann.status = "expired";
      ann.expiredAt = Date.now();
      ann.updatedAt = Date.now();
      // Removing it from the student-readable active list cancels
      // delivery for every student who has not seen it yet, including
      // students who are offline right now. Seen stays seen.
      var sess = await fbSessionFor(ADMIN_EMAIL, true);
      var published = sess ? await publishAnnouncements(db, sess) : false;
      ann.publishPending = !published;
      scheduleAdminPush();
      return { ok: true, published: published };
    },
    adminRetryAnnouncement: async function (db, args) {
      requireAdmin(db, args.token);
      var ann = announcementsOf(db).find(function (a) { return a.id === String(args.id); });
      if (!ann) throw new Error("Announcement not found.");
      var sess = await fbSessionFor(ADMIN_EMAIL, true);
      if (!sess) throw new Error("Admin cloud is not connected yet. Try again when you are online.");
      if (ann.status === "queued" && ann.chunksWritten) {
        ann.status = "active";
        if (!ann.publishedAt) annPublishStamp(ann);
        ann.updatedAt = Date.now();
      }
      var published = await publishAnnouncements(db, sess);
      if (!published) throw new Error("Could not publish yet. Check the connection and try again.");
      ann.publishPending = false;
      scheduleAdminPush();
      return { ok: true };
    },
    adminPreviewAnnouncement: async function (db, args) {
      requireAdmin(db, args.token);
      var ann = announcementsOf(db).find(function (a) { return a.id === String(args.id); });
      if (!ann) throw new Error("Announcement not found.");
      if (!ann.chunkCount) return { announcement: annStudentMeta(ann), url: "" };
      var sess = await fbSessionFor(ADMIN_EMAIL, true);
      if (!sess) throw new Error("Admin cloud is not connected, so the file cannot be previewed yet.");
      var data = await readAnnChunks(sess, ann, "", ann.chunkCount);
      if (data == null) throw new Error("The announcement file could not be loaded.");
      if (ann.enc && ann.targetUid) {
        data = await annDecrypt(ann.targetUid, ann.targetEmail, data);
      }
      return { announcement: annStudentMeta(ann),
        url: "data:" + (ann.mimeType || "application/octet-stream") + ";base64," + data };
    },
    adminSetBlocked: async function (db, args) {
      requireAdmin(db, args.token);
      var a = find(db, args.email);
      if (!a) throw new Error("Account not found.");
      a.blocked = !!args.blocked;
      a.profileUpdatedAt = Date.now(); a.syncUpdatedAt = Date.now();
      recordOverride(db, a.email, { blocked: a.blocked, blockedAt: Date.now() });
      if (a.blocked) killSessionsFor(db, a.email);
      scheduleAdminPush();
      queueOverridePublish(a.email);
      return { ok: true, blocked: a.blocked };
    },
    adminSetUnlockAll: async function (db, args) {
      // Unlock-all only removes unit locks inside this student's own
      // stream. Subject/library/exam lists are always stream-filtered
      // in the UI (_c), so the other stream is never added.
      requireAdmin(db, args.token);
      var a = find(db, args.email);
      if (!a) throw new Error("Account not found.");
      a.unlockAll = isAutoUnlockEmail(a.email) ? true : !!args.unlockAll;
      // Strictly newer than every lock stamp already known — even if
      // this device's clock is behind a previous tap's stamp. The
      // latest tap is therefore always the one state everywhere:
      // either locked or unlocked, never rejected as stale, never
      // flipped back by an older copy.
      var prevOv = adminOverrides(db)[a.email] || {};
      a.unlockAllAt = isAutoUnlockEmail(a.email)
        ? Math.max(a.unlockAllAt || 0, prevOv.unlockAllAt || 0, AUTO_UNLOCK_AT)
        : Math.max(Date.now(), (a.unlockAllAt || 0) + 1,
            (prevOv.unlockAllAt || 0) + 1);
      a.syncUpdatedAt = isAutoUnlockEmail(a.email) ? Date.now()
        : Math.max(Date.now(), a.unlockAllAt);
      recordOverride(db, a.email, { unlockAll: a.unlockAll, unlockAllAt: a.unlockAllAt });
      log(a, isAutoUnlockEmail(a.email) ? "unlock_all_auto_permanent"
        : a.unlockAll ? "unlock_all_by_admin" : "lock_all_by_admin", a.email);
      scheduleAdminPush();
      // Land this exact lock/unlock on the student's phone now, not
      // after the whole admin-state push. setTimeout runs after the
      // fetch wrapper has saved this action, so the published
      // override is the new state, exactly as tapped.
      var ovEmail = a.email;
      setTimeout(function () { publishOverrideNow(ovEmail).catch(function () {}); }, 0);
      return { ok: true, unlockAll: effectiveUnlockAll(a),
        autoUnlock: isAutoUnlockEmail(a.email), stream: confirmedStream(a) };
    },
    adminResetPassword: async function (db, args) {
      requireAdmin(db, args.token);
      var a = find(db, args.email);
      if (!a) throw new Error("Account not found.");
      await setPassword(a, "123456");
      a.passwordUpdatedAt = Date.now();
      recordOverride(db, a.email, { resetAt: Date.now() });
      killSessionsFor(db, a.email);
      log(a, "password_reset_by_admin", a.email);
      scheduleAdminPush();
      queueOverridePublish(a.email);
      return { ok: true };
    },
    adminUpdateUser: async function (db, args) {
      requireAdmin(db, args.token);
      if (!validStream(args.stream)) throw new Error("Choose Natural Science or Social Science for this student.");
      var a = find(db, args.email);
      if (!a) throw new Error("Account not found.");
      a.kyc = Object.assign({}, a.kyc || { gender: "", verified: true }, {
        fullName: args.fullName, phone: args.phone, school: args.school,
        region: args.region, stream: args.stream, examYear: args.examYear, verified: true
      });
      ensureProfile(a);
      if (a.profile) { a.profile.name = args.fullName; a.profile.stream = args.stream; a.profile.examYear = args.examYear; }
      a.profileUpdatedAt = Date.now(); a.syncUpdatedAt = Date.now();
      recordOverride(db, a.email, { kyc: clone(a.kyc) });
      scheduleAdminPush();
      queueOverridePublish(a.email);
      return { ok: true };
    },
    adminDeleteUser: async function (db, args) {
      requireAdmin(db, args.token);
      recordOverride(db, String(args.email).toLowerCase(), { deleted: true, deletedAt: Date.now() });
      db.accounts = db.accounts.filter(function (x) { return x.email !== String(args.email).toLowerCase(); });
      scheduleAdminPush();
      killSessionsFor(db, String(args.email).toLowerCase());
      queueOverridePublish(String(args.email).toLowerCase());
      return { ok: true };
    },
    listLibraryFiles: async function (db, args) {
      requireAccount(db, args.token);
      return { files: db.files.map(function (f) {
        return { id: f.id, subjectId: f.subjectId, unitId: f.unitId, title: f.title, fileName: f.fileName,
          mimeType: f.mimeType, sizeBytes: f.sizeBytes, url: f.url, createdAt: f.createdAt };
      }) };
    },
    adminAddLibraryFile: async function (db, args) {
      requireAdmin(db, args.token);
      var id = db.nextFileId++;
      db.files.unshift({ id: id, subjectId: args.subjectId, unitId: args.unitId || "", title: args.title,
        fileName: args.fileName, mimeType: args.mimeType,
        sizeBytes: Math.floor((args.dataBase64 || "").length * 0.75),
        url: "data:" + args.mimeType + ";base64," + args.dataBase64, createdAt: now() });
      if (db.fileDeleted) delete db.fileDeleted[id];
      scheduleAdminPush();
      return { ok: true, id: id };
    },
    adminDeleteLibraryFile: async function (db, args) {
      requireAdmin(db, args.token);
      if (!db.fileDeleted) db.fileDeleted = {};
      db.fileDeleted[args.id] = Date.now();
      db.files = db.files.filter(function (f) { return f.id !== args.id; });
      scheduleAdminPush();
      return { ok: true };
    },
    adminOverview: async function (db, args) {
      requireAdmin(db, args.token);
      var students = db.accounts.filter(function (a) { return a.role !== "admin"; });
      var week = Date.now() - TTL;
      var recent = [];
      db.accounts.forEach(function (a) { a.activity.forEach(function (x) { recent.push({ email: a.email, type: x.type, detail: x.detail, subject: x.subject, createdAt: x.createdAt }); }); });
      recent.sort(function (x, y) { return y.createdAt.localeCompare(x.createdAt); });
      var attempts = students.flatMap(function (a) { return a.attempts; });
      return {
        totalAccounts: db.accounts.length, students: students.length,
        blocked: students.filter(function (a) { return a.blocked; }).length,
        natural: students.filter(function (a) { return a.kyc && a.kyc.stream === "natural"; }).length,
        social: students.filter(function (a) { return a.kyc && a.kyc.stream === "social"; }).length,
        male: students.filter(function (a) { return a.kyc && a.kyc.gender === "male"; }).length,
        female: students.filter(function (a) { return a.kyc && a.kyc.gender === "female"; }).length,
        newLast7Days: students.filter(function (a) { return Date.parse(a.createdAt) > week; }).length,
        activeLast7Days: students.filter(function (a) { return a.activity.some(function (x) { return Date.parse(x.createdAt) > week; }); }).length,
        totalAttempts: attempts.length,
        correctAttempts: attempts.filter(function (x) { return x.correct; }).length,
        unitsDone: students.flatMap(function (a) { return a.units; }).filter(function (u) { return u.status === "done"; }).length,
        unitsInProgress: students.flatMap(function (a) { return a.units; }).filter(function (u) { return u.status === "in_progress"; }).length,
        totalActivity: db.accounts.reduce(function (n, a) { return n + a.activity.length; }, 0),
        libraryFiles: db.files.length,
        onlineNow: students.filter(function (a) {
          return (a.onlineUntil || 0) > Date.now() ||
            (a.lastSeenAt && Date.now() - a.lastSeenAt < 90000) ||
            a.activity.some(function (x) { return Date.now() - Date.parse(x.createdAt) < 90000; });
        }).length,
        activeAnnouncements: announcementsOf(db).filter(function (a) {
          return a.status === "active" && !annExpiredByDate(a);
        }).length,
        cloud: clone(cloudStatus),
        apkForceUpdate: normalizeApkForce(db.apkForceUpdate),
        build: String(window.__reduogBuild || ""),
        recentActivity: recent.slice(0, 30)
      };
    },
    adminSetApkForceUpdate: async function (db, args) {
      requireAdmin(db, args.token);
      var prev = normalizeApkForce(db.apkForceUpdate);
      db.apkForceUpdate = { enabled: !!args.enabled,
        requiredBuild: String(window.__reduogBuild || (prev && prev.requiredBuild) || ""),
        updatedAt: Math.max(Date.now(), ((prev && prev.updatedAt) || 0) + 1) };
      lsSet("reduog-apk-force-v1", JSON.stringify(db.apkForceUpdate));
      // Publish the lock state DIRECTLY to the student-readable doc
      // first and await it: the full admin push pulls the whole
      // registry before publishing, so a slow/failed pull used to
      // leave the switch saved only on this device while the panel
      // already said ON — APKs never locked. The result is honest:
      // published=false means the cloud was not reached yet and the
      // background push below keeps retrying.
      var published = false;
      try {
        var sess = await fbSessionFor(ADMIN_EMAIL, true);
        if (sess) published = await publishAnnouncements(db, sess);
      } catch (e) {}
      scheduleAdminPush();
      if (!published) {
        background(function () { return adminPush().catch(function () {}); });
      }
      return { ok: true, published: published,
        apkForceUpdate: clone(db.apkForceUpdate) };
    },
    aiTutor: async function (db, args) {
      var a = requireAccount(db, args.token);
      // Buro knows the student by their first name (from sign-up /
      // profile) so she can greet and encourage them like a friend.
      var buroFirstName = String((a.kyc && a.kyc.fullName) || (a.profile && a.profile.name) || "")
        .trim().split(/\s+/)[0].replace(/[^A-Za-zሀ-፿'-]/g, "");
      if (/^student$/i.test(buroFirstName)) buroFirstName = "";
      if (buroFirstName) buroFirstName = buroFirstName.charAt(0).toUpperCase() + buroFirstName.slice(1);
      var buroArgs = Object.assign({}, args, { studentFirstName: buroFirstName, studentGender: (a.kyc && a.kyc.gender) || "" });
      // Save the question as a background job BEFORE Buro starts, then
      // answer through it: leaving the chat (or closing the website)
      // no longer stops the answer — it is delivered into the saved
      // chat and synced when ready, and resumed on the next open if
      // the site was closed. Jobs answer in parallel — a new question
      // starts at once and never queues behind an old pending one —
      // and aiReply retries online routes itself.
      var job = { id: "j" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        startedAt: Date.now(), tries: 0, stream: args.stream, subject: args.subject,
        unitTitle: args.unitTitle, unitFocus: args.unitFocus, terms: args.terms,
        messages: (args.messages || []).slice(-40) };
      var reply = await buroRunJob(String(a.email || "").toLowerCase(), job, buroArgs, true);
      if (reply === null) return { reply: null, cancelled: true };
      log(a, "ai_tutor_asked", args.unitTitle, args.subject);
      scheduleStudentPush(a.email);
      return { reply: reply };
    }
  };

  // Exact on-device state, synchronously, so core renders the real
  // sign-in / library / admin screen on the first paint of every
  // window, tab, refresh and reopen — and immediately after sign-in —
  // with no pending/loading screen in between. The normal getState
  // query still refetches right behind it (initialDataUpdatedAt: 0 in
  // core) and cloud sync refreshes the screen in place when it lands.
  try {
    window.__reduogInitialState = function (token) {
      var empty = { blocked: false, unlockAll: false, account: null, kyc: null, profile: null, attempts: [], sessions: [], units: [], activity: [],
        stream: "", streamConfirmed: false };
      try { window.__reduogUnlockAll = false; } catch (e) {}
      if (!token) return empty;
      var a;
      try { a = requireAccount(load(), token); }
      catch (e) { return e.message === BLOCKED ? Object.assign({}, empty, { blocked: true }) : empty; }
      ensureProfile(a);
      try { window.__reduogUnlockAll = effectiveUnlockAll(a); } catch (e) {}
      // First paint is already the Library with the student's own
      // subjects; background sync repairs an old/missing stream.
      return { blocked: false, unlockAll: effectiveUnlockAll(a), account: accountOut(a), kyc: a.kyc, profile: a.profile,
        stream: effectiveStream(a), streamConfirmed: true,
        attempts: a.attempts.slice(0, 2000), sessions: a.sessions, units: a.units, activity: a.activity.slice(0, 200), studyResume: a.studyResume || null };
    };
  } catch (e) {}

  window.fetch = async function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (/\/actions(\?|$)/.test(url) && init && init.method === "POST") {
      var body = {};
      try { body = JSON.parse(init.body || "{}"); } catch (e) {}
      // Refresh / first load: answer from the exact on-device copy at
      // once (cached session enters immediately, no loading page) and
      // merge cloud + local in the background; when the merge lands the
      // screen refreshes in place. Sync calls are throttled inside.
      if (body.action === "getState" || body.action === "listLibraryFiles" ||
          body.action === "adminListUsers" || body.action === "adminOverview") {
        var preDb = load();
        var preSess = body.args && body.args.token && preDb.sessions[body.args.token];
        if (preSess) {
          var syncEmail = preSess.email;
          if (syncEmail === ADMIN_EMAIL) {
            // Admin: backend sync at once (throttled inside), never
            // idle-delayed — the panel opens with cached data and
            // refreshes in place when the prefetch lands.
            background(function () { return ensureAdminSync(load(), false); });
          } else {
            // A Buro answer interrupted by closing the site resumes
            // in the background as soon as the student is back.
            buroResumePending(syncEmail);
            backgroundIdle(function () {
            // Launch/reopen: silent background pull + push of any
            // queued offline work. No sync UI, ever. The live
            // unlock/lock check runs too, unthrottled by full sync.
            checkStudentLive(syncEmail, true).catch(function () {});
            return syncStudentNow(syncEmail, false);
            });
          }
        }
      }
      var db = load();
      var snapshotRaw = lsGet(DB_KEY);
      try {
        var fn = actions[body.action];
        if (!fn) throw new Error("Unknown action: " + body.action);
        var data = await fn(db, body.args || {});
        if (body.action === "signOut") save(db); else saveMerged(db, snapshotRaw);
        return new Response(JSON.stringify({ data: data }), { status: 200, headers: { "content-type": "application/json" } });
      } catch (e) {
        saveMerged(db, snapshotRaw);
        // 400 (not 200) so the app shows the real message — wrong
        // password, blocked account, duplicate email — instead of a
        // generic "could not confirm the result" error.
        return new Response(JSON.stringify({ error: e.message || "Something went wrong." }), { status: 400, headers: { "content-type": "application/json" } });
      }
    }
    return realFetch(input, init);
  };
})();
