/* CRIF Connect screen kit: renders the app's real screens (from the shipped UI board)
   into [data-cx] devices, plus the clickable prototype and the consent lifecycle lab. */
(function () {
  "use strict";
  var d = document;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- icons (filled / material-like, matching the app) ---------- */
  var P = function (p, vb) { return '<svg viewBox="' + (vb || "0 0 24 24") + '" fill="currentColor" aria-hidden="true">' + p + "</svg>"; };
  var L = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; };
  var I = {
    menu: L('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    bell: P('<path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/>'),
    back: L('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
    info: L('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    refresh: L('<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>'),
    plus: L('<path d="M12 5v14M5 12h14"/>'),
    chev: L('<path d="M9 6l6 6-6 6"/>'),
    check: L('<path d="M5 12.5l4.2 4.2L19 7"/>'),
    search: L('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>'),
    eye: L('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    edit: P('<path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75zM20.7 7.04a1 1 0 0 0 0-1.41l-2.33-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z"/>'),
    del: P('<path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"/>'),
    x: P('<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.2 12.8-1.4 1.4L12 13.4l-2.8 2.8-1.4-1.4 2.8-2.8-2.8-2.8 1.4-1.4 2.8 2.8 2.8-2.8 1.4 1.4-2.8 2.8z"/>'),
    home: P('<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>'),
    accts: P('<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 4v2h16V8zm2 6v2h5v-2z"/>'),
    shield: P('<path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"/>'),
    user: P('<path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-3.34 0-10 1.67-10 5v3h20v-3c0-3.33-6.66-5-10-5z"/>'),
    bank: P('<path d="M4 10h3v7H4zM10.5 10h3v7h-3zM2 19h20v3H2zM17 10h3v7h-3zM12 1 2 6v2h20V6z"/>'),
    fund: P('<path d="M3.5 18.5 9.5 12.5l4 4L22 6.92 20.59 5.5l-7.09 7.97-4-4L2 16.99z"/>'),
    dep: P('<path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm1 15h-2v-2h2zm0-4h-2V7h2z"/>'),
    umb: P('<path d="M12 2a10 10 0 0 0-10 10h9v7.5a2.5 2.5 0 0 0 5 0V19h-2v.5a.5.5 0 0 1-1 0V12h9A10 10 0 0 0 12 2z"/>'),
    eq: P('<path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/>'),
    up: L('<path d="M7 17 17 7M8 7h9v9"/>'),
    down: L('<path d="M17 7 7 17M16 17H7V8"/>')
  };
  var SB = '<div class="cx-sb"><span>9:41</span><i><svg viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><svg viewBox="0 0 15 11"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.2-1.3A9.6 9.6 0 0 0 7.5.4 9.6 9.6 0 0 0 .8 3l1.2 1.3a7.8 7.8 0 0 1 5.5-2.1zm0 3.6c1.1 0 2.1.4 2.9 1.1l1.2-1.3a6 6 0 0 0-8.2 0l1.2 1.3c.8-.7 1.8-1.1 2.9-1.1zm0 3.5L9 7.8a2.2 2.2 0 0 0-3 0z"/></svg><svg viewBox="0 0 25 11"><rect x=".5" y=".5" width="21" height="10" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="7" rx="1.6"/><rect x="23" y="3.5" width="1.6" height="4" rx=".8" opacity=".4"/></svg></i></div>';

  /* bank tiles use initials and brand colour only (no logos) */
  var BK = { HDFC: ["#004C8F", "HDFC"], ICICI: ["#B02A30", "ICICI"], SBI: ["#22409A", "SBI"], AXIS: ["#97144D", "AXIS"], BOB: ["#F15A22", "BOB"], KOTAK: ["#ED1C24", "KMB"], PNB: ["#A2195B", "PNB"], CANARA: ["#0091D5", "CNRB"], AU: ["#EF7D00", "AU"], BAJAJ: ["#005DAC", "BJF"], FED: ["#1B3C87", "FED"], IDFC: ["#9C1D26", "IDFC"], INDUS: ["#7B1F3A", "IIB"], LOMB: ["#B02A30", "ICICI"] };
  var bank = function (k, cls) { var b = BK[k] || BK.HDFC; return '<span class="cx-bank ' + (cls || "") + '" aria-hidden="true"><i style="--c:' + b[0] + '">' + b[1] + "</i></span>"; };

  var bar = function (title, opt) {
    opt = opt || {};
    var left = opt.back ? '<span class="ic" data-go="' + opt.back + '" role="button" tabindex="0" aria-label="Back">' + I.back + "</span>" : '<span class="ic">' + I.menu + "</span>";
    return '<div class="cx-bar">' + left + "<h4>" + title + "</h4>" + (opt.back ? "" : '<span class="ic dot">' + I.bell + "</span>") + "</div>";
  };
  var nav = function (on) {
    var it = [["home", "Home", I.home], ["accounts", "Accounts", I.accts], ["consents", "Consents", I.shield], ["profile", "Profile", I.user]];
    return '<nav class="cx-nav">' + it.map(function (x) { return '<span data-go="' + x[0] + '" class="' + (x[0] === on ? "on" : "") + '">' + x[2] + x[1] + "</span>"; }).join("") + "</nav>";
  };

  /* ---------- screens ---------- */
  var S = {};
  S.home = function () {
    return bar("") +
      '<div class="cx-scroll">' +
      '<div class="cx-hcard"><div class="row"><div><p class="nm">Ray Charlie!</p><p class="vua">95XXXXXX14@crifconnect</p></div><span class="cx-refresh"><span>' + I.refresh + "</span>Refresh</span></div>" +
      '<p class="nw">Net worth ' + I.info + '</p><p class="amt">₹ 13,423.00</p>' +
      '<div class="ft"><span class="lnk" data-go="selectBank">Link Account</span><p class="lr">Last refreshed date<b>03/01/22, 23:11</b></p></div></div>' +
      '<div class="cx-counts"><span class="cx-card" data-go="consents">Pending Consents <em>12</em></span><span class="cx-card" data-go="accounts">Linked Accounts <em>04</em></span></div>' +
      '<p class="cx-h">New Requests <small>View More</small></p>' +
      '<div class="cx-reqs"><div class="cx-card cx-req" data-go="selfConsent"><div class="t">' + bank("LOMB") + '<b>ICICI Lombard General Insurance</b></div><p class="s">Wealth Management Service</p><p class="a cx-link">Accept</p></div>' +
      '<div class="cx-card cx-req" data-go="selfConsent"><div class="t">' + bank("HDFC") + '<b>HDFC Bank</b></div><p class="s">Wealth Management Service</p><p class="a cx-link">Accept</p></div></div>' +
      '<p class="cx-h">Assets</p><div class="cx-assets">' +
      [["Deposit", I.dep], ["Mutual Funds", I.fund], ["Insurance", I.umb], ["Equity shares", I.eq]].map(function (a) {
        return '<div class="cx-card cx-asset"><span class="cx-roundic">' + a[1] + '</span><div class="l"><span>' + a[0] + I.info + '</span><b>₹ 50,000.00</b></div></div>';
      }).join("") + "</div></div>" + nav("home");
  };
  S.accounts = function () {
    return bar("Accounts") + '<div class="cx-scroll">' +
      '<div class="cx-seg"><span class="on">Linked Accounts</span><span data-go="empty">Delinked Accounts</span></div>' +
      '<div class="cx-chips" style="margin-top:12px"><span class="on">Banks</span><span>Mutual Funds</span><span>Insurance</span><span>Fixed Deposits</span></div>' +
      '<div class="cx-card cx-acc" data-go="details"><div class="top">' + bank("HDFC") + '<b>HDFC Bank</b><span class="rm">' + I.x + "</span></div>" +
      '<div class="grid"><div><p class="cx-k">Current Account</p><p class="num">**** **** 0329</p></div><div style="text-align:right"><p class="cx-k">Linked Date</p><p class="cx-v">03/01/22</p></div></div>' +
      '<p class="bal">Balance: <b>₹ 14,00,000.00</b></p>' +
      '<div class="ref"><span>Last refresh date: 21/03/22, 23:00</span><span class="cx-refresh"><span>' + I.refresh + "</span>Refresh</span></div></div>" +
      '<div class="cx-card cx-acc"><div class="top">' + bank("HDFC") + '<b>HDFC Bank</b><span class="rm">' + I.x + "</span></div>" +
      '<div class="grid"><div><p class="cx-k">Current Account</p><p class="num">**** **** 0329</p></div><div style="text-align:right"><p class="cx-k">Linked Date</p><p class="cx-v">03/01/22</p></div></div>' +
      '<p class="bal">Balance: <b>N/A</b></p><div class="ask"><span>Want to view account balance?</span><b data-go="selfConsent">Accept Consent</b></div></div>' +
      '<div class="cx-card cx-acc"><div class="top">' + bank("SBI") + "<b>State Bank of India</b></div></div>" +
      "</div>" + '<span class="cx-fab" data-go="selectBank" aria-label="Link account">' + I.plus + "</span>" + nav("accounts");
  };
  S.details = function () {
    var tx = [["Amount debited from wallet", "22/03/22, 22:10", "₹ 1,000.00", "down", "#EC1111"], ["Amount credited to the wallet", "22/03/22, 22:10", "₹ 1,000.00", "up", "#20AB4C"], ["Amount debited from wallet", "21/03/22, 18:42", "₹ 1,260.00", "down", "#EC1111"], ["Amount credited to the wallet", "20/03/22, 09:15", "₹ 4,500.00", "up", "#20AB4C"]];
    return bar("Account Details", { back: "accounts" }) + '<div class="cx-scroll">' +
      '<div class="cx-card cx-acc" style="margin-top:4px"><div class="top">' + bank("HDFC") + '<b>HDFC Bank</b><span class="rm">' + I.x + "</span></div>" +
      '<div class="grid"><div><p class="cx-k">Current Account</p><p class="num">**** **** 0329</p></div><div style="text-align:right"><p class="cx-k">Linked Date</p><p class="cx-v">03/01/22</p></div></div>' +
      '<p class="bal">Balance: <b>₹ 14,00,000.00</b></p><p class="cx-k" style="margin-top:6px">Last refresh date: 21/03/22, 23:00</p>' +
      '<div class="ask"><b style="color:var(--p)">Delink Account</b><b style="color:var(--p)" data-go="timeline">Timeline</b></div></div>' +
      '<p class="cx-h" style="font-size:13px">Account details <small>' + I.chev.replace("<svg", '<svg style="width:16px;height:16px;transform:rotate(90deg)"') + "</small></p>" +
      '<p class="cx-h" style="font-size:13px;margin-top:4px">Transaction history</p>' +
      '<ul class="cx-list">' + tx.map(function (t) {
        return '<li style="justify-content:space-between"><span><span style="display:block;font-size:12.5px">' + t[0] + '</span><small class="cx-k">' + t[1] + '</small></span><b style="display:flex;gap:4px;align-items:center;font-size:13px">' + t[2] + '<span style="width:14px;height:14px;color:' + t[4] + '">' + I[t[3]] + "</span></b></li>";
      }).join("") + "</ul></div>" + nav("accounts");
  };
  S.selectBank = function () {
    var pop = ["HDFC", "ICICI", "SBI", "AXIS", "BOB", "KOTAK", "PNB", "CANARA"];
    var nm = { HDFC: "HDFC Bank", ICICI: "ICICI Bank", SBI: "SBI Bank", AXIS: "Axis Bank", BOB: "BOB Bank", KOTAK: "Kotak Bank", PNB: "PNB Bank", CANARA: "Canara Bank" };
    return bar("Select Bank", { back: "home" }) + '<div class="cx-scroll">' +
      '<p class="cx-h" style="margin-top:4px;font-size:14px">Popular Banks</p><div class="cx-banks">' +
      pop.map(function (k) { return '<span data-go="selectAccounts">' + bank(k, "lg") + nm[k] + "</span>"; }).join("") + "</div>" +
      '<p class="cx-h" style="font-size:14px">All Banks</p><div class="cx-search">Search bank' + I.search + "</div>" +
      '<ul class="cx-list" style="margin-top:6px">' + [["AU", "AU Bank"], ["BAJAJ", "Bajaj Finserv"], ["FED", "Federal Bank"], ["IDFC", "IDFC Bank"], ["INDUS", "IndusInd Bank"]].map(function (b) { return "<li>" + bank(b[0]) + b[1] + "</li>"; }).join("") +
      "</ul></div>" + nav("accounts");
  };
  S.selectAccounts = function () {
    return bar("Select Accounts To Link", { back: "selectBank" }) + '<div class="cx-scroll">' +
      '<div class="cx-card cx-grp"><div class="t">' + bank("HDFC") + '<span><b>HDFC Bank</b><small>2 account(s)</small></span></div>' +
      '<div class="r"><span>Savings account</span><span>XXXX XXXX 4212</span><span class="cx-chk on">' + I.check + '</span></div>' +
      '<div class="r"><span>Current account</span><span>XXXX XXXX 7654</span><span class="cx-chk on">' + I.check + "</span></div></div>" +
      '<div class="cx-card cx-grp"><div class="t">' + bank("SBI") + '<span><b>State Bank of India</b><small>2 account(s)</small></span></div>' +
      '<div class="r"><span>Savings account</span><span>XXXX XXXX 4212</span><span class="cx-chk on">' + I.check + '</span></div>' +
      '<div class="r"><span>Current account</span><span>XXXX XXXX 7654</span><span class="cx-chk">' + "</span></div></div>" +
      '<div style="margin-top:20px"><span class="cx-btn" data-go="accounts" data-toast="Accounts linked successfully">Continue</span></div>' +
      '<p style="margin-top:14px;font-size:12px;color:var(--g2);text-align:center">Unable to find account? <span class="cx-link">Search Manually</span></p>' +
      "</div>" + nav("accounts");
  };
  S.selfConsent = function () {
    return bar("Self Consent", { back: "home" }) + '<div class="cx-scroll">' +
      '<p style="font-size:12.5px;color:var(--g1);line-height:1.5">You want to view your transaction, profile, summary for wealth management services.</p>' +
      '<div class="cx-seg" style="margin-top:14px"><span class="on">Default Consent</span><span>Custom Consent</span></div>' +
      '<dl class="cx-card cx-kvt" style="margin-bottom:0">' +
      [["Request Date", "23/03/22, 23:09"], ["Duration", "23/03/22 to 23/03/23 (1 yr)"], ["Frequency", "Daily"], ["Past Transaction Range", "Last 4 months"], ["Data Filter", "Transactions more than ₹500"], ["Data Life", "For 15 days only"]].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" +
      '<p style="margin-top:16px;font-size:12px;color:var(--g1)">Select account(s) from below</p>' +
      '<div class="cx-card cx-pick">' + bank("HDFC") + '<span class="l"><b>HDFC Bank</b><small>Savings account · XXXX 4212</small></span><span class="cx-chk on">' + I.check + "</span></div>" +
      '<div class="cx-card cx-pick">' + bank("HDFC") + '<span class="l"><b>HDFC Bank</b><small>Current account · XXXX 7654</small></span><span class="cx-chk on">' + I.check + "</span></div>" +
      '<p style="display:flex;justify-content:space-between;margin-top:12px;font-size:12.5px"><span class="cx-link">+ Add more accounts</span><span class="cx-link" style="font-weight:500">View less</span></p>' +
      '<div style="margin-top:16px"><span class="cx-btn" data-go="consents" data-toast="Consent approved">Approve &amp; Continue</span></div>' +
      "</div>" + nav("home");
  };

  /* consent card per state */
  var conCard = function (st, opt) {
    opt = opt || {};
    var tag = { Pending: "pending", Active: "active", Paused: "paused", Inactive: "inactive" }[st];
    var acts = {
      Pending: '<span class="q">Want to approve consent?</span><span data-act="Approve" role="button" tabindex="0">Continue</span>',
      Active: '<span data-act="Pause" role="button" tabindex="0">Pause</span><span class="neg" data-act="Revoke" role="button" tabindex="0">Revoke</span><span data-go="timeline" data-act="Timeline" role="button" tabindex="0">Timeline</span>',
      Paused: '<span data-act="Resume" role="button" tabindex="0">Resume</span><span class="neg" data-act="Revoke" role="button" tabindex="0">Revoke</span><span data-go="timeline" data-act="Timeline" role="button" tabindex="0">Timeline</span>',
      Inactive: '<span data-go="timeline" data-act="Timeline" role="button" tabindex="0">Timeline</span>'
    }[st];
    var who = opt.who || ["Self Consent", "Wealth Management Service", "HDFC"];
    return '<div class="cx-card cx-con">' +
      '<div class="hd">' + bank(who[2]) + '<span class="who"><b>' + who[0] + "</b><small>" + who[1] + '</small></span><span class="tag cx-tag-' + tag + '">' + st + "</span></div>" +
      '<div class="kv"><span><span class="cx-k">Frequency</span><p class="cx-v">' + (opt.freq || "Daily") + '</p></span><span class="r"><span class="cx-k">Expiry Date</span><p class="cx-v">' + (opt.exp || "03/01/23, 23:11") + "</p></span></div>" +
      '<p class="lr">' + (st === "Pending" ? "Request date: 23/03/22, 23:11" : st === "Inactive" ? "Revoked on: " + (opt.when || "02/04/22, 10:20") : "Last refreshed: 23/03/22, 23:11") + "</p>" +
      '<div class="acts">' + acts + "</div></div>";
  };
  S.consents = function (tab) {
    tab = tab || "Active";
    var tabs = ["Pending", "Paused", "Active", "Inactive"];
    var list = {
      Pending: conCard("Pending") + conCard("Pending", { who: ["HDFC Bank", "Wealth Management Service", "HDFC"], freq: "On demand" }),
      Paused: conCard("Paused", { who: ["HDFC Bank", "Wealth Management Service", "HDFC"] }),
      Active: conCard("Active") + conCard("Active", { who: ["HDFC Bank", "Wealth Management Service", "HDFC"] }),
      Inactive: conCard("Inactive", { who: ["ICICI Lombard", "Insurance Service", "LOMB"] })
    }[tab];
    return bar("Consents") + '<div class="cx-scroll">' +
      '<div class="cx-seg">' + tabs.map(function (t) { return '<span data-tab="' + t + '" class="' + (t === tab ? "on" : "") + '">' + t + "</span>"; }).join("") + "</div>" +
      '<div class="cx-chips" style="margin-top:12px"><span class="on">Self consents</span><span>From Financial Information User</span></div>' +
      list + "</div>" + nav("consents");
  };
  S.timeline = function () {
    var ev = [
      ["HDFC", "Consent has been approved", "Consent handle: 3f9b-9c1e-4a77-82d1", "23/03/22, 23:15"],
      ["HDFC", "Account linked successfully", "Masked A/C no: XXXX XXXX 0329 · Account type: Savings", "23/03/22, 23:12"],
      ["LOMB", "Consent has been generated by ICICI Lombard", "Consent status: Pending · Purpose: Wealth management", "23/03/22, 23:09"],
      ["HDFC", "Consent has been paused", "Paused by you · PIN verified", "02/04/22, 10:20"]
    ];
    return bar("Timeline", { back: "consents" }) + '<div class="cx-scroll">' +
      '<div class="cx-card" style="display:flex;align-items:center;gap:10px;padding:12px">' + bank("HDFC") + '<span style="flex:1"><b style="display:block;font-size:14px">Self</b><small class="cx-k">Wealth Management Service</small></span><span class="tag cx-tag-paused" style="padding:4px 8px;border-radius:12px;font-size:10.5px;font-weight:500">Paused</span></div>' +
      '<ol class="cx-tl">' + ev.map(function (e) { return "<li>" + bank(e[0]) + "<span><b>" + e[1] + "</b><small>" + e[2] + '<br><span class="when">' + e[3] + "</span></small></span></li>"; }).join("") + "</ol>" +
      "</div>" + nav("consents");
  };
  S.profile = function () {
    return bar("User Profile") + '<div class="cx-scroll">' +
      '<div class="cx-prof"><img src="./assets/crif/alex.jpg?v=3" alt=""><span><b>Ray Charles</b><small>95XXXXXX14@crifconnect</small></span><span class="ed">' + I.edit + "</span></div>" +
      '<div class="cx-pinfo" style="margin-top:12px">' +
      '<div><span><span class="cx-k">Primary mobile number</span><p class="cx-v">+(91) 89XXXXXX59</p></span></div>' +
      '<div><span><span class="cx-k">Secondary mobile number</span><p class="cx-v">+(91) 98XXXXXX10</p></span><span style="color:var(--err)">' + I.del + "</span></div>" +
      '<div><span><span class="cx-k">Email ID</span><p class="cx-v">charlie@gmail.com</p></span>' + I.edit + "</div></div>" +
      '<ul class="cx-plist" style="margin-top:10px">' + ["Add mobile number", "Change language", "Pause profile", "Delete profile"].map(function (t) { return "<li>" + t + I.chev + "</li>"; }).join("") + "</ul>" +
      "</div>" + nav("profile");
  };
  S.empty = function () {
    return bar("Accounts") + '<div class="cx-scroll">' +
      '<div class="cx-seg"><span data-go="accounts">Linked Accounts</span><span class="on">Delinked Accounts</span></div>' +
      '<div class="cx-empty"><svg viewBox="0 0 120 100" width="150" height="125" aria-hidden="true"><ellipse cx="60" cy="92" rx="46" ry="5" fill="#E3F1FF"/><path d="M60 14 20 34v8h80v-8z" fill="#B0CEED"/><path d="M60 14 20 34h80z" fill="#003B79"/><rect x="28" y="44" width="10" height="34" rx="2" fill="#B0CEED"/><rect x="55" y="44" width="10" height="34" rx="2" fill="#B0CEED"/><rect x="82" y="44" width="10" height="34" rx="2" fill="#B0CEED"/><rect x="18" y="80" width="84" height="8" rx="2" fill="#003B79"/><circle cx="96" cy="22" r="9" fill="#FF7D00"/><path d="M92 22h8M96 18v8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<p>No delinked accounts</p><span class="cx-btn" data-go="selectBank" style="width:230px">Link Accounts</span></div>' +
      "</div>" + nav("accounts");
  };
  S.login = function (n) {
    n = n || 0;
    var dots = ""; for (var i = 0; i < 6; i++) dots += '<i class="' + (i < n ? "on" : "") + '"></i>';
    return '<div class="cx-scroll" style="padding:40px 24px 0">' +
      '<p class="cx-logo">CRIF <span>Connect</span><small>Together to the next level</small></p>' +
      '<p style="margin-top:56px;font-size:20px;font-weight:700;color:var(--p)">Login</p>' +
      '<div class="cx-field on" style="margin-top:22px"><span><span class="cx-k" style="display:block">Mobile number</span>+91 95XXXXXX14</span></div>' +
      '<div class="cx-field on" style="margin-top:18px"><span><span class="cx-k" style="display:block;margin-bottom:8px">Enter 6 digit PIN</span><span class="cx-pindots">' + dots + "</span></span>" + I.eye + "</div>" +
      '<p style="margin-top:12px;font-size:12.5px" class="cx-link">Forgot PIN?</p>' +
      '<div style="margin-top:26px"><span class="cx-btn" data-act="login" role="button" tabindex="0">Login</span></div>' +
      '<p style="margin-top:16px;font-size:12.5px;color:var(--g2);text-align:center">Don\'t have an account? <span class="cx-link">Sign Up</span></p>' +
      '<p style="margin-top:150px;font-size:10px;color:var(--g3);text-align:center">App Version 1.0</p></div>';
  };
  var OB = [
    ["Manage consents easily", "Seamlessly manage and share your financial information digitally.", "consents", '<div class="chipf" style="left:-34px;top:120px"><span class="cx-ok-ic" style="width:22px;height:22px">' + I.check + '</span><span><b>Active consent</b><small>HDFC Bank · Daily</small></span></div>'],
    ["Trustworthy", "We are an RBI regulated entity. You can link and keep track of your financial assets at a single place.", "selfConsent", '<div class="chipf" style="right:-30px;top:56px"><img src="./assets/crif/sarah.jpg?v=3" alt="" style="width:26px;height:26px;border-radius:50%"><span><b>CRIF User</b><small>Verified</small></span></div>'],
    ["Your data is secure with us", "We don't save your data and the data shared via CRIF Connect is completely encrypted.", "accounts", '<div class="chipf" style="right:-34px;top:196px"><span class="chip" style="width:24px;height:18px;border-radius:3px;background:linear-gradient(135deg,#F5C451,#D99A1E)"></span><span><b>Add Account</b><small>**** 2504</small></span></div>'],
    ["Benefits with CRIF Connect", "We empower you with control over your personal financial data.", "home", '<div class="chipf" style="left:-30px;top:230px"><span class="cx-roundic" style="width:24px;height:24px">' + I.fund + '</span><span><b>Net worth</b><small>₹ 13,423.00</small></span></div>']
  ];
  S.onboarding = function (i) {
    i = i || 0;
    var o = OB[i];
    var mini = '<div class="cx-scr" style="width:360px"><div class="cx-body" style="top:8px">' + S[o[2]]() + "</div></div>";
    return '<div class="cx-ob"><span class="skip" data-go="login" role="button" tabindex="0">Skip</span>' +
      '<div class="ill"><div class="mini">' + mini + "</div>" + o[3] + "</div>" +
      "<h4>" + o[0] + "</h4><p>" + o[1] + "</p>" +
      '<div class="dots">' + OB.map(function (_, k) { return '<i class="' + (k === i ? "on" : "") + '"></i>'; }).join("") + "</div>" +
      '<span class="next" data-act="next" role="button" tabindex="0">Next ' + I.chev.replace("<svg", '<svg style="width:16px;height:16px"') + "</span></div>";
  };

  var device = function (inner, cls) {
    return '<div class="cx-dev-in"><div class="cx-scr ' + (cls || "") + '">' + SB + '<div class="cx-body">' + inner + "</div>" +
      '<div class="cx-veil"></div><div class="cx-sheet" role="dialog" aria-label="Enter PIN"></div><div class="cx-toast" role="status" aria-live="polite"></div><span class="cx-home-ind"></span></div></div>';
  };

  /* ---------- static devices ---------- */
  d.querySelectorAll("[data-cx]").forEach(function (el) {
    var v = el.getAttribute("data-cx"), arg = el.getAttribute("data-cx-arg");
    el.classList.add("cx-dev");
    el.innerHTML = device(S[v](arg || undefined), v === "onboarding" ? "on-navy" : "");
    el.querySelectorAll("[tabindex]").forEach(function (t) { t.removeAttribute("tabindex"); t.removeAttribute("role"); });
  });

  /* ---------- toast + PIN sheet helpers ---------- */
  function toast(scr, msg, kind) {
    var t = scr.querySelector(".cx-toast");
    t.className = "cx-toast " + (kind || "");
    t.innerHTML = '<span class="cx-ok-ic ' + (kind || "") + '">' + (kind === "err" ? I.x : I.check) + "</span>" + msg;
    void t.offsetWidth; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function pinSheet(scr, title, sub, done) {
    var sh = scr.querySelector(".cx-sheet"), n = 0;
    var dots = function () { var h = ""; for (var i = 0; i < 6; i++) h += '<i class="' + (i < n ? "on" : "") + '"></i>'; return h; };
    sh.innerHTML = '<div class="grab"></div><h4>' + title + '</h4><p class="sub">' + sub + '</p><div class="cx-pindots">' + dots() + '</div>' +
      '<div class="cx-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(function (k) { return k === "" ? '<button type="button" class="e" tabindex="-1" aria-hidden="true"></button>' : '<button type="button" data-k="' + k + '" aria-label="' + (k === "⌫" ? "Delete" : k) + '">' + k + "</button>"; }).join("") + "</div>" +
      '<div style="margin-top:14px"><button type="button" class="cx-btn off" data-verify>Verify PIN</button></div>';
    scr.classList.add("sheet-on");
    var pd = sh.querySelector(".cx-pindots"), vb = sh.querySelector("[data-verify]");
    var upd = function () { pd.innerHTML = dots(); vb.classList.toggle("off", n < 6); };
    sh.onclick = function (e) {
      var k = e.target.closest("[data-k]");
      if (k) { var v = k.getAttribute("data-k"); n = v === "⌫" ? Math.max(0, n - 1) : Math.min(6, n + 1); upd(); return; }
      if (e.target.closest("[data-verify]")) {
        if (n < 6) { n = 6; upd(); setTimeout(fin, reduce ? 0 : 260); } else fin();
      }
    };
    function fin() { scr.classList.remove("sheet-on"); setTimeout(done, reduce ? 0 : 200); }
    scr.querySelector(".cx-veil").onclick = function () { scr.classList.remove("sheet-on"); };
    setTimeout(function () { var b = sh.querySelector("[data-k]"); b && b.focus({ preventScroll: true }); }, 60);
  }
  function keyAct(root) {
    root.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); }
    });
  }

  /* ---------- clickable prototype ---------- */
  var proto = d.querySelector("[data-cx-proto]");
  if (proto) {
    var dev = proto.querySelector(".cx-proto-dev");
    dev.classList.add("cx-dev");
    var btns = [].slice.call(proto.querySelectorAll("[data-view]"));
    var state = { v: "onboarding", ob: 0, pin: 0, tab: "Active" };
    var scr, body;
    var ALIAS = { selectBank: "selectBank", selectAccounts: "selectBank", details: "accounts", empty: "accounts", selfConsent: "home", timeline: "consents" };
    function render(v, opt) {
      opt = opt || {};
      state.v = v;
      var html = v === "onboarding" ? S.onboarding(state.ob) : v === "login" ? S.login(state.pin) : v === "consents" ? S.consents(state.tab) : S[v]();
      if (!scr) {
        dev.innerHTML = device("", "cx-live");
        scr = dev.querySelector(".cx-scr"); body = dev.querySelector(".cx-body");
        keyAct(scr);
        scr.addEventListener("click", onTap);
      }
      scr.classList.toggle("on-navy", v === "onboarding");
      body.innerHTML = '<div class="cx-view">' + html + "</div>";
      var mark = btns.some(function (b) { return b.getAttribute("data-view") === v; }) ? v : ALIAS[v];
      btns.forEach(function (b) { b.setAttribute("aria-current", String(b.getAttribute("data-view") === mark)); });
      if (opt.toast) toast(scr, opt.toast, opt.kind);
    }
    function onTap(e) {
      var a = e.target.closest("[data-act]"), g = e.target.closest("[data-go]"), t = e.target.closest("[data-tab]");
      if (e.target.closest(".cx-sheet")) return;
      if (t) { state.tab = t.getAttribute("data-tab"); render("consents"); return; }
      if (a) {
        var act = a.getAttribute("data-act");
        if (act === "next") { if (state.ob < OB.length - 1) { state.ob++; render("onboarding"); } else render("login"); return; }
        if (act === "login") {
          pinSheet(scr, "Enter 6 digit PIN", "To log in to CRIF Connect", function () { state.pin = 6; render("home", { toast: "Logged in securely" }); });
          return;
        }
        if (act === "Timeline") { render("timeline"); return; }
        var to = { Approve: "Active", Pause: "Paused", Resume: "Active", Revoke: "Inactive" }[act];
        if (to) {
          pinSheet(scr, "Enter 6 digit PIN", "To " + act.toLowerCase() + " this consent", function () {
            state.tab = to;
            render("consents", { toast: "Consent " + { Approve: "approved", Pause: "paused", Resume: "resumed", Revoke: "revoked" }[act] + " successfully", kind: act === "Revoke" ? "err" : act === "Pause" ? "act" : "" });
          });
          return;
        }
      }
      if (g) {
        var to2 = g.getAttribute("data-go");
        if (to2 === "onboarding") state.ob = 0;
        render(to2, { toast: g.getAttribute("data-toast") });
      }
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-view");
        if (v === "onboarding") state.ob = 0;
        if (v === "login") state.pin = 0;
        render(v);
      });
    });
    render("onboarding");
  }

  /* ---------- consent lifecycle lab ---------- */
  var lab = d.querySelector("[data-cx-lab]");
  if (lab) {
    var ldev = lab.querySelector(".cx-lab-dev");
    ldev.classList.add("cx-dev");
    ldev.innerHTML = device("", "cx-live");
    var lscr = ldev.querySelector(".cx-scr"), lbody = ldev.querySelector(".cx-body");
    keyAct(lscr);
    var nodes = [].slice.call(lab.querySelectorAll("[data-st]"));
    var moves = lab.querySelector("[data-moves]"), log = lab.querySelector("[data-log]");
    var T = { Pending: { Approve: "Active" }, Active: { Pause: "Paused", Revoke: "Inactive" }, Paused: { Resume: "Active", Revoke: "Inactive" }, Inactive: {} };
    var past = { Approve: "approved", Pause: "paused", Resume: "resumed", Revoke: "revoked" };
    var cur, clock;
    var stamp = function () { clock += 37; var h = 9 + Math.floor(clock / 60), m = clock % 60; return "23/03 " + (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; };
    function paint(fresh) {
      var html = bar("Consents") + '<div class="cx-scroll"><div class="cx-seg">' + ["Pending", "Paused", "Active", "Inactive"].map(function (t) { return '<span class="' + (t === cur ? "on" : "") + '">' + t + "</span>"; }).join("") + "</div>" +
        '<div class="cx-chips" style="margin-top:12px"><span class="on">Self consents</span><span>From Financial Information User</span></div>' +
        conCard(cur) +
        '<p class="cx-h" style="font-size:13px">Consent details</p><dl class="cx-card cx-kvt" style="margin-top:0">' +
        [["Requested by", "ICICI Lombard"], ["Purpose", "Wealth management"], ["Account", "HDFC · XXXX 0329"], ["Data range", "Last 4 months"], ["Data life", "For 15 days only"]].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" +
        '<p style="margin-top:14px;font-size:11.5px;color:var(--g2);text-align:center;line-height:1.5">' +
        (cur === "Inactive" ? "This consent is closed. Only its Timeline stays available." : "Only the actions this state allows are shown.") + "</p></div>" + nav("consents");
      lbody.innerHTML = '<div class="cx-view">' + html + "</div>";
      nodes.forEach(function (n) {
        var s = n.getAttribute("data-st");
        n.classList.toggle("on", s === cur);
        n.classList.toggle("can", Object.keys(T[cur]).some(function (k) { return T[cur][k] === s; }));
        if (s === cur) n.setAttribute("aria-current", "step"); else n.removeAttribute("aria-current");
      });
      var ks = Object.keys(T[cur]);
      moves.innerHTML = ks.length ? ks.map(function (k) { return "<span><b>" + k + "</b> → " + T[cur][k] + "</span>"; }).join("") : "<span>No further moves. Inactive is final.</span>";
    }
    function add(t, s) {
      var li = d.createElement("li"); li.className = "new";
      li.innerHTML = "<span>" + stamp() + "</span><div>" + t + "<small>" + s + "</small></div>";
      log.insertBefore(li, log.firstChild);
    }
    function reset() { cur = "Pending"; clock = 0; log.innerHTML = ""; add("Consent request received", "From ICICI Lombard · Wealth Management Service"); paint(true); }
    lscr.addEventListener("click", function (e) {
      if (e.target.closest(".cx-sheet")) return;
      var a = e.target.closest("[data-act]");
      if (!a) return;
      var act = a.getAttribute("data-act");
      if (act === "Timeline") { var f = lab.querySelector("[data-log]"); f.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }); return; }
      var to = T[cur][act]; if (!to) return;
      pinSheet(lscr, "Enter 6 digit PIN", "To " + act.toLowerCase() + " this consent", function () {
        cur = to;
        add("Consent " + past[act], "State is now " + to + " · PIN verified");
        paint(true);
        toast(lscr, "Consent " + past[act] + " successfully", act === "Revoke" ? "err" : act === "Pause" ? "act" : "");
      });
    });
    lab.querySelector("[data-reset]").addEventListener("click", reset);
    reset();
  }
})();
