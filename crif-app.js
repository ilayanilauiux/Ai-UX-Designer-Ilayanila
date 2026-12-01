/* CRIF Connect — modern UI layer (v2). Renders refreshed CRIF Connect screens into [data-cx] devices,
   plus the clickable prototype and the consent lifecycle lab. Brand kept; layout and components refreshed. */
(function () {
  "use strict";
  var d = document;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var L = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; };
  var I = {
    bell: L('<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9z"/><path d="M10 19a2 2 0 0 0 4 0"/>'),
    back: L('<path d="M15 18l-6-6 6-6"/>'),
    more: L('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
    refresh: L('<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>'),
    plus: L('<path d="M12 5v14M5 12h14"/>'),
    chev: L('<path d="M9 6l6 6-6 6"/>'),
    check: L('<path d="M5 12.5l4.2 4.2L19 7"/>'),
    search: L('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>'),
    eye: L('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    home: L('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
    wallet: L('<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M15 12h6v4h-6a2 2 0 0 1 0-4z"/><path d="M3 7h16a2 2 0 0 1 2 2v3"/>'),
    shield: L('<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    user: L('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
    link: L('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    clock: L('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    bank: L('<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18M12 3l9 5H3z"/>'),
    trend: L('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
    umb: L('<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12v7a2 2 0 0 0 4 0"/>'),
    safe: L('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5V7M15.5 12H17"/>'),
    pie: L('<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>'),
    pause: L('<path d="M9 6v12M15 6v12"/>'),
    play: L('<path d="M8 5l11 7-11 7z"/>'),
    x: L('<path d="M6 6l12 12M18 6L6 18"/>'),
    lock: L('<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    globe: L('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    phone: L('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>'),
    trash: L('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    doc: L('<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>'),
    file: L('<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
    down: L('<path d="M12 5v14M6 13l6 6 6-6"/>'),
    up: L('<path d="M12 19V5M6 11l6-6 6 6"/>')
  };
  var SB = '<div class="cx-sb"><span>9:41</span><i><svg viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><svg viewBox="0 0 15 11"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.2-1.3A9.6 9.6 0 0 0 7.5.4 9.6 9.6 0 0 0 .8 3l1.2 1.3a7.8 7.8 0 0 1 5.5-2.1zm0 3.6c1.1 0 2.1.4 2.9 1.1l1.2-1.3a6 6 0 0 0-8.2 0l1.2 1.3c.8-.7 1.8-1.1 2.9-1.1zm0 3.5L9 7.8a2.2 2.2 0 0 0-3 0z"/></svg><svg viewBox="0 0 25 11"><rect x=".5" y=".5" width="21" height="10" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="7" rx="1.6"/><rect x="23" y="3.5" width="1.6" height="4" rx=".8" opacity=".4"/></svg></i></div>';

  /* institution avatars use initials and brand colour only (no logos) */
  var BK = { HDFC: ["#004C8F", "HDFC"], ICICI: ["#B02A30", "ICICI"], SBI: ["#22409A", "SBI"], AXIS: ["#97144D", "AXIS"], BOB: ["#C2410C", "BOB"], KOTAK: ["#C8102E", "KMB"], PNB: ["#A2195B", "PNB"], CANARA: ["#0369A1", "CNRB"], AU: ["#B45309", "AU"], BAJAJ: ["#005DAC", "BJF"], FED: ["#1B3C87", "FED"], IDFC: ["#9C1D26", "IDFC"], LOMB: ["#B02A30", "ICICI"] };
  var bank = function (k, cls) { var b = BK[k] || BK.HDFC; return '<span class="cx-bank ' + (cls || "") + '" style="--c:' + b[0] + '" aria-hidden="true">' + b[1] + "</span>"; };
  var kv = function (rows) { return rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join(""); };

  var bar = function (title, opt) {
    opt = opt || {};
    if (opt.back) return '<div class="cx-bar sub"><span class="cx-ibtn" data-go="' + opt.back + '" role="button" tabindex="0" aria-label="Back">' + I.back + "</span><h4>" + title + '</h4><span class="cx-ibtn ' + (opt.right ? "" : "ghost") + '">' + (opt.right || I.more) + "</span></div>";
    return '<div class="cx-bar"><h4>' + title + '</h4><span class="cx-ibtn dot">' + I.bell + "</span></div>";
  };
  var nav = function (on) {
    var it = [["home", "Home", I.home], ["accounts", "Accounts", I.wallet], ["+"], ["consents", "Consents", I.shield], ["profile", "Profile", I.user]];
    return '<nav class="cx-nav" aria-label="App navigation">' + it.map(function (x) {
      if (x[0] === "+") return '<span class="cx-nav-c" data-go="selectBank" role="button" tabindex="0" aria-label="Link account"><i>' + I.plus + "</i></span>";
      var cur = x[0] === on;
      return '<span data-go="' + x[0] + '" class="' + (cur ? "on" : "") + '"' + (cur ? ' aria-current="page"' : "") + ">" + x[2] + "<span>" + x[1] + "</span></span>";
    }).join("") + "</nav>";
  };

  var S = {};
  S.home = function () {
    return '<div class="cx-bar"><div class="cx-greet"><span class="av"><img src="./assets/crif/alex.jpg?v=3" alt=""></span><span><small>Good evening</small><b>Ray Charlie</b></span></div><span class="cx-ibtn">' + I.search + '</span><span class="cx-ibtn dot">' + I.bell + "</span></div>" +
      '<div class="cx-scroll">' +
      '<div class="cx-hcard"><div class="top"><span>Total net worth</span><span class="vua">' + I.shield.replace("<svg", '<svg style="width:12px;height:12px"') + "VUA verified</span></div>" +
      '<p class="amt" data-count="13423">₹ 13,423<small>.00</small></p>' +
      '<div class="alloc"><i style="--w:25%;--c:#A5B4FC"></i><i style="--w:25%;--c:#C6F135"></i><i style="--w:25%;--c:#34D399"></i><i style="--w:25%;--c:#F472B6"></i></div>' +
      '<div class="ft"><span>Updated 03/01/22, 23:11</span><span class="rf">' + I.refresh + "Refresh</span></div></div>" +
      '<div class="cx-qa">' +
      '<span data-go="selectBank"><span class="cx-ic">' + I.plus + "</span>Link</span>" +
      '<span data-go="consents"><span class="cx-ic">' + I.shield + "</span>Consents</span>" +
      '<span data-go="timeline"><span class="cx-ic">' + I.clock + "</span>Timeline</span>" +
      '<span data-go="accounts"><span class="cx-ic">' + I.wallet + "</span>Accounts</span></div>" +
      '<p class="cx-h">Needs your decision <small data-go="consents">12 pending</small></p>' +
      '<div class="cx-card cx-ask"><div class="t">' + bank("LOMB") + '<span class="l"><b>ICICI Lombard</b><small>Wealth management · Daily for 1 year</small></span></div>' +
      '<div class="tags"><span>Last 4 months</span><span>2 accounts</span><span>Data life 15 days</span></div>' +
      '<div class="b"><span class="cx-btn sm ghost">Deny</span><span class="cx-btn sm" data-go="selfConsent">Review request</span></div></div>' +
      '<p class="cx-h">Your assets</p><div class="cx-card cx-alist">' +
      [["Deposits", I.safe, "#A5B4FC", "2 accounts"], ["Mutual funds", I.trend, "#C6F135", "1 folio"], ["Insurance", I.umb, "#34D399", "1 policy"], ["Equity", I.pie, "#F472B6", "1 demat"]].map(function (a) {
        return '<div class="ar"><span class="ai" style="--c:' + a[2] + '">' + a[1] + '</span><span class="l"><b>' + a[0] + "</b><small>" + a[3] + '</small></span><span class="v">₹ 50,000<small>25%</small></span></div>';
      }).join("") + "</div></div>" + nav("home");
  };
  S.accounts = function () {
    return bar("Accounts") + '<div class="cx-scroll">' +
      '<div class="cx-sum"><span><small>Linked</small><b>04</b></span><span><small>Banks</small><b>02</b></span><span><small>Last refresh</small><b>21/03</b></span></div>' +
      '<div class="cx-seg" style="margin-top:14px"><span class="on">Linked · 04</span><span data-go="empty">Delinked</span></div>' +
      '<div class="cx-chips" style="margin-top:14px"><span class="on">Banks</span><span>Mutual funds</span><span>Insurance</span><span>Deposits</span></div>' +
      '<div class="cx-card cx-acc" data-go="details"><div class="top">' + bank("HDFC") + '<span class="l"><b>HDFC Bank</b><small>Current · •••• 0329</small></span><span class="cx-pill active">Linked</span></div>' +
      '<div class="bal"><span><span class="cx-k">Available balance</span><b>₹ 14,00,000.00</b></span><span style="text-align:right"><span class="cx-k">Linked on</span><span class="cx-v" style="display:block">03/01/22</span></span></div>' +
      '<div class="ref"><span>Refreshed 21/03/22, 23:00</span><span>' + I.refresh + "Refresh</span></div></div>" +
      '<div class="cx-card cx-acc"><div class="top">' + bank("SBI") + '<span class="l"><b>State Bank of India</b><small>Savings · •••• 4212</small></span><span class="cx-pill active">Linked</span></div>' +
      '<div class="cx-lock"><span>Balance hidden until you approve sharing</span><b data-go="selfConsent">Approve</b></div></div>' +
      "</div>" + nav("accounts");
  };
  S.details = function () {
    var tx = [["Wallet top-up", "22/03/22, 22:10", "− ₹ 1,000.00", "down"], ["Refund received", "22/03/22, 22:10", "+ ₹ 1,000.00", "up"], ["Card payment", "21/03/22, 18:42", "− ₹ 1,260.00", "down"], ["Salary credit", "20/03/22, 09:15", "+ ₹ 4,500.00", "up"]];
    return bar("HDFC Bank", { back: "accounts" }) + '<div class="cx-scroll">' +
      '<div class="cx-hcard" style="padding:16px 18px"><div class="top"><span>Current · •••• 0329</span><span class="vua">Linked 03/01/22</span></div><p class="amt" style="font-size:28px">₹ 14,00,000<small>.00</small></p><div class="ft"><span>Refreshed 21/03/22, 23:00</span><span class="rf">' + I.refresh + "Refresh</span></div></div>" +
      '<div style="display:flex;gap:10px;margin-top:12px"><span class="cx-btn sm ghost" data-go="timeline">' + I.clock.replace("<svg", '<svg style="width:16px;height:16px"') + 'Timeline</span><span class="cx-btn sm ghost" style="background:var(--err-soft);color:var(--err)!important">' + I.link.replace("<svg", '<svg style="width:16px;height:16px"') + "Delink</span></div>" +
      '<p class="cx-h">Recent transactions</p><div class="cx-card" style="padding:2px 0">' + tx.map(function (t, i) {
        var up = t[3] === "up";
        return '<div class="cx-row"' + (i ? ' style="border-top:1px solid var(--line)"' : "") + '><span class="cx-ic" style="width:36px;height:36px;border-radius:11px;' + (up ? "background:var(--ok-soft);color:var(--ok)" : "") + '">' + I[t[3]] + '</span><span class="l"><b style="font-size:13.5px">' + t[0] + "</b><small>" + t[1] + '</small></span><span class="amt" style="color:' + (up ? "var(--ok)" : "var(--k)") + '">' + t[2] + "</span></div>";
      }).join("") + "</div></div>" + nav("accounts");
  };
  S.selectBank = function () {
    var pop = [["HDFC", "HDFC"], ["ICICI", "ICICI"], ["SBI", "SBI"], ["AXIS", "Axis"], ["BOB", "BOB"], ["KOTAK", "Kotak"], ["PNB", "PNB"], ["CANARA", "Canara"]];
    return bar("Link a bank", { back: "home" }) + '<div class="cx-scroll">' +
      '<div class="cx-step"><i class="on"></i><i></i><i></i></div>' +
      '<div class="cx-search">' + I.search + "Search 100+ banks and institutions</div>" +
      '<p class="cx-h">Popular</p><div class="cx-card cx-banks">' +
      pop.map(function (k) { return '<span data-go="selectAccounts">' + bank(k[0], "lg") + k[1] + "</span>"; }).join("") + "</div>" +
      '<p class="cx-h">All institutions</p><ul class="cx-card cx-list">' + [["AU", "AU Small Finance Bank"], ["BAJAJ", "Bajaj Finserv"], ["FED", "Federal Bank"]].map(function (b) { return "<li>" + bank(b[0], "sm") + "<span>" + b[1] + "</span>" + I.chev + "</li>"; }).join("") +
      "</ul></div>";
  };
  S.selectAccounts = function () {
    return bar("Select accounts", { back: "selectBank" }) + '<div class="cx-scroll">' +
      '<div class="cx-step"><i class="on"></i><i class="on"></i><i></i></div>' +
      '<p style="font-size:13.5px;color:var(--g1);line-height:1.5">We found these accounts with your mobile number. Choose the ones to link.</p>' +
      '<div class="cx-card cx-grp"><div class="t">' + bank("HDFC") + '<span><b>HDFC Bank</b><small>2 accounts found</small></span></div>' +
      '<div class="r"><span class="l">Savings<small>•••• 4212</small></span><span class="cx-chk on">' + I.check + "</span></div>" +
      '<div class="r"><span class="l">Current<small>•••• 7654</small></span><span class="cx-chk on">' + I.check + "</span></div></div>" +
      '<div class="cx-card cx-grp"><div class="t">' + bank("SBI") + '<span><b>State Bank of India</b><small>2 accounts found</small></span></div>' +
      '<div class="r"><span class="l">Savings<small>•••• 4212</small></span><span class="cx-chk on">' + I.check + "</span></div>" +
      '<div class="r"><span class="l">Current<small>•••• 7654</small></span><span class="cx-chk"></span></div></div>' +
      '<p style="margin-top:14px;font-size:12.5px;color:var(--g2);text-align:center">Missing an account? <span class="cx-link">Search manually</span></p>' +
      '<div style="margin-top:16px"><span class="cx-btn" data-go="accounts" data-toast="3 accounts linked successfully">Link 3 accounts</span></div>' +
      "</div>";
  };
  S.selfConsent = function () {
    return bar("Consent request", { back: "home" }) + '<div class="cx-scroll">' +
      '<div class="cx-req" style="background:var(--card);border-color:var(--line)">' + bank("LOMB", "lg") + '<span class="l"><b>ICICI Lombard</b><small>wants to view your financial data</small></span></div>' +
      '<div class="cx-seg" style="margin-top:14px"><span class="on">Default</span><span>Custom</span></div>' +
      '<dl class="cx-card cx-kvt" style="margin-top:12px">' + kv([["Purpose", "Wealth management"], ["Duration", "1 year · till 23/03/23"], ["Frequency", "Daily"], ["Data range", "Last 4 months"], ["Data life", "15 days"]]) + "</dl>" +
      '<p class="cx-h" style="font-size:14px">Share from</p>' +
      '<div class="cx-card cx-grp" style="margin-top:0"><div class="r" style="border-top:0">' + bank("HDFC", "sm") + '<span class="l">HDFC Savings<small>•••• 4212</small></span><span class="cx-chk on">' + I.check + "</span></div>" +
      '<div class="r">' + bank("HDFC", "sm") + '<span class="l">HDFC Current<small>•••• 7654</small></span><span class="cx-chk on">' + I.check + "</span></div></div>" +
      "</div>" +
      '<div style="position:absolute;left:18px;right:18px;bottom:28px;display:flex;gap:10px"><span class="cx-btn ghost" style="flex:0 0 100px">Deny</span><span class="cx-btn" data-act="Approve" role="button" tabindex="0">Approve</span></div>';
  };

  var STATE = { Pending: "pending", Active: "active", Paused: "paused", Inactive: "inactive" };
  var conCard = function (st, opt) {
    opt = opt || {};
    var who = opt.who || ["ICICI Lombard", "Wealth management", "LOMB"];
    var acts = {
      Pending: '<span class="neg" data-act="Deny" role="button" tabindex="0">Deny</span><span class="pri" data-act="Approve" role="button" tabindex="0">' + I.check + "Approve</span>",
      Active: '<span data-act="Pause" role="button" tabindex="0">' + I.pause + 'Pause</span><span class="neg" data-act="Revoke" role="button" tabindex="0">' + I.x + 'Revoke</span><span class="txt" data-go="timeline" data-act="Timeline" role="button" tabindex="0">' + I.clock + "</span>",
      Paused: '<span class="pri" data-act="Resume" role="button" tabindex="0">' + I.play + 'Resume</span><span class="neg" data-act="Revoke" role="button" tabindex="0">' + I.x + 'Revoke</span><span class="txt" data-go="timeline" data-act="Timeline" role="button" tabindex="0">' + I.clock + "</span>",
      Inactive: '<span class="txt" style="flex:1" data-go="timeline" data-act="Timeline" role="button" tabindex="0">' + I.clock + "View timeline</span>"
    }[st];
    return '<div class="cx-card cx-con"><div class="hd">' + bank(who[2]) + '<span class="who"><b>' + who[0] + "</b><small>" + who[1] + '</small></span><span class="cx-pill ' + STATE[st] + '">' + st + "</span></div>" +
      '<div class="cx-meta"><div><span class="cx-k">Frequency</span><span class="cx-v">' + (opt.freq || "Daily") + '</span></div><div><span class="cx-k">' + (st === "Inactive" ? "Closed" : "Expires") + '</span><span class="cx-v">' + (st === "Inactive" ? "02/04/22" : "23/03/23") + '</span></div><div><span class="cx-k">Accounts</span><span class="cx-v">' + (opt.n || "2 linked") + "</span></div></div>" +
      '<div class="acts">' + acts + "</div></div>";
  };
  S.consents = function (tab) {
    tab = tab || "Active";
    var list = {
      Pending: conCard("Pending") + conCard("Pending", { who: ["HDFC Bank", "Loan underwriting", "HDFC"], freq: "Once", n: "1 linked" }),
      Paused: conCard("Paused", { who: ["HDFC Bank", "Wealth management", "HDFC"] }),
      Active: conCard("Active") + conCard("Active", { who: ["HDFC Bank", "Wealth management", "HDFC"], n: "1 linked" }),
      Inactive: conCard("Inactive", { who: ["SBI Mutual Fund", "Portfolio review", "SBI"], n: "1 linked" })
    }[tab];
    return bar("Consents") + '<div class="cx-scroll">' +
      '<div class="cx-sum"><span><small>Pending</small><b class="o">02</b></span><span><small>Active</small><b class="g">02</b></span><span><small>Paused</small><b>01</b></span></div>' +
      '<div class="cx-seg" style="margin-top:14px">' + ["Pending", "Active", "Paused", "Inactive"].map(function (t) { return '<span data-tab="' + t + '" class="' + (t === tab ? "on" : "") + '">' + t + "</span>"; }).join("") + "</div>" +
      list + "</div>" + nav("consents");
  };
  var tlItem = function (icon, c, cs, t, s, w) { return '<li><span class="dot" style="--c:' + c + ";--c-soft:" + cs + '">' + icon + '</span><span class="bx"><b>' + t + "</b><small>" + s + '</small><span class="when">' + w + "</span></span></li>"; };
  S.timeline = function () {
    return bar("Timeline", { back: "consents" }) + '<div class="cx-scroll">' +
      '<div class="cx-card cx-con" style="margin-top:0"><div class="hd">' + bank("LOMB") + '<span class="who"><b>ICICI Lombard</b><small>Wealth management</small></span><span class="cx-pill paused">Paused</span></div></div>' +
      '<ol class="cx-tl">' +
      tlItem(I.pause, "#4F46E5", "#EEF0FF", "You paused this consent", "PIN verified · sharing is held", "02/04/22, 10:20") +
      tlItem(I.doc, "#D97706", "#FEF3C7", "Data shared", "Last 4 months · HDFC Savings", "24/03/22, 06:00") +
      tlItem(I.check, "#047857", "#D1FAE5", "Consent approved", "PIN verified · 2 accounts", "23/03/22, 23:15") +
      tlItem(I.link, "#312E81", "#EEF0FF", "Account linked", "HDFC Current · •••• 0329", "23/03/22, 23:12") +
      "</ol></div>" + nav("consents");
  };
  S.profile = function () {
    return bar("Profile") + '<div class="cx-scroll">' +
      '<div class="cx-card cx-prof"><img src="./assets/crif/alex.jpg?v=3" alt=""><span><b>Ray Charles</b><small>95XXXXXX14@crifconnect</small></span></div>' +
      '<ul class="cx-card cx-plist">' +
      [["Mobile numbers", "2", I.phone], ["Email", "charlie@gmail.com", I.file], ["Language", "English", I.globe], ["Consent report", "", I.doc]].map(function (r) { return '<li><span class="cx-ic">' + r[2] + "</span><span>" + r[0] + "</span><small>" + r[1] + "</small>" + I.chev + "</li>"; }).join("") + "</ul>" +
      '<ul class="cx-card cx-plist"><li><span class="cx-ic">' + I.pause + "</span><span>Pause profile</span>" + I.chev + '</li><li class="neg"><span class="cx-ic">' + I.trash + "</span><span>Delete profile</span>" + I.chev + "</li></ul>" +
      "</div>" + nav("profile");
  };
  S.empty = function () {
    return bar("Accounts") + '<div class="cx-scroll">' +
      '<div class="cx-seg"><span data-go="accounts">Linked · 04</span><span class="on">Delinked</span></div>' +
      '<div class="cx-empty"><svg viewBox="0 0 160 120" width="170" height="128" aria-hidden="true"><circle cx="80" cy="62" r="54" fill="#EEF0FF"/><rect x="44" y="42" width="72" height="50" rx="12" fill="#fff" stroke="#E7EDF5" stroke-width="2"/><path d="M58 60h30M58 72h20" stroke="#C7D2FE" stroke-width="5" stroke-linecap="round"/><circle cx="112" cy="40" r="15" fill="#C6F135"/><path d="M106 40h12M112 34v12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>' +
      '<b>No delinked accounts</b><p>Accounts you delink show up here, so you can relink them in one tap.</p><span class="cx-btn" data-go="selectBank" style="width:200px;margin-top:8px">Link an account</span></div>' +
      "</div>" + nav("accounts");
  };
  S.login = function (n) {
    n = n || 0;
    var box = ""; for (var i = 0; i < 6; i++) box += '<i class="' + (i < n ? "on" : i === n ? "cur" : "") + '"></i>';
    return '<div class="cx-scroll" style="padding:26px 22px 0">' +
      '<div class="cx-logo"><i>CC</i><b>CRIF <span>Connect</span></b></div>' +
      '<p style="margin-top:34px;font-size:28px;font-weight:700;letter-spacing:-.03em;line-height:1.15">Welcome back</p>' +
      '<p style="margin-top:8px;font-size:14px;color:var(--g2)">Log in with your mobile number and PIN.</p>' +
      '<span class="cx-flabel">Mobile number</span><div class="cx-field">+91 95XXXXXX14' + I.phone + "</div>" +
      '<span class="cx-flabel">6-digit PIN</span><div class="cx-pinboxes">' + box + "</div>" +
      '<p style="margin-top:14px;font-size:13px" class="cx-link">Forgot PIN?</p>' +
      '<div style="margin-top:28px"><span class="cx-btn" data-act="login" role="button" tabindex="0">Log in</span></div>' +
      '<p style="margin-top:16px;font-size:13px;color:var(--g2);text-align:center">New here? <span class="cx-link">Create an account</span></p></div>';
  };

  var OB = [
    ["Manage <em>consents</em> easily", "Seamlessly manage and share your financial information digitally."],
    ["Built on <em>trust</em>", "We are an RBI regulated entity. You can link and keep track of your financial assets at a single place."],
    ["Your data is <em>secure</em> with us", "We don't save your data and the data shared via CRIF Connect is completely encrypted."],
    ["Benefits with <em>CRIF Connect</em>", "We empower you with control over your personal financial data."]
  ];
  var mini = function (k, t, s, st) { return '<div class="ob-c">' + bank(k, "sm") + '<span class="l"><b>' + t + "</b><small>" + s + '</small></span><span class="cx-pill ' + st.toLowerCase() + '">' + st + "</span></div>"; };
  var obArt = function (i) {
    if (i === 0) return '<div class="ob-stack">' +
      '<div class="ob-c back2">' + bank("SBI", "sm") + '<span class="l"><b>SBI Mutual Fund</b><small>Portfolio review</small></span></div>' +
      '<div class="ob-c back1">' + bank("HDFC", "sm") + '<span class="l"><b>HDFC Bank</b><small>Wealth management</small></span></div>' +
      '<div class="ob-c front"><div class="r1">' + bank("LOMB") + '<span class="l"><b>ICICI Lombard</b><small>Wealth management</small></span><span class="cx-pill active">Active</span></div>' +
      '<div class="r2"><span>Sharing</span><span class="sw on"><i></i></span></div>' +
      '<div class="r3"><span><small>Frequency</small>Daily</span><span><small>Expires</small>23/03/23</span><span><small>Accounts</small>2</span></div></div></div>' +
      '<div class="ob-tags"><span><i class="g"></i>Share</span><span><i class="b"></i>Pause</span><span><i class="r"></i>Revoke</span></div>';
    if (i === 1) return '<div class="ob-orb-wrap"><span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span>' +
      '<span class="ob-orb">' + I.shield + "</span>" +
      '<span class="ob-chip c1">' + I.check + "RBI licensed</span>" +
      '<span class="ob-chip c2">' + I.lock + "ISO 27001</span>" +
      '<span class="ob-chip c3">' + I.user + "You decide</span></div>";
    if (i === 2) return '<div class="ob-flow2"><span class="node">' + bank("HDFC", "lg") + '<small>Your bank</small></span>' +
      '<span class="wire"><i></i><i></i><i></i></span>' +
      '<span class="node mid"><span class="ob-orb sm">' + I.lock + "</span><small>Encrypted</small></span>" +
      '<span class="wire"><i></i><i></i><i></i></span>' +
      '<span class="node"><span class="cx-ic you">' + I.user + "</span><small>You</small></span></div>" +
      '<div class="ob-c front sec"><div class="r1"><span class="cx-ic">' + I.shield + '</span><span class="l"><b>End-to-end encrypted</b><small>CRIF Connect never stores your data</small></span></div>' +
      '<div class="hash"><span>a3f9</span><span>7c21</span><span>e08b</span><span>41d6</span><span>9f0a</span><span>c7e3</span></div></div>';
    return '<div class="ob-stack ben"><div class="ob-c back1"></div>' +
      '<div class="ob-c front nw"><div class="top"><span>Total net worth</span><span class="cx-pill active">4 accounts</span></div><p class="amt">₹ 13,423<small>.00</small></p>' +
      '<div class="alloc"><i style="--w:25%;--c:#818CF8"></i><i style="--w:25%;--c:#C6F135"></i><i style="--w:25%;--c:#10B981"></i><i style="--w:25%;--c:#F472B6"></i></div>' +
      '<div class="leg"><span><i style="--c:#818CF8"></i>Deposits</span><span><i style="--c:#C6F135"></i>Funds</span><span><i style="--c:#10B981"></i>Insurance</span><span><i style="--c:#F472B6"></i>Equity</span></div></div></div>';
  };
  S.onboarding = function (i) {
    i = i || 0;
    var o = OB[i];
    return '<div class="cx-ob s' + i + '"><span class="ob-glow g1"></span><span class="ob-glow g2"></span>' +
      '<div class="ob-top"><div class="ob-prog">' + OB.map(function (_, k) { return '<i class="' + (k < i ? "done" : k === i ? "on" : "") + '"></i>'; }).join("") + '</div><span class="ob-skip" data-go="login" role="button" tabindex="0">Skip</span></div>' +
      '<div class="ob-art">' + obArt(i) + "</div>" +
      '<div class="ob-copy"><p class="ob-k">0' + (i + 1) + " / 04</p><h4>" + o[0] + "</h4><p>" + o[1] + "</p></div>" +
      '<div class="ob-cta"><span class="next" data-act="next" role="button" tabindex="0">' + (i === OB.length - 1 ? "Get started" : "Continue") + '<span class="arr">' + L('<path d="M5 12h14M13 6l6 6-6 6"/>') + '</span></span><span class="ob-alt" data-go="login" role="button" tabindex="0">I already have an account</span></div></div>';
  };

  var device = function (inner, cls) {
    return '<div class="cx-dev-in"><div class="cx-scr ' + (cls || "") + '">' + SB + '<div class="cx-body">' + inner + "</div>" +
      '<div class="cx-veil"></div><div class="cx-sheet" role="dialog" aria-label="Enter PIN"></div><div class="cx-toast" role="status" aria-live="polite"></div><span class="cx-home-ind"></span></div></div>';
  };

  /* ---------- toast + PIN sheet helpers ---------- */
  function toast(scr, msg, kind) {
    var t = scr.querySelector(".cx-toast");
    t.className = "cx-toast " + (kind || "");
    t.innerHTML = '<span class="cx-ok-ic ' + (kind || "") + '">' + (kind === "err" ? I.x : kind === "act" ? I.pause : I.check) + "</span>" + msg;
    void t.offsetWidth; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function pinSheet(scr, title, sub, done) {
    var sh = scr.querySelector(".cx-sheet"), n = 0;
    var dots = function () { var h = ""; for (var i = 0; i < 6; i++) h += '<i class="' + (i < n ? "on" : i === n ? "cur" : "") + '"></i>'; return h; };
    sh.innerHTML = '<div class="grab"></div><span class="sic">' + I.lock + '</span><h4>' + title + '</h4><p class="sub">' + sub + '</p><div class="cx-pinboxes">' + dots() + '</div>' +
      '<div class="cx-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(function (k) { return k === "" ? '<button type="button" class="e" tabindex="-1" aria-hidden="true"></button>' : '<button type="button" data-k="' + k + '" aria-label="' + (k === "⌫" ? "Delete" : k) + '">' + k + "</button>"; }).join("") + "</div>" +
      '<div style="margin-top:14px"><button type="button" class="cx-btn off" data-verify>Confirm</button></div>';
    scr.classList.add("sheet-on");
    var pd = sh.querySelector(".cx-pinboxes"), vb = sh.querySelector("[data-verify]");
    var upd = function () { pd.innerHTML = dots(); vb.classList.toggle("off", n < 6); };
    sh.onclick = function (e) {
      var k = e.target.closest("[data-k]");
      if (k) { var v = k.getAttribute("data-k"); n = v === "⌫" ? Math.max(0, n - 1) : Math.min(6, n + 1); upd(); return; }
      if (e.target.closest("[data-verify]")) {
        if (n < 6) { n = 6; upd(); setTimeout(fin, reduce ? 0 : 260); } else fin();
      }
    };
    function fin() { scr.classList.remove("sheet-on"); if (sh.contains(d.activeElement)) d.activeElement.blur(); scr.scrollTop = 0; setTimeout(done, reduce ? 0 : 200); }
    scr.querySelector(".cx-veil").onclick = function () { scr.classList.remove("sheet-on"); if (sh.contains(d.activeElement)) d.activeElement.blur(); scr.scrollTop = 0; };
    setTimeout(function () { var b = sh.querySelector("[data-k]"); b && b.focus({ preventScroll: true }); }, 60);
  }
  function keyAct(root) {
    root.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); }
    });
  }

  /* ---------- live app: every phone on the page is clickable ---------- */
  var ALIAS = { selectAccounts: "selectBank", details: "accounts", empty: "accounts" };
  function mountApp(dev, start, btns) {
    btns = btns || [];
    dev.classList.add("cx-dev");
    var state = { v: start, ob: 0, pin: 0, tab: "Active" };
    dev.innerHTML = device("", "cx-live");
    var scr = dev.querySelector(".cx-scr"), body = dev.querySelector(".cx-body");
    keyAct(scr);
    function render(v, opt) {
      opt = opt || {};
      state.v = v;
      var html = v === "onboarding" ? S.onboarding(state.ob) : v === "login" ? S.login(state.pin) : v === "consents" ? S.consents(state.tab) : S[v]();
      scr.classList.toggle("on-navy", v === "onboarding");
      body.innerHTML = '<div class="cx-view">' + html + "</div>";
      if (btns.length) {
        var mark = btns.some(function (b) { return b.getAttribute("data-view") === v; }) ? v : ALIAS[v];
        btns.forEach(function (b) { b.setAttribute("aria-current", String(b.getAttribute("data-view") === mark)); });
      }
      if (opt.toast) toast(scr, opt.toast, opt.kind);
      if (!reduce) countUp(body);
    }
    scr.addEventListener("click", function (e) {
      var a = e.target.closest("[data-act]"), g = e.target.closest("[data-go]"), t = e.target.closest("[data-tab]");
      if (e.target.closest(".cx-sheet")) return;
      if (t) { state.tab = t.getAttribute("data-tab"); render("consents"); return; }
      if (a) {
        var act = a.getAttribute("data-act");
        if (act === "next") { if (state.ob < OB.length - 1) { state.ob++; render("onboarding"); } else render("login"); return; }
        if (act === "login") {
          pinSheet(scr, "Enter your PIN", "To log in to CRIF Connect", function () { state.pin = 6; render("home", { toast: "Logged in securely" }); });
          return;
        }
        if (act === "Timeline") { render("timeline"); return; }
        var to = { Approve: "Active", Pause: "Paused", Resume: "Active", Revoke: "Inactive", Deny: "Inactive" }[act];
        if (to) {
          pinSheet(scr, "Confirm with PIN", "To " + act.toLowerCase() + " this consent", function () {
            state.tab = to;
            render("consents", { toast: "Consent " + { Approve: "approved", Pause: "paused", Resume: "resumed", Revoke: "revoked", Deny: "denied" }[act] + " successfully", kind: act === "Revoke" || act === "Deny" ? "err" : act === "Pause" ? "act" : "" });
          });
          return;
        }
      }
      if (g) {
        var to2 = g.getAttribute("data-go");
        if (to2 === "onboarding") state.ob = 0;
        render(to2, { toast: g.getAttribute("data-toast") });
      }
    });
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-view");
        if (v === "onboarding") state.ob = 0;
        if (v === "login") state.pin = 0;
        render(v);
      });
    });
    render(start);
    if (TOURS[start] && !reduce) tour(dev, scr, TOURS[start], function () { state.ob = 0; state.tab = "Active"; render(start); });
  }

  /* balance count-up */
  function countUp(root) {
    root.querySelectorAll("[data-count]").forEach(function (el) {
      var to = +el.getAttribute("data-count"), t0 = performance.now(), dur = 900;
      var small = el.querySelector("small"), tail = small ? small.outerHTML : "";
      (function f(t) {
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.innerHTML = "₹ " + Math.round(to * e).toLocaleString("en-IN") + tail;
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    });
  }

  /* self-running demo: a touch dot taps through a short path, then hands over on the first real tap */
  var TOURS = {
    home: [".cx-qa [data-go=consents]", "[data-tab=Paused]", "[data-tab=Pending]", "reset"],
    accounts: [".cx-acc[data-go=details]", ".cx-bar [data-go=accounts]", "[data-go=empty]", "reset"],
    selectBank: [".cx-banks [data-go]", "[data-toast]", "reset"],
    selfConsent: ["[data-act=Approve]", "pin", "reset"],
    consents: ["[data-tab=Paused]", "[data-tab=Inactive]", "[data-tab=Pending]", "reset"],
    timeline: [".cx-bar [data-go=consents]", "[data-tab=Paused]", "reset"]
  };
  function tour(dev, scr, steps, reset) {
    var i = 0, timer = 0, live = false, done = false, hover = false;
    function tap(el) {
      var r = scr.getBoundingClientRect(), z = r.width / 360, e = el.getBoundingClientRect();
      var dot = d.createElement("span"); dot.className = "cx-tap";
      dot.style.left = ((e.left + e.width / 2 - r.left) / z) + "px"; dot.style.top = ((e.top + e.height / 2 - r.top) / z) + "px";
      scr.appendChild(dot); setTimeout(function () { dot.remove(); }, 750);
      setTimeout(function () { el.click(); }, 260);
    }
    function step() {
      if (done || !live || hover) return;
      var s = steps[i % steps.length]; i++;
      if (s === "reset") reset();
      else if (s === "pin") { var v = scr.querySelector("[data-verify]"); if (v) tap(v); }
      else { var el = scr.querySelector(s); if (el) tap(el); }
      timer = setTimeout(step, 2600);
    }
    function stop() { done = true; clearTimeout(timer); dev.classList.remove("touring"); }
    scr.addEventListener("pointerdown", function (e) { if (e.isTrusted) stop(); }, true);
    scr.addEventListener("keydown", stop, true);
    dev.addEventListener("pointerenter", function () { hover = true; clearTimeout(timer); });
    dev.addEventListener("pointerleave", function () { hover = false; if (!done && live) timer = setTimeout(step, 1600); });
    if (!("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (en) {
      live = en[0].isIntersecting;
      clearTimeout(timer);
      if (live && !done) { dev.classList.add("touring"); timer = setTimeout(step, 1800); }
    }, { threshold: 0.55 }).observe(dev);
  }

  d.querySelectorAll("[data-cx]").forEach(function (el) { mountApp(el, el.getAttribute("data-cx")); });
  var proto = d.querySelector("[data-cx-proto]");
  if (proto) mountApp(proto.querySelector(".cx-proto-dev"), "onboarding", [].slice.call(proto.querySelectorAll("[data-view]")));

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
    var T = { Pending: { Approve: "Active", Deny: "Inactive" }, Active: { Pause: "Paused", Revoke: "Inactive" }, Paused: { Resume: "Active", Revoke: "Inactive" }, Inactive: {} };
    var past = { Approve: "approved", Pause: "paused", Resume: "resumed", Revoke: "revoked", Deny: "denied" };
    var cur, clock;
    var stamp = function () { clock += 37; var h = 9 + Math.floor(clock / 60), m = clock % 60; return "23/03 " + (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; };
    function paint(fresh) {
      var html = bar("Consents") + '<div class="cx-scroll"><div class="cx-seg">' + ["Pending", "Active", "Paused", "Inactive"].map(function (t) { return '<span class="' + (t === cur ? "on" : "") + '">' + t + "</span>"; }).join("") + "</div>" +
        conCard(cur) +
        '<p class="cx-h" style="font-size:14px">Consent details</p><dl class="cx-card cx-kvt">' + kv([["Purpose", "Wealth management"], ["Account", "HDFC · •••• 0329"], ["Data range", "Last 4 months"], ["Data life", "15 days"]]) + "</dl>" +
        '<p style="margin-top:14px;font-size:12px;color:var(--g2);text-align:center;line-height:1.5">' +
        (cur === "Inactive" ? "This consent is closed. Only its timeline stays available." : "Only the actions this state allows are shown.") + "</p></div>" + nav("consents");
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
      pinSheet(lscr, "Confirm with PIN", "To " + act.toLowerCase() + " this consent", function () {
        cur = to;
        add("Consent " + past[act], "State is now " + to + " · PIN verified");
        paint(true);
        toast(lscr, "Consent " + past[act] + " successfully", act === "Revoke" || act === "Deny" ? "err" : act === "Pause" ? "act" : "");
      });
    });
    lab.querySelector("[data-reset]").addEventListener("click", reset);
    reset();
  }
})();

/* section reveal + number count-up */
(function () {
  var d = document, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var groups = [".ctx-viz", ".ctx-cons li", ".sol > li", ".ds-bento .row", ".kpis", ".msr > div", ".lane"];
  var els = [];
  groups.forEach(function (g) { d.querySelectorAll(g).forEach(function (el, i) { el.classList.add("rv"); el.style.setProperty("--d", i % 4); els.push(el); }); });
  function count(el) {
    if (reduce || el._done) return; el._done = true;
    var em = el.querySelector("em"), tail = em ? em.outerHTML : "", txt = el.childNodes[0] && el.childNodes[0].nodeValue;
    if (!txt) return; var m = txt.match(/^([<≈]?)([\d.]+)$/); if (!m) return;
    var to = parseFloat(m[2]), dec = (m[2].split(".")[1] || "").length, t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - p, 3);
      el.innerHTML = m[1] + (to * e).toFixed(dec) + tail; if (p < 1) requestAnimationFrame(f); })(t0);
  }
  if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add("in"); io.unobserve(e.target);
      e.target.querySelectorAll(".kpi > b, .ds-num b").forEach(count); });
  }, { threshold: .2 });
  els.forEach(function (el) { io.observe(el); });
})();

/* hero background follows the pointer */
(function () {
  var c = document.querySelector(".cover");
  if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
  var raf = 0, x = 0, y = 0;
  c.addEventListener("pointerenter", function () { c.classList.add("hov"); });
  c.addEventListener("pointerleave", function () { c.classList.remove("hov"); c.style.setProperty("--ax", "0px"); c.style.setProperty("--ay", "0px"); });
  c.addEventListener("pointermove", function (e) {
    var r = c.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
      c.style.setProperty("--ax", ((x / r.width - .5) * 40).toFixed(1) + "px"); c.style.setProperty("--ay", ((y / r.height - .5) * 30).toFixed(1) + "px");
    });
  });
})();
