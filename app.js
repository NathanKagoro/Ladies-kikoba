/* Ladies Kikoba: contributions, loans, Jamii and month-end reports.
   Data lives in this browser and, when the Neon database is configured, in the group's private database. */
(function () {
  "use strict";

  if (location.hash === "#demo") { sessionStorage.setItem("kikoba.demo", "1"); localStorage.removeItem("kikoba.demo"); history.replaceState(null, "", location.pathname + "#/home"); }
  const DEMO = sessionStorage.getItem("kikoba.demo") === "1";
  const KEY = DEMO ? "kikoba.demo" : "kikoba.v2";
  const UNLOCK_KEY = "kikoba.unlocked";

  /* ================= Icons ================= */
  const P = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4.4 2 5 4.9"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.4-2.9-5.5-3"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>',
    alert: '<path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 10v4.5M12 17.2v.3"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    dl: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    ul: '<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8.5 19L4 20Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.6 3.6 0 0 1-1.8-1.8l.8-1-1-2L9 9.5Z"/>',
    piggy: '<path d="M5 11a7 6 0 0 1 12.5-3.6L20 6.5V10l1 1.5v3l-2 .5-1.4 2.5V20h-3v-1.6a8 8 0 0 1-3.2 0V20h-3v-2.4A6 6 0 0 1 5 13.5"/><circle cx="15.5" cy="10.5" r=".6" fill="currentColor"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    out: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15Z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
    bank: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .7-7.9A6 6 0 0 0 6.2 9 4.5 4.5 0 0 0 7 18Z"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3.5" y="9" width="17" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    sheet: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 9h16M4 14.5h16M10 3.5v17"/>'
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

  /* ================= State ================= */
  function blank() {
    return {
      settings: {
        groupName: "", openingDate: "2026-12-31", openingBank: 0, openingJamii: 0,
        minShare: 200000, maxShare: 2000000, jamiiFee: 50000, missFine: 20000, latePct: 10, annualFee: 3000000,
        loanRate: 10, loanMax: 70000000, coverRatio: 3, loanMonths: 24,
        emergMax: 2000000, emergRate: 2, emergMonths: 3,
        payParent: 3000000, payInlaw: 2000000, payMember: 5000000, fyStart: 1, pin: ""
      },
      members: [], months: [], loans: [], repayments: [], fines: [], payouts: [], txns: [], events: [], eventPays: [], eventOwed: [], profits: []
    };
  }
  function normalise(d) {
    const b = blank();
    const n = Object.assign(b, d || {}, { settings: Object.assign(b.settings, (d && d.settings) || {}) });
    ["members", "months", "loans", "repayments", "fines", "payouts", "txns", "events", "eventPays", "eventOwed", "profits"].forEach((k) => { if (!Array.isArray(n[k])) n[k] = []; });
    for (const f of n.fines) if (f.paid && !f.payments && f.paidFull === undefined) f.paidFull = true;
    // Older copies dated loan repayments at the month end; date each one the day it was received instead
    const nn = (v) => Number(v) || 0;
    for (const mt of n.months) for (const mid in mt.entries) {
      const e = mt.entries[mid]; if (!e || !Array.isArray(e.pays) || !e.pays.length) continue;
      const loanOf = (r) => n.loans.find((l) => l.id === r.loanId) || {};
      const reps = n.repayments.filter((r) => r.monthId === mt.id && loanOf(r).memberId === mid);
      if (!reps.length || !reps.some((r) => r.date === mt.date) || !e.pays.some((p) => p.date && p.date !== mt.date)) continue;
      const nr = reps.find((r) => loanOf(r).type !== "emergency"), er = reps.find((r) => loanOf(r).type === "emergency");
      const sum = (f, k) => reps.filter(f).reduce((a, r) => a + r.amount, 0), ps = (k) => e.pays.reduce((a, p) => a + nn(p[k]), 0);
      if (Math.abs(sum((r) => loanOf(r).type !== "emergency") - ps("repay")) > 1 || Math.abs(sum((r) => loanOf(r).type === "emergency") - ps("erepay")) > 1) continue;
      n.repayments = n.repayments.filter((r) => !reps.includes(r));
      e.pays.forEach((p, i) => {
        if (nr && nn(p.repay) > 0) n.repayments.push({ id: nr.id + (i ? "-" + i : ""), loanId: nr.loanId, date: p.date || mt.date, amount: nn(p.repay), monthId: mt.id });
        if (er && nn(p.erepay) > 0) n.repayments.push({ id: er.id + (i ? "-" + i : ""), loanId: er.loanId, date: p.date || mt.date, amount: nn(p.erepay), monthId: mt.id });
      });
    }
    // Older copies kept "cost if she goes" on the trip; now every trip member is one entry with a going switch
    for (const ev of n.events) if (ev.quotes) {
      for (const [mid, a] of Object.entries(ev.quotes)) if (!n.eventOwed.some((o) => o.eventId === ev.id && o.memberId === mid)) n.eventOwed.push({ id: mid.slice(0, 6) + ev.id.slice(0, 6), eventId: ev.id, memberId: mid, amount: a, from: "", going: false });
      delete ev.quotes;
    }
    return n;
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (!raw && DEMO) return null; return normalise(JSON.parse(raw)); } catch (e) { return blank(); }
  }
  let S = load();
  function save(noPush) {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Storage full"); }
    if (!noPush) schedulePush();
  }

  /* ================= Helpers ================= */
  const iso = (d) => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
  const today = () => iso(new Date());
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (v) => { const n = parseFloat(String(v ?? "").replace(/,/g, "")); return isFinite(n) ? n : 0; };
  // Every amount shows two decimal places
  const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
  const fmt = (n) => r2(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (n) => "TSh " + fmt(n);
  const short = (n) => { const a = Math.abs(n); return a >= 1e6 ? (n / 1e6).toFixed(a >= 1e8 ? 0 : 1).replace(/\.0$/, "") + "M" : a >= 1e3 ? Math.round(n / 1e3) + "k" : fmt(n); };
  function fdate(s) { if (!s) return ""; try { return new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return s; } }
  function monthEnd(ym) { const [y, m] = ym.split("-").map(Number); return iso(new Date(y, m, 0)); }
  function monthLabel(ym) { const [y, m] = ym.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" }); }
  function monthShort(ym) { const [y, m] = ym.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short" }); }
  function nextMonth(ym) { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m, 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
  function addMonths(isoDate, n) { const d = new Date(isoDate + "T00:00:00"); d.setMonth(d.getMonth() + Number(n)); return iso(d); }
  function monthsBetween(a, b) { const x = new Date(a + "T00:00:00"), y = new Date(b + "T00:00:00"); return (y.getFullYear() - x.getFullYear()) * 12 + (y.getMonth() - x.getMonth()); }
  const initials = (n) => String(n || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const member = (id) => S.members.find((m) => m.id === id);
  const mname = (id) => (member(id) || {}).name || "?";
  const first = (n) => String(n || "").split(" ")[0];
  const titleCase = (s) => String(s || "").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  const byName = (a, b) => a.name.localeCompare(b.name);
  let toastTimer;
  function toast(msg) {
    const el = document.getElementById("toast"); if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }
  function pmt(principal, annualRate, months) {
    const r = annualRate / 1200; if (!r) return principal / months;
    return (principal * r) / (1 - Math.pow(1 + r, -months));
  }

  /* ================= Loan maths ================= */
  // Reducing balance: each payment first covers one month's interest on the balance, the rest reduces principal.
  // Emergency: flat interest on the amount, repaid in equal parts.
  function ledger(l, upto = "9999-12-31") {
    if (l.closed) return { balance: 0, owed: 0, interest: 0, paid: 0, rows: [] };
    const reps = S.repayments.filter((r) => r.loanId === l.id && r.date <= upto).sort((a, b) => a.date.localeCompare(b.date));
    const rows = []; let interest = 0, paid = 0;
    if (l.type === "emergency") {
      // Interest is paid first, then the rest goes to the amount borrowed
      const total = l.amount * (1 + l.rate / 100), intDue = l.amount * l.rate / 100;
      for (const r of reps) { const i = Math.min(r.amount, Math.max(0, intDue - interest)); interest += i; paid += r.amount; rows.push({ r, interest: i, principal: r.amount - i, balance: Math.max(0, total - paid) }); }
      const owed = Math.max(0, total - paid);
      return { balance: Math.max(0, l.amount - (paid - interest)), owed, interest, paid, rows };
    }
    let bal = l.amount;
    for (const r of reps) {
      let i = (bal * l.rate) / 1200; let p = r.amount - i;
      if (p < 0) { i = r.amount; p = 0; }
      if (p > bal) p = bal;
      bal -= p; interest += i; paid += r.amount;
      rows.push({ r, interest: i, principal: p, balance: bal });
    }
    if (bal < 1) bal = 0;
    return { balance: bal, owed: remainingPI(bal, l.rate, l.instalment), interest, paid, rows };
  }
  // Principal + interest still to pay if the instalment is kept up
  function remainingPI(bal, rate, inst) {
    let b = bal, total = 0, n = 0; const r = rate / 1200;
    if (b < 1) return 0;
    if (!inst || inst <= b * r) return b * (1 + r);
    while (b > 0.5 && n < 600) { const i = b * r; const pay = Math.min(inst, b + i); total += pay; b = b + i - pay; n++; }
    return total;
  }
  function loanStatus(l, upto = "9999-12-31") {
    if (l.closed) return "closed";
    const L = ledger(l, upto);
    if ((l.type === "emergency" ? L.owed : L.balance) < 1) return "cleared";
    const ref = upto === "9999-12-31" ? today() : upto;
    if (l.type === "emergency") return ref > addMonths(l.origDate || l.date, l.months) ? "overdue" : "active";
    // A month's instalment only counts as missed once that month is over (December is due by 31 December)
    const ended = ref === monthEnd(ref.slice(0, 7)) ? ref : monthEnd(prevMonth(ref.slice(0, 7)));
    // Behind = an instalment for a month that has ended is still unpaid today
    return loanShortfall(l, [ended, S.settings.openingDate].sort().pop(), ref) > l.instalment * 0.05 ? "behind" : "active";
  }
  // Instalments due but not paid by a date: anything overdue when tracking started,
  // plus one instalment for each recorded month since, less what has been paid.
  // First month an instalment is due: a loan taken on the 1st to the 10th pays that same month, otherwise from the next month
  function firstDueYm(l) {
    if (l.opening) return nextMonth(S.settings.openingDate.slice(0, 7));
    const d = l.date; return Number(d.slice(8, 10)) <= 10 ? d.slice(0, 7) : nextMonth(d.slice(0, 7));
  }
  // Instalments due for every month that has ended by `upto`, less what was paid by `paidBy` (defaults to the same date)
  function loanShortfall(l, upto, paidBy) {
    if (l.closed || l.type === "emergency") return 0;
    paidBy = paidBy || upto;
    const start = l.opening ? S.settings.openingDate : dayBefore(l.date);
    const lastEnded = upto === monthEnd(upto.slice(0, 7)) ? upto.slice(0, 7) : prevMonth(upto.slice(0, 7));
    const n = Math.max(0, monthsBetween(firstDueYm(l) + "-01", lastEnded + "-01") + 1);
    const due = num(l.arrears) + n * l.instalment;
    const paid = S.repayments.filter((r) => r.loanId === l.id && r.date > start && r.date <= paidBy).reduce((a, r) => a + r.amount, 0);
    const bal = ledger(l, paidBy).balance;
    return Math.max(0, Math.min(due - paid, bal * (1 + l.rate / 1200)));
  }
  const liveLoans = (mid, upto = "9999-12-31") => S.loans.filter((l) => l.memberId === mid && !l.closed && l.date <= upto && (l.type === "emergency" ? ledger(l, upto).owed : ledger(l, upto).balance) >= 1);
  const normalLoan = (mid) => liveLoans(mid).filter((l) => l.type !== "emergency").sort((a, b) => b.date.localeCompare(a.date))[0];
  const emergLoan = (mid) => liveLoans(mid).filter((l) => l.type === "emergency").sort((a, b) => a.date.localeCompare(b.date))[0];

  /* ================= Fines can be paid off bit by bit ================= */
  const finePays = (f) => f.payments || [];
  function finePaidBy(f, upto = "9999-12-31") {
    const all = finePays(f).reduce((a, p) => a + p.amount, 0), by = finePays(f).filter((p) => p.date <= upto).reduce((a, p) => a + p.amount, 0);
    // A fine marked paid in full covers whatever the part payments did not
    return Math.min(f.amount, by + (f.paid && (f.paidDate || f.date) <= upto ? Math.max(0, f.amount - all) : 0));
  }
  const fineLeft = (f, upto) => Math.max(0, f.amount - finePaidBy(f, upto));
  // paidFull = marked paid in full by hand; otherwise "paid" follows the part payments
  function settleFine(f) {
    if (f.paidFull) { f.paid = true; return; }
    const sum = finePays(f).reduce((a, p) => a + p.amount, 0);
    f.paid = f.amount >= 1 && sum >= f.amount - 0.5;
    if (f.paid) f.paidDate = finePays(f).slice(-1)[0].date; else delete f.paidDate;
  }
  // Pay an amount towards a member's fines, oldest first; returns what went where so it can be undone
  function payFines(mid, amount, date, monthId) {
    const out = []; let left = amount;
    for (const f of S.fines.filter((x) => x.memberId === mid && fineLeft(x) >= 1).sort((a, b) => a.date.localeCompare(b.date))) {
      if (left < 1) break;
      const a = Math.min(left, fineLeft(f)); left -= a;
      const p = { id: uid(), date, amount: Math.round(a * 100) / 100, monthId };
      (f.payments || (f.payments = [])).push(p); settleFine(f); out.push({ fid: f.id, pid: p.id });
    }
    return out;
  }
  function undoFinePays(list) {
    for (const x of list || []) { const f = S.fines.find((y) => y.id === x.fid); if (!f) continue; f.payments = finePays(f).filter((p) => p.id !== x.pid); settleFine(f); }
  }
  const unpaidFinesOf = (mid) => S.fines.filter((f) => f.memberId === mid).reduce((a, f) => a + fineLeft(f), 0);

  /* ================= Totals ================= */
  function memberTotals(mid, upto = "9999-12-31") {
    const m = member(mid) || { open: {} }; const o = m.open || {};
    let shares = num(o.shares), jamii = num(o.jamii), fines = num(o.fines), interest = num(o.interest), annual = num(o.annual);
    for (const mt of S.months) { if (mt.date > upto) continue; const e = mt.entries[mid]; if (e) { shares += num(e.shares); jamii += num(e.jamii); annual += num(e.annual); } }
    fines += S.fines.filter((f) => f.memberId === mid).reduce((a, f) => a + finePaidBy(f, upto), 0);
    let principal = 0, owed = 0;
    for (const l of S.loans.filter((x) => x.memberId === mid && !x.closed && x.date <= upto)) { const L = ledger(l, upto); interest += L.interest; principal += L.balance; owed += l.type === "emergency" ? L.owed : L.owed; }
    const unpaidFines = S.fines.filter((f) => f.memberId === mid && f.date <= upto).reduce((a, f) => a + fineLeft(f, upto), 0);
    return { annual, shares, jamii, fines, interest, principal, owed, unpaidFines, total: annual + shares + jamii + fines, cover: annual + shares };
  }
  function loanLimit(mid) {
    const t = memberTotals(mid);
    return Math.min(S.settings.loanMax, t.cover * S.settings.coverRatio);
  }
  function groupTotals(upto = "9999-12-31") {
    const s = S.settings; let bank = num(s.openingBank), jamii = num(s.openingJamii);
    let sharesIn = 0, jamiiIn = 0, annualIn = 0, repaid = 0, interestIn = 0, finesIn = 0, disbursed = 0, payouts = 0, bankInt = 0, bankChg = 0, expenses = 0;
    for (const mt of S.months) { if (mt.date > upto) continue; for (const id in mt.entries) { const e = mt.entries[id]; sharesIn += num(e.shares); jamiiIn += num(e.jamii); annualIn += num(e.annual); } }
    for (const r of S.repayments) if (r.date <= upto && !r.offsetBy) repaid += r.amount; // paid from a new loan: no cash moved
    for (const f of S.fines) finesIn += finePaidBy(f, upto);
    for (const l of S.loans) if (!l.closed && !l.opening && l.date <= upto) disbursed += l.amount - num(l.offset);
    let fromMain = 0;
    for (const p of S.payouts) if (p.date <= upto) { payouts += p.amount; jamii -= p.fromJamii; fromMain += p.fromMain; }
    for (const x of S.txns) {
      if (x.date > upto || x.opening) continue; // opening entries are already inside the opening balances
      if (x.type === "bankInterest") bankInt += x.amount; else if (x.type === "bankCharge") bankChg += x.amount; else { expenses += x.amount; if (x.fund === "jamii") jamii -= x.amount; }
    }
    let principalOut = 0, owedOut = 0, emergOut = 0;
    for (const l of S.loans) {
      if (l.closed || l.date > upto) continue;
      const L = ledger(l, upto); interestIn += L.interest;
      if (l.type === "emergency") { emergOut += L.balance; owedOut += L.owed; } else { principalOut += L.balance; owedOut += L.owed; }
    }
    jamii += jamiiIn;
    let eventIn = 0, profitPaid = 0;
    for (const p of S.eventPays) if (p.date <= upto && !p.opening) { eventIn += p.amount; const ev = S.events.find((e) => e.id === p.eventId); if (ev && ev.fund === "jamii") jamii += p.amount; }
    for (const pr of S.profits) if (pr.date <= upto) profitPaid += pr.lines.reduce((a, l) => a + l.paid, 0);
    bank += sharesIn + jamiiIn + annualIn + repaid + finesIn + bankInt - bankChg - expenses - disbursed - payouts + eventIn - profitPaid;
    const unpaidFines = S.fines.filter((f) => f.date <= upto).reduce((a, f) => a + fineLeft(f, upto), 0);
    let contributions = 0, interestAll = 0;
    for (const m of S.members) { const t = memberTotals(m.id, upto); contributions += t.total; interestAll += t.interest; }
    return { bank, jamii, main: bank - jamii, eventIn, profitPaid, sharesIn, jamiiIn, repaid, interestIn, finesIn, disbursed, payouts, fromMain, bankInt, bankChg, expenses, principalOut, emergOut, owedOut, unpaidFines, contributions, interestAll };
  }

  /* ================= Cloud (Neon) ================= */
  const CFG = window.KIKOBA_CONFIG || {};
  const sb = !DEMO && CFG.neonUrl && window.neon ? window.neon.createClient(CFG.neonUrl) : null;
  const CLOUD_KEY = DEMO ? "kikoba.cloud.demo" : "kikoba.cloud2";
  let C = (() => { try { return JSON.parse(localStorage.getItem(CLOUD_KEY)) || {}; } catch (e) { return {}; } })();
  const saveC = () => localStorage.setItem(CLOUD_KEY, JSON.stringify(C));
  let syncState = C.dirty ? "off" : "ok";
  function normPhone(p) { let d = String(p || "").replace(/\D/g, ""); if (d.startsWith("0")) d = "255" + d.slice(1); if (d.length === 9) d = "255" + d; return d; }
  const emailOf = (p) => normPhone(p) + "@kikoba.app";
  const prettyPhone = (p) => { const d = normPhone(p); return d.startsWith("255") ? "0" + d.slice(3) : d; };
  const isAdmin = () => sb && C.role === "admin" && C.groupId;
  // Members see everything but only treasurers change the books
  const isRO = () => !!sb && C.role === "member";
  const meMember = () => C.phone ? S.members.find((m) => normPhone(m.phone) === C.phone) : null;
  const RO_ACTS = new Set(["printReport", "excelGeneral", "excelSchedule", "excelYtd", "excelProfit", "changePw", "logout", "fineInfo", "monthMember", "editPay", "editRepay", "editOwed", "claimNew", "claimCancel", "exitDemo", "startDemo"]);
  function setSync(s) { syncState = s; const el = document.getElementById("sync"); if (el) el.outerHTML = syncPill(); }
  function syncPill() {
    if (!isAdmin()) return `<span class="sync" id="sync"><i></i>On this device</span>`;
    const c = syncState === "busy" ? "busy" : syncState === "off" ? "off" : "ok";
    return `<span class="sync ${c}" id="sync"><i></i>${c === "busy" ? "Saving" : c === "off" ? "Not saved online" : "Saved online"}</span>`;
  }
  async function signIn(phone, pw) { const { data, error } = await sb.auth.signInWithPassword({ email: emailOf(phone), password: pw }); if (error) throw error; return data.user; }
  async function signUpOrIn(phone, pw) {
    const { data, error } = await sb.auth.signUp({ email: emailOf(phone), password: pw });
    if (error) { if (/registered|exists/i.test(error.message)) return signIn(phone, pw); throw error; }
    if (!data.session) return signIn(phone, pw);
    return data.user;
  }
  function keepLocal(state) { const pin = S.settings.pin; const n = normalise(state); n.settings.pin = pin; return n; }
  // The last copy agreed with the server, so changes made on two devices at once can be combined instead of lost
  const BASE_KEY = "kikoba.base";
  const setBase = (st) => { try { localStorage.setItem(BASE_KEY, JSON.stringify(st)); } catch (e) {} };
  const getBase = () => { try { return JSON.parse(localStorage.getItem(BASE_KEY)); } catch (e) { return null; } };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const plain = (x) => x && typeof x === "object" && !Array.isArray(x);
  function merge3(base, mine, theirs) {
    if (same(mine, base)) return theirs;
    if (same(theirs, base) || theirs === undefined) return mine;
    if (plain(mine) && plain(theirs)) {
      const b = plain(base) ? base : {}, out = {};
      for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
        const inM = k in mine, inT = k in theirs, inB = k in b;
        if (inM && inT) out[k] = merge3(b[k], mine[k], theirs[k]);
        else if (inM) { if (!inB || !same(mine[k], b[k])) out[k] = mine[k]; } // they deleted it unless I changed it
        else if (inT) { if (!inB || !same(theirs[k], b[k])) out[k] = theirs[k]; }
      }
      return out;
    }
    const byId = (arr) => Array.isArray(arr) && arr.every((x) => plain(x) && x.id);
    if (byId(mine) && byId(theirs) && (base === undefined || byId(base) || (Array.isArray(base) && !base.length))) {
      const B = new Map((base || []).map((x) => [x.id, x])), M = new Map(mine.map((x) => [x.id, x])), T = new Map(theirs.map((x) => [x.id, x]));
      const out = [];
      for (const x of theirs) {
        if (M.has(x.id)) out.push(merge3(B.get(x.id), M.get(x.id), x));
        else if (!B.has(x.id) || !same(x, B.get(x.id))) out.push(x); // I deleted it: keep only if they changed it
      }
      for (const x of mine) if (!T.has(x.id) && (!B.has(x.id) ? true : !same(x, B.get(x.id)))) out.push(x);
      return out;
    }
    return mine;
  }
  async function pullGroup() {
    const { data, error } = await sb.from("groups").select("state,version").eq("id", C.groupId).single();
    if (error) throw error;
    S = keepLocal(data.state); C.version = data.version; C.dirty = false; saveC(); save(true); setBase(data.state);
    pullClaims().then(() => { if (CLAIMS.length) render(); });
  }
  async function pullStatement() {
    const { data, error } = await sb.from("statements").select("data").eq("group_id", C.groupId).eq("phone", C.phone).maybeSingle();
    if (error) throw error; C.statement = data ? data.data : null; saveC(); await pullClaims();
  }
  async function resolveAccess(user) {
    const { data: adm, error } = await sb.from("group_admins").select("group_id").eq("user_id", user.id);
    if (error) throw error;
    if (adm && adm.length) { C = { role: "admin", groupId: adm[0].group_id, phone: normPhone(user.email) }; await pullGroup(); saveC(); return; }
    const { data: links } = await sb.from("member_links").select("group_id,phone").eq("user_id", user.id);
    if (links && links.length) { C = { role: "member", groupId: links[0].group_id, phone: links[0].phone }; await pullGroup(); saveC(); return; }
    await sb.auth.signOut(); throw new Error("noAccess");
  }
  function statementData(m) {
    const t = memberTotals(m.id); const g = groupTotals();
    const months = [...S.months].sort((a, b) => b.month.localeCompare(a.month)).slice(0, 12).filter((mt) => mt.entries[m.id])
      .map((mt) => { const e = mt.entries[m.id]; return { month: mt.month, shares: num(e.shares), jamii: num(e.jamii), repay: num(e.repay) + num(e.erepay) }; });
    return {
      name: m.name, groupName: S.settings.groupName, totals: t, limit: loanLimit(m.id),
      loans: S.loans.filter((l) => l.memberId === m.id).sort((a, b) => b.date.localeCompare(a.date)).map((l) => {
        const L = ledger(l); return { type: l.type, amount: l.origAmount || l.amount, date: l.origDate || l.date, instalment: l.instalment, balance: L.balance, owed: L.owed, status: loanStatus(l), closedDate: l.closedDate || "" };
      }),
      months, group: { bank: g.bank, jamii: g.jamii, members: S.members.filter((x) => x.active !== false).length }, updated: new Date().toISOString()
    };
  }
  function ensureCode(m) { if (!m.code) { m.code = String(Math.floor(100000 + Math.random() * 900000)); save(true); } return m.code; }
  function buildPayload() {
    const statements = [], codes = [];
    for (const m of S.members) {
      const phone = normPhone(m.phone); if (!phone) continue;
      statements.push({ phone, data: statementData(m) });
      if (m.active !== false) codes.push({ phone, code: ensureCode(m) });
    }
    const state = JSON.parse(JSON.stringify(S)); state.settings.pin = "";
    return { state, statements, codes };
  }
  let pushTimer = null, pushing = false, pushAgain = false;
  function schedulePush() { if (!isAdmin()) return; C.dirty = true; saveC(); setSync("busy"); clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200); }
  async function push() {
    if (!isAdmin()) return;
    if (pushing) { pushAgain = true; return; }
    pushing = true; setSync("busy");
    try {
      const p = buildPayload();
      const { data, error } = await sb.rpc("save_group", { gid: C.groupId, p_state: p.state, p_version: C.version || 0, p_statements: p.statements, p_codes: p.codes });
      if (error) {
        if (!/conflict/.test(error.message)) throw error;
        // Someone else saved first: combine their changes with ours, then save again
        const base = getBase(), { data: r, error: e2 } = await sb.from("groups").select("state,version").eq("id", C.groupId).single();
        if (e2) throw e2;
        if (base) { S = keepLocal(merge3(base, p.state, r.state)); C.version = r.version; setBase(r.state); save(true); saveC(); render(); pushAgain = true; toast("Combined with changes from another device"); }
        else { await pullGroup(); render(); toast("Updated from another device"); setSync("ok"); }
      } else { C.version = data; C.dirty = false; saveC(); setBase(p.state); setSync("ok"); }
    } catch (e) { setSync("off"); }
    pushing = false; if (pushAgain) { pushAgain = false; push(); }
  }
  async function changePassword(current, next) {
    const ba = sb && sb.auth && typeof sb.auth.getBetterAuthInstance === "function" ? sb.auth.getBetterAuthInstance() : null;
    if (!ba || typeof ba.changePassword !== "function") throw new Error("Changing the password is not available right now");
    const r = await ba.changePassword({ currentPassword: current, newPassword: next, revokeOtherSessions: false });
    if (r && r.error) throw new Error(/invalid|incorrect/i.test(r.error.message || "") ? "The current password is wrong" : r.error.message || "Could not change the password");
  }
  function passwordForm() {
    openSheet("Change password", `
      <div class="field"><label>Current password</label><input type="password" name="cur" required autocomplete="current-password"></div>
      <div class="field"><label>New password (6+ characters)</label><input type="password" name="pw" required minlength="6" autocomplete="new-password"></div>
      <div class="field"><label>Repeat new password</label><input type="password" name="pw2" required autocomplete="new-password"></div><div class="err" id="cperr"></div>`,
    (f) => {
      const err = document.getElementById("cperr"), pw = String(f.get("pw"));
      if (pw.length < 6) { err.textContent = "Password needs at least 6 characters"; return false; }
      if (pw !== f.get("pw2")) { err.textContent = "The new passwords do not match"; return false; }
      err.textContent = "Please wait";
      changePassword(String(f.get("cur")), pw).then(() => { closeSheet(); toast("Password changed"); }).catch((e) => { err.textContent = authError(e); });
      return false;
    }, null, undefined, true);
  }
  async function goOnline(phone, pw) {
    const user = await signUpOrIn(phone, pw);
    const { data: mine } = await sb.from("group_admins").select("group_id").eq("user_id", user.id);
    if (mine && mine.length) { await resolveAccess(user); return; } // already runs a group: open it instead
    const st = JSON.parse(JSON.stringify(S)); st.settings.pin = "";
    const { data, error } = await sb.rpc("create_group", { p_state: st });
    if (error) throw error;
    C = { role: "admin", groupId: data, version: 0, phone: normPhone(phone) }; saveC(); await push();
  }
  async function logout() {
    if (C.dirty) await push();
    try { await sb.auth.signOut(); } catch (e) {}
    C = {}; saveC(); S = blank(); save(true); unlocked = false; sessionStorage.removeItem(UNLOCK_KEY); go("home"); render();
  }
  function authError(e, fallback) {
    const m = String((e && e.message) || e);
    if (m === "noAccess") return "This login is not linked to a kikoba yet";
    if (/bad_code/.test(m)) return "Phone number or join code is wrong";
    if (/locked/.test(m)) return "Too many wrong codes for this number. Try again tomorrow or ask the treasurer.";
    if (/invalid login|invalid email or password|invalid password|credentials/i.test(m)) return fallback || "Phone number or password is wrong";
    if (/fetch|network|failed to/i.test(m)) return "Could not connect. Check the internet and try again.";
    return m;
  }

  /* ================= Router ================= */
  let unlocked = sessionStorage.getItem(UNLOCK_KEY) === "1";
  const route = () => (location.hash.replace(/^#\/?/, "") || "home").split("/");
  const go = (h) => { location.hash = "#/" + h; };
  window.addEventListener("hashchange", render);

  function render() {
    const app = document.getElementById("app"), tabs = document.getElementById("tabs");
    closeSheet();
    const bare = (html) => { tabs.hidden = true; document.body.classList.remove("has-side"); app.innerHTML = `<div class="page">${html}</div>`; window.scrollTo(0, 0); };
    if (S.settings.pin && !unlocked) { bare(viewLock()); bindLock(); return; }
    const [r, a] = route();
    document.body.classList.toggle("ro", isRO());
    if (isRO() && ["monthall", "settings", "setup", "auth"].includes(r)) { go("home"); return; }
    if (!S.settings.groupName) {
      if (r === "auth" && sb) { bare(viewAuth(a)); bindAuth(a); return; }
      if (r === "setup") { bare(viewSetup()); bindSetup(); return; }
      bare(viewWelcome()); bindWelcome(); return;
    }
    const views = {
      home: viewHome, members: viewMembers, member: () => viewMember(a), months: viewMonths, month: () => viewMonth(a), monthall: () => viewMonthForm(a),
      loans: viewLoans, loan: () => viewLoan(a), more: viewMore, jamii: viewJamii, fines: viewFines, bank: viewBank,
      claims: viewClaims, reports: viewReports, report: () => (a === "ytd" ? viewYtd() : viewGeneral(a)), schedule: () => viewSchedule(a), settings: viewSettings,
      profit: () => viewProfit(a), events: viewEvents, event: () => viewEvent(a)
    };
    app.innerHTML = `<div class="page">${(views[r] || viewHome)()}</div>`;
    renderTabs(r); window.scrollTo(0, 0);
    if (r === "monthall") bindMonth();
    if (r === "members") bindSearch();
    if (r === "settings") bindSettings();
    if (r === "profit" && !a) bindProfit();
    countUp();
    demoBanner();
  }
  function renderTabs(r) {
    const tabs = document.getElementById("tabs");
    const map = { claims: "home", home: "home", members: "members", member: "members", months: "months", month: "months", loans: "loans", loan: "loans", reports: "reports", report: "reports", schedule: "reports" };
    const cur = map[r] || "more";
    const items = [["home", "home", "Home"], ["members", "users", "Members"], ["months", "cal", "Monthly"], ["loans", "coins", "Loans"], ["more", "grid", "More"]];
    tabs.innerHTML = `<a class="brand" href="#/home"><b>Ladies <em>Kikoba</em></b><small>${esc(S.settings.groupName)}</small></a>` +
      items.map(([k, i, label]) => `<a href="#/${k}" class="${cur === k || (k === "more" && cur === "reports") ? "on" : ""}">${ic(i)}<span>${label}</span></a>`).join("") +
      `<div class="side-foot">${isAdmin() ? "Signed in as " + prettyPhone(C.phone) : "Saved on this device"}</div>`;
    tabs.hidden = false; document.body.classList.add("has-side");
  }
  function countUp() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count); if (!isFinite(target)) return;
      const t0 = performance.now();
      const step = (now) => { const p = Math.min(1, (now - t0) / 900); el.textContent = fmt(target * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  const bigMoney = (n) => `<small>TSh</small><span data-count="${r2(n)}">${fmt(n)}</span>`;
  const topbar = (title, back, right = "") => `<div class="topbar">${back ? `<a class="icon-btn" href="#/${back}" aria-label="Back">${ic("back")}</a>` : ""}<h1>${esc(title)}</h1>${right}</div>`;
  const empty = (msg, icon = "heart") => `<div class="empty">${ic(icon)}<div>${msg}</div></div>`;
  function styledName(n) { const w = String(n || "").trim().split(/\s+/); if (w.length < 2) return esc(n); return esc(w.slice(0, -1).join(" ")) + " <em>" + esc(w[w.length - 1]) + "</em>"; }
  function longDate() { return new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); }
  const statusPill = (s) => `<span class="pill ${s === "cleared" || s === "closed" ? "ok" : s === "overdue" || s === "behind" ? "bad" : "pink"}">${{ active: "On track", behind: "Behind", overdue: "Overdue", cleared: "Cleared", closed: "Closed" }[s]}</span>`;

  /* ================= Welcome, setup, auth, lock ================= */
  const logo = `<svg class="logo" viewBox="0 0 120 120"><rect width="120" height="120" rx="32" fill="#fde6ef"/><rect x="30" y="50" width="60" height="40" rx="9" fill="#fff"/><path d="M30 60h60" stroke="#e2337a" stroke-width="4"/><circle cx="60" cy="70" r="6" fill="#e2337a"/><path d="M42 50c0-10 8-18 18-18s18 8 18 18" fill="none" stroke="#1f3a5f" stroke-width="5" stroke-linecap="round"/></svg>`;
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });
  // Every number box takes cents, including ones added after a form opens
  const anyStep = (root) => root.querySelectorAll("input[type=number]").forEach((x) => { if (x.step !== "any") x.step = "any"; });
  document.addEventListener("focusin", (e) => { if (e.target instanceof HTMLInputElement && e.target.type === "number") e.target.step = "any"; });
  new MutationObserver(() => anyStep(document)).observe(document.body, { childList: true, subtree: true });
  // Scrolling over a number box or pressing the arrow keys must never change an amount
  document.addEventListener("wheel", (e) => { if (e.target instanceof HTMLInputElement && e.target.type === "number" && document.activeElement === e.target) e.target.blur(); }, { passive: true });
  document.addEventListener("keydown", (e) => { if ((e.key === "ArrowUp" || e.key === "ArrowDown") && e.target instanceof HTMLInputElement && e.target.type === "number") e.preventDefault(); });

  function viewWelcome() {
    const choice = (h, i, title) => `<button data-go="${h}"><span class="avatar">${ic(i)}</span><span><b>${title}</b></span>${ic("chev")}</button>`;
    return `<div class="welcome">${logo}<h1>Ladies <em class="pk">Kikoba</em></h1><p>Contributions, loans and Jamii, all in one place.</p>
      ${sb ? `<form id="af" class="card" novalidate>
          <div class="field"><label>Phone number</label><input type="tel" name="phone" required placeholder="07xx xxx xxx" autocomplete="username"></div>
          <div class="field"><label>Password</label><input type="password" name="pw" required minlength="6" autocomplete="current-password"></div>
          <div class="err" id="aerr"></div><button class="btn block" type="submit">Sign in</button>
          <p class="muted small center nomargin mt">Forgot your password? Ask the treasurer.</p></form>`
        : `<div class="choice">${choice("setup", "book", "Set up the group")}</div>`}
      <button class="btn ghost block" data-act="startDemo">${ic("grid")}See a demo</button>
</div>`;
  }
  function bindWelcome() { if (document.getElementById("af")) bindAuth("login"); }

  const setupFields = (s) => `
    <div class="field"><label>Group name</label><input type="text" name="groupName" required value="${esc(s.groupName || "Ladies Kikoba")}"></div>
    <div class="field"><label>Opening balances as at</label><input type="date" name="openingDate" value="${s.openingDate}"><div class="hint">Tracking starts the month after this date.</div></div>
    <div class="grid2"><div class="field"><label>Bank balance (TSh)</label><input type="number" name="openingBank" value="${s.openingBank || ""}" required></div>
    <div class="field"><label>Jamii fund balance (TSh)</label><input type="number" name="openingJamii" value="${s.openingJamii || ""}"></div></div>`;
  function readSetup(f) { const s = S.settings; s.groupName = String(f.get("groupName")).trim(); s.openingDate = f.get("openingDate") || s.openingDate; s.openingBank = num(f.get("openingBank")); s.openingJamii = num(f.get("openingJamii")); }
  function viewSetup() {
    return `<div class="topbar"><a class="icon-btn" href="#/home" aria-label="Back">${ic("back")}</a><h1>Set up the group</h1></div>
      <form id="sf" class="card">${setupFields(S.settings)}<button class="btn block" type="submit">Continue</button></form>
      <div class="note">Have the password for the group's records? Continue, then choose "Load the group's records" on the home page.</div>`;
  }
  function bindSetup() { document.getElementById("sf").onsubmit = (e) => { e.preventDefault(); readSetup(new FormData(e.target)); save(); go("home"); render(); }; }

  function viewAuth(mode) {
    const phone = `<div class="field"><label>Phone number</label><input type="tel" name="phone" required placeholder="07xx xxx xxx" autocomplete="username"></div>`;
    const pw = (name, label, ac) => `<div class="field"><label>${label}</label><input type="password" name="${name}" required minlength="6" autocomplete="${ac}"></div>`;
    let title, body, foot = "", btn;
    if (mode === "join") {
      title = "Set your password";
      body = phone + `<div class="field"><label>Join code from the treasurer</label><input type="text" name="code" inputmode="numeric" maxlength="6" required></div>` + pw("pw", "New password (6+ characters)", "new-password") + pw("pw2", "Repeat password", "new-password");
      foot = `<a href="#/auth/login">Already set up? Sign in</a>`; btn = "Create my login";
    } else if (mode === "new") {
      title = "Set up the group";
      body = setupFields(S.settings) + `<h3 class="mt">Treasurer login</h3>` + phone + pw("pw", "Password (6+ characters)", "new-password") + pw("pw2", "Repeat password", "new-password");
      btn = "Create group";
    } else {
      title = "Sign in"; body = phone + pw("pw", "Password", "current-password");
      btn = "Sign in";
    }
    return `<div class="topbar"><a class="icon-btn" href="#/home" aria-label="Back">${ic("back")}</a><h1>${title}</h1></div>
      <form id="af" class="card" novalidate>${body}<div class="err" id="aerr"></div><button class="btn block" type="submit">${btn}</button></form>
      <div class="center-link">${foot}</div>`;
  }
  function bindAuth(mode) {
    const f = document.getElementById("af"), err = document.getElementById("aerr");
    f.onsubmit = async (e) => {
      e.preventDefault(); err.textContent = "";
      if (!f.checkValidity()) { f.reportValidity(); return; }
      const d = new FormData(f), phone = d.get("phone"), pw = String(d.get("pw") || "");
      if (pw.length < 6) { err.textContent = "Password needs at least 6 characters"; return; }
      if (d.get("pw2") != null && d.get("pw2") !== pw) { err.textContent = "The passwords do not match"; return; }
      const btn = f.querySelector("button[type=submit]"), label = btn.textContent; btn.disabled = true; btn.textContent = "Please wait";
      try {
        if (mode === "new") { readSetup(d); await goOnline(phone, pw); save(true); }
        else if (mode === "join") {
          await signUpOrIn(phone, pw);
          const { data: linked, error } = await sb.rpc("claim_member", { p_phone: normPhone(phone), p_code: String(d.get("code")).trim() });
          if (error || !(linked > 0)) { await sb.auth.signOut(); throw error || new Error(linked === -1 ? "locked" : "bad_code"); }
          const { data } = await sb.auth.getUser(); await resolveAccess(data.user);
        } else { await resolveAccess(await signIn(phone, pw)); }
        unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1"); go("home"); render();
      } catch (ex) {
        if (mode === "new") S.settings.groupName = "";
        err.textContent = authError(ex, mode === "join" ? "Phone number or join code is wrong" : null);
        btn.disabled = false; btn.textContent = label;
      }
    };
  }

  function viewLock() {
    return `<div class="lock">${logo}<h2>${esc(S.settings.groupName)}</h2><p class="muted">Enter PIN</p><div class="dots" id="dots">${"<i></i>".repeat(4)}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k) => `<button class="${k === "" ? "blank" : ""}" data-k="${k}">${k}</button>`).join("")}</div></div>`;
  }
  function bindLock() {
    let code = ""; const dots = document.getElementById("dots");
    const paint = () => dots.querySelectorAll("i").forEach((d, i) => d.classList.toggle("f", i < code.length));
    document.querySelector(".keypad").onclick = (e) => {
      const k = e.target.dataset.k; if (k == null || k === "") return;
      code = k === "⌫" ? code.slice(0, -1) : (code + k).slice(0, 4); paint();
      if (code.length === 4) {
        if (code === S.settings.pin) { unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1"); render(); }
        else { dots.classList.remove("shake"); void dots.offsetWidth; dots.classList.add("shake"); toast("Wrong PIN"); code = ""; setTimeout(paint, 300); }
      }
    };
  }

  /* ================= Home ================= */
  function viewHome() {
    const g = groupTotals();
    const active = S.members.filter((m) => m.active !== false);
    const last = [...S.months].sort((a, b) => b.month.localeCompare(a.month))[0];
    const attention = S.loans.filter((l) => !l.closed && ["behind", "overdue"].includes(loanStatus(l)));
    const me = meMember();
    const steps = [
      [S.members.length >= 2, "Load the group's records, or add members", "members"],
      [S.loans.some((l) => l.opening) || S.months.length > 0, "Add current loans", "loans"],
      [S.months.length > 0, "Record the first payment", "months"]
    ];
    const setup = steps.every((s) => s[0]) ? "" : `<div class="card setup"><h3>Getting started</h3>${S.members.length < 2 ? `<button class="btn block" data-act="loadRecords" style="margin-bottom:8px">${ic("key")}Load the group's records</button>` : ""}${steps.map(([done, label, h], i) => `<a class="step ${done ? "done" : ""}" href="#/${h}"><span>${done ? ic("check") : i + 1}</span>${label}${ic("chev")}</a>`).join("")}</div>`;
    return `
      <div class="hero">
        <div class="hero-top"><div><div class="date">${longDate()}</div><h1 class="gname">${styledName(S.settings.groupName)}</h1></div><a class="icon-btn ghosty" href="#/settings" aria-label="Settings">${ic("cog")}</a></div>
        <div class="hero-rule"></div>
        <div class="head"><div class="eyebrow">Bank balance</div>${syncPill()}</div>
        <div class="big">${bigMoney(g.bank)}</div>
        <div class="split">
          <div><small>Loans out</small><b>${money(g.principalOut + g.emergOut)}</b></div>
          <div><small>Jamii fund</small><b>${money(g.jamii)}</b></div>
        </div>
      </div>
      ${isRO() ? "" : setup}
      ${me ? `<a class="card ytd-card my-card" href="#/member/${me.id}"><div><div class="eyebrow">My page</div><b>${esc(me.name)}</b></div>${ic("chev")}</a>` : ""}
      <div class="quick">
        ${isRO() ? `<a href="#" data-act="claimNew"><span>${ic("plus")}</span>I have paid</a>${me ? `<a href="#/member/${me.id}"><span>${ic("users")}</span>My page</a>` : ""}`
          : `<a href="#" data-act="pay"><span>${ic("plus")}</span>Record payment</a><a href="#" data-act="newLoan"><span>${ic("coins")}</span>New loan</a>`}
        <a href="#/reports"><span>${ic("doc")}</span>Reports</a>
      </div>
      <div class="stats">
        <div class="stat"><div class="ic">${ic("users")}</div><small>Members</small><b>${active.length}</b></div>
        <div class="stat"><div class="ic">${ic("piggy")}</div><small>Contributions</small><b>${money(g.contributions)}</b></div>
        <div class="stat"><div class="ic">${ic("bolt")}</div><small>Interest earned</small><b>${money(g.interestAll)}</b></div>
        <div class="stat p"><div class="ic">${ic("alert")}</div><small>Unpaid fines</small><b>${money(g.unpaidFines)}</b></div>
      </div>
      ${isAdmin() && CLAIMS.filter((c) => c.status === "pending").length ? `<a class="card ytd-card" href="#/claims"><div><div class="eyebrow">Members' payments</div><b>${CLAIMS.filter((c) => c.status === "pending").length} to confirm</b></div>${ic("chev")}</a>` : ""}
      ${attention.length ? `<div class="section-title"><h2>Needs attention</h2><a href="#/loans">All loans</a></div><div class="list">${attention.map(loanRow).join("")}</div>` : ""}
      <div class="section-title"><h2>Recent months</h2><a href="#/months">See all</a></div>
      ${S.months.length ? `<div class="list">${[...S.months].sort((a, b) => b.month.localeCompare(a.month)).slice(0, 3).map(monthRow).join("")}</div>` : empty("No months recorded yet. Tracking starts in " + monthLabel(nextMonth(S.settings.openingDate.slice(0, 7))) + ".", "cal")}`;
  }

  /* ================= Members ================= */
  function memberRow(m) {
    const t = memberTotals(m.id);
    return `<a class="row" href="#/member/${m.id}" data-name="${esc(m.name.toLowerCase())}"><div class="avatar">${esc(initials(m.name))}</div>
      <div class="main"><div class="title">${esc(m.name)}</div><div class="meta">Shares ${money(t.shares)}${m.role ? " · " + esc(m.role) : ""}${m.active === false ? " · Left" : ""}</div></div>
      <div class="end">${t.principal >= 1 ? `<span class="bad-t">${money(t.principal)}</span><small>loan</small>` : `<small>No loan</small>`}</div></a>`;
  }
  function viewMembers() {
    const list = [...S.members].sort((a, b) => (a.active === false) - (b.active === false) || byName(a, b));
    return topbar("Members", null, `<button class="icon-btn" data-act="addMember" aria-label="Add">${ic("plus")}</button>`) +
      (list.length ? `<div class="search">${ic("search")}<input type="text" id="q" placeholder="Search members"></div><div class="list" id="mlist">${list.map(memberRow).join("")}</div>`
        : empty("Add the members with what each has contributed so far.", "users") + `<button class="btn block" data-act="addMember">${ic("plus")}Add member</button>`);
  }
  function bindSearch() {
    const q = document.getElementById("q"); if (!q) return;
    q.oninput = () => { const v = q.value.toLowerCase(); document.querySelectorAll("#mlist .row").forEach((r) => (r.style.display = r.dataset.name.includes(v) ? "" : "none")); };
  }
  function viewMember(id) {
    const m = member(id); if (!m) return topbar("Members", "members") + empty("Member not found");
    const t = memberTotals(id);
    const loans = S.loans.filter((l) => l.memberId === id && !l.closed).sort((a, b) => b.date.localeCompare(a.date));
    const past = S.loans.filter((l) => l.memberId === id && l.closed).sort((a, b) => b.date.localeCompare(a.date));
    const fines = S.fines.filter((f) => f.memberId === id).sort((a, b) => b.date.localeCompare(a.date));
    const months = [...S.months].filter((mt) => mt.entries[id]).sort((a, b) => b.month.localeCompare(a.month)).slice(0, 12);
    return topbar("", "members", `<button class="icon-btn" data-act="editMember" data-id="${id}" aria-label="Edit">${ic("edit")}</button>`) + `
      <div class="hero">
        <div class="hero-top"><div><div class="date">${esc(m.role || "Member")}${m.phone ? " · " + esc(prettyPhone(m.phone)) : ""}</div><h1 class="gname">${styledName(m.name)}</h1></div></div>
        <div class="hero-rule"></div>
        <div class="eyebrow">Total contributions</div>
        <div class="big">${bigMoney(t.total)}</div>
        <div class="split"><div><small>Loan balance</small><b>${money(t.principal)}</b></div><div><small>Can borrow up to</small><b>${money(loanLimit(id))}</b></div></div>
      </div>
      <div class="card"><div class="kv"><span>Annual contribution</span><b>${money(t.annual)}</b></div><div class="kv"><span>Shares (hisa)</span><b>${money(t.shares)}</b></div>
        <div class="kv"><span>Jamii</span><b>${money(t.jamii)}</b></div><div class="kv"><span>Fines paid</span><b>${money(t.fines)}</b></div>
        <div class="kv"><span>Interest paid</span><b>${money(t.interest)}</b></div>${t.unpaidFines ? `<div class="kv"><span>Unpaid fines</span><b class="bad-t">${money(t.unpaidFines)}</b></div>` : ""}</div>
      ${isRO() && meMember() && meMember().id === id ? `<button class="btn block" data-act="claimNew" style="margin-bottom:12px">${ic("plus")}I have made a payment</button>${claimList()}` : ""}
      ${noteCard(m.notes, "memberNote", id)}
      <div class="btn-row" style="margin-bottom:10px"><button class="btn ghost" data-act="addFine" data-id="${id}">${ic("plus")}Add a fine</button></div>
      <div class="btn-row"><button class="btn" data-act="newLoan" data-id="${id}">${ic("coins")}New loan</button><button class="btn ghost" data-act="pastLoan" data-id="${id}">${ic("book")}Add past loan</button></div>
      <div class="section-title"><h2>Current loans</h2><a href="#" data-act="existingLoan" data-id="${id}">Add existing</a></div>
      ${loans.length ? `<div class="list">${loans.map(loanRow).join("")}</div>` : empty("No current loans.", "coins")}
      ${past.length ? `<div class="section-title"><h2>Past loans</h2></div><div class="list">${past.map(loanRow).join("")}</div>` : ""}
      <div class="section-title"><h2>Monthly contributions</h2></div>
      ${months.length ? `<div class="list">${months.map((mt) => { const e = mt.entries[id]; return `<a class="row" href="#/month/${mt.id}">${dblock(mt.month)}<div class="main"><div class="title">${money(num(e.shares))}</div><div class="meta">Jamii ${money(num(e.jamii))}</div>${noteLine(payNotes(e))}</div><div class="end">${num(e.repay) + num(e.erepay) ? money(num(e.repay) + num(e.erepay)) + "<small>repaid</small>" : ""}</div></a>`; }).join("")}</div>` : empty("Nothing recorded since " + fdate(S.settings.openingDate) + ".", "cal")}
      ${fines.length ? `<div class="section-title"><h2>Fines</h2></div><div class="list">${fines.map(fineRow).join("")}</div>` : ""}
      ${loginCard(m)}`;
  }
  function loginCard(m) {
    if (!isAdmin()) return "";
    if (!normPhone(m.phone)) return `<div class="section-title"><h2>Login</h2></div><div class="note">Add her phone number so she can sign in.</div>`;
    return `<div class="section-title"><h2>Login</h2></div><div class="card blue"><p class="muted nomargin">${esc(first(m.name))} signs in with her phone number <b>${esc(prettyPhone(m.phone))}</b> and her password.</p>
      <div class="btn-row mt"><button class="btn ghost" data-act="resetPw" data-id="${m.id}">${ic("key")}Reset password</button></div>
      <div class="btn-row mt"><button class="btn" data-act="waInvite" data-id="${m.id}">${ic("wa")}Send on WhatsApp</button>
      <button class="btn ghost" data-act="makeAdmin" data-id="${m.id}">${ic("key")}Make admin</button></div></div>`;
  }
  function memberForm(m) {
    const isNew = !m; m = m || { open: { annual: S.settings.annualFee }, active: true };
    const o = m.open || {};
    openSheet(isNew ? "Add member" : "Edit member", `
      <div class="field"><label>Full name</label><input type="text" name="name" required value="${esc(m.name || "")}"></div>
      <div class="grid2"><div class="field"><label>Phone</label><input type="tel" name="phone" value="${esc(m.phone || "")}" placeholder="07xx xxx xxx"></div>
      <div class="field"><label>Role</label><select name="role">${["", "Chairperson", "Secretary", "Treasurer"].map((r) => `<option value="${r}" ${m.role === r ? "selected" : ""}>${r || "Member"}</option>`).join("")}</select></div></div>
      <div class="field"><label>Notes <span class="muted">(only admins see these)</span></label><textarea name="notes">${esc(m.notes || "")}</textarea></div>
      <h3 class="mt">Balances as at ${fdate(S.settings.openingDate)}</h3>
      <div class="grid2"><div class="field"><label>Annual contribution</label><input type="number" name="annual" value="${o.annual ?? ""}"></div>
      <div class="field"><label>Shares (hisa) to date</label><input type="number" name="shares" value="${o.shares ?? ""}"></div></div>
      <div class="grid2"><div class="field"><label>Jamii to date</label><input type="number" name="jamii" value="${o.jamii ?? ""}"></div>
      <div class="field"><label>Fines paid to date</label><input type="number" name="fines" value="${o.fines ?? ""}"></div></div>
      <div class="field"><label>Interest paid to date</label><input type="number" name="interest" value="${o.interest ?? ""}"></div>
      ${isNew ? "" : `<div class="field"><label>Status</label><select name="active"><option value="1" ${m.active !== false ? "selected" : ""}>Active</option><option value="0" ${m.active === false ? "selected" : ""}>Left the group</option></select></div>`}`,
    (f) => {
      const data = { name: titleCase(String(f.get("name")).trim()), phone: String(f.get("phone")).trim(), role: f.get("role"), active: f.get("active") !== "0", notes: String(f.get("notes") || "").trim(),
        open: { annual: num(f.get("annual")), shares: num(f.get("shares")), jamii: num(f.get("jamii")), fines: num(f.get("fines")), interest: num(f.get("interest")) } };
      if (!data.name) return false;
      if (isNew) S.members.push(Object.assign({ id: uid() }, data)); else Object.assign(member(m.id), data);
      save(); toast("Saved"); render();
    }, isNew ? null : () => {
      if (S.loans.some((l) => l.memberId === m.id) || S.months.some((mt) => mt.entries[m.id])) { member(m.id).active = false; save(); render(); return; }
      S.members = S.members.filter((x) => x.id !== m.id); save(); go("members");
    });
  }

  // Notes: one short line under a row, and a sheet to edit a note
  const noteLine = (t) => t ? `<div class="note-line">${esc(t)}</div>` : "";
  const payNotes = (e) => (e && e.pays ? e.pays.map((p) => p.note).filter((n) => n && n !== "Paid in advance").join(" · ") : "");
  function noteForm(title, current, onSave) {
    openSheet(title, `<div class="field"><textarea name="note" placeholder="Write a note">${esc(current || "")}</textarea></div>`,
      (f) => { onSave(String(f.get("note")).trim()); save(); toast("Saved"); render(); });
  }
  const noteCard = (text, act, id, label = "Notes") => `<div class="section-title"><h2>${label}</h2><a href="#" data-act="${act}" data-id="${id}">${text ? "Edit" : "Add"}</a></div>
      ${text ? `<div class="card notes">${esc(text)}</div>` : `<p class="muted small" style="margin:0 2px 14px">No notes yet.</p>`}`;

  /* ================= Monthly contributions ================= */
  function dblock(ym) { return `<div class="dblock"><b>${monthShort(ym)}</b><small>${ym.slice(0, 4)}</small></div>`; }
  function monthTotals(mt) {
    let shares = 0, jamii = 0, repay = 0, n = 0;
    for (const id in mt.entries) { const e = mt.entries[id]; shares += num(e.shares); jamii += num(e.jamii); repay += num(e.repay) + num(e.erepay); if (num(e.shares) > 0) n++; }
    return { shares, jamii, repay, n, total: shares + jamii + repay };
  }
  const activeCount = () => S.members.filter((m) => m.active !== false).length;
  function monthRow(mt) {
    const x = monthTotals(mt);
    return `<a class="row" href="#/month/${mt.id}">${dblock(mt.month)}<div class="main"><div class="title">${monthLabel(mt.month)}</div>
      <div class="meta">${x.n} of ${activeCount()} paid hisa${mt.closed ? " · closed" : ""}</div>
      <div class="figs"><span>Hisa <b>${fmt(x.shares)}</b></span><span>Jamii <b>${fmt(x.jamii)}</b></span><span>Loans <b>${fmt(x.repay)}</b></span></div></div>
      <div class="end">${money(x.total)}<small>received</small></div></a>`;
  }
  function currentYm() {
    const t = today().slice(0, 7), first = nextMonth(S.settings.openingDate.slice(0, 7));
    return t < first ? first : t;
  }
  function viewMonths() {
    const list = [...S.months].sort((a, b) => b.month.localeCompare(a.month));
    return topbar("Monthly", null, `<button class="icon-btn" data-act="pay" aria-label="Record payment">${ic("plus")}</button>`) +
      `<div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="pay">${ic("plus")}Record a payment</button><a class="btn ghost" href="#/monthall/new">${ic("users")}Everyone at once</a></div>` +
      (list.length ? `<div class="list">${list.map(monthRow).join("")}</div>` : empty("Record each member's payment as it comes in: hisa, Jamii and loan repayments.", "cal"));
  }

  /* What a member owed for a month, and what she has paid towards it */
  function monthDue(mid, mt) {
    const own = S.repayments.filter((r) => r.monthId === mt.id);
    const prevEnd = monthEnd(prevMonth(mt.month));
    const due = (type) => {
      // Due if the loan existed before this month started and still had something to pay then
      const l = S.loans.filter((x) => x.memberId === mid && x.type === type && !x.closed && (type === "emergency" ? x.date <= prevEnd : x.date <= mt.date && firstDueYm(x) <= mt.month))
        .find((x) => { const L = ledger(x, prevEnd); return (type === "emergency" ? L.owed : L.balance) >= 1; });
      if (!l) return null;
      const before = ledger(l, prevEnd);
      const amount = type === "emergency" ? (addMonths(l.origDate || l.date, l.months) <= mt.date ? before.owed : 0) : Math.min(l.instalment + loanShortfall(l, prevEnd), before.balance * (1 + l.rate / 1200));
      // Paid this month: payments recorded for this month, plus repayments made straight on the loan
      // (from the loan page, or out of a new loan) dated within the month
      const paid = S.repayments.filter((r) => r.loanId === l.id && (r.monthId ? r.monthId === mt.id : r.date > prevEnd && r.date <= mt.date)).reduce((a, r) => a + r.amount, 0);
      return { loan: l, amount, paid };
    };
    const e = mt.entries[mid] || {};
    return { shares: num(e.shares), jamii: num(e.jamii), normal: due("normal"), emerg: due("emergency") };
  }
  function prevMonth(ym) { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m - 2, 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
  function memberMonthStatus(mid, mt) {
    const d = monthDue(mid, mt);
    const loanOk = (x) => !x || x.paid >= x.amount - 1;
    const all = d.shares > 0 && d.jamii > 0 && loanOk(d.normal) && loanOk(d.emerg);
    const none = !d.shares && !d.jamii && !(d.normal && d.normal.paid) && !(d.emerg && d.emerg.paid);
    return { d, state: all ? "paid" : none ? "none" : "part" };
  }
  /* Penalties, as in the Overdue Payments sheet: anything still unpaid at a month end is charged
     10% of what is unpaid for each month it has been late (10% the first month, 20% the second, 30% the third...).
     Hisa: 20,000 the first month, 40,000 the second... Emergency loans: from the month after the deadline. */
  function penaltyItems(mid, mt) {
    const s = S.settings, M = mt.month, endM = mt.date, pct = s.latePct / 100, out = [];
    const first = nextMonth(s.openingDate.slice(0, 7)), late = (k) => monthsBetween(k + "-01", M + "-01") + 1;
    const m = member(mid); if (!m || m.active === false) return out;
    for (let k = first; k <= M; k = nextMonth(k)) {
      const e = (S.months.find((x) => x.month === k) || { entries: {} }).entries[mid];
      if (!(e && num(e.shares) > 0)) { const n = late(k); out.push({ key: "hisa:" + k, label: `Hisa for ${monthLabel(k)} not paid (month ${n})`, amount: s.missFine * n }); }
    }
    for (const l of S.loans.filter((x) => x.memberId === mid && !x.closed && (x.type === "emergency" ? x.date <= monthEnd(prevMonth(M)) : x.date <= endM && firstDueYm(x) <= M))) {
      if (l.type === "emergency") {
        const dl = addMonths(l.origDate || l.date, l.months), bal = ledger(l, endM).balance, n = monthsBetween(dl.slice(0, 7) + "-01", M + "-01");
        if (n >= 1 && bal >= 1) out.push({ key: "emerg:" + l.id, label: `Emergency loan ${fmt(bal)} overdue since ${fdate(dl)} (month ${n})`, amount: Math.round(pct * n * bal * 100) / 100 });
        continue;
      }
      // Instalments due so far, oldest first; what is still unpaid sits in the newest ones
      const dues = (l.arrearsItems || (num(l.arrears) ? [{ ym: l.date.slice(0, 7), amount: num(l.arrears) }] : [])).map((x) => ({ ...x }));
      for (let k = firstDueYm(l); k <= M; k = nextMonth(k)) dues.push({ ym: k, amount: l.instalment });
      let short = loanShortfall(l, endM);
      for (let i = dues.length - 1; i >= 0 && short >= 1; i--) { const r = Math.min(dues[i].amount, short); short -= r; dues[i].left = r; }
      for (const d of dues) if (d.left >= 1) { const n = late(d.ym); out.push({ key: "loan:" + l.id + ":" + d.ym, label: `${monthLabel(d.ym)} loan instalment, ${fmt(d.left)} unpaid (month ${n})`, amount: Math.round(pct * n * d.left * 100) / 100 }); }
    }
    return out;
  }
  const monthFine = (mid, mt) => S.fines.find((f) => f.monthId === mt.id && f.memberId === mid);
  function withWaivers(items, prev) {
    const w = new Map(((prev && prev.items) || []).filter((x) => x.waived && x.key).map((x) => [x.key, x]));
    return items.map((x) => (w.has(x.key) ? { ...x, waived: true, waiveNote: w.get(x.key).waiveNote, waivedOn: w.get(x.key).waivedOn } : x));
  }
  const fineTotal = (items) => Math.round(items.filter((x) => !x.waived).reduce((a, x) => a + x.amount, 0) * 100) / 100;
  function finesFor(mid, mt) { const prev = monthFine(mid, mt); return fineTotal(withWaivers(penaltyItems(mid, mt), prev).concat(((prev && prev.items) || []).filter((x) => x.manual))); }
  function fineItems(mid, mt) { return withWaivers(penaltyItems(mid, mt), monthFine(mid, mt)); }
  function syncMonthFines(mt) {
    const old = S.fines.filter((f) => f.monthId === mt.id);
    S.fines = S.fines.filter((f) => f.monthId !== mt.id);
    for (const id in mt.entries) {
      const e = mt.entries[id], prev = old.find((f) => f.memberId === id);
      // Lines the treasurer added by hand stay when the penalties are worked out again
      const items = withWaivers(penaltyItems(id, mt), prev).concat(((prev && prev.items) || []).filter((x) => x.manual)), amount = items.length ? fineTotal(items) : num(e.fine);
      e.fine = amount;
      if (!items.length && amount <= 0) continue;
      S.fines.push({ id: prev ? prev.id : uid(), memberId: id, date: mt.date, amount, reason: "Penalties for " + monthLabel(mt.month), paid: prev ? prev.paid : false, paidDate: prev ? prev.paidDate : undefined, paidFull: prev ? prev.paidFull : undefined, payments: prev ? prev.payments : undefined, monthId: mt.id, note: prev ? prev.note : undefined, items });
      settleFine(S.fines[S.fines.length - 1]);
    }
  }
  function viewMonth(id) {
    if (id === "new") { setTimeout(() => paymentForm(), 0); return viewMonths(); }
    const mt = S.months.find((m) => m.id === id); if (!mt) return topbar("Monthly", "months") + empty("Month not found");
    const x = monthTotals(mt);
    const ms = S.members.filter((m) => m.active !== false || mt.entries[m.id]).sort(byName).map((m) => ({ m, ...memberMonthStatus(m.id, mt) }));
    const order = { none: 0, part: 1, paid: 2 }; ms.sort((a, b) => order[a.state] - order[b.state] || byName(a.m, b.m));
    const paidN = ms.filter((r) => r.state === "paid").length;
    const pending = ms.map((r) => ({ r, f: finesFor(r.m.id, mt) })).filter((z) => z.f > 0);
    const applied = S.fines.filter((f) => f.monthId === mt.id);
    const pill = (st) => `<span class="pill ${st === "paid" ? "ok" : st === "part" ? "pink" : "bad"}">${{ paid: "Paid", part: "Part paid", none: "Not yet" }[st]}</span>`;
    const parts = (d) => [d.shares ? `Hisa ${short(d.shares)}` : "", d.jamii ? `Jamii ${short(d.jamii)}` : "", d.normal ? `Loan ${short(d.normal.paid)} of ${short(d.normal.amount)}` : "", d.emerg ? (d.emerg.amount ? `Emergency ${short(d.emerg.paid)} of ${short(d.emerg.amount)}` : (d.emerg.paid ? `Emergency paid ${short(d.emerg.paid)}` : "")) : ""].filter(Boolean).join(" · ") || "Nothing yet";
    return topbar(monthLabel(mt.month), "months", `<a class="icon-btn" href="#/monthall/${mt.id}" aria-label="Edit all">${ic("edit")}</a>`) + `
      <div class="hero">
        <div class="head"><div class="eyebrow">Received in ${monthLabel(mt.month)}</div><span class="sync"><i></i>${paidN} of ${ms.length} fully paid</span></div>
        <div class="big">${bigMoney(x.total)}</div>
        <div class="split"><div><small>Hisa and Jamii</small><b>${money(x.shares + x.jamii)}</b></div><div><small>Loan repayments</small><b>${money(x.repay)}</b></div></div>
      </div>
      <div class="btn-row" style="margin-bottom:6px"><button class="btn" data-act="pay" data-ym="${mt.month}">${ic("plus")}Record a payment</button><a class="btn ghost" href="#/report/${mt.month}">${ic("doc")}Report</a></div>
      <div class="section-title"><h2>Members</h2></div>
      <div class="list">${ms.map((r) => `<a class="row" href="#" data-act="monthMember" data-id="${mt.id}" data-ym="${r.m.id}"><div class="avatar">${esc(initials(r.m.name))}</div>
        <div class="main"><div class="title">${esc(r.m.name)}</div><div class="meta">${parts(r.d)}</div>${noteLine(payNotes(mt.entries[r.m.id]))}</div><div class="end">${pill(r.state)}</div></a>`).join("")}</div>
      <div class="card ${applied.length ? "" : "pink"}"><h3>Close the month</h3>
        ${applied.length ? `<p class="muted small nomargin">Fines applied: ${applied.length}, total ${money(applied.reduce((a, f) => a + f.amount, 0))}. Applying again updates them if payments came in late.</p>`
          : `<p class="muted small nomargin">When the month is over, apply penalties on anything still unpaid: ${S.settings.latePct}% of it for each month it is late (${S.settings.latePct}%, then ${S.settings.latePct * 2}%, then ${S.settings.latePct * 3}%...) and ${short(S.settings.missFine)} a month for each month of hisa missed (${short(S.settings.missFine)}, ${short(S.settings.missFine * 2)}...). Tap a fine to waive any part of it.</p>`}
        ${pending.length ? `<div class="kv mt"><span>Would apply now</span><b>${pending.length} ${pending.length === 1 ? "fine" : "fines"} · ${money(pending.reduce((a, z) => a + z.f, 0))}</b></div>` : `<div class="kv mt"><span>Would apply now</span><b>None</b></div>`}
        <button class="btn block mt" data-act="applyFines" data-id="${mt.id}">${ic("check")}${applied.length ? "Update fines" : "Apply fines and close"}</button></div>`;
  }
  function applyFines(id) {
    const mt = S.months.find((m) => m.id === id);
    for (const m of S.members.filter((x) => x.active !== false)) {
      const items = penaltyItems(m.id, mt);
      if (!mt.entries[m.id]) { if (!items.length) continue; mt.entries[m.id] = { shares: 0, jamii: 0, repay: 0, erepay: 0, fine: 0 }; }
      mt.entries[m.id].fine = finesFor(m.id, mt);
    }
    mt.closed = true; syncMonthFines(mt); save(); toast("Fines applied"); render();
  }
  /* Editing payments after they are saved */
  function ensurePays(e, mt) {
    if (!e.pays || !e.pays.length) {
      const t = { shares: num(e.shares), jamii: num(e.jamii), repay: num(e.repay), erepay: num(e.erepay) };
      e.pays = t.shares || t.jamii || t.repay || t.erepay ? [{ date: mt.date, note: "", ...t }] : [];
    }
    return e.pays;
  }
  // Totals and loan repayments for a member's month always follow her list of payments
  function rebuildEntry(mt, mid) {
    const e = mt.entries[mid]; if (!e) return;
    const mine = (r) => r.monthId === mt.id && (S.loans.find((l) => l.id === r.loanId) || {}).memberId === mid;
    const old = S.repayments.filter(mine), d = monthDue(mid, mt);
    const loanFor = (type) => { const r = old.find((x) => (S.loans.find((l) => l.id === x.loanId) || {}).type === type); return r ? r.loanId : type === "emergency" ? d.emerg && d.emerg.loan.id : d.normal && d.normal.loan.id; };
    const nId = loanFor("normal"), eId = loanFor("emergency");
    const sum = (k) => e.pays.reduce((a, p) => a + num(p[k]), 0);
    e.shares = sum("shares"); e.jamii = sum("jamii"); e.repay = nId ? sum("repay") : 0; e.erepay = eId ? sum("erepay") : 0;
    S.repayments = S.repayments.filter((r) => !mine(r));
    // One repayment per payment, dated the day the money came in
    for (const p of e.pays) {
      if (nId && num(p.repay) > 0) S.repayments.push({ id: uid(), loanId: nId, date: p.date || mt.date, amount: num(p.repay), monthId: mt.id });
      if (eId && num(p.erepay) > 0) S.repayments.push({ id: uid(), loanId: eId, date: p.date || mt.date, amount: num(p.erepay), monthId: mt.id });
    }
    if (mt.closed) { e.fine = finesFor(mid, mt); syncMonthFines(mt); }
    if (!e.pays.length && !e.shares && !e.jamii && !e.repay && !e.erepay && !num(e.fine)) delete mt.entries[mid];
  }
  function monthMemberSheet(mtId, mid) {
    const mt = S.months.find((m) => m.id === mtId); if (!mt) return;
    const e = mt.entries[mid], pays = e ? ensurePays(e, mt) : [];
    const line = (p) => [p.shares ? "Hisa " + money(p.shares) : "", p.jamii ? "Jamii " + money(p.jamii) : "", p.repay ? "Loan " + money(p.repay) : "", p.erepay ? "Emergency " + money(p.erepay) : "", p.fines ? "Fines " + money(p.fines) : "", p.trips ? "Trip " + money(p.trips) : ""].filter(Boolean).join(" · ") || "Nothing";
    openSheet(mname(mid) + " · " + monthLabel(mt.month), pays.length ? `<p class="muted small nomargin" style="margin-bottom:10px">${isRO() ? "Tap a payment to see it." : "Tap a payment to change or delete it."}</p>
      <div class="list">${pays.map((p, i) => `<a class="row" href="#" data-act="editPay" data-id="${mt.id}" data-ym="${mid}" data-i="${i}"><div class="main"><div class="title">${money(num(p.shares) + num(p.jamii) + num(p.repay) + num(p.erepay) + num(p.fines) + num(p.trips))}</div><div class="meta">${fdate(p.date)} · ${line(p)}</div>${noteLine(p.note)}</div>${ic("chev").replace("<svg", '<svg class="chev"')}</a>`).join("")}</div>`
      : `<p class="muted">No payments recorded for ${esc(first(mname(mid)))} in ${monthLabel(mt.month)} yet.</p>`,
    () => { setTimeout(() => paymentForm(mid, mt.month), 0); }, null, "Record a payment");
  }
  function editPayForm(mtId, mid, i) {
    const mt = S.months.find((m) => m.id === mtId), e = mt && mt.entries[mid]; if (!e) return;
    const p = ensurePays(e, mt)[i]; if (!p) return;
    const d = monthDue(mid, mt), hasN = d.normal || num(p.repay), hasE = d.emerg || num(p.erepay);
    const fld = (n, l, v) => `<div class="field"><label>${l}</label><input type="number" inputmode="numeric" name="${n}" value="${Math.round(num(v) * 100) / 100}" min="0"></div>`;
    openSheet(isRO() ? "Payment" : "Edit payment", `<div class="note">${esc(mname(mid))} · ${monthLabel(mt.month)}</div>
      <div class="grid2"><div class="field"><label>For month</label><input type="month" name="month" value="${mt.month}" min="${nextMonth(S.settings.openingDate.slice(0, 7))}"></div>
      <div class="field"><label>Date received</label><input type="date" name="date" value="${p.date || mt.date}"></div></div>
      <div class="grid2">${fld("shares", "Hisa", p.shares)}${fld("jamii", "Jamii", p.jamii)}</div>
      ${hasN || hasE ? `<div class="grid2">${hasN ? fld("repay", "Loan repayment", p.repay) : ""}${hasE ? fld("erepay", "Emergency loan", p.erepay) : ""}</div>` : ""}
      ${p.fines || p.trips ? `<div class="note">${[p.fines ? "Fines paid " + money(p.fines) : "", p.trips ? "Trip " + money(p.trips) : ""].filter(Boolean).join(" · ")}. Deleting this payment undoes these too.</div>` : ""}
      ${isRO() ? "" : `<div id="pah"></div><button type="button" class="btn ghost block" id="padd">${ic("plus")}Part of it was for another month</button><div class="hint" id="pjh"></div>
        <div class="alloc ok" id="ptotl" data-fixed="${r2(num(p.fines) + num(p.trips))}" data-was="${r2(num(p.shares) + num(p.jamii) + num(p.repay) + num(p.erepay) + num(p.fines) + num(p.trips))}"></div>`}
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note" value="${esc(p.note || "")}"></div>`,
    (f) => {
      if (num(f.get("shares")) % S.settings.minShare) { toast("Hisa goes in steps of " + money(S.settings.minShare)); return false; }
      Object.assign(p, { date: f.get("date") || p.date, shares: num(f.get("shares")), jamii: num(f.get("jamii")), repay: num(f.get("repay")), erepay: num(f.get("erepay")), note: String(f.get("note") || "").trim(), edited: today() });
      // Months this payment also covered, added while editing
      const ahead = [...document.querySelectorAll("#pah .ahead")].map((r) => { const o = { month: r.dataset.ym }; r.querySelectorAll("input").forEach((x) => (o[x.dataset.k] = num(x.value))); return o; }).filter((o) => o.shares || o.jamii || o.repay);
      if (ahead.some((o) => num(o.shares) % S.settings.minShare)) { toast("Hisa goes in steps of " + money(S.settings.minShare)); return false; }
      if (ahead.length) saveSplitMonths({ memberId: mid, date: p.date, note: p.note, jamii: 0, ahead }, mt.month, ahead.map((o) => o.month).sort()[0]);
      const to = f.get("month") || mt.month;
      if (to !== mt.month) {
        // Move the payment to the month it was really for
        const tm = S.months.find((m) => m.month === to), have = tm && tm.entries[mid] ? num(tm.entries[mid].shares) : 0;
        if (have + num(p.shares) > S.settings.maxShare) { toast(`Hisa for ${monthLabel(to)} would be more than ${money(S.settings.maxShare)}`); return false; }
        e.pays.splice(i, 1); rebuildEntry(mt, mid);
        const target = monthRec(to), te = entryOf(target, mid); ensurePays(te, target).push(p); rebuildEntry(target, mid);
        save(); toast("Moved to " + monthLabel(to)); render(); return;
      }
      rebuildEntry(mt, mid); save(); toast("Payment updated"); render();
    }, () => {
      // Deleting the payment also undoes the fines and trip payments it covered
      (p.fineIds || []).forEach((fid) => { const fi = S.fines.find((x) => x.id === fid); if (fi) { fi.paid = false; delete fi.paidFull; delete fi.paidDate; delete fi.paidMonth; } });
      undoFinePays(p.finePays);
      if (p.tripPayIds) S.eventPays = S.eventPays.filter((x) => !p.tripPayIds.includes(x.id));
      e.pays.splice(i, 1); rebuildEntry(mt, mid); save(); render();
    });
    if (!isRO()) bindAheadOnly(mid, mt.month);
  }
  // The pay-ahead blocks on their own, for the edit payment form
  function bindAheadOnly(mid, ym) {
    const $ = (i) => document.getElementById(i), s = S.settings, L = normalLoan(mid);
    const had = (m) => { const mt = S.months.find((x) => x.month === m), ex = mt && mt.entries[mid]; return { shares: ex ? num(ex.shares) : 0, jamii: ex ? num(ex.jamii) : 0, repay: ex ? num(ex.repay) : 0 }; };
    const note = (h) => { const t = [h.shares ? "hisa " + money(h.shares) : "", h.jamii ? "Jamii " + money(h.jamii) : "", h.repay ? "loan " + money(h.repay) : ""].filter(Boolean).join(", "); return t ? "Already paid for this month: " + t : "Nothing paid yet for this month"; };
    const hint = () => { const rows = [...document.querySelectorAll("#pah .ahead")]; if (!rows.length) { $("pjh").textContent = ""; return; }
      const jt = rows.reduce((a, r) => a + num(r.querySelector("[data-k=jamii]").value), 0), plan = jamiiPlan(mid, rows[0].dataset.ym, jt);
      $("pjh").textContent = plan.length > 1 ? "Jamii covers " + plan.map((x) => monthShort(x.ym) + " " + x.ym.slice(2, 4)).join(", ") : ""; };
    // Running total so the treasurer can see the payment still adds up after moving part of it
    const total = () => {
      const el = $("ptotl"); if (!el) return; const f = el.closest("form"), g = (n) => num((f.querySelector(`[name=${n}]`) || {}).value);
      const now = r2(g("shares") + g("jamii") + g("repay") + g("erepay") + num(el.dataset.fixed) + [...document.querySelectorAll("#pah input")].reduce((a, x) => a + num(x.value), 0)), was = num(el.dataset.was);
      el.innerHTML = Math.abs(now - was) < 0.01 ? `Still adds up to ${money(was)}` : `This payment now comes to <b>${money(now)}</b> (it was ${money(was)})`;
      el.className = "alloc " + (Math.abs(now - was) < 0.01 ? "ok" : "off");
    };
    setTimeout(() => { const f = $("ptotl") && $("ptotl").closest("form"); if (f) f.querySelectorAll("input[type=number]").forEach((x) => x.addEventListener("input", total)); total(); }, 0);
    const relabel = () => { let m = ym; document.querySelectorAll("#pah .ahead").forEach((r) => { m = nextMonth(m); r.dataset.ym = m; r.querySelector("b").textContent = monthLabel(m); r.querySelector(".hint").textContent = note(had(m)); }); hint(); };
    $("padd").onclick = () => {
      const last = [...document.querySelectorAll("#pah .ahead")].pop(), m = nextMonth(last ? last.dataset.ym : ym), h = had(m);
      const usual = Math.min(s.maxShare, Math.max(s.minShare, Math.floor((lastShares(mid) || s.minShare) / s.minShare) * s.minShare));
      $("pah").insertAdjacentHTML("beforeend", `<div class="ahead" data-ym="${m}"><div class="ahead-h"><b>${monthLabel(m)}</b><button type="button" class="icon-btn sm" data-rm aria-label="Remove">×</button></div>
        <div class="hint" style="margin:-2px 0 8px">${note(h)}</div>
        <div class="grid${L ? 3 : 2}"><div class="field"><label>Hisa</label><input type="number" inputmode="numeric" data-k="shares" value="${h.shares ? 0 : usual}" min="0"></div>
        <div class="field"><label>Jamii</label><input type="number" inputmode="numeric" data-k="jamii" value="${Math.max(0, s.jamiiFee - h.jamii)}" min="0"></div>
        ${L ? `<div class="field"><label>Loan</label><input type="number" inputmode="numeric" data-k="repay" value="${h.repay ? 0 : r2(L.instalment)}" min="0"></div>` : ""}</div></div>`);
      const row = [...document.querySelectorAll("#pah .ahead")].pop();
      row.querySelectorAll("input").forEach((x) => (x.oninput = () => { hint(); total(); }));
      row.querySelector("[data-rm]").onclick = () => { row.remove(); relabel(); total(); };
      hint(); total();
    };
  }
  function editRepayForm(rid) {
    const r = S.repayments.find((x) => x.id === rid); if (!r) return;
    if (r.monthId) { monthMemberSheet(r.monthId, (S.loans.find((l) => l.id === r.loanId) || {}).memberId); return; }
    openSheet(isRO() ? "Repayment" : "Edit repayment", `<div class="grid2"><div class="field"><label>Amount</label><input type="number" inputmode="numeric" name="amount" value="${r.amount}" required></div>
      <div class="field"><label>Date</label><input type="date" name="date" value="${r.date}"></div></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note" value="${esc(r.note || "")}"></div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; Object.assign(r, { amount: a, date: f.get("date") || r.date, note: String(f.get("note") || "").trim() }); save(); toast("Repayment updated"); render(); },
    () => { S.repayments = S.repayments.filter((x) => x.id !== rid); save(); render(); });
  }
  /* ================= Recording a payment: one amount, split into its parts ================= */
  function splitBody(mid, ym, forClaim) {
    const memberField = forClaim ? `<input type="hidden" name="memberId" id="pm" value="${mid}">` : `<div class="field"><label>Member</label><select name="memberId" id="pm">${memberOptions(mid)}</select></div>`;
    return `${memberField}
      <div class="grid2"><div class="field"><label>For month</label><input type="month" name="month" id="pmo" value="${ym}" min="${nextMonth(S.settings.openingDate.slice(0, 7))}"></div>
      <div class="field"><label>${forClaim ? "Date paid" : "Date received"}</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="field"><label>Total amount ${forClaim ? "paid" : "received"}</label><input type="number" inputmode="numeric" name="total" id="ptot" min="0" placeholder="e.g. 2,550,000" class="big-input"></div>
      <div class="split-head"><b>What it covers</b><button type="button" class="btn soft small" id="pauto">Fill in for me</button></div>
      <div class="note" id="pstat"></div>
      <div class="field"><label>Hisa <span class="muted">(in steps of ${short(S.settings.minShare)})</span></label><input type="number" inputmode="numeric" name="shares" id="psh" value="0" min="0">
        <div class="chips mt">${[200000, 400000, 1000000, 2000000].map((v) => `<button type="button" data-q="${v}">${short(v)}</button>`).join("")}</div></div>
      <div class="field"><label id="pjml">Jamii</label><input type="number" inputmode="numeric" name="jamii" id="pjm" value="0" min="0">
        <div class="chips mt"><button type="button" data-j="${S.settings.jamiiFee}">${short(S.settings.jamiiFee)}</button></div></div>
      <div class="field" id="pln"><label id="plnl">Loan repayment</label><input type="number" inputmode="numeric" name="repay" id="prp" value="0" min="0"></div>
      <div class="field" id="pen"><label id="penl">Emergency loan repayment</label><input type="number" inputmode="numeric" name="erepay" id="per" value="0" min="0"></div>
      <div class="field" id="pfw"><label id="pfnl">Fines</label><input type="number" inputmode="numeric" name="fines" id="pfn" value="0" min="0"><div class="hint" id="pfh"></div></div>
      <div class="field" id="ptw"><label>Trips</label><div id="ptl"></div></div>
      <div id="pah"></div>
      <button type="button" class="btn ghost block" id="padd">${ic("plus")}Pay ahead for another month</button>
      <div class="hint" id="pjh"></div>
      <div class="alloc" id="psum"></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note" placeholder="${forClaim ? "e.g. M-Pesa reference, bank slip number" : "e.g. paid by M-Pesa"}"></div><div class="err" id="perr"></div>`;
  }
  function bindSplit(ym, prefill) {
    const $ = (i) => document.getElementById(i), s = S.settings;
    let ctx = null;
    const parts = () => {
      const fines = $("pfw").hidden ? 0 : num($("pfn").value);
      const trips = [...document.querySelectorAll("#ptl input")].reduce((a, x) => a + num(x.value), 0);
      const ahead = [...document.querySelectorAll("#pah .ahead input")].reduce((a, x) => a + num(x.value), 0);
      return { shares: num($("psh").value), jamii: num($("pjm").value), repay: $("pln").hidden ? 0 : num($("prp").value), erepay: $("pen").hidden ? 0 : num($("per").value), fines, trips, ahead };
    };
    const sum = () => { const p = parts(); return p.shares + p.jamii + p.repay + p.erepay + p.fines + p.trips + p.ahead; };
    // Months paid ahead: one block per month after the main one
    const paidFor = (m) => {
      const mt = S.months.find((x) => x.month === m), ex = mt && ctx && mt.entries[ctx.id] ? mt.entries[ctx.id] : null;
      const had = { shares: ex ? num(ex.shares) : 0, jamii: ex ? num(ex.jamii) : 0, repay: ex ? num(ex.repay) : 0 };
      const t = [had.shares ? "hisa " + money(had.shares) : "", had.jamii ? "Jamii " + money(had.jamii) : "", had.repay ? "loan " + money(had.repay) : ""].filter(Boolean).join(", ");
      return { had, note: t ? "Already paid for this month: " + t : "Nothing paid yet for this month" };
    };
    const lastYm = () => { const r = [...document.querySelectorAll("#pah .ahead")].pop(); return r ? r.dataset.ym : ($("pmo").value || ym); };
    const addAhead = (vals) => {
      if (!ctx) return; const m = nextMonth(lastYm()), hasLoan = !!normalLoan(ctx.id), L = normalLoan(ctx.id);
      const { had, note: paidNote } = paidFor(m);
      const usual = Math.min(s.maxShare, Math.max(s.minShare, Math.floor((lastShares(ctx.id) || s.minShare) / s.minShare) * s.minShare));
      const v = vals || { shares: had.shares ? 0 : usual, jamii: Math.max(0, s.jamiiFee - had.jamii), repay: hasLoan && !had.repay ? r2(L.instalment) : 0 };

      $("pah").insertAdjacentHTML("beforeend", `<div class="ahead" data-ym="${m}"><div class="ahead-h"><b>${monthLabel(m)}</b><button type="button" class="icon-btn sm" data-rm aria-label="Remove">×</button></div>
        <div class="hint" style="margin:-2px 0 8px">${paidNote}</div>
        <div class="grid${hasLoan ? 3 : 2}"><div class="field"><label>Hisa</label><input type="number" inputmode="numeric" data-k="shares" value="${num(v.shares)}" min="0"></div>
        <div class="field"><label>Jamii</label><input type="number" inputmode="numeric" data-k="jamii" value="${num(v.jamii)}" min="0"></div>
        ${hasLoan ? `<div class="field"><label>Loan</label><input type="number" inputmode="numeric" data-k="repay" value="${num(v.repay)}" min="0"></div>` : ""}</div></div>`);
      const row = [...document.querySelectorAll("#pah .ahead")].pop();
      row.querySelectorAll("input").forEach((x) => (x.oninput = paint));
      row.querySelector("[data-rm]").onclick = () => { row.remove(); relabel(); paint(); };
      paint();
    };
    const relabel = () => { let m = $("pmo").value || ym; document.querySelectorAll("#pah .ahead").forEach((r) => { m = nextMonth(m); r.dataset.ym = m; r.querySelector("b").textContent = monthLabel(m); r.querySelector(".hint").textContent = paidFor(m).note; }); };
    const paint = () => {
      document.querySelectorAll(".sheet [data-q]").forEach((b) => b.classList.toggle("on", Number(b.dataset.q) === num($("psh").value)));
      document.querySelectorAll(".sheet [data-j]").forEach((b) => b.classList.toggle("on", Number(b.dataset.j) === num($("pjm").value)));
      if (ctx) {
        const jt = num($("pjm").value) + [...document.querySelectorAll('#pah [data-k=jamii]')].reduce((a, x) => a + num(x.value), 0);
        const plan = jamiiPlan(ctx.id, $("pmo").value || ym, jt);
        $("pjh").textContent = plan.length > 1 ? "Jamii covers " + plan.map((x) => monthShort(x.ym) + " " + x.ym.slice(2, 4) + (x.amt < s.jamiiFee ? " (part)" : "")).join(", ") : "";
      }
      const t = num($("ptot").value), a = sum(), left = t - a;
      $("psum").className = "alloc " + (t && Math.abs(left) >= 1 ? "off" : "ok");
      $("psum").innerHTML = t ? (Math.abs(left) < 1 ? `All ${money(t)} allocated` : left > 0 ? `<b>${money(left)}</b> still to allocate of ${money(t)}` : `<b>${money(-left)}</b> more than the ${money(t)} received`) : a ? `Total <b>${money(a)}</b>` : "Enter the total, then split it, or just fill in the parts";
    };
    const upd = () => {
      const id = $("pm").value, month = $("pmo").value || ym;
      const mt = S.months.find((m) => m.month === month) || { id: "_", month, date: monthEnd(month), entries: {} };
      const d = monthDue(id, mt); ctx = { id, month, mt, d };
      const done = [d.shares ? "hisa " + money(d.shares) : "", d.jamii ? "Jamii " + money(d.jamii) : ""].filter(Boolean);
      $("pstat").textContent = done.length ? "Already paid for " + monthLabel(month) + ": " + done.join(", ") : "Nothing paid yet for " + monthLabel(month);
      $("psh").value = 0; $("pjm").value = 0; $("prp").value = 0; $("per").value = 0; $("pfn").value = 0; $("pah").innerHTML = "";
      $("pjml").textContent = "Jamii" + (d.jamii ? " (paid for this month)" : " (" + money(s.jamiiFee) + " a month)");
      $("pln").hidden = !d.normal; $("pen").hidden = !d.emerg;
      if (d.normal) $("plnl").textContent = "Loan repayment (due " + money(Math.max(0, d.normal.amount - d.normal.paid)) + ")";
      if (d.emerg) { const L = ledger(d.emerg.loan), by = addMonths(d.emerg.loan.origDate || d.emerg.loan.date, d.emerg.loan.months); $("penl").textContent = "Emergency loan (owes " + money(L.owed) + ", due by " + fdate(by) + ")"; }
      const fines = S.fines.filter((f) => f.memberId === id && fineLeft(f) >= 1).sort((a, b) => a.date.localeCompare(b.date)), owe = fines.reduce((a, f) => a + fineLeft(f), 0);
      $("pfw").hidden = !fines.length; ctx.fineOwed = owe;
      $("pfnl").textContent = "Fines (owes " + money(owe) + ")";
      $("pfh").textContent = fines.length ? "Paid off oldest first: " + fines.map((f) => f.reason + " " + money(fineLeft(f))).join(" · ") : "";
      const trips = []; for (const ev of S.events) for (const r of eventOwedRows(ev)) if (r.o.memberId === id && r.left >= 1) trips.push({ ev, left: r.left });
      $("ptw").hidden = !trips.length;
      $("ptl").innerHTML = trips.map((t) => `<div class="kv"><span>${esc(t.ev.name)} <small class="muted">(${money(t.left)} left)</small></span><input type="number" inputmode="numeric" data-ev="${t.ev.id}" data-left="${t.left}" value="0" min="0" class="mini"></div>`).join("");
      document.querySelectorAll("#ptl input").forEach((x) => (x.oninput = x.onchange = paint));
      paint();
    };
    // Spread the total: Jamii, loan, emergency loan, her usual hisa, fines, trips, and whatever is left goes to hisa
    const auto = () => {
      if (!ctx) return; const d = ctx.d; let t = num($("ptot").value); if (t <= 0) { toast("Enter the total first"); return; }
      const take = (want) => { const x = r2(Math.max(0, Math.min(t, want))); t = r2(t - x); return x; };
      $("pjm").value = d.jamii ? 0 : take(s.jamiiFee);
      $("prp").value = d.normal ? take(d.normal.amount - d.normal.paid) : 0;
      $("per").value = d.emerg ? take(d.emerg.amount - d.emerg.paid) : 0;
      const hisa = d.shares ? 0 : take(lastShares(ctx.id) || s.minShare); // her usual hisa before fines, so she is not fined again
      $("pfn").value = $("pfw").hidden ? 0 : take(ctx.fineOwed || 0);
      document.querySelectorAll("#ptl input").forEach((x) => (x.value = take(num(x.dataset.left))));
      // Hisa only goes in whole steps of 200,000 and up to the monthly maximum; anything else is left for you to place
      const room = Math.max(0, s.maxShare - num(d.shares) - hisa), extra = Math.min(room, Math.floor(t / s.minShare) * s.minShare); t -= extra;
      $("psh").value = hisa + extra;
      paint();
    };
    document.querySelectorAll(".sheet [data-q]").forEach((b) => (b.onclick = () => { $("psh").value = b.dataset.q; paint(); }));
    document.querySelectorAll(".sheet [data-j]").forEach((b) => (b.onclick = () => { $("pjm").value = b.dataset.j; paint(); }));
    ["psh", "pjm", "prp", "per", "ptot", "pfn"].forEach((k) => ($(k).oninput = paint));
    $("pauto").onclick = auto;
    $("padd").onclick = () => addAhead();
    $("pm").onchange = upd; $("pmo").onchange = upd; upd();
    if (prefill) {
      const p = prefill;
      if (p.month && p.month !== $("pmo").value) { $("pmo").value = p.month; upd(); }
      if (p.total) $("ptot").value = p.total;
      $("psh").value = num(p.shares); $("pjm").value = num(p.jamii); $("prp").value = num(p.repay); $("per").value = num(p.erepay);
      $("pfn").value = num(p.fines);
      (p.ahead || []).forEach((a) => addAhead(a));
      document.querySelectorAll("#ptl input").forEach((x) => (x.value = num((p.trips || {})[x.dataset.ev])));
      if (p.auto) auto();
      paint();
    }
  }
  function readSplit(f) {
    const trips = {}; document.querySelectorAll("#ptl input").forEach((x) => { if (num(x.value) > 0) trips[x.dataset.ev] = num(x.value); });
    const v = { memberId: f.get("memberId"), month: f.get("month"), date: f.get("date") || today(), total: num(f.get("total")), note: String(f.get("note") || "").trim(),
      shares: num(f.get("shares")), jamii: num(f.get("jamii")), repay: document.getElementById("pln").hidden ? 0 : num(f.get("repay")), erepay: document.getElementById("pen").hidden ? 0 : num(f.get("erepay")), trips };
    v.finesAmt = document.getElementById("pfw").hidden ? 0 : num(f.get("fines"));
    v.tripsAmt = Object.values(trips).reduce((a, x) => a + x, 0);
    v.ahead = [...document.querySelectorAll("#pah .ahead")].map((r) => { const o = { month: r.dataset.ym }; r.querySelectorAll("input").forEach((x) => (o[x.dataset.k] = num(x.value))); return o; }).filter((o) => o.shares || o.jamii || o.repay);
    v.aheadAmt = v.ahead.reduce((a, o) => a + num(o.shares) + num(o.jamii) + num(o.repay), 0);
    v.sum = v.shares + v.jamii + v.repay + v.erepay + v.finesAmt + v.tripsAmt + v.aheadAmt;
    return v;
  }
  // Jamii is a fixed amount a month: whatever is more than a month needs fills the following months
  function jamiiPlan(mid, startYm, amount) {
    const fee = S.settings.jamiiFee, out = []; let left = r2(amount), ym = startYm, guard = 0;
    while (left >= 1 && guard++ < 60) {
      const mt = S.months.find((m) => m.month === ym), have = mt && mt.entries[mid] ? num(mt.entries[mid].jamii) : 0;
      const need = Math.max(0, fee - have);
      if (need > 0) { const a = r2(Math.min(need, left)); out.push({ ym, amt: a }); left = r2(left - a); }
      ym = nextMonth(ym);
    }
    return out;
  }
  function splitProblem(v) {
    if (v.sum <= 0) return "Enter what the payment covers";
    const step = S.settings.minShare, bad = [v.shares, ...v.ahead.map((a) => num(a.shares))].find((x) => x % step);
    if (bad) return `Hisa goes in steps of ${money(step)} (${money(bad)} is not)`;
    for (const [ym, sh] of [[v.month, v.shares], ...v.ahead.map((a) => [a.month, num(a.shares)])]) {
      const mt = S.months.find((m) => m.month === ym), have = mt && mt.entries[v.memberId] ? num(mt.entries[v.memberId].shares) : 0;
      if (sh && have + sh > S.settings.maxShare) return `Hisa for ${monthLabel(ym)} would be ${money(have + sh)}, more than the ${money(S.settings.maxShare)} a month maximum`;
    }
    if (v.finesAmt > unpaidFinesOf(v.memberId) + 1) return "That is more than the " + money(unpaidFinesOf(v.memberId)) + " she owes in fines";
    if (v.total && Math.abs(v.total - v.sum) >= 1) return v.total > v.sum ? `${money(v.total - v.sum)} of the total is not allocated yet` : `The parts add up to ${money(v.sum - v.total)} more than the total`;
    return "";
  }
  const monthRec = (ym) => { let mt = S.months.find((m) => m.month === ym); if (!mt) { mt = { id: uid(), month: ym, date: monthEnd(ym), entries: {}, bank: "", notes: "" }; S.months.push(mt); } return mt; };
  const entryOf = (mt, id) => mt.entries[id] || (mt.entries[id] = { shares: 0, jamii: 0, repay: 0, erepay: 0, fine: 0 });
  // Jamii spread over months and the months paid ahead; returns the main month's record
  function saveSplitMonths(v, month, jamiiFrom) {
    const id = v.memberId, main = monthRec(month); entryOf(main, id);
    const plan = jamiiPlan(id, jamiiFrom || month, v.jamii + v.ahead.reduce((a, o) => a + num(o.jamii), 0));
    const extra = {}; // ym -> parts for months other than the main one
    for (const x of plan) { if (x.ym === month) { v.jamiiHere = x.amt; main.entries[id].jamii += x.amt; } else (extra[x.ym] = extra[x.ym] || { jamii: 0, shares: 0, repay: 0 }).jamii += x.amt; }
    v.jamiiHere = v.jamiiHere || 0;
    for (const o of v.ahead) { const t = (extra[o.month] = extra[o.month] || { jamii: 0, shares: 0, repay: 0 }); t.shares += num(o.shares); t.repay += num(o.repay); }
    const L = normalLoan(id);
    for (const ym of Object.keys(extra).sort()) {
      const x = extra[ym], mt = monthRec(ym), e = entryOf(mt, id);
      e.shares += x.shares; e.jamii += x.jamii;
      if (x.repay && L) { e.repay += x.repay; S.repayments.push({ id: uid(), loanId: L.id, date: v.date, amount: x.repay, monthId: mt.id }); }
      (e.pays || (e.pays = [])).push({ date: v.date, note: ["Paid ahead on " + fdate(v.date), v.note].filter(Boolean).join(" · "), shares: x.shares, jamii: x.jamii, repay: L ? x.repay : 0, erepay: 0 });
      if (mt.closed) { e.fine = finesFor(id, mt); syncMonthFines(mt); }
    }
    return main;
  }
  function paymentForm(mid, ym, claim) {
    if (!S.members.length) { toast("Add members first"); return; }
    ym = ym || currentYm();
    openSheet("Record a payment", splitBody(mid, ym, false), (f) => {
      const v = readSplit(f), bad = splitProblem(v); if (bad) { document.getElementById("perr").textContent = bad; return false; }
      const id = v.memberId, month = v.month || ym, mt = saveSplitMonths(v, month);
      const e = mt.entries[id], d = monthDue(id, mt);
      e.shares += v.shares;
      if (v.repay && d.normal) { e.repay += v.repay; S.repayments.push({ id: uid(), loanId: d.normal.loan.id, date: v.date, amount: v.repay, monthId: mt.id }); }
      if (v.erepay && d.emerg) { e.erepay += v.erepay; S.repayments.push({ id: uid(), loanId: d.emerg.loan.id, date: v.date, amount: v.erepay, monthId: mt.id }); }
      const fp = v.finesAmt ? payFines(id, v.finesAmt, v.date, mt.id) : [];
      const tripIds = Object.entries(v.trips).map(([ev, a]) => { const tp = { id: uid(), eventId: ev, memberId: id, amount: a, date: v.date, note: v.note }; S.eventPays.push(tp); return tp.id; });
      (e.pays || (e.pays = [])).push({ date: v.date, note: v.note, shares: v.shares, jamii: v.jamiiHere, repay: v.repay, erepay: v.erepay, fines: v.finesAmt || undefined, finePays: fp.length ? fp : undefined, trips: v.tripsAmt || undefined, tripPayIds: tripIds.length ? tripIds : undefined, total: v.total || v.sum });
      if (mt.closed) { e.fine = finesFor(id, mt); syncMonthFines(mt); }
      save(); toast("Payment saved"); if (claim) decideClaim(claim.id, "approved", ""); go("month/" + mt.id); render();
    });
    let pre = null;
    if (claim) {
      const p = claim.parts || {};
      pre = Object.keys(p).length ? { ...p, total: num(claim.amount) } : { total: num(claim.amount), auto: true };
      const n = document.querySelector(".sheet input[name=note]"); if (n) n.value = ["Reported by " + first(mname(mid)), claim.what, claim.note].filter(Boolean).join(" · ");
      const dt = document.querySelector(".sheet input[name=date]"); if (dt && claim.paid_on) dt.value = claim.paid_on;
      const h = document.querySelector(".sheet h2"); if (h) h.insertAdjacentHTML("afterend", `<div class="note pink">${esc(first(mname(mid)))} says she paid <b>${money(claim.amount)}</b> on ${fdate(claim.paid_on)}. Check it came in, adjust the split if needed, then save.</div>`);
    }
    bindSplit(ym, pre);
  }
  /* ================= Payments members report ================= */
  let CLAIMS = [];
  const claimMember = (c) => S.members.find((m) => normPhone(m.phone) === c.phone);
  async function pullClaims() {
    if (!sb || !C.groupId) return;
    const q = sb.from("payment_claims").select("*").eq("group_id", C.groupId).order("created_at", { ascending: false }).limit(isAdmin() ? 100 : 20);
    const { data, error } = isAdmin() ? await q.eq("status", "pending") : await q;
    if (!error) { CLAIMS = data || []; if (!isAdmin()) { C.claims = CLAIMS; saveC(); } }
  }
  async function decideClaim(id, status, reply) {
    try { const { error } = await sb.rpc("decide_claim", { p_id: id, p_status: status, p_reply: reply || "" }); if (error) throw error; CLAIMS = CLAIMS.filter((c) => c.id !== id); render(); }
    catch (e) { toast("Could not update the member's report. Try again when online."); }
  }
  const CLAIM_KINDS = ["Hisa and Jamii", "Loan repayment", "Emergency loan", "Fines", "Trip", "Other"];
  function viewClaims() {
    const list = CLAIMS.filter((c) => c.status === "pending");
    return topbar("Payments to confirm", "home") + (list.length ? `<p class="muted small">Members report payments here. Check each one came in, then record it. Nothing counts until you do.</p>
      <div class="list">${list.map((c) => { const m = claimMember(c); return `<div class="row claim"><div class="avatar">${esc(initials(m ? m.name : "?"))}</div>
        <div class="main"><div class="title">${esc(m ? m.name : prettyPhone(c.phone))}</div><div class="meta">${money(c.amount)} · ${fdate(c.paid_on)}${c.what ? " · " + esc(c.what) : ""}</div>${claimParts(c)}${noteLine(c.note)}
        <div class="btn-row mt"><button class="btn small" data-act="claimOk" data-id="${c.id}">${ic("check")}Received, record it</button><button class="btn ghost small" data-act="claimNo" data-id="${c.id}">Not received</button></div></div></div>`; }).join("")}</div>`
      : empty("No payments waiting. When a member reports a payment it shows here for you to confirm.", "check"));
  }
  function claimForm() {
    const me = meMember(); if (!me) { toast("Your phone number is not on a member record"); return; }
    const ym = currentYm();
    openSheet("I have made a payment", `<p class="muted small nomargin" style="margin-bottom:14px">Tell the treasurer what you paid and what it is for. It counts once she confirms it came in.</p>` + splitBody(me.id, ym, true),
    (f) => {
      const v = readSplit(f), err = document.getElementById("perr"), bad = splitProblem(v); if (bad) { err.textContent = bad; return false; }
      const what = [v.shares ? "Hisa" : "", v.jamii ? "Jamii" : "", v.repay ? "Loan" : "", v.erepay ? "Emergency loan" : "", v.finesAmt ? "Fines" : "", v.tripsAmt ? "Trip" : ""].filter(Boolean).join(", ");
      const parts = { month: v.month, shares: v.shares, jamii: v.jamii, repay: v.repay, erepay: v.erepay, fines: v.finesAmt, trips: v.trips, ahead: v.ahead };
      err.textContent = "Sending...";
      sb.rpc("submit_claim", { p_amount: v.total || v.sum, p_date: v.date, p_what: what, p_note: v.note, p_parts: parts })
        .then(({ error }) => { if (error) throw error; closeSheet(); toast("Sent to the treasurer"); return pullClaims(); }).then(render)
        .catch(() => { err.textContent = "Could not send. Check your connection and try again."; });
      return false;
    }, null, "Send to the treasurer", true);
    bindSplit(ym, null);
  }
  function claimParts(c) {
    const p = c.parts || {}; if (!Object.keys(p).length) return "";
    const fines = num(p.fines), trips = Object.values(p.trips || {}).reduce((a, x) => a + num(x), 0);
    const bits = [p.shares ? "Hisa " + money(p.shares) : "", p.jamii ? "Jamii " + money(p.jamii) : "", p.repay ? "Loan " + money(p.repay) : "", p.erepay ? "Emergency " + money(p.erepay) : "", fines ? "Fines " + money(fines) : "", trips ? "Trip " + money(trips) : ""].filter(Boolean);
    const ah = (p.ahead || []).map((a) => `<div class="meta">${monthLabel(a.month)}: ${[a.shares ? "Hisa " + money(a.shares) : "", a.jamii ? "Jamii " + money(a.jamii) : "", a.repay ? "Loan " + money(a.repay) : ""].filter(Boolean).join(" · ")}</div>`).join("");
    return (bits.length ? `<div class="meta">${p.month ? monthLabel(p.month) + ": " : ""}${bits.join(" · ")}</div>` : "") + ah;
  }
  function claimList() {
    const list = C.claims || []; if (!list.length) return "";
    const st = { pending: ["Waiting", "pink"], approved: ["Confirmed", "ok"], rejected: ["Not received", "bad"] };
    return `<div class="section-title"><h2>Payments I reported</h2></div><div class="list">${list.map((c) => `<div class="row"><div class="main"><div class="title">${money(c.amount)}</div><div class="meta">${fdate(c.paid_on)}${c.what ? " · " + esc(c.what) : ""}</div>${noteLine(c.reply ? "Treasurer: " + c.reply : c.note)}</div>
      <span class="pill ${st[c.status][1]}">${st[c.status][0]}</span>${c.status === "pending" ? `<button class="icon-btn sm" data-act="claimCancel" data-id="${c.id}" aria-label="Cancel">×</button>` : ""}</div>`).join("")}</div>`;
  }
  function lastShares(mid) { const m = [...S.months].sort((a, b) => b.month.localeCompare(a.month)).find((x) => x.entries[mid] && num(x.entries[mid].shares) > 0); return m ? num(m.entries[mid].shares) : 0; }

  let draft = null;
  function suggestedFine(id) {
    const e = draft.entries[id], s = S.settings; let f = 0;
    if (num(e.shares) <= 0) f += s.missFine;
    const nl = draft.loans[id] || {};
    if (nl && nl.normal && num(e.repay) < nl.normal.due - 1) f += (s.latePct / 100) * (nl.normal.due - num(e.repay));
    if (nl && nl.emerg && num(e.erepay) < nl.emerg.due - 1) f += (s.latePct / 100) * (nl.emerg.due - num(e.erepay));
    return Math.round(f);
  }
  function viewMonthForm(id) {
    const existing = S.months.find((m) => m.id === id);
    const active = S.members.filter((m) => m.active !== false || (existing && existing.entries[m.id])).sort(byName);
    if (!S.members.length) return topbar("Record a month", "months") + empty("Add members first.", "users");
    const sorted = [...S.months].sort((a, b) => b.month.localeCompare(a.month));
    const lastMt = sorted.find((m) => !existing || m.month < existing.month);
    const ym = existing ? existing.month : sorted[0] ? nextMonth(sorted[0].month) : nextMonth(S.settings.openingDate.slice(0, 7));
    draft = existing ? JSON.parse(JSON.stringify(existing)) : { id: null, month: ym, date: monthEnd(ym), entries: {}, bank: "", notes: "" };
    draft.loans = {}; draft.fineTouched = {}; draft.clear = {};
    for (const m of active) {
      // Loans as they stood before this month's payments
      const own = existing ? S.repayments.filter((r) => r.monthId === existing.id) : [];
      const before = (l) => { const L = ledger(l); const back = own.filter((r) => r.loanId === l.id).reduce((a, r) => a + r.amount, 0); return { L, back }; };
      const nl = S.loans.filter((l) => l.memberId === m.id && l.type !== "emergency" && !l.closed && l.date <= draft.date).find((l) => { const b = before(l); return b.L.balance + b.back >= 1; });
      const el = S.loans.filter((l) => l.memberId === m.id && l.type === "emergency" && !l.closed && l.date <= draft.date).find((l) => { const b = before(l); return b.L.owed + b.back >= 1; });
      const md = monthDue(m.id, existing || { id: "_", month: draft.month, date: draft.date, entries: {} });
      draft.loans[m.id] = {
        normal: md.normal ? { id: md.normal.loan.id, due: md.normal.amount, bal: ledger(md.normal.loan).balance } : null,
        emerg: md.emerg ? { id: md.emerg.loan.id, due: md.emerg.amount, bal: ledger(md.emerg.loan).owed } : null
      };
      if (!draft.entries[m.id]) {
        const prev = lastMt && lastMt.entries[m.id];
        draft.entries[m.id] = { shares: prev ? num(prev.shares) || S.settings.minShare : S.settings.minShare, jamii: S.settings.jamiiFee,
          repay: draft.loans[m.id].normal ? Math.round(draft.loans[m.id].normal.due) : 0, erepay: draft.loans[m.id].emerg ? Math.round(draft.loans[m.id].emerg.due) : 0, fine: 0 };
      } else draft.fineTouched[m.id] = true;
      const e = draft.entries[m.id];
      if (!draft.fineTouched[m.id]) e.fine = suggestedFine(m.id);
    }
    const rows = active.map((m) => {
      const e = draft.entries[m.id], L = draft.loans[m.id];
      const unpaid = S.fines.filter((f) => f.memberId === m.id && f.monthId !== draft.id).reduce((a, f) => a + fineLeft(f), 0);
      const cleared = existing ? S.fines.some((f) => f.memberId === m.id && f.paidMonth === existing.id) : false;
      return `<div class="mrow" data-id="${m.id}">
        <div class="head"><div class="avatar">${esc(initials(m.name))}</div><div class="main"><div class="title">${esc(m.name)}</div></div><div class="mtotal" data-mt></div></div>
        <div class="mline"><span>Hisa</span><input type="number" inputmode="numeric" data-f="shares" value="${num(e.shares)}" step="any" min="0"></div>
        <div class="chips">${[200000, 400000, 1000000, 2000000].map((v) => `<button type="button" data-q="${v}">${short(v)}</button>`).join("")}<button type="button" data-q="0">None</button></div>
        <div class="mline"><span>Jamii ${short(S.settings.jamiiFee)}</span><label class="toggle"><input type="checkbox" data-jamii ${num(e.jamii) ? "checked" : ""}><span></span></label></div>
        ${L.normal ? `<div class="mline"><span>Loan repayment<small>Instalment ${money(L.normal.due)}</small></span><input type="number" inputmode="numeric" data-f="repay" value="${num(e.repay)}"></div>` : ""}
        ${L.emerg ? `<div class="mline"><span>Emergency loan<small>${L.emerg.due ? "Due now " + money(L.emerg.due) : "Owes " + money(L.emerg.bal) + ", pay any time"}</small></span><input type="number" inputmode="numeric" data-f="erepay" value="${num(e.erepay)}"></div>` : ""}
        <div class="mline"><span>Fine<small data-why></small></span><input type="number" inputmode="numeric" data-f="fine" value="${num(e.fine)}"></div>
        ${unpaid || cleared ? `<div class="mline"><span>Pay earlier fines<small>${money(unpaid)} owed</small></span><label class="toggle"><input type="checkbox" data-clear ${cleared ? "checked" : ""}><span></span></label></div>` : ""}
      </div>`;
    }).join("");
    return topbar(existing ? "Edit " + monthLabel(draft.month) : "Record everyone at once", existing ? "month/" + existing.id : "months") + `
      <div class="card blue">
        <div class="grid2"><div class="field"><label>Month</label><input type="month" id="mmonth" value="${draft.month}" ${existing ? "disabled" : ""}></div>
        <div class="field"><label>Bank statement balance</label><input type="number" id="mbank" value="${draft.bank || ""}" placeholder="optional"></div></div>
        <div class="note nomargin">Fines fill in by themselves: ${short(S.settings.missFine)} for no hisa, and ${S.settings.latePct}% of any loan instalment not paid. You can change them.</div>
      </div>
      ${rows}
      ${existing ? `<button class="btn danger block" id="mdel">Delete this month</button>` : ""}
      <div class="totals" id="mtot"></div>`;
  }
  function paintMonth() {
    let shares = 0, jamii = 0, repay = 0, fines = 0;
    for (const id in draft.entries) { const e = draft.entries[id]; shares += num(e.shares); jamii += num(e.jamii); repay += num(e.repay) + num(e.erepay); fines += num(e.fine); }
    document.getElementById("mtot").innerHTML = `<div class="tl"><span>Hisa ${money(shares)}</span><span>Jamii ${money(jamii)}</span></div>
      <div class="tl"><span>Repayments ${money(repay)}</span><span>Fines ${money(fines)}</span></div>
      <div class="tt"><b>${money(shares + jamii + repay)}</b><button class="btn small" id="msave">Save month</button></div>`;
    document.getElementById("msave").onclick = saveMonth;
    document.querySelectorAll(".mrow").forEach((row) => {
      const id = row.dataset.id, e = draft.entries[id];
      row.querySelector("[data-mt]").textContent = short(num(e.shares) + num(e.jamii) + num(e.repay) + num(e.erepay));
      const why = []; if (num(e.shares) <= 0) why.push("no hisa"); const L = draft.loans[id] || {};
      if ((L.normal && num(e.repay) < L.normal.due - 1) || (L.emerg && num(e.erepay) < L.emerg.due - 1)) why.push("instalment short");
      row.querySelector("[data-why]").textContent = why.join(", ");
      row.querySelectorAll("[data-q]").forEach((b) => b.classList.toggle("on", Number(b.dataset.q) === num(e.shares)));
    });
  }
  function bindMonth() {
    if (!document.getElementById("mtot")) return;
    document.querySelectorAll(".mrow").forEach((row) => {
      const id = row.dataset.id, e = draft.entries[id];
      const refreshFine = () => { if (!draft.fineTouched[id]) { e.fine = suggestedFine(id); row.querySelector('[data-f="fine"]').value = e.fine; } };
      row.querySelectorAll("[data-f]").forEach((inp) => inp.addEventListener("input", () => {
        e[inp.dataset.f] = num(inp.value); if (inp.dataset.f === "fine") draft.fineTouched[id] = true; else refreshFine(); paintMonth();
      }));
      row.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { e.shares = Number(b.dataset.q); row.querySelector('[data-f="shares"]').value = e.shares; refreshFine(); paintMonth(); }));
      const j = row.querySelector("[data-jamii]"); j.onchange = () => { e.jamii = j.checked ? S.settings.jamiiFee : 0; paintMonth(); };
      const c = row.querySelector("[data-clear]"); if (c) c.onchange = () => { draft.clear[id] = c.checked; };
      if (c && c.checked) draft.clear[id] = true;
    });
    const mm = document.getElementById("mmonth"); mm.onchange = () => { if (mm.value) { draft.month = mm.value; draft.date = monthEnd(mm.value); } };
    document.getElementById("mbank").oninput = (ev) => (draft.bank = ev.target.value);
    const del = document.getElementById("mdel");
    if (del) del.onclick = () => {
      if (!confirm("Delete this month and its repayments and fines?")) return;
      const mid = draft.id;
      S.months = S.months.filter((m) => m.id !== mid); S.repayments = S.repayments.filter((r) => r.monthId !== mid);
      S.fines = S.fines.filter((f) => f.monthId !== mid); S.fines.forEach((f) => { if (f.paidMonth === mid) { f.paid = false; delete f.paidFull; delete f.paidMonth; delete f.paidDate; } });
      save(); toast("Deleted"); go("months");
    };
    paintMonth();
  }
  function saveMonth() {
    const mid = draft.id || uid();
    if (!draft.id && S.months.some((m) => m.month === draft.month)) { toast(monthLabel(draft.month) + " is already recorded"); return; }
    S.repayments = S.repayments.filter((r) => r.monthId !== mid);
    const oldFines = S.fines.filter((f) => f.monthId === mid);
    S.fines = S.fines.filter((f) => f.monthId !== mid);
    S.fines.forEach((f) => { if (f.paidMonth === mid) { f.paid = false; delete f.paidFull; delete f.paidMonth; delete f.paidDate; } });
    const entries = {};
    for (const id in draft.entries) {
      const e = draft.entries[id], L = draft.loans[id] || {};
      entries[id] = { shares: num(e.shares), jamii: num(e.jamii), repay: L.normal ? num(e.repay) : 0, erepay: L.emerg ? num(e.erepay) : 0, fine: num(e.fine) };
      if (L.normal && num(e.repay) > 0) S.repayments.push({ id: uid(), loanId: L.normal.id, date: draft.date, amount: num(e.repay), monthId: mid });
      if (L.emerg && num(e.erepay) > 0) S.repayments.push({ id: uid(), loanId: L.emerg.id, date: draft.date, amount: num(e.erepay), monthId: mid });
      if (draft.clear[id]) S.fines.forEach((f) => { if (f.memberId === id && !f.paid) { f.paid = true; f.paidFull = true; f.paidDate = draft.date; f.paidMonth = mid; } });
      if (num(e.fine) > 0) {
        const prev = oldFines.find((f) => f.memberId === id);
        S.fines.push({ id: prev ? prev.id : uid(), memberId: id, date: draft.date, amount: num(e.fine), reason: num(e.shares) <= 0 ? "Missed contribution" : "Late repayment", paid: prev ? prev.paid : false, paidDate: prev ? prev.paidDate : undefined, monthId: mid });
      }
    }
    const rec = { id: mid, month: draft.month, date: draft.date, entries, bank: draft.bank === "" ? "" : num(draft.bank), notes: draft.notes || "" };
    const i = S.months.findIndex((m) => m.id === mid); if (i >= 0) S.months[i] = rec; else S.months.push(rec);
    save(); toast("Month saved"); go("month/" + mid);
  }

  /* ================= Loans ================= */
  function loanRow(l) {
    const L = ledger(l), s = loanStatus(l);
    const orig = l.origAmount || l.amount;
    const pct = l.closed ? 100 : l.type === "emergency" ? Math.min(100, (L.paid / (l.amount * (1 + l.rate / 100))) * 100) : Math.min(100, ((orig - L.balance) / orig) * 100);
    return `<a class="row" href="#/loan/${l.id}"><div class="avatar">${esc(initials(mname(l.memberId)))}</div>
      <div class="main"><div class="title">${esc(mname(l.memberId))}${l.type === "emergency" ? ` <span class="pill pink">Emergency</span>` : ""}</div>
      <div class="meta">${money(orig)} · ${fdate(l.origDate || l.date)}</div>${noteLine(l.note)}<div class="progress"><i style="width:${pct.toFixed(0)}%"></i></div></div>
      <div class="end">${statusPill(s)}<small>${l.closed ? fdate(l.closedDate) : money(l.type === "emergency" ? L.owed : L.balance)}</small></div></a>`;
  }
  function viewLoans() {
    const g = groupTotals();
    const order = { overdue: 0, behind: 1, active: 2, cleared: 3, closed: 4 };
    const live = S.loans.filter((l) => !l.closed && !["cleared"].includes(loanStatus(l))).sort((a, b) => order[loanStatus(a)] - order[loanStatus(b)] || b.date.localeCompare(a.date));
    const done = S.loans.filter((l) => l.closed || loanStatus(l) === "cleared").sort((a, b) => b.date.localeCompare(a.date));
    return topbar("Loans", null, `<button class="icon-btn" data-act="newLoan" aria-label="New">${ic("plus")}</button>`) + `
      <div class="stats two"><div class="stat p"><div class="ic">${ic("coins")}</div><small>Principal out</small><b>${money(g.principalOut + g.emergOut)}</b></div>
      <div class="stat"><div class="ic">${ic("bolt")}</div><small>With interest</small><b>${money(g.owedOut)}</b></div></div>
      <div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="newLoan">${ic("plus")}New loan</button><button class="btn ghost" data-act="existingLoan">${ic("book")}Add existing</button></div>
      ${live.length ? `<div class="list">${live.map(loanRow).join("")}</div>` : empty("No current loans.", "coins")}
      ${done.length ? `<div class="section-title"><h2>Closed</h2></div><div class="list">${done.map(loanRow).join("")}</div>` : ""}`;
  }
  function viewLoan(id) {
    const l = S.loans.find((x) => x.id === id); if (!l) return topbar("Loans", "loans") + empty("Loan not found");
    const L = ledger(l), s = loanStatus(l);
    const reps = [...L.rows].reverse();
    const headline = l.closed ? 0 : l.type === "emergency" ? L.owed : L.balance;
    return topbar(l.type === "emergency" ? "Emergency loan" : "Loan", "loans", `<button class="icon-btn" data-act="editLoan" data-id="${l.id}" aria-label="Edit">${ic("edit")}</button>`) + `
      <div class="hero">
        <div class="hero-top"><div><div class="date">${l.closed ? "Closed " + fdate(l.closedDate) : "Taken " + fdate(l.origDate || l.date)}</div><h1 class="gname"><a href="#/member/${l.memberId}">${styledName(mname(l.memberId))}</a></h1></div>${statusPill(s)}</div>
        <div class="hero-rule"></div>
        <div class="eyebrow">${l.type === "emergency" ? "Still to repay" : "Principal balance"}</div>
        <div class="big">${bigMoney(headline)}</div>
        <div class="split"><div><small>${l.type === "emergency" ? "Due by" : "Instalment"}</small><b>${l.type === "emergency" ? fdate(addMonths(l.origDate || l.date, l.months)) : money(l.instalment || 0)}</b></div><div><small>Interest paid</small><b>${money(l.closed ? num(l.interestPaid) : L.interest)}</b></div></div>
      </div>
      <div class="card">
        <div class="kv"><span>Amount</span><b>${money(l.origAmount || l.amount)}</b></div>
        ${l.opening ? `<div class="kv"><span>Balance at ${fdate(l.date)}</span><b>${money(l.amount)}</b></div>` : ""}
        <div class="kv"><span>Interest</span><b>${l.type === "emergency" ? l.rate + "% flat" : l.rate + "% a year, reducing"}</b></div>
        <div class="kv"><span>Term</span><b>${l.months} months</b></div>
        ${!l.closed && l.type !== "emergency" ? `<div class="kv"><span>Still to pay with interest</span><b>${money(L.owed)}</b></div>` : ""}
        ${!l.closed && l.type !== "emergency" && (() => { const ref = [monthEnd(prevMonth(today().slice(0, 7))), S.settings.openingDate].sort().pop(); const od = loanShortfall(l, ref); return od >= 1 ? `<div class="kv"><span>Overdue by ${fdate(ref)}</span><b class="bad-t">${money(od)}</b></div>` : ""; })()}
        ${l.type === "emergency" && !l.closed ? `<div class="kv"><span>Due by</span><b>${fdate(addMonths(l.origDate || l.date, l.months))}</b></div>` : ""}
        ${l.offset ? `<div class="kv"><span>Used to pay off old loans</span><b>${money(l.offset)}</b></div><div class="kv"><span>Cash paid out</span><b>${money(l.amount - l.offset)}</b></div>` : ""}

      </div>
      ${noteCard(l.note, "loanNote", id, "Notes")}
      ${!l.closed && s !== "cleared" ? `<button class="btn block" data-act="repay" data-id="${id}">${ic("plus")}Record a repayment</button>` : ""}
      ${l.closed ? "" : `${reps.length || !(l.history || []).length ? `<div class="section-title"><h2>Repayments</h2></div>` : ""}
      ${reps.length ? `<div class="list">${reps.map((x) => `<a class="row" href="#" data-act="editRepay" data-id="${x.r.id}"><div class="main"><div class="title">${money(x.r.amount)}</div><div class="meta">${fdate(x.r.date)} · interest ${money(x.interest)} · principal ${money(x.principal)}</div>${noteLine(x.r.note || (x.r.monthId ? payNotes((S.months.find((m) => m.id === x.r.monthId) || { entries: {} }).entries[l.memberId]) : ""))}</div><div class="end">${money(x.balance)}<small>left</small></div>${ic("chev").replace("<svg", '<svg class="chev"')}</a>`).join("")}</div>` : (l.history || []).length ? "" : empty("No repayments yet.", "coins")}
      ${histList(l)}`}
      <button class="btn danger block mt" data-act="delLoan" data-id="${id}">Delete loan</button>`;
  }
  // Repayments made before tracking began, taken from the loan schedule workbook
  function histList(l) {
    const h = l.history || []; if (!h.length) return "";
    let bal = l.origAmount || l.amount; const rows = h.map((x) => { bal -= x.p; return { ...x, bal: Math.max(0, bal) }; }).reverse();
    const tot = h.reduce((a, x) => a + x.pi, 0);
    return `<div class="section-title"><h2>Repaid up to ${fdate(S.settings.openingDate)}</h2><span class="muted small">${h.length} payments · ${money(tot)}</span></div>
      <div class="list">${rows.map((x) => `<div class="row"><div class="main"><div class="title">${money(x.pi)}</div><div class="meta">${fdate(x.d)} · interest ${money(x.i)} · principal ${money(x.p)}</div></div><div class="end">${money(x.bal)}<small>left</small></div></div>`).join("")}</div>`;
  }
  const memberOptions = (sel) => S.members.filter((m) => m.active !== false).sort(byName).map((m) => `<option value="${m.id}" ${m.id === sel ? "selected" : ""}>${esc(m.name)}</option>`).join("");

  function loanForm(memberId) {
    if (!S.members.length) { toast("Add members first"); return; }
    const s = S.settings;
    openSheet("New loan", `
      <div class="seg2" id="lt"><button type="button" data-t="normal" class="on">Loan</button><button type="button" data-t="emergency">Emergency</button></div>
      <div class="field"><label>Member</label><select name="memberId" id="lm">${memberOptions(memberId)}</select></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" inputmode="numeric" name="amount" id="la" required min="1"></div>
      <div class="field"><label>Date</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="grid2" id="lterms"><div class="field"><label>Months</label><input type="number" name="months" id="lmo" value="${s.loanMonths}" min="1" max="60"></div>
      <div class="field"><label>Interest % a year</label><input type="number" name="rate" id="lr" value="${s.loanRate}" step="any"></div></div>
      <div class="field" id="loff" hidden><label>Use part of this loan to pay off her old loans</label><div id="lofl"></div></div>
      <div class="note pink" id="lsum"></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note" placeholder="e.g. school fees, approved at December meeting"></div><div class="err" id="lerr"></div>
      <input type="hidden" name="type" id="ltype" value="normal">`,
    (f) => {
      const type = f.get("type"), mid = f.get("memberId"), amount = num(f.get("amount"));
      const problem = loanProblem(type, mid, amount); if (problem) { document.getElementById("lerr").textContent = problem; return false; }
      const months = type === "emergency" ? s.emergMonths : Math.max(1, num(f.get("months")));
      const rate = type === "emergency" ? s.emergRate : num(f.get("rate"));
      const inst = type === "emergency" ? (amount * (1 + rate / 100)) / months : pmt(amount, rate, months);
      const loan = { id: uid(), memberId: mid, type, amount, months, rate, instalment: r2(inst), date: f.get("date") || today(), note: String(f.get("note") || "").trim() };
      // Money that goes straight from the new loan to her old loans never leaves the bank
      const offs = [...document.querySelectorAll("#lofl input")].map((x) => ({ id: x.dataset.loan, a: num(x.value), max: num(x.dataset.max) })).filter((x) => x.a > 0);
      const offTot = offs.reduce((a, x) => a + x.a, 0);
      if (offTot > amount) { document.getElementById("lerr").textContent = "More is going to old loans than the new loan itself"; return false; }
      const over = offs.find((x) => x.a > x.max + 0.01); if (over) { document.getElementById("lerr").textContent = "That is more than she owes on her old loan (" + money(over.max) + ")"; return false; }
      for (const x of offs) S.repayments.push({ id: uid(), loanId: x.id, date: loan.date, amount: x.a, offsetBy: loan.id, note: "Paid from her new loan" });
      if (offTot) loan.offset = offTot;
      S.loans.push(loan); save(); toast("Loan saved"); go("loan/" + loan.id);
    });
    const $ = (i) => document.getElementById(i); let type = "normal";
    const upd = () => {
      const mid = $("lm").value, a = num($("la").value);
      $("lterms").hidden = type === "emergency";
      const olds = liveLoans(mid).filter((l) => (l.type === "emergency" ? ledger(l).owed : ledger(l).balance) >= 1);
      $("loff").hidden = !olds.length;
      if ($("lofl").dataset.mid !== mid) {
        $("lofl").dataset.mid = mid;
        $("lofl").innerHTML = olds.map((l) => { const L = ledger(l), full = l.type === "emergency" ? L.owed : L.balance + (L.balance * l.rate) / 1200;
          return `<div class="off-row"><div class="meta">${l.type === "emergency" ? "Emergency loan" : "Loan"} of ${money(l.origAmount || l.amount)} · to clear it: <b>${money(full)}</b></div>
            <div class="kv"><input type="number" inputmode="numeric" data-loan="${l.id}" data-max="${Math.round(full * 100) / 100}" value="0" min="0" class="mini"><button type="button" class="btn soft small" data-full="${Math.round(full * 100) / 100}">Clear it</button></div></div>`; }).join("");
        $("lofl").querySelectorAll("input").forEach((x) => (x.oninput = upd));
        $("lofl").querySelectorAll("[data-full]").forEach((b) => (b.onclick = () => { b.previousElementSibling.value = b.dataset.full; upd(); }));
      }
      const offTot = [...$("lofl").querySelectorAll("input")].reduce((t, x) => t + num(x.value), 0);
      let html;
      if (type === "emergency") { const tot = a * (1 + s.emergRate / 100); html = `Up to ${money(s.emergMax)} · ${s.emergRate}% · repaid within ${s.emergMonths} months<br>Total to repay <b>${money(tot)}</b>, in any amounts before the deadline`; }
      else { const mo = Math.max(1, num($("lmo").value)), r = num($("lr").value), p = pmt(a, r, mo); html = `Her limit: <b>${money(loanLimit(mid))}</b><br>Instalment <b>${money(p)}</b> a month, <b>${money(p * mo)}</b> in total`; }
      if (offTot) html += `<br>To her old loans <b>${money(offTot)}</b> · cash she receives <b>${money(Math.max(0, a - offTot))}</b>`;
      $("lsum").innerHTML = html; $("lerr").textContent = a ? loanProblem(type, mid, a) || (offTot > a ? "More is going to old loans than the new loan itself" : "") : "";
    };
    $("lt").onclick = (e) => { const b = e.target.closest("[data-t]"); if (!b) return; type = b.dataset.t; $("ltype").value = type; $("lt").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); upd(); };
    ["lm", "la", "lmo", "lr"].forEach((i) => ($(i).oninput = upd)); $("lm").onchange = upd; upd();
  }
  // Change a loan's details after it was entered; repayments stay as they are and the balance is worked out again
  function editLoanForm(id) {
    const l = S.loans.find((x) => x.id === id); if (!l) return;
    const em = l.type === "emergency", f2 = (n) => Math.round(num(n) * 100) / 100;
    const fld = (name, label, v, extra = "") => `<div class="field"><label>${label}</label><input type="${name.includes("ate") && !name.includes("rate") ? "date" : "number"}" name="${name}" value="${v ?? ""}" ${extra}></div>`;
    openSheet("Edit loan", `<div class="note">${esc(mname(l.memberId))} · ${em ? "Emergency loan" : "Loan"}${l.closed ? " · closed" : ""}</div>
      ${l.opening ? `<div class="grid2">${fld("origAmount", "Original amount", f2(l.origAmount || l.amount))}${fld("origDate", "Date taken", l.origDate || "")}</div>
        <div class="grid2">${fld("amount", em ? "Still owed on " + fdate(S.settings.openingDate) + " (with interest)" : "Balance on " + fdate(S.settings.openingDate), f2(em ? l.amount * (1 + l.rate / 100) : l.amount))}${em ? "" : fld("arrears", "Overdue on " + fdate(S.settings.openingDate), f2(l.arrears || 0))}</div>`
        : l.closed ? `<div class="grid2">${fld("amount", "Amount", f2(l.amount))}${fld("date", "Date taken", l.date)}</div>${fld("closedDate", "Date closed", l.closedDate || "")}${fld("interestPaid", "Interest paid", f2(l.interestPaid || 0))}`
        : `<div class="grid2">${fld("amount", "Amount", f2(l.amount))}${fld("date", "Date taken", l.date)}</div>`}
      ${em ? `${fld("rate", "Interest % (flat, once)", l.rate)}` : l.closed ? "" : `<div class="grid2">${fld("months", "Months", l.months, 'min="1" max="120"')}${fld("rate", "Interest % a year", l.rate)}</div>
        ${fld("instalment", "Monthly instalment", f2(l.instalment))}<label class="chip"><input type="checkbox" name="recalc" ${l.opening ? "" : "checked"}> <span>Work out the instalment from the amount, months and interest</span></label>`}
      ${l.offset ? `<div class="note">${money(l.offset)} of this loan went to her old loans. That part stays as it is.</div>` : ""}
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note" value="${esc(l.note || "")}"></div><div class="err" id="elerr"></div>`,
    (f) => {
      const g = (k) => f.get(k), amount = num(g("amount"));
      if (amount <= 0) { document.getElementById("elerr").textContent = "Enter the amount"; return false; }
      if (l.offset && amount < l.offset) { document.getElementById("elerr").textContent = "The loan can't be less than the " + money(l.offset) + " that went to her old loans"; return false; }
      if (g("rate") !== null) l.rate = num(g("rate"));
      if (l.opening) {
        l.origAmount = num(g("origAmount")) || l.origAmount; l.origDate = g("origDate") || l.origDate;
        l.amount = em ? amount / (1 + l.rate / 100) : amount;
        if (!em) { const ar = num(g("arrears")); if (ar !== num(l.arrears)) { l.arrears = ar; delete l.arrearsItems; if (ar) l.arrearsItems = [{ ym: S.settings.openingDate.slice(0, 7), amount: ar }]; } }
      } else { l.amount = amount; if (g("date")) { l.date = g("date"); S.repayments.forEach((r) => { if (r.offsetBy === l.id) r.date = l.date; }); } } // old loans were paid off the day this one was given
      if (l.closed) { l.closedDate = g("closedDate") || l.closedDate; l.interestPaid = num(g("interestPaid")); }
      else if (em) { l.instalment = r2((l.amount * (1 + l.rate / 100)) / Math.max(1, l.months)); }
      else { l.months = Math.max(1, num(g("months")) || l.months); l.instalment = g("recalc") ? r2(pmt(l.opening ? l.amount : l.amount, l.rate, l.months)) : num(g("instalment")) || l.instalment; }
      l.note = String(g("note") || "").trim(); l.edited = today();
      for (const mt of S.months.filter((m) => m.closed && m.entries[l.memberId])) { mt.entries[l.memberId].fine = finesFor(l.memberId, mt); syncMonthFines(mt); }
      save(); toast("Loan updated"); render();
    }, () => { S.loans = S.loans.filter((x) => x.id !== id); S.repayments = S.repayments.filter((r) => r.loanId !== id && r.offsetBy !== id); save(); toast("Deleted"); go("loans"); });
  }
  function loanProblem(type, mid, amount) {
    const s = S.settings;
    if (type === "emergency") { if (amount > s.emergMax) return "Emergency loans go up to " + money(s.emergMax); if (emergLoan(mid)) return "She still has an emergency loan open"; return ""; }
    if (amount > s.loanMax) return "The maximum loan is " + money(s.loanMax);
    const cover = memberTotals(mid).cover;
    if (amount > cover * s.coverRatio) return `Her contributions (${money(cover)}) cover loans up to ${money(cover * s.coverRatio)}`;
    return "";
  }
  function existingLoanForm(memberId) {
    if (!S.members.length) { toast("Add members first"); return; }
    const s = S.settings;
    openSheet("Add an existing loan", `
      <p class="muted nomargin" style="margin-bottom:14px">A loan that is still being repaid on ${fdate(s.openingDate)}.</p>
      <div class="seg2" id="et"><button type="button" data-t="normal" class="on">Loan</button><button type="button" data-t="emergency">Emergency</button></div>
      <input type="hidden" name="type" id="etype" value="normal">
      <div class="field"><label>Member</label><select name="memberId">${memberOptions(memberId)}</select></div>
      <div class="grid2"><div class="field"><label>Original amount</label><input type="number" name="orig" required></div>
      <div class="field"><label>Date taken</label><input type="date" name="origDate" required></div></div>
      <div class="grid2"><div class="field"><label id="ebl">Principal balance</label><input type="number" name="balance" required></div>
      <div class="field" id="einst"><label>Monthly instalment</label><input type="number" name="inst" required></div></div>
      <div class="grid2"><div class="field"><label>Term (months)</label><input type="number" name="months" value="${s.loanMonths}"></div>
      <div class="field"><label id="erl">Interest % a year (reducing)</label><input type="number" name="rate" value="${s.loanRate}" step="any"></div></div>
      <div class="note" id="enote" hidden>Emergency loans: ${s.emergRate}% flat on the amount borrowed, repaid in any amounts within ${s.emergMonths} months.</div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note"></div>`,
    (f) => {
      const type = f.get("type"), emerg = type === "emergency";
      const rate = num(f.get("rate")), orig = num(f.get("orig")), bal = num(f.get("balance"));
      if (emerg && !num(f.get("inst"))) f.set("inst", Math.round((orig * (1 + rate / 100)) / Math.max(1, num(f.get("months")))));
      // Emergency balances are entered as the amount still owed; store as the equivalent principal
      const amount = emerg ? bal / (1 + rate / 100) : bal;
      S.loans.push({ id: uid(), memberId: f.get("memberId"), type, opening: true, amount, origAmount: orig, origDate: f.get("origDate"), date: s.openingDate, months: num(f.get("months")), rate, instalment: num(f.get("inst")), note: String(f.get("note") || "").trim() });
      save(); toast("Loan added"); render();
    });
    document.getElementById("et").onclick = (e) => {
      const b = e.target.closest("[data-t]"); if (!b) return; const t = b.dataset.t; document.getElementById("etype").value = t;
      document.getElementById("et").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      const f = document.querySelector(".sheet"), em = t === "emergency"; f.months.value = em ? s.emergMonths : s.loanMonths; f.rate.value = em ? s.emergRate : s.loanRate;
      document.getElementById("ebl").textContent = em ? "Still owed (with interest)" : "Principal balance";
      document.getElementById("erl").textContent = em ? "Interest % (flat, once)" : "Interest % a year (reducing)";
      document.getElementById("einst").hidden = em; f.inst.required = !em; document.getElementById("enote").hidden = !em;
    };
  }
  function pastLoanForm(memberId) {
    openSheet("Add a past loan", `
      <p class="muted nomargin" style="margin-bottom:14px">A loan that was fully repaid. Kept for her history only.</p>
      <div class="field"><label>Member</label><select name="memberId">${memberOptions(memberId)}</select></div>
      <div class="field"><label>Type</label><select name="type"><option value="normal">Loan</option><option value="emergency">Emergency</option></select></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" name="amount" required></div><div class="field"><label>Months</label><input type="number" name="months" value="24"></div></div>
      <div class="grid2"><div class="field"><label>Date taken</label><input type="date" name="date" required></div><div class="field"><label>Date closed</label><input type="date" name="closedDate" required></div></div>
      <div class="field"><label>Interest paid (optional)</label><input type="number" name="interestPaid"></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note"></div>`,
    (f) => {
      S.loans.push({ id: uid(), memberId: f.get("memberId"), type: f.get("type"), closed: true, amount: num(f.get("amount")), months: num(f.get("months")), rate: f.get("type") === "emergency" ? S.settings.emergRate : S.settings.loanRate, instalment: 0, date: f.get("date"), closedDate: f.get("closedDate"), interestPaid: num(f.get("interestPaid")), note: String(f.get("note") || "").trim() });
      save(); toast("Saved"); render();
    });
  }
  function repayForm(loanId) {
    const l = S.loans.find((x) => x.id === loanId), L = ledger(l);
    openSheet("Record a repayment", `<div class="note">${esc(mname(l.memberId))} · ${l.type === "emergency" ? "owes" : "balance"} <b>${money(l.type === "emergency" ? L.owed : L.balance)}</b></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" inputmode="numeric" name="amount" value="${r2(l.instalment)}" required></div>
      <div class="field"><label>Date</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note"></div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; S.repayments.push({ id: uid(), loanId, amount: a, date: f.get("date") || today(), note: String(f.get("note") || "").trim() }); save(); toast("Saved"); render(); });
  }

  /* ================= More ================= */
  function viewMore() {
    const g = groupTotals();
    const item = (h, i, title, meta) => `<a class="row" href="#/${h}"><div class="avatar">${ic(i)}</div><div class="main"><div class="title">${title}</div><div class="meta">${meta}</div></div>${ic("chev").replace("<svg", '<svg class="chev"')}</a>`;
    return topbar("More") + `<div class="list">
      ${item("reports", "doc", "Reports", "Month-end and year to date")}
      ${item("profit", "piggy", "Profit share", "Share interest by contributions")}
      ${item("jamii", "heart", "Jamii", money(g.jamii))}
      ${item("events", "cal", "Trips & events", S.events.length ? S.events.length + " recorded" : "Trips, AGM and other group spending")}
      ${item("fines", "alert", "Fines", money(g.unpaidFines) + " unpaid")}
      ${item("bank", "bank", "Bank & expenses", "Interest, charges, spending")}
      ${isRO() ? "" : item("settings", "cog", "Settings", "Rules, logins, backup")}
      </div>
      ${isRO() ? `<div class="btn-row mt"><button class="btn ghost" data-act="changePw">${ic("key")}Change password</button><button class="btn ghost" data-act="logout">${ic("out")}Sign out</button></div>` : ""}`;
  }

  /* Jamii */
  // Every movement in the Jamii fund: the workbook's social summary up to the opening date, then what the app records
  function jamiiStatement(upto = "9999-12-31") {
    const s = S.settings, rows = [], hist = (S.history && S.history.social) || [];
    if (hist.length) hist.forEach((x) => rows.push({ d: x.d, label: x.label, amount: x.amount, parts: x.parts, before: true }));
    else rows.push({ d: s.openingDate, label: "Jamii balance", amount: s.openingJamii, before: true });
    rows.sort((a, b) => (b.amount > 0) - (a.amount > 0) || a.d.localeCompare(b.d)); // money in first, then spending by date
    const after = [];
    for (const mt of [...S.months].sort((a, b) => a.month.localeCompare(b.month))) {
      if (mt.date > upto) continue;
      const parts = Object.entries(mt.entries).map(([id, e]) => ({ memberId: id, amount: num(e.jamii) })).filter((x) => x.amount);
      const tot = parts.reduce((a, x) => a + x.amount, 0); if (tot) after.push({ d: mt.date, label: "Jamii contributions, " + monthLabel(mt.month), amount: tot, parts });
    }
    for (const p of S.payouts) if (p.date <= upto && p.fromJamii) after.push({ d: p.date, label: "Rambi rambi, " + first(mname(p.memberId)) + " (" + p.label + ")", amount: -p.fromJamii });
    for (const x of S.txns) if (x.type === "expense" && x.fund === "jamii" && !x.opening && x.date <= upto) after.push({ d: x.date, label: x.desc || "Expense", amount: -x.amount });
    for (const p of S.eventPays) { const ev = S.events.find((e) => e.id === p.eventId); if (ev && ev.fund === "jamii" && !p.opening && p.date <= upto) after.push({ d: p.date, label: ev.name + ", " + first(mname(p.memberId)), amount: p.amount }); }
    after.sort((a, b) => a.d.localeCompare(b.d));
    let bal = 0; return rows.concat(after).map((r) => ({ ...r, bal: (bal += r.amount) }));
  }
  function stmtList(rows) {
    return `<div class="list stmt">${[...rows].reverse().map((r) => {
      const body = `<div class="main"><div class="title wrap">${esc(r.label)}</div><div class="meta">${fdate(r.d)}${r.parts ? " · " + r.parts.length + (r.parts.length > 1 ? " members" : " member") : ""}</div></div>
        <div class="end"><span class="${r.amount < 0 ? "bad-t" : "ok-t"}">${r.amount < 0 ? "−" : "+"}${money(Math.abs(r.amount))}</span><small>${money(r.bal)}</small></div>`;
      return r.parts ? `<details class="row stmt-row"><summary>${body}</summary><div class="parts">${r.parts.map((x) => `<div><span>${esc(mname(x.memberId))}</span><b>${money(x.amount)}</b></div>`).join("")}</div></details>` : `<div class="row">${body}</div>`;
    }).join("")}</div>`;
  }
  function viewJamii() {
    const g = groupTotals(), s = S.settings; const list = [...S.payouts].sort((a, b) => b.date.localeCompare(a.date));
    const spend = S.txns.filter((x) => x.type === "expense" && x.fund === "jamii" && !x.opening).sort((a, b) => b.date.localeCompare(a.date));
    return topbar("Jamii", "more") + `
      <div class="hero"><div class="eyebrow">Jamii fund</div><div class="big">${bigMoney(g.jamii)}</div>
        <div class="split"><div><small>Collected since ${fdate(s.openingDate)}</small><b>${money(g.jamiiIn)}</b></div><div><small>Rambi rambi paid</small><b>${money(g.payouts)}</b></div></div></div>
      <div class="card"><h3>Rambi rambi</h3>
        <div class="kv"><span>Parent or child</span><b>${money(s.payParent)}</b></div><div class="kv"><span>Parent-in-law</span><b>${money(s.payInlaw)}</b></div><div class="kv"><span>Member (to her family)</span><b>${money(s.payMember)}</b></div>
        <p class="muted small">If the Jamii fund is short, the rest comes from the main fund.</p></div>
      <button class="btn block" data-act="addPayout" style="margin-bottom:16px">${ic("heart")}Record rambi rambi</button>
      ${list.length ? `<div class="list">${list.map((p) => `<div class="row"><div class="avatar">${esc(initials(mname(p.memberId)))}</div><div class="main"><div class="title">${esc(mname(p.memberId))}</div><div class="meta">${esc(p.label)} · ${fdate(p.date)}${p.fromMain ? " · " + money(p.fromMain) + " from main fund" : ""}</div></div><div class="end">${money(p.amount)}</div><button class="icon-btn sm" data-act="delPayout" data-id="${p.id}" aria-label="Delete">×</button></div>`).join("")}</div>` : empty("No rambi rambi paid since " + fdate(s.openingDate) + ".")}
      ${spend.length ? `<div class="section-title"><h2>Other Jamii spending</h2></div><div class="list">${spend.map(txnRow).join("")}</div>` : ""}
      ${(() => { const st = jamiiStatement(), inT = st.filter((r) => r.amount > 0).reduce((a, r) => a + r.amount, 0), outT = st.filter((r) => r.amount < 0).reduce((a, r) => a - r.amount, 0);
        return `<div class="section-title"><h2>Money in and out</h2><span class="muted small">Newest first · balance after each</span></div>
        <div class="stats two"><div class="stat"><div class="ic">${ic("plus")}</div><small>Money in</small><b>${money(inT)}</b></div><div class="stat p"><div class="ic">${ic("doc")}</div><small>Money out</small><b>${money(outT)}</b></div></div>
        ${stmtList(st)}`; })()}`;
  }
  function payoutForm() {
    const s = S.settings;
    const kinds = [["parent", "Parent", s.payParent], ["child", "Child", s.payParent], ["inlaw", "Parent-in-law", s.payInlaw], ["member", "Member", s.payMember]];
    openSheet("Record rambi rambi", `
      <div class="field"><label>Member</label><select name="memberId">${memberOptions()}</select></div>
      <div class="field"><label>Loss of</label><div class="checks" id="pk">${kinds.map(([k, l, a], i) => `<label class="chip"><input type="radio" name="kind" value="${k}" data-a="${a}" ${i === 0 ? "checked" : ""}>${l}</label>`).join("")}</div></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" name="amount" id="pa" value="${s.payParent}" required></div><div class="field"><label>Date</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="note" id="pn"></div>`,
    (f) => {
      const amount = num(f.get("amount")); if (amount <= 0) return false;
      const jam = Math.max(0, groupTotals(f.get("date")).jamii); const fromJamii = Math.min(amount, jam);
      const k = kinds.find((x) => x[0] === f.get("kind"));
      S.payouts.push({ id: uid(), memberId: f.get("memberId"), kind: k[0], label: k[1], amount, date: f.get("date") || today(), fromJamii, fromMain: amount - fromJamii });
      save(); toast("Saved"); render();
    });
    const pa = document.getElementById("pa"), pn = document.getElementById("pn");
    const upd = () => { const j = Math.max(0, groupTotals().jamii), a = num(pa.value); pn.textContent = a > j ? `Jamii has ${money(j)}. ${money(a - j)} will come from the main fund.` : `Paid from the Jamii fund (${money(j)} available).`; };
    document.getElementById("pk").onchange = (e) => { if (e.target.dataset.a) { pa.value = e.target.dataset.a; upd(); } };
    pa.oninput = upd; upd();
  }

  /* Fines */
  function fineRow(f) {
    return `<button class="row tap" data-act="fineInfo" data-id="${f.id}"><div class="avatar">${esc(initials(mname(f.memberId)))}</div>
      <div class="main"><div class="title">${esc(mname(f.memberId))}</div><div class="meta">${esc(f.reason)}${/\d{4}/.test(f.reason) ? "" : " · " + fdate(f.date)}${f.items && f.items.length ? ` · ${f.items.length} item${f.items.length > 1 ? "s" : ""}` : ""}</div>${noteLine(f.note)}</div>
      <div class="end">${money(f.amount)}${fineStatus(f)}</div>${ic("chev").replace("<svg", '<svg class="chev"')}</button>`;
  }
  function fineStatus(f) {
    const left = fineLeft(f), paid = finePaidBy(f);
    if (f.amount < 1 && f.items && f.items.some((x) => x.waived)) return `<span class="pill ok">Waived</span>`;
    if (left < 1) return `<span class="pill ok">Paid ${fdate(f.paidDate || f.date)}</span>`;
    return paid >= 1 ? `<span class="pill pink">${money(left)} left</span>` : `<span class="pill bad">Unpaid</span>`;
  }
  function fineInfo(id) {
    const f = S.fines.find((x) => x.id === id); if (!f) return;
    const month = f.monthId ? S.months.find((m) => m.id === f.monthId) : null;
    if ((!f.items || !f.items.length) && month) f.items = fineItems(f.memberId, month);
    const items = f.items || [], waivedN = items.filter((x) => x.waived).length;
    openSheet(mname(f.memberId), `
      <div class="kv"><span>Fine</span><b>${esc(f.reason)}</b></div>
      <div class="kv"><span>Date</span><b>${fdate(f.date)}</b></div>
      ${month ? `<div class="kv"><span>Month</span><b>${monthLabel(month.month)}</b></div>` : ""}
      <div class="kv"><span>Paid so far</span><b>${money(finePaidBy(f))}</b></div>
      <div class="kv"><span>Still to pay</span><b class="${fineLeft(f) >= 1 ? "bad-t" : ""}">${money(fineLeft(f))}</b></div>
      ${finePays(f).length ? `<div class="section-title"><h2>Payments towards it</h2></div><div class="list">${finePays(f).map((x) => `<div class="row"><div class="main"><div class="title">${money(x.amount)}</div><div class="meta">${fdate(x.date)}</div></div></div>`).join("")}</div>` : ""}
      ${items.length ? `<div class="section-title"><h2>What it is for</h2>${waivedN ? `<span class="muted small">${waivedN} waived</span>` : ""}</div><div class="list">${items.map((x, k) => `<div class="row ${x.waived ? "waived" : ""}"><div class="main"><div class="title wrap" style="font-size:14px">${esc(x.label)}</div>${x.waived ? `<div class="meta">Waived${x.waiveNote ? ": " + esc(x.waiveNote) : ""}</div>` : ""}</div><div class="end ${x.amount < 0 || x.waived ? "" : "bad-t"}">${x.amount < 0 ? "−" : ""}${money(Math.abs(x.amount))}</div>${x.amount > 0 && !isRO() ? (x.manual && f.items.length > 1 ? `<button type="button" class="icon-btn sm" data-act="delFineLine" data-id="${f.id}" data-i="${k}" aria-label="Remove">×</button>` : "") + `<button type="button" class="btn ${x.waived ? "soft" : "ghost"} small" data-act="waiveItem" data-id="${f.id}" data-i="${k}">${x.waived ? "Undo" : "Waive"}</button>` : ""}</div>`).join("")}
        <div class="row"><div class="main"><div class="title">Total</div></div><div class="end"><b>${money(f.amount)}</b></div></div></div>` : ""}
      ${isRO() ? "" : `<button type="button" class="btn ghost block" data-act="addFineLine" data-id="${f.id}" style="margin-bottom:12px">${ic("plus")}Add to this fine</button>`}
      ${f.note ? `<div class="note">${esc(f.note)}</div>` : ""}
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note" value="${esc(f.note || "")}" placeholder="e.g. agreed to pay at the next meeting"></div>
      ${fineLeft(f) >= 1 ? `<div class="grid2"><div class="field"><label>Pay towards it</label><input type="number" inputmode="numeric" name="payAmt" min="0" max="${Math.ceil(fineLeft(f))}" placeholder="0"></div><div class="field"><label>Date paid</label><input type="date" name="paidDate" value="${today()}"></div></div>` : ""}
      <label class="chip"><input type="checkbox" name="paid" ${f.paidFull ? "checked" : ""}> <span>Mark the whole fine as paid</span></label>`,
    (fd) => {
      f.note = String(fd.get("note") || "").trim();
      const pa = Math.min(num(fd.get("payAmt")), fineLeft(f));
      if (pa > 0) (f.payments || (f.payments = [])).push({ id: uid(), date: fd.get("paidDate") || today(), amount: Math.round(pa * 100) / 100 });
      if (fd.get("paid")) { f.paidFull = true; f.paid = true; f.paidDate = f.paidDate || fd.get("paidDate") || today(); } else { delete f.paidFull; delete f.paidMonth; }
      settleFine(f);
      save(); toast("Saved"); render();
    }, () => { S.fines = S.fines.filter((x) => x.id !== id); save(); render(); });
  }
  function viewFines() {
    const list = [...S.fines].sort((a, b) => (fineLeft(a) < 1) - (fineLeft(b) < 1) || b.date.localeCompare(a.date)); const g = groupTotals();
    return topbar("Fines", "more", `<button class="icon-btn" data-act="addFine" aria-label="Add">${ic("plus")}</button>`) + `
      <div class="stats two"><div class="stat p"><div class="ic">${ic("alert")}</div><small>Unpaid</small><b>${money(g.unpaidFines)}</b></div>
      <div class="stat"><div class="ic">${ic("check")}</div><small>Paid since ${fdate(S.settings.openingDate)}</small><b>${money(g.finesIn)}</b></div></div>
      <button class="btn block" data-act="addFine" style="margin-bottom:16px">${ic("plus")}Add a fine</button>
      ${list.length ? `<div class="list">${list.map(fineRow).join("")}</div>` : empty("No fines.")}`;
  }
  const FINE_REASONS = ["Missed hisa", "Late loan instalment", "Late emergency loan", "Missed Jamii", "Late to a meeting", "Other"];
  function fineForm(mid) {
    openSheet("Add a fine", `<div class="field"><label>Member</label><select name="memberId">${memberOptions(mid)}</select></div>
      <div class="field"><label>What it is for</label><select name="kind" id="fk">${FINE_REASONS.map((r) => `<option>${r}</option>`).join("")}</select></div>
      <div class="field" id="fkw"><label>Details <span class="muted">(optional)</span></label><input type="text" name="detail" placeholder="e.g. November 2026"></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" name="amount" value="${S.settings.missFine}" required></div><div class="field"><label>Date</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note"></div>`,
    (f) => {
      const a = num(f.get("amount")); if (a <= 0) return false;
      const label = [f.get("kind"), String(f.get("detail") || "").trim()].filter(Boolean).join(", ");
      S.fines.push({ id: uid(), memberId: f.get("memberId"), reason: label, amount: a, date: f.get("date") || today(), paid: false, manual: true, note: String(f.get("note") || "").trim() || undefined, items: [{ label, amount: a, manual: true }] });
      save(); toast("Fine added"); render();
    });
  }
  // Add a line to an existing fine, or take off a line that was added by hand
  function fineLineForm(fid) {
    const f = S.fines.find((x) => x.id === fid); if (!f) return;
    openSheet("Add to this fine", `<div class="note">${esc(mname(f.memberId))} · ${esc(f.reason)}</div>
      <div class="field"><label>What it is for</label><input type="text" name="label" required placeholder="e.g. Penalty on November hisa"></div>
      <div class="field"><label>Amount</label><input type="number" name="amount" required></div>`,
    (fd) => {
      const a = num(fd.get("amount")), label = String(fd.get("label") || "").trim(); if (!a || !label) return false;
      if (!f.items || !f.items.length) f.items = [{ label: f.reason, amount: f.amount }];
      f.items.push({ label, amount: a, manual: true }); f.amount = fineTotal(f.items);
      const mt = f.monthId && S.months.find((m) => m.id === f.monthId); if (mt && mt.entries[f.memberId]) mt.entries[f.memberId].fine = f.amount;
      settleFine(f); save(); toast("Added"); setTimeout(() => fineInfo(fid), 0); render();
    });
  }

  /* Bank & expenses */
  const TX = { bankInterest: "Bank interest", bankCharge: "Bank charges", expense: "Expense" };
  function txnRow(x) {
    const sign = x.type === "bankInterest" ? "+" : "−";
    return `<div class="row"><div class="avatar">${ic(x.type === "expense" ? "doc" : "bank")}</div><div class="main"><div class="title">${esc(x.desc || TX[x.type])}</div><div class="meta">${x.type === "expense" ? (x.fund === "jamii" ? "Jamii" : "Main fund") : TX[x.type]} · ${fdate(x.date)}</div></div>
      <div class="end ${x.type === "bankInterest" ? "" : "bad-t"}">${sign} ${money(x.amount)}</div><button class="icon-btn sm" data-act="delTxn" data-id="${x.id}" aria-label="Delete">×</button></div>`;
  }
  // Every movement of money in and out of the bank since the opening balance, like a bank statement
  function bankStatement() {
    const s = S.settings, rows = [], by = {}, add = (d, mid, k, a) => { if (!a) return; const key = d + "|" + mid; const r = by[key] || (by[key] = { d, mid, parts: {}, amount: 0 }); r.parts[k] = (r.parts[k] || 0) + a; r.amount += a; };
    for (const mt of S.months) for (const mid in mt.entries) {
      const e = mt.entries[mid], pays = e.pays && e.pays.length ? e.pays : null;
      if (pays) { let sh = 0, jm = 0; for (const p of pays) { add(p.date || mt.date, mid, "Hisa", num(p.shares)); add(p.date || mt.date, mid, "Jamii", num(p.jamii)); sh += num(p.shares); jm += num(p.jamii); }
        add(mt.date, mid, "Hisa", r2(num(e.shares) - sh)); add(mt.date, mid, "Jamii", r2(num(e.jamii) - jm)); }
      else { add(mt.date, mid, "Hisa", num(e.shares)); add(mt.date, mid, "Jamii", num(e.jamii)); }
      add(mt.date, mid, "Annual", num(e.annual));
    }
    for (const r of S.repayments) if (!r.offsetBy) { const l = S.loans.find((x) => x.id === r.loanId); if (l) add(r.date, l.memberId, l.type === "emergency" ? "Emergency loan" : "Loan", r.amount); }
    for (const f of S.fines) { for (const p of f.payments || []) add(p.date, f.memberId, "Fines", p.amount); const rest = finePaidBy(f) - (f.payments || []).reduce((a, p) => a + p.amount, 0); if (rest >= 0.01) add(f.paidDate || f.date, f.memberId, "Fines", rest); }
    for (const p of S.eventPays) if (!p.opening) { const ev = S.events.find((e) => e.id === p.eventId); add(p.date, p.memberId, ev ? ev.name : "Trip", p.amount); }
    for (const r of Object.values(by)) rows.push({ d: r.d, label: "Payment from " + mname(r.mid), meta: Object.entries(r.parts).map(([k, v]) => k + " " + money(v)).join(" · "), amount: r.amount });
    for (const l of S.loans) if (!l.closed && !l.opening) rows.push({ d: l.date, label: (l.type === "emergency" ? "Emergency loan to " : "Loan to ") + mname(l.memberId), meta: l.offset ? `${money(l.amount)} less ${money(l.offset)} used to pay off her old loans` : "", amount: -(l.amount - num(l.offset)) });
    for (const p of S.payouts) rows.push({ d: p.date, label: "Rambi rambi: " + p.label + " (" + first(mname(p.memberId)) + ")", meta: "", amount: -p.amount });
    for (const x of S.txns) if (!x.opening) rows.push({ d: x.date, label: x.desc || TX[x.type], meta: TX[x.type], amount: x.type === "bankInterest" ? x.amount : -x.amount });
    for (const pr of S.profits) rows.push({ d: pr.date, label: "Profit share paid out", meta: "", amount: -pr.lines.reduce((a, l) => a + l.paid, 0) });
    rows.sort((a, b) => a.d.localeCompare(b.d) || b.amount - a.amount);
    let bal = num(s.openingBank);
    return { opening: bal, rows: rows.filter((r) => Math.abs(r.amount) >= 0.01).map((r) => ({ ...r, bal: (bal = r2(bal + r.amount)) })) };
  }
  function viewBank() {
    const g = groupTotals(); const list = [...S.txns].sort((a, b) => b.date.localeCompare(a.date));
    return topbar("Bank & expenses", "more") + `
      <div class="stats"><div class="stat"><div class="ic">${ic("bolt")}</div><small>Bank interest</small><b>${money(g.bankInt)}</b></div>
      <div class="stat p"><div class="ic">${ic("bank")}</div><small>Bank charges</small><b>${money(g.bankChg)}</b></div>
      <div class="stat p"><div class="ic">${ic("doc")}</div><small>Expenses</small><b>${money(g.expenses)}</b></div>
      <div class="stat"><div class="ic">${ic("piggy")}</div><small>Bank balance</small><b>${money(g.bank)}</b></div></div>
      <button class="btn block" data-act="addTxn" style="margin-bottom:16px">${ic("plus")}Add an entry</button>
      ${list.length ? `<div class="list">${list.map(txnRow).join("")}</div>` : empty("Add bank interest, charges and group spending here so the bank balance stays right.", "bank")}
      ${(() => { const B = bankStatement(), T = today(), shown = B.rows.filter((r) => r.d <= T);
        return `<div class="section-title"><h2>Bank statement</h2><span class="muted small">Newest first · balance after each</span></div>
        <div class="list stmt">${[...shown].reverse().map((r) => `<div class="row"><div class="main"><div class="title wrap">${esc(r.label)}</div><div class="meta">${fdate(r.d)}${r.meta ? " · " + esc(r.meta) : ""}</div></div>
          <div class="end"><span class="${r.amount < 0 ? "bad-t" : "ok-t"}">${r.amount < 0 ? "−" : "+"}${money(Math.abs(r.amount))}</span><small>${money(r.bal)}</small></div></div>`).join("")}
          <div class="row"><div class="main"><div class="title">Opening balance</div><div class="meta">${fdate(S.settings.openingDate)}</div></div><div class="end"><b>${money(B.opening)}</b></div></div></div>
        ${B.rows.length > shown.length ? `<p class="muted small">${B.rows.length - shown.length} entries dated after today are not shown yet.</p>` : ""}`; })()}`;
  }
  function txnForm(presetEvent) {
    openSheet("Add an entry", `
      <div class="field"><label>Type</label><select name="type" id="tt">${Object.entries(TX).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></div>
      <div class="field" id="tf" hidden><label>Paid from</label><select name="fund"><option value="main">Main fund</option><option value="jamii">Jamii fund</option></select></div>
      ${S.events.length ? `<div class="field" id="tev" hidden><label>For a trip or event</label><select name="eventId"><option value="">None</option>${S.events.map((e) => `<option value="${e.id}" ${e.id === presetEvent ? "selected" : ""}>${esc(e.name)}</option>`).join("")}</select></div>` : ""}
      <div class="field"><label>Description</label><input type="text" name="desc" placeholder="optional"></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" name="amount" required></div><div class="field"><label>Date</label><input type="date" name="date" value="${today()}"></div></div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; const isExp = f.get("type") === "expense"; S.txns.push({ id: uid(), type: f.get("type"), fund: isExp ? f.get("fund") : "main", eventId: isExp ? f.get("eventId") || "" : "", desc: String(f.get("desc")).trim(), amount: a, date: f.get("date") || today() }); save(); toast("Saved"); render(); });
    const tt = document.getElementById("tt"), tev = document.getElementById("tev");
    const sync = () => { document.getElementById("tf").hidden = tt.value !== "expense"; if (tev) tev.hidden = tt.value !== "expense"; };
    if (presetEvent) { tt.value = "expense"; const ev = S.events.find((e) => e.id === presetEvent); document.querySelector('.sheet [name="fund"]').value = ev ? ev.fund : "main"; }
    tt.onchange = sync; sync();
  }

  /* ================= Reports ================= */
  /* ================= Reports ================= */
  // Month columns run from the first month of the imported history to the report month.
  const H = () => S.history || null;
  function histVal(kind, mid, ym) {
    const h = H(); if (!h || !h[kind]) return null;
    const [y0, m0] = h[kind].start.split("-").map(Number), [y, m] = ym.split("-").map(Number);
    const i = (y - y0) * 12 + (m - m0); const arr = h[kind].values[mid];
    return arr && i >= 0 && i < arr.length ? num(arr[i]) : null;
  }
  function reportMonths(upto) {
    const h = H(), end = upto.slice(0, 7);
    let ym = h && h.shares ? h.shares.start : nextMonth(S.settings.openingDate.slice(0, 7));
    const out = []; while (ym <= end) { out.push(ym); ym = nextMonth(ym); } return out;
  }
  const inTracking = (ym) => ym > S.settings.openingDate.slice(0, 7);
  function memberMonth(kind, mid, ym) {
    if (!inTracking(ym)) return histVal(kind, mid, ym) || 0;
    if (kind === "fines") return S.fines.filter((f) => f.memberId === mid).reduce((a, f) => a + finePaidBy(f, monthEnd(ym)) - finePaidBy(f, dayBefore(ym + "-01")), 0);
    const mt = S.months.find((m) => m.month === ym); const e = mt && mt.entries[mid];
    return e ? num(e[kind]) : 0;
  }
  function groupMonth(kind, ym) {
    if (!inTracking(ym)) { const h = H(); return h && h[kind] ? num(h[kind][ym]) : 0; }
    const inM = (d) => d && d.slice(0, 7) === ym;
    if (kind === "bankNet") return S.txns.filter((x) => inM(x.date) && x.type !== "expense").reduce((a, x) => a + (x.type === "bankInterest" ? x.amount : -x.amount), 0);
    return -(S.txns.filter((x) => inM(x.date) && x.type === "expense").reduce((a, x) => a + x.amount, 0) + S.payouts.filter((p) => inM(p.date)).reduce((a, p) => a + p.amount, 0));
  }
  function resolveYm(ym) {
    if (ym === "latest" || !ym) { const t = today().slice(0, 7); const l = [...S.months].map((m) => m.month).filter((m) => m <= t).sort().pop(); return l || "opening"; }
    return ym;
  }
  function viewReports() {
    const yr = ytdRange();
    const months = [...new Set(S.months.map((m) => m.month))].filter((m) => m <= today().slice(0, 7)).sort().reverse();
    const pick = (base) => [...months.map((ym) => `<a class="row" href="#/${base}/${ym}">${dblock(ym)}<div class="main"><div class="title">${monthLabel(ym)}</div><div class="meta">As at ${fdate(monthEnd(ym))}</div></div>${ic("chev").replace("<svg", '<svg class="chev"')}</a>`),
      `<a class="row" href="#/${base}/opening"><div class="dblock"><b>Open</b><small>${S.settings.openingDate.slice(0, 4)}</small></div><div class="main"><div class="title">Opening balances</div><div class="meta">As at ${fdate(S.settings.openingDate)}</div></div>${ic("chev").replace("<svg", '<svg class="chev"')}</a>`].join("");
    return topbar("Reports", "more") + `
      <a class="card ytd-card" href="#/report/latest"><div><div class="eyebrow">General report</div><b>Contributions, Jamii, fines, loans and funds</b></div>${ic("chev")}</a>
      <a class="card ytd-card blue-card" href="#/schedule/latest"><div><div class="eyebrow">Loan amortisation schedule</div><b>Every loan, month by month</b></div>${ic("chev")}</a>
      <a class="card ytd-card plain-card" href="#/report/ytd"><div><div class="eyebrow">Year to date</div><b>${fdate(yr.from)} to ${fdate(yr.to)}</b></div>${ic("chev")}</a>
      <div class="section-title"><h2>General report by month</h2></div><div class="list">${pick("report")}</div>
      <div class="section-title"><h2>Amortisation schedule by month</h2></div><div class="list">${pick("schedule")}</div>`;
  }

  /* ---------- General report (like the Ladies Kikoba workbook) ---------- */
  function generalData(ym) {
    ym = resolveYm(ym);
    const opening = ym === "opening", upto = opening ? S.settings.openingDate : monthEnd(ym);
    const months = reportMonths(upto), g = groupTotals(upto), mt = opening ? null : S.months.find((m) => m.month === ym);
    const members = S.members.filter((m) => m.active !== false || memberTotals(m.id, upto).total).sort(byName).map((m, i) => {
      const t = memberTotals(m.id, upto);
      const by = (kind) => months.map((x) => memberMonth(kind, m.id, x));
      return { n: i + 1, m, t, shares: by("shares"), jamii: by("jamii"), fines: by("fines") };
    });
    const bankNet = months.map((x) => groupMonth("bankNet", x)), expenses = months.map((x) => groupMonth("expenses", x));
    const loans = S.loans.filter((l) => !l.closed && l.date <= upto).map((l) => ({ l, L: ledger(l, upto), s: loanStatus(l, upto) })).filter((x) => (x.l.type === "emergency" ? x.L.owed : x.L.balance) >= 1);
    const overdue = members.map((x) => {
      const ls = loans.filter((y) => y.l.memberId === x.m.id);
      const loan = ls.filter((y) => y.l.type !== "emergency").reduce((a, y) => a + loanShortfall(y.l, upto), 0);
      const emerg = ls.filter((y) => y.l.type === "emergency" && addMonths(y.l.origDate || y.l.date, y.l.months) <= upto).reduce((a, y) => a + y.L.owed, 0);
      return { m: x.m, loan, emerg, fines: x.t.unpaidFines, total: loan + emerg + x.t.unpaidFines };
    }).filter((o) => o.total >= 1);
    return { ym, opening, upto, months, g, mt, members, bankNet, expenses, loans, overdue, title: opening ? "Opening balances" : monthLabel(ym) };
  }
  // On screen and in the PDF, months before the last 12 are folded into one "Earlier" column
  function foldCols(months, n = 12) { const cut = Math.max(0, months.length - n); return { cut, show: months.slice(cut) }; }
  const fold = (arr, cut) => (cut ? [arr.slice(0, cut).reduce((a, v) => a + v, 0)] : []).concat(arr.slice(cut));
  const mHead = (months, cut) => (cut ? [`<th>Earlier</th>`] : []).concat(months.slice(cut).map((x) => `<th>${monthShort(x)} ${x.slice(2, 4)}</th>`)).join("");
  function viewGeneral(ym) {
    const R = generalData(ym), g = R.g, T = (x) => `<td class="n">${x ? fmt(x) : "-"}</td>`, Tb = (x) => `<td class="n b">${fmt(x)}</td>`;
    const { cut } = foldCols(R.months);
    const colSum = (rows, k) => R.months.map((_, i) => rows.reduce((a, r) => a + r[k][i], 0));
    const sum = (f) => R.members.reduce((a, x) => a + f(x), 0);
    const bankStmt = R.mt && R.mt.bank !== "" && R.mt.bank != null ? num(R.mt.bank) : null;
    const monthTable = (title, k, total) => `<h2>${title}</h2><div class="rp-scroll"><table class="wide"><thead><tr><th>#</th><th>Name</th>${mHead(R.months, cut)}<th>Total</th></tr></thead>
      <tbody>${R.members.map((x) => `<tr><td>${x.n}</td><td class="nm">${esc(x.m.name)}</td>${fold(x[k], cut).map(T).join("")}${Tb(total(x))}</tr>`).join("")}</tbody>
      <tfoot><tr><td></td><td>Total</td>${fold(colSum(R.members, k), cut).map(T).join("")}${Tb(sum(total))}</tr></tfoot></table></div>`;
    const tb = tripBalances(R.upto);
    const bankRows = R.months.map((x, i) => ({ x, net: R.bankNet[i], exp: R.expenses[i] })).filter((r) => r.net || r.exp);
    return `<div class="no-print">${topbar("General report", "reports")}
      <div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="printReport">${ic("print")}Save as PDF</button><button class="btn ghost" data-act="excelGeneral" data-id="${R.ym}">${ic("sheet")}Excel</button></div></div>
      <div class="report" id="report">
        <div class="rp-head"><div><div class="rp-kicker">General report</div><h1>${styledName(S.settings.groupName)}</h1></div><div class="rp-date"><b>${esc(R.title)}</b><span>As at ${fdate(R.upto)}</span></div></div>
        <div class="rp-tiles">
          <div><small>Bank balance</small><b>${money(g.bank)}</b></div><div><small>Total contributions</small><b>${money(g.contributions)}</b></div>
          <div><small>Loans out (principal)</small><b>${money(g.principalOut + g.emergOut)}</b></div><div><small>Jamii fund</small><b>${money(g.jamii)}</b></div>
        </div>
        <h2>Main summary</h2>
        <div class="rp-scroll"><table class="wide"><thead><tr><th>#</th><th>Name</th><th>Annual</th><th>Social</th><th>Fines paid</th>${mHead(R.months, cut)}<th>Total</th><th>Loans balance (principal)</th><th>Paid interest</th></tr></thead>
        <tbody>${R.members.map((x) => `<tr><td>${x.n}</td><td class="nm">${esc(x.m.name)}</td>${T(x.t.annual)}${T(x.t.jamii)}${T(x.t.fines)}${fold(x.shares, cut).map(T).join("")}${Tb(x.t.total)}<td class="n pk">${x.t.principal >= 1 ? fmt(x.t.principal) : "-"}</td>${T(x.t.interest)}</tr>`).join("")}
          <tr class="sub"><td></td><td class="nm">Interest & bank charges</td><td></td><td></td><td></td>${fold(R.bankNet, cut).map(T).join("")}${Tb(R.bankNet.reduce((a, v) => a + v, 0))}<td></td><td></td></tr>
          <tr class="sub"><td></td><td class="nm">Other expenses</td><td></td><td></td><td></td>${fold(R.expenses, cut).map(T).join("")}${Tb(R.expenses.reduce((a, v) => a + v, 0))}<td></td><td></td></tr></tbody>
        <tfoot><tr><td></td><td>Ground total</td>${T(sum((x) => x.t.annual))}${T(sum((x) => x.t.jamii))}${T(sum((x) => x.t.fines))}${fold(colSum(R.members, "shares"), cut).map(T).join("")}${Tb(sum((x) => x.t.total) + R.bankNet.reduce((a, v) => a + v, 0) + R.expenses.reduce((a, v) => a + v, 0))}${T(sum((x) => x.t.principal))}${T(sum((x) => x.t.interest))}</tr></tfoot></table></div>
        <table class="rp-funds"><tbody>
          <tr class="b"><td>Bank balance (system)</td>${Tb(g.bank)}</tr>
          ${bankStmt != null ? `<tr><td>Bank balance (statement) as at ${fdate(R.upto)}</td>${Tb(bankStmt)}</tr><tr class="${Math.abs(bankStmt - g.bank) >= 1 ? "pk" : ""}"><td>Check</td>${Tb(bankStmt - g.bank)}</tr>` : ""}
          <tr><td>of which Jamii fund</td>${T(g.jamii)}</tr><tr><td>of which main fund</td>${T(g.main)}</tr>
        </tbody></table>
        ${monthTable("Monthly shares", "shares", (x) => x.t.shares)}
        ${monthTable("Social (Jamii)", "jamii", (x) => x.t.jamii)}
        <h2>Social summary</h2>
        <table class="rp-funds"><thead><tr><th>Date</th><th>Item</th><th>Amount</th><th>Balance</th></tr></thead><tbody>
          ${jamiiStatement(R.upto).map((r) => `<tr><td>${fdate(r.d)}</td><td class="wrap">${esc(r.label)}${r.parts ? `<div class="muted small">${r.parts.map((x) => esc(mname(x.memberId)) + " " + fmt(x.amount)).join(" · ")}</div>` : ""}</td><td class="n ${r.amount < 0 ? "pk" : ""}">${r.amount < 0 ? "(" + fmt(-r.amount) + ")" : fmt(r.amount)}</td>${T(r.bal)}</tr>`).join("")}
          <tr class="b"><td></td><td>Current social balance</td><td></td>${Tb(g.jamii)}</tr>
        </tbody></table>
        <h2>Loans summary</h2>
        <table><thead><tr><th>#</th><th>Name</th><th>Principal & interest</th><th>Principal only</th><th>Status</th></tr></thead>
        <tbody>${R.loans.filter((x) => x.l.type !== "emergency").map((x, i) => `<tr><td>${i + 1}</td><td class="nm">${esc(mname(x.l.memberId))}</td>${T(x.L.owed)}${Tb(x.L.balance)}<td>${{ active: "On track", behind: "Behind", overdue: "Overdue" }[x.s] || ""}</td></tr>`).join("")}
          ${R.loans.some((x) => x.l.type === "emergency") ? `<tr class="sub"><td></td><td class="nm">Emergency loans</td><td></td><td></td><td></td></tr>` + R.loans.filter((x) => x.l.type === "emergency").map((x) => `<tr><td></td><td class="nm">${esc(mname(x.l.memberId))}</td>${T(x.L.owed)}${Tb(x.L.balance)}<td>${x.s === "overdue" ? "Overdue" : "Due " + fdate(addMonths(x.l.origDate || x.l.date, x.l.months))}</td></tr>`).join("") : ""}</tbody>
        <tfoot><tr><td></td><td>Total loans</td>${T(R.loans.reduce((a, x) => a + x.L.owed, 0))}${T(R.loans.reduce((a, x) => a + x.L.balance, 0))}<td></td></tr></tfoot></table>
        ${monthTable("Fines paid", "fines", (x) => x.t.fines)}
        <h2>Overdue payments</h2>
        ${R.overdue.length ? `<table><thead><tr><th>Name</th><th>Loan instalments</th><th>Emergency loan</th><th>Unpaid fines</th><th>Total</th></tr></thead>
        <tbody>${R.overdue.map((o) => `<tr><td class="nm">${esc(o.m.name)}</td>${T(o.loan)}${T(o.emerg)}${T(o.fines)}<td class="n b pk">${fmt(o.total)}</td></tr>`).join("")}</tbody>
        <tfoot><tr><td>Total</td>${T(R.overdue.reduce((a, o) => a + o.loan, 0))}${T(R.overdue.reduce((a, o) => a + o.emerg, 0))}${T(R.overdue.reduce((a, o) => a + o.fines, 0))}${T(R.overdue.reduce((a, o) => a + o.total, 0))}</tr></tfoot></table>` : `<p class="muted">Nothing overdue.</p>`}
        ${tb.length ? `<h2>Trip balances still to pay</h2><table><thead><tr><th>Name</th><th>Trip</th><th>Balance</th><th>Paid</th><th>Still to pay</th></tr></thead>
        <tbody>${tb.map((t) => `<tr><td class="nm">${esc(mname(t.o.memberId))}</td><td>${esc(t.ev.name)}</td>${T(t.o.amount)}${T(t.paid)}<td class="n b pk">${fmt(t.left)}</td></tr>`).join("")}</tbody>
        <tfoot><tr><td>Total</td><td></td>${T(tb.reduce((a, t) => a + t.o.amount, 0))}${T(tb.reduce((a, t) => a + t.paid, 0))}${T(tb.reduce((a, t) => a + t.left, 0))}</tr></tfoot></table>` : ""}
        <h2>Bank charges & interest, other expenses</h2>
        ${bankRows.length ? `<table><thead><tr><th>Month</th><th>Interest less charges</th><th>Other expenses</th></tr></thead>
        <tbody>${bankRows.map((r) => `<tr><td class="nm">${monthLabel(r.x)}</td>${T(r.net)}${T(r.exp)}</tr>`).join("")}</tbody>
        <tfoot><tr><td>Total</td>${T(bankRows.reduce((a, r) => a + r.net, 0))}${T(bankRows.reduce((a, r) => a + r.exp, 0))}</tr></tfoot></table>` : `<p class="muted">None recorded.</p>`}
        <div class="rp-foot">Prepared ${fdate(today())} · ${esc(S.settings.groupName)}</div>
      </div>`;
  }
  async function excelGeneral(ym) {
    const XLSX = await loadXLSX(), R = generalData(ym), g = R.g, r0 = r2, wb = XLSX.utils.book_new();
    const mlabels = R.months.map((x) => monthShort(x) + "-" + x.slice(2, 4));
    const title = [[S.settings.groupName.toUpperCase() + " - GENERAL REPORT AS AT " + fdate(R.upto).toUpperCase()], []];
    const add = (rows, name, widths) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws["!cols"] = widths; XLSX.utils.book_append_sheet(wb, ws, name); };
    const sumCol = (k) => R.months.map((_, i) => r0(R.members.reduce((a, x) => a + x[k][i], 0)));
    const tot = (f) => r0(R.members.reduce((a, x) => a + f(x), 0));
    const bn = R.bankNet.map(r0), ex = R.expenses.map(r0), bnT = bn.reduce((a, v) => a + v, 0), exT = ex.reduce((a, v) => a + v, 0);
    const main = title.concat([["S/N", "Name", "Annual Contribution", "Social", "Fines paid"].concat(mlabels, ["Total", "Loans balance (principal)", "Paid interest"])],
      R.members.map((x) => [x.n, x.m.name.toUpperCase(), r0(x.t.annual), r0(x.t.jamii), r0(x.t.fines)].concat(x.shares.map(r0), [r0(x.t.total), r0(x.t.principal), r0(x.t.interest)])),
      [["", "INTEREST & BANK CHARGES", "", "", ""].concat(bn, [bnT])], [["", "OTHER EXPENSES", "", "", ""].concat(ex, [exT])],
      [["", "Ground Total", tot((x) => x.t.annual), tot((x) => x.t.jamii), tot((x) => x.t.fines)].concat(sumCol("shares"), [tot((x) => x.t.total) + bnT + exT, tot((x) => x.t.principal), tot((x) => x.t.interest)])],
      [[], ["", "BANK BALANCE (SYSTEM)", r0(g.bank)]]);
    if (R.mt && R.mt.bank !== "" && R.mt.bank != null) main.push(["", "BANK BALANCE (STATEMENT)", num(R.mt.bank)], ["", "CHECK", r0(num(R.mt.bank) - g.bank)]);
    add(main, "MAIN SUMMARY", [{ wch: 5 }, { wch: 26 }].concat(Array(R.months.length + 6).fill({ wch: 13 })));
    const monthSheet = (k, total, name) => add(title.concat([["S/N", "NAME"].concat(mlabels, ["TOTAL"])], R.members.map((x) => [x.n, x.m.name.toUpperCase()].concat(x[k].map(r0), [r0(total(x))])),
      [["", "TOTAL"].concat(sumCol(k), [tot(total)])]), name, [{ wch: 5 }, { wch: 26 }].concat(Array(R.months.length + 1).fill({ wch: 11 })));
    monthSheet("shares", (x) => x.t.shares, "MONTHLY SHARES");
    monthSheet("jamii", (x) => x.t.jamii, "SOCIAL");
    const soc = title.concat([["Date", "Item", "Amount", "Balance"]], jamiiStatement(R.upto).flatMap((r) => [[fdate(r.d), r.label.toUpperCase(), r0(r.amount), r0(r.bal)]].concat((r.parts || []).map((x) => ["", "   " + mname(x.memberId), r0(x.amount), ""]))),
      [[], ["", "CURRENT SOCIAL BALANCE", "", r0(g.jamii)], ["", "TOTAL SOCIAL CONTRIBUTIONS TO DATE", tot((x) => x.t.jamii)]]);
    add(soc, "SOCIAL SUMMARY", [{ wch: 14 }, { wch: 50 }, { wch: 16 }, { wch: 16 }]);
    const ln = title.concat([["S/N", "Name", "Principal & interest", "Principal only", "Status"]],
      R.loans.filter((x) => x.l.type !== "emergency").map((x, i) => [i + 1, mname(x.l.memberId), r0(x.L.owed), r0(x.L.balance), x.s]),
      [[], ["", "Emergency loans"]], R.loans.filter((x) => x.l.type === "emergency").map((x) => ["", mname(x.l.memberId), r0(x.L.owed), r0(x.L.balance), x.s]),
      [[], ["", "Total loans", r0(R.loans.reduce((a, x) => a + x.L.owed, 0)), r0(R.loans.reduce((a, x) => a + x.L.balance, 0))]]);
    add(ln, "LOANS SUMMARY", [{ wch: 5 }, { wch: 24 }, { wch: 20 }, { wch: 18 }, { wch: 10 }]);
    monthSheet("fines", (x) => x.t.fines, "FINES");
    add(title.concat([["Name", "Loan instalments", "Emergency loan", "Unpaid fines", "Total"]], R.overdue.map((o) => [o.m.name, r0(o.loan), r0(o.emerg), r0(o.fines), r0(o.total)])), "OVERDUE PAYMENTS", [{ wch: 24 }].concat(Array(4).fill({ wch: 16 })));
    const tb = tripBalances(R.upto);
    if (tb.length) add(title.concat([["Name", "Trip", "Balance", "Paid", "Still to pay"]], tb.map((t) => [mname(t.o.memberId), t.ev.name, r0(t.o.amount), r0(t.paid), r0(t.left)])), "TRIP BALANCES", [{ wch: 24 }, { wch: 26 }, { wch: 14 }, { wch: 14 }, { wch: 14 }]);
    add(title.concat([["Month", "Interest less charges", "Other expenses"]], R.months.map((x, i) => [monthLabel(x), bn[i], ex[i]]).filter((r) => r[1] || r[2])), "Bank charges & interest", [{ wch: 18 }, { wch: 20 }, { wch: 18 }]);
    XLSX.writeFile(wb, `${S.settings.groupName.replace(/\W+/g, "-")}-general-report-${R.ym}.xlsx`);
  }

  /* ---------- Loan amortisation schedule (like the schedule workbook) ---------- */
  function scheduleRows(l, upto) {
    // The planned schedule from the original loan, with payments made beside each month
    const orig = l.origAmount || l.amount, start = (l.opening || l.type === "emergency" ? (l.origDate || l.date).slice(0, 7) : firstDueYm(l)) + "-01", r = l.rate / 1200;
    const p = l.type === "emergency" ? (orig * (1 + l.rate / 100)) / l.months : pmt(orig, l.rate, l.months);
    const paidBy = {};
    for (const h of l.history || []) { const k = h.d.slice(0, 7); const o = paidBy[k] || (paidBy[k] = { pi: 0, p: 0, i: 0 }); o.pi += h.pi; o.p += h.p; o.i += h.i; }
    for (const x of ledger(l, upto).rows) { const k = x.r.date.slice(0, 7); const o = paidBy[k] || (paidBy[k] = { pi: 0, p: 0, i: 0 }); o.pi += x.r.amount; o.p += x.principal; o.i += x.interest; }
    const rows = []; let bal = orig;
    for (let k = 1; k <= l.months; k++) {
      const d = monthEnd(addMonths(start, k - 1).slice(0, 7)); // period 1 is the loan month, as in the workbook
      if (l.type === "emergency") { rows.push({ d, k, pmt: p, paid: paidBy[d.slice(0, 7)] }); continue; }
      const i = bal * r, pr = Math.min(bal, p - i), close = bal - pr;
      rows.push({ d, k, open: bal, pmt: p, pr, i, close, paid: paidBy[d.slice(0, 7)] }); bal = close;
    }
    // Payments outside the planned months (paid early or after the term) get their own rows
    const planned = new Set(rows.map((x) => x.d.slice(0, 7)));
    Object.keys(paidBy).filter((k) => !planned.has(k)).sort().forEach((k) => rows.push({ d: monthEnd(k), k: "", extra: true, paid: paidBy[k] }));
    rows.sort((a, b) => a.d.localeCompare(b.d));
    return { rows, pmt: p, orig };
  }
  function scheduleData(ym) {
    ym = resolveYm(ym);
    const upto = ym === "opening" ? S.settings.openingDate : monthEnd(ym);
    const loans = S.loans.filter((l) => !l.closed && l.date <= upto).map((l) => ({ l, L: ledger(l, upto), S: scheduleRows(l, upto) })).filter((x) => (x.l.type === "emergency" ? x.L.owed : x.L.balance) >= 1)
      .sort((a, b) => (a.l.type === "emergency") - (b.l.type === "emergency") || (a.l.origDate || a.l.date).localeCompare(b.l.origDate || b.l.date));
    return { ym, upto, loans, title: ym === "opening" ? "Opening balances" : monthLabel(ym) };
  }
  function viewSchedule(ym) {
    const R = scheduleData(ym), T = (x) => `<td class="n">${x ? fmt(x) : "-"}</td>`, Tb = (x) => `<td class="n b">${fmt(x)}</td>`;
    const normal = R.loans.filter((x) => x.l.type !== "emergency"), emerg = R.loans.filter((x) => x.l.type === "emergency");
    const block = (x) => {
      const l = x.l, sc = x.S, nm = mname(l.memberId), paidT = sc.rows.reduce((a, r) => a + (r.paid ? r.paid.pi : 0), 0);
      if (l.type === "emergency") return `<details class="sched" open><summary><b>${esc(nm)}</b> · Emergency · ${money(sc.orig)} · ${fdate(l.origDate || l.date)}<span class="pk">${money(x.L.owed)}</span></summary>
        <div class="sched-head"><div><small>Date</small><b>${fdate(l.origDate || l.date)}</b></div><div><small>Period</small><b>${l.months} months</b></div><div><small>Amount</small><b>${money(sc.orig)}</b></div><div><small>Interest ${l.rate}%</small><b>${money(sc.orig * l.rate / 100)}</b></div><div><small>Total amount</small><b>${money(sc.orig * (1 + l.rate / 100))}</b></div></div>
        <table><thead><tr><th>Month</th><th>Period</th><th>Instalment</th><th>Paid amount</th></tr></thead>
        <tbody>${sc.rows.map((r) => `<tr><td>${monthShort(r.d.slice(0, 7))} ${r.d.slice(2, 4)}</td><td>${r.k}</td>${T(r.pmt)}${T(r.paid ? r.paid.pi : 0)}</tr>`).join("")}</tbody>
        <tfoot><tr><td></td><td></td>${T(sc.orig * (1 + l.rate / 100))}${T(paidT)}</tr><tr><td>Outstanding balance</td><td></td><td></td>${Tb(x.L.owed)}</tr></tfoot></table></details>`;
      return `<details class="sched" open><summary><b>${esc(nm)}</b> · ${money(sc.orig)} · ${fdate(l.origDate || l.date)}<span class="pk">${money(x.L.balance)}</span></summary>
        <div class="sched-head"><div><small>Rate</small><b>${l.rate}%</b></div><div><small>Period</small><b>${l.months} months</b></div><div><small>Amount</small><b>${money(sc.orig)}</b></div><div><small>Loan date</small><b>${fdate(l.origDate || l.date)}</b></div><div><small>PMT</small><b>${money(sc.pmt)}</b></div></div>
        <div class="rp-scroll"><table class="wide"><thead><tr><th>Month</th><th>Period</th><th>Opening balance</th><th>PMT</th><th>Principal</th><th>Interest</th><th>Closing balance</th><th class="pay">Paid (P + I)</th><th class="pay">Principal</th><th class="pay">Interest</th></tr></thead>
        <tbody>${sc.rows.map((r) => r.extra ? `<tr class="sub"><td>${monthShort(r.d.slice(0, 7))} ${r.d.slice(2, 4)}</td><td colspan="6" class="muted">Payment outside the planned months</td>${T(r.paid.pi)}${T(r.paid.p)}${T(r.paid.i)}</tr>`
          : `<tr class="${r.d <= R.upto ? "" : "future"}"><td>${monthShort(r.d.slice(0, 7))} ${r.d.slice(2, 4)}</td><td>${r.k}</td>${T(r.open)}${T(r.pmt)}${T(r.pr)}${T(r.i)}${T(r.close)}${T(r.paid ? r.paid.pi : 0)}${T(r.paid ? r.paid.p : 0)}${T(r.paid ? r.paid.i : 0)}</tr>`).join("")}</tbody>
        <tfoot><tr><td></td><td></td><td></td>${T(sc.rows.reduce((a, r) => a + (r.pmt || 0), 0))}${T(sc.orig)}${T(sc.rows.reduce((a, r) => a + (r.i || 0), 0))}<td></td>${T(paidT)}${T(sc.rows.reduce((a, r) => a + (r.paid ? r.paid.p : 0), 0))}${T(sc.rows.reduce((a, r) => a + (r.paid ? r.paid.i : 0), 0))}</tr></tfoot></table></div>
        <div class="sched-foot"><span>Principal balance <b>${money(x.L.balance)}</b></span><span>Still to pay with interest <b>${money(x.L.owed)}</b></span>${loanShortfall(l, R.upto) >= 1 ? `<span class="pk">Overdue <b>${money(loanShortfall(l, R.upto))}</b></span>` : ""}</div></details>`;
    };
    return `<div class="no-print">${topbar("Amortisation schedule", "reports")}
      <div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="printReport">${ic("print")}Save as PDF</button><button class="btn ghost" data-act="excelSchedule" data-id="${R.ym}">${ic("sheet")}Excel</button></div></div>
      <div class="report" id="report">
        <div class="rp-head"><div><div class="rp-kicker">Loan amortisation schedule</div><h1>${styledName(S.settings.groupName)}</h1></div><div class="rp-date"><b>${esc(R.title)}</b><span>As at ${fdate(R.upto)}</span></div></div>
        <h2>Summary of outstanding loans</h2>
        <table><thead><tr><th>#</th><th>Name</th><th>Principal & interest</th><th>Principal only</th></tr></thead>
        <tbody>${normal.map((x, i) => `<tr><td>${i + 1}</td><td class="nm">${esc(mname(x.l.memberId))}</td>${T(x.L.owed)}${Tb(x.L.balance)}</tr>`).join("")}
          <tr class="sub"><td></td><td>Subtotal</td>${T(normal.reduce((a, x) => a + x.L.owed, 0))}${Tb(normal.reduce((a, x) => a + x.L.balance, 0))}</tr>
          ${emerg.length ? `<tr class="sub"><td></td><td class="nm">Emergency loans</td><td></td><td></td></tr>` + emerg.map((x) => `<tr><td></td><td class="nm">${esc(mname(x.l.memberId))}</td>${T(x.L.owed)}${Tb(x.L.balance)}</tr>`).join("") : ""}</tbody>
        <tfoot><tr><td></td><td>Total loans</td>${T(R.loans.reduce((a, x) => a + x.L.owed, 0))}${T(R.loans.reduce((a, x) => a + x.L.balance, 0))}</tr></tfoot></table>
        <h2>Schedules</h2>
        ${R.loans.map(block).join("")}
        <div class="rp-foot">Prepared ${fdate(today())} · ${esc(S.settings.groupName)}</div>
      </div>`;
  }
  async function excelSchedule(ym) {
    const XLSX = await loadXLSX(), R = scheduleData(ym), r0 = r2, wb = XLSX.utils.book_new(), used = {};
    const add = (rows, name, widths) => { const ws = XLSX.utils.aoa_to_sheet(rows); ws["!cols"] = widths; XLSX.utils.book_append_sheet(wb, ws, name); };
    const normal = R.loans.filter((x) => x.l.type !== "emergency"), emerg = R.loans.filter((x) => x.l.type === "emergency");
    add([["Summary of outstanding loans as at " + fdate(R.upto)], ["S/N", "Name", "Principal & interest", "", "Principal only"]].concat(
      normal.map((x, i) => [i + 1, mname(x.l.memberId), r0(x.L.owed), "", r0(x.L.balance)]),
      [["", "", r0(normal.reduce((a, x) => a + x.L.owed, 0)), "", r0(normal.reduce((a, x) => a + x.L.balance, 0))], ["", "Emergency loans"]],
      emerg.map((x) => ["", mname(x.l.memberId), r0(x.L.owed), "", r0(x.L.balance)]),
      [["", "", r0(emerg.reduce((a, x) => a + x.L.owed, 0)), "", r0(emerg.reduce((a, x) => a + x.L.balance, 0))], ["", "Total loans", r0(R.loans.reduce((a, x) => a + x.L.owed, 0)), "", r0(R.loans.reduce((a, x) => a + x.L.balance, 0))]]),
      "SUMMARY", [{ wch: 5 }, { wch: 24 }, { wch: 20 }, { wch: 3 }, { wch: 18 }]);
    for (const x of R.loans) {
      const l = x.l, sc = x.S, nm = mname(l.memberId).toUpperCase();
      let base = (l.type === "emergency" ? nm.slice(0, 18) + " EMERGENCY" : nm).slice(0, 28), name = base; let n = 2; while (used[name]) name = base + " " + n++; used[name] = 1;
      if (l.type === "emergency") {
        add([["Date", fdate(l.origDate || l.date), "", "Name", nm], ["Period", l.months], ["Amount", r0(sc.orig)], ["Interest " + l.rate + "%", r0(sc.orig * l.rate / 100)], ["Total amount", r0(sc.orig * (1 + l.rate / 100))], [], ["Months", "Period", "Monthly instalment", "Paid amount"]]
          .concat(sc.rows.map((r) => [monthLabel(r.d.slice(0, 7)), r.k, r0(r.pmt), r.paid ? r0(r.paid.pi) : ""]), [["", "", r0(sc.orig * (1 + l.rate / 100)), r0(sc.rows.reduce((a, r) => a + (r.paid ? r.paid.pi : 0), 0))], ["Outstanding balance", "", r0(x.L.owed)]]),
          name, [{ wch: 20 }, { wch: 8 }, { wch: 18 }, { wch: 14 }, { wch: 22 }]);
        continue;
      }
      add([["Rate", l.rate / 100, "", "Name", nm, "", "Principal balance", r0(x.L.balance)], ["Period", l.months, "", "Loan date", fdate(l.origDate || l.date), "", "Still to pay with interest", r0(x.L.owed)], ["Amount", r0(sc.orig)], [], ["Months", "Period", "Opening Balance", "PMT", "Principal", "Interest", "Closing Balance", "", "Principal + Interest", "Principal", "Interest"]]
        .concat(sc.rows.map((r) => r.extra ? [monthLabel(r.d.slice(0, 7)), "", "", "", "", "", "", "", r0(r.paid.pi), r0(r.paid.p), r0(r.paid.i)]
          : [monthLabel(r.d.slice(0, 7)), r.k, r0(r.open), r0(r.pmt), r0(r.pr), r0(r.i), r0(r.close), "", r.paid ? r0(r.paid.pi) : "", r.paid ? r0(r.paid.p) : "", r.paid ? r0(r.paid.i) : ""]),
          [["", "", "", r0(sc.rows.reduce((a, r) => a + (r.pmt || 0), 0)), r0(sc.orig), r0(sc.rows.reduce((a, r) => a + (r.i || 0), 0)), "", "", r0(sc.rows.reduce((a, r) => a + (r.paid ? r.paid.pi : 0), 0)), r0(sc.rows.reduce((a, r) => a + (r.paid ? r.paid.p : 0), 0)), r0(sc.rows.reduce((a, r) => a + (r.paid ? r.paid.i : 0), 0))]]),
        name, [{ wch: 16 }, { wch: 7 }, { wch: 16 }, { wch: 13 }, { wch: 13 }, { wch: 12 }, { wch: 16 }, { wch: 3 }, { wch: 18 }, { wch: 13 }, { wch: 12 }]);
      wb.Sheets[name].B1.z = "0%";
    }
    XLSX.writeFile(wb, `${S.settings.groupName.replace(/\W+/g, "-")}-amortisation-schedule-${R.ym}.xlsx`);
  }

  /* Year to date: what came in and went out since the start of the group's year */
  function ytdRange() {
    const s = S.settings, fy = num(s.fyStart) || 1, t = today();
    let y = Number(t.slice(0, 4)); if (Number(t.slice(5, 7)) < fy) y -= 1;
    const yearStart = `${y}-${String(fy).padStart(2, "0")}-01`;
    const from = yearStart > s.openingDate ? yearStart : dayAfter(s.openingDate);
    return { yearStart, from, to: monthEnd(t.slice(0, 7)) }; // includes this month's payments
  }
  function ytdData() {
    const { yearStart, from, to } = ytdRange();
    const before = dayBefore(from);
    const g0 = groupTotals(before), g1 = groupTotals(to);
    const d = (k) => g1[k] - g0[k];
    const months = S.months.filter((m) => m.date >= from && m.month <= to.slice(0, 7)).sort((a, b) => a.month.localeCompare(b.month));
    const members = S.members.filter((m) => m.active !== false || memberTotals(m.id, to).total).sort(byName).map((m, i) => {
      let shares = 0, jamii = 0, repaid = 0;
      for (const mt of months) { const e = mt.entries[m.id]; if (e) { shares += num(e.shares); jamii += num(e.jamii); repaid += num(e.repay) + num(e.erepay); } }
      const t1 = memberTotals(m.id, to), t0 = memberTotals(m.id, before);
      return { n: i + 1, m, shares, jamii, repaid, interest: t1.interest - t0.interest, fines: t1.fines - t0.fines, total: t1.total, principal: t1.principal };
    });
    const monthRows = months.map((mt) => { const x = monthTotals(mt); const fines = S.fines.filter((f) => f.monthId === mt.id).reduce((a, f) => a + f.amount, 0); return { mt, ...x, fines }; });
    return { yearStart, from, to, g0, g1, members, monthRows,
      flows: { received: d("sharesIn") + d("jamiiIn") + d("repaid") + d("finesIn"), interest: d("interestIn"), disbursed: d("disbursed"), payouts: d("payouts"), bankNet: d("bankInt") - d("bankChg"), expenses: d("expenses"), eventIn: d("eventIn"), profitPaid: d("profitPaid"), shares: d("sharesIn"), jamii: d("jamiiIn"), repaid: d("repaid"), fines: d("finesIn") } };
  }
  function viewYtd() {
    const Y = ytdData(), F = Y.flows, T = (x) => `<td class="n">${fmt(x)}</td>`;
    const sum = (k) => Y.members.reduce((a, x) => a + x[k], 0);
    const note = Y.from > Y.yearStart ? `<p class="muted small">Records in the app start on ${fdate(dayAfter(S.settings.openingDate))}, so this year to date begins there.</p>` : "";
    return `<div class="no-print">${topbar("Year to date", "reports")}
      <div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="printReport">${ic("print")}Save as PDF</button><button class="btn ghost" data-act="excelYtd">${ic("sheet")}Excel</button></div></div>
      <div class="report" id="report">
        <div class="rp-head"><div><div class="rp-kicker">Year-to-date report</div><h1>${styledName(S.settings.groupName)}</h1></div><div class="rp-date"><b>${fdate(Y.from)} to ${fdate(Y.to)}</b><span>Prepared ${fdate(today())}</span></div></div>
        ${note}
        <div class="rp-tiles">
          <div><small>Received from members</small><b>${money(F.received)}</b></div>
          <div><small>Interest earned</small><b>${money(F.interest)}</b></div>
          <div><small>Loans paid out</small><b>${money(F.disbursed)}</b></div>
          <div><small>Bank balance now</small><b>${money(Y.g1.bank)}</b></div>
        </div>
        <h2>Members this year</h2>
        <div class="rp-scroll"><table><thead><tr><th>#</th><th>Name</th><th>Hisa</th><th>Jamii</th><th>Loan repaid</th><th>Interest paid</th><th>Fines paid</th><th>Total contributions</th><th>Loan balance</th></tr></thead>
        <tbody>${Y.members.map((x) => `<tr><td>${x.n}</td><td class="nm">${esc(x.m.name)}</td>${T(x.shares)}${T(x.jamii)}${T(x.repaid)}${T(x.interest)}${T(x.fines)}<td class="n b">${fmt(x.total)}</td><td class="n pk">${x.principal >= 1 ? fmt(x.principal) : "-"}</td></tr>`).join("")}</tbody>
        <tfoot><tr><td></td><td>Total</td>${T(sum("shares"))}${T(sum("jamii"))}${T(sum("repaid"))}${T(sum("interest"))}${T(sum("fines"))}${T(sum("total"))}${T(sum("principal"))}</tr></tfoot></table></div>
        <h2>Month by month</h2>
        ${Y.monthRows.length ? `<div class="rp-scroll"><table><thead><tr><th>Month</th><th>Hisa</th><th>Jamii</th><th>Repayments</th><th>Fines charged</th><th>Received</th></tr></thead>
        <tbody>${Y.monthRows.map((r) => `<tr><td class="nm">${monthLabel(r.mt.month)}</td>${T(r.shares)}${T(r.jamii)}${T(r.repay)}${T(r.fines)}<td class="n b">${fmt(r.total)}</td></tr>`).join("")}</tbody>
        <tfoot><tr><td>Total</td>${T(Y.monthRows.reduce((a, r) => a + r.shares, 0))}${T(Y.monthRows.reduce((a, r) => a + r.jamii, 0))}${T(Y.monthRows.reduce((a, r) => a + r.repay, 0))}${T(Y.monthRows.reduce((a, r) => a + r.fines, 0))}${T(Y.monthRows.reduce((a, r) => a + r.total, 0))}</tr></tfoot></table></div>` : `<p class="muted">No months recorded yet this year.</p>`}
        <h2>Funds</h2>
        <table class="rp-funds"><tbody>
          <tr><td>Bank balance on ${fdate(dayBefore(Y.from))}</td>${T(Y.g0.bank)}</tr>
          <tr><td>Hisa and Jamii received</td>${T(F.shares + F.jamii)}</tr>
          <tr><td>Loan repayments received</td>${T(F.repaid)}</tr>
          <tr><td>Fines received</td>${T(F.fines)}</tr>
          <tr><td>Bank interest less charges</td>${T(F.bankNet)}</tr>
          ${F.eventIn ? `<tr><td>Trip and event payments from members</td>${T(F.eventIn)}</tr>` : ""}
          <tr><td>Loans paid out</td><td class="n pk">(${fmt(F.disbursed)})</td></tr>
          <tr><td>Rambi rambi paid</td><td class="n pk">(${fmt(F.payouts)})</td></tr>
          <tr><td>Expenses</td><td class="n pk">(${fmt(F.expenses)})</td></tr>
          ${F.profitPaid ? `<tr><td>Profit share paid out</td><td class="n pk">(${fmt(F.profitPaid)})</td></tr>` : ""}
          <tr class="b"><td>Bank balance now</td>${T(Y.g1.bank)}</tr>
          <tr><td>of which Jamii fund</td>${T(Y.g1.jamii)}</tr>
          <tr><td>Loans outstanding (principal)</td>${T(Y.g1.principalOut + Y.g1.emergOut)}</tr>
        </tbody></table>
        <div class="rp-foot">Prepared ${fdate(today())} · ${esc(S.settings.groupName)}</div>
      </div>`;
  }
  async function excelYtd() {
    const XLSX = await loadXLSX(), Y = ytdData(), F = Y.flows, r0 = r2, wb = XLSX.utils.book_new();
    const head = [[S.settings.groupName.toUpperCase() + " - YEAR TO DATE " + fdate(Y.from).toUpperCase() + " TO " + fdate(Y.to).toUpperCase()], []];
    const m = head.concat([["S/N", "Name", "Hisa", "Jamii", "Loan repaid", "Interest paid", "Fines paid", "Total contributions", "Loan balance"]], Y.members.map((x) => [x.n, x.m.name, r0(x.shares), r0(x.jamii), r0(x.repaid), r0(x.interest), r0(x.fines), r0(x.total), r0(x.principal)]));
    const s = (k) => r0(Y.members.reduce((a, x) => a + x[k], 0));
    m.push(["", "TOTAL", s("shares"), s("jamii"), s("repaid"), s("interest"), s("fines"), s("total"), s("principal")]);
    const ws1 = XLSX.utils.aoa_to_sheet(m); ws1["!cols"] = [{ wch: 5 }, { wch: 24 }].concat(Array(7).fill({ wch: 16 })); XLSX.utils.book_append_sheet(wb, ws1, "Members");
    const mm = head.concat([["Month", "Hisa", "Jamii", "Repayments", "Fines charged", "Received"]], Y.monthRows.map((x) => [monthLabel(x.mt.month), r0(x.shares), r0(x.jamii), r0(x.repay), r0(x.fines), r0(x.total)]));
    const ws2 = XLSX.utils.aoa_to_sheet(mm); ws2["!cols"] = [{ wch: 18 }].concat(Array(5).fill({ wch: 16 })); XLSX.utils.book_append_sheet(wb, ws2, "Month by month");
    const f = head.concat([["Item", "Amount"], ["Bank balance at start", r0(Y.g0.bank)], ["Hisa and Jamii received", r0(F.shares + F.jamii)], ["Loan repayments received", r0(F.repaid)], ["Fines received", r0(F.fines)], ["Bank interest less charges", r0(F.bankNet)], ["Trip and event payments", r0(F.eventIn)], ["Loans paid out", -r0(F.disbursed)], ["Rambi rambi paid", -r0(F.payouts)], ["Expenses", -r0(F.expenses)], ["Profit share paid out", -r0(F.profitPaid)], ["Bank balance now", r0(Y.g1.bank)], ["Jamii fund", r0(Y.g1.jamii)], ["Interest earned this year", r0(F.interest)], ["Loans outstanding (principal)", r0(Y.g1.principalOut + Y.g1.emergOut)]]);
    const ws3 = XLSX.utils.aoa_to_sheet(f); ws3["!cols"] = [{ wch: 32 }, { wch: 18 }]; XLSX.utils.book_append_sheet(wb, ws3, "Funds");
    XLSX.writeFile(wb, `${S.settings.groupName.replace(/\W+/g, "-")}-year-to-date-${Y.to}.xlsx`);
  }
  // Money cells in every Excel file show two decimal places (counts like S/N and periods stay whole)
  function money2(X) {
    if (X.__m2) return X; const orig = X.utils.aoa_to_sheet;
    X.utils.aoa_to_sheet = (rows, o) => { const ws = orig(rows, o); for (const k in ws) { const c = ws[k]; if (k[0] !== "!" && c && c.t === "n" && !c.z && (Math.abs(c.v) >= 1000 || !Number.isInteger(c.v))) c.z = "#,##0.00"; } return ws; };
    X.__m2 = true; return X;
  }
  function loadXLSX() {
    return new Promise((res, rej) => { if (window.XLSX) return res(money2(window.XLSX)); const s = document.createElement("script"); s.src = "vendor/xlsx.full.min.js"; s.onload = () => res(money2(window.XLSX)); s.onerror = rej; document.head.appendChild(s); });
  }
  /* ================= Trips & events ================= */
  function eventSums(ev) {
    const pays = S.eventPays.filter((p) => p.eventId === ev.id), costs = S.txns.filter((x) => x.type === "expense" && x.eventId === ev.id);
    const collected = pays.reduce((a, p) => a + p.amount, 0), cost = costs.reduce((a, x) => a + x.amount, 0);
    return { pays, costs, collected, cost, net: cost - collected };
  }
  function viewEvents() {
    const list = [...S.events].sort((a, b) => b.date.localeCompare(a.date));
    return topbar("Trips & events", "more", `<button class="icon-btn" data-act="addEvent" aria-label="Add">${ic("plus")}</button>`) +
      `<button class="btn block" data-act="addEvent" style="margin-bottom:16px">${ic("plus")}New trip or event</button>` +
      (list.length ? `<div class="list">${list.map((ev) => { const x = eventSums(ev); return `<a class="row" href="#/event/${ev.id}">${dblock(ev.date.slice(0, 7))}<div class="main"><div class="title">${esc(ev.name)}</div><div class="meta">Paid from ${ev.fund === "jamii" ? "Jamii" : "main fund"}${x.collected ? " · members paid " + money(x.collected) : ""}</div></div>${(() => { const left = eventOwedRows(ev).reduce((a, r) => a + r.left, 0); return left >= 1 ? `<div class="end"><span class="bad-t">${money(left)}</span><small>to pay</small></div>` : `<div class="end">${money(x.cost)}<small>cost</small></div>`; })()}</a>`; }).join("")}</div>`
        : empty("Record trips, the AGM and other group spending here. Members' own payments towards a trip can be tracked too.", "cal"));
  }
  // Money members owe back to the group for a trip (kept on the trip, not on members' profiles)
  const isGoing = (o) => o.going !== false;
  function eventOwedRows(ev, upto = "9999-12-31", all = false) {
    return S.eventOwed.filter((o) => o.eventId === ev.id && (all || isGoing(o))).map((o) => {
      const paid = S.eventPays.filter((p) => p.eventId === ev.id && p.memberId === o.memberId && p.date <= upto && p.date > (o.from || "0000")).reduce((a, p) => a + p.amount, 0);
      return { o, paid, left: Math.max(0, o.amount - paid) };
    });
  }
  function tripBalances(upto = "9999-12-31") {
    const out = [];
    for (const ev of S.events) for (const r of eventOwedRows(ev, upto)) if (r.left >= 1) out.push({ ev, ...r });
    return out;
  }
  function viewEvent(id) {
    const ev = S.events.find((e) => e.id === id); if (!ev) return topbar("Trips & events", "events") + empty("Not found");
    const x = eventSums(ev), owed = eventOwedRows(ev);
    const owedLeft = owed.reduce((a, r) => a + r.left, 0);
    const owedIds = new Set(owed.map((r) => r.o.memberId));
    const byMember = {}; x.pays.filter((p) => !owedIds.has(p.memberId)).forEach((p) => (byMember[p.memberId] = (byMember[p.memberId] || 0) + p.amount));
    const heroMain = x.costs.length || !owed.length
      ? `<div class="eyebrow">Total cost</div><div class="big">${bigMoney(x.cost)}</div>
        <div class="split"><div><small>Paid by members</small><b>${money(x.collected)}</b></div><div><small>${owed.length ? "Still to pay" : "Covered by the group"}</small><b>${money(owed.length ? owedLeft : Math.max(0, x.net))}</b></div></div>`
      : `<div class="eyebrow">Still to pay to the ${ev.fund === "jamii" ? "Jamii fund" : "main fund"}</div><div class="big">${bigMoney(owedLeft)}</div>
        <div class="split"><div><small>Balances in total</small><b>${money(owed.reduce((a, r) => a + r.o.amount, 0))}</b></div><div><small>Paid so far</small><b>${money(owed.reduce((a, r) => a + r.paid, 0))}</b></div></div>`;
    return topbar("", "events", `<button class="icon-btn" data-act="editEvent" data-id="${id}" aria-label="Edit">${ic("edit")}</button>`) + `
      <div class="hero"><div class="hero-top"><div><div class="date">${fdate(ev.date)} · from ${ev.fund === "jamii" ? "Jamii" : "main fund"}</div><h1 class="gname">${styledName(ev.name)}</h1></div></div>
        <div class="hero-rule"></div>${heroMain}</div>
      ${ev.note ? `<div class="note">${esc(ev.note)}</div>` : ""}
      <div class="btn-row" style="margin-bottom:6px"><button class="btn" data-act="addEventPay" data-id="${id}">${ic("plus")}${owed.length ? "Record a payment" : "Member payment"}</button><button class="btn ghost" data-act="addTxn" data-id="${id}">${ic("doc")}Add a cost</button></div>
      <div class="section-title"><h2>Balances to pay</h2></div>
      ${owed.length ? `<div class="list">${owed.sort((a, b) => b.left - a.left).map((r) => `<div class="row"><div class="avatar">${esc(initials(mname(r.o.memberId)))}</div>
        <div class="main"><div class="title">${esc(mname(r.o.memberId))}</div>${r.paid ? `<div class="meta">Paid ${money(r.paid)} of ${money(r.o.amount)}</div>` : ""}${noteLine(S.eventPays.filter((p) => p.eventId === ev.id && p.memberId === r.o.memberId && p.note).map((p) => p.note).join(" · "))}</div>
        <div class="end">${r.left >= 1 ? `<span class="bad-t">${money(r.left)}</span><small>left</small>` : `<span class="pill ok">Settled</span>`}</div>
        </div>`).join("")}</div>`
        : empty("Members marked as going show here with what they still owe.", "check")}
      ${quoteSection(ev)}
      <div class="section-title"><h2>Costs</h2></div>
      ${x.costs.length ? `<div class="list">${x.costs.sort((a, b) => b.date.localeCompare(a.date)).map(txnRow).join("")}</div>` : empty("No costs recorded in the app.", "doc")}
      ${Object.keys(byMember).length ? `<div class="section-title"><h2>Member payments</h2></div><div class="list">${Object.entries(byMember).sort((a, b) => b[1] - a[1]).map(([mid, amt]) => `<div class="row"><div class="avatar">${esc(initials(mname(mid)))}</div><div class="main"><div class="title">${esc(mname(mid))}</div><div class="meta">${x.pays.filter((p) => p.memberId === mid).map((p) => fdate(p.date)).join(", ")}</div></div><div class="end">${money(amt)}</div><button class="icon-btn sm" data-act="delEventPay" data-id="${x.pays.filter((p) => p.memberId === mid).slice(-1)[0].id}" aria-label="Delete latest">×</button></div>`).join("")}</div>` : ""}`;
  }
  // What each member would pay if she goes. Not counted as money expected until she pays or is marked as going.
  function quoteSection(ev) {
    // Every member on the trip with her cost if she goes, and a switch for going or not going
    const rows = eventOwedRows(ev, undefined, true).sort((a, b) => isGoing(b.o) - isGoing(a.o) || mname(a.o.memberId).localeCompare(mname(b.o.memberId)));
    const sum = (rs) => rs.reduce((a, r) => a + r.o.amount, 0), going = rows.filter((r) => isGoing(r.o)), maybe = rows.filter((r) => !isGoing(r.o));
    return `<div class="section-title"><h2>Cost per member</h2><a href="#" data-act="addOwed" data-id="${ev.id}">Add</a></div>
      ${rows.length ? `<div class="card quote-card"><div class="kv"><span>If all ${rows.length} members go</span><b>${money(sum(rows))}</b></div>
        <div class="kv"><span>${going.length} going</span><b>${money(sum(going))}</b></div>
        <div class="kv"><span>${maybe.length} not going</span><b>${money(sum(maybe))}</b></div>
        <p class="muted small nomargin">Only members switched to going count as money expected. Tap a name to change her cost.</p></div>
      <div class="list">${rows.map((r) => `<div class="row"><button class="row-main" data-act="editOwed" data-id="${r.o.id}"><div class="avatar">${esc(initials(mname(r.o.memberId)))}</div><div class="main"><div class="title">${esc(mname(r.o.memberId))}</div><div class="meta">${money(r.o.amount)}${r.paid ? " · paid " + money(r.paid) : ""}</div></div></button>
        ${isRO() ? `<span class="pill ${isGoing(r.o) ? "pink" : ""}">${isGoing(r.o) ? "Going" : "Not going"}</span>` : ""}<button class="toggle ${isGoing(r.o) ? "on" : ""}" data-act="toggleGoing" data-id="${r.o.id}" aria-pressed="${isGoing(r.o)}"><span></span>${isGoing(r.o) ? "Going" : "Not going"}</button></div>`).join("")}</div>`
        : empty("Add each member's cost for this trip.", "cal")}`;
  }
  function owedForm(eventId, o) {
    const isNew = !o;
    openSheet(isNew ? "Add a member to the trip" : mname(o.memberId), `<p class="muted small nomargin" style="margin-bottom:14px">Her cost for this trip. It only counts as money expected when she is switched to going. It stays on this trip, not on her profile.</p>
      ${isNew ? `<div class="field"><label>Member</label><select name="memberId">${memberOptions()}</select></div>` : ""}
      <div class="field"><label>Her cost</label><input type="number" name="amount" required value="${isNew ? "" : o.amount}"></div>
      <label class="chip"><input type="checkbox" name="going" ${!isNew && isGoing(o) ? "checked" : ""}> <span>She is going</span></label>`,
    (f) => {
      const a = num(f.get("amount")); if (a <= 0) return false;
      if (isNew) {
        const mid = f.get("memberId"), ex = S.eventOwed.find((x) => x.eventId === eventId && x.memberId === mid);
        if (ex) { ex.amount = a; ex.going = !!f.get("going"); } else S.eventOwed.push({ id: uid(), eventId, memberId: mid, amount: a, from: today() < S.settings.openingDate ? "0000" : "", going: !!f.get("going") });
      } else { o.amount = a; o.going = !!f.get("going"); }
      save(); toast("Saved"); render();
    }, isNew ? null : () => { S.eventOwed = S.eventOwed.filter((x) => x.id !== o.id); save(); render(); });
  }
  function eventForm(ev) {
    const isNew = !ev; ev = ev || { fund: "jamii", date: today() };
    openSheet(isNew ? "New trip or event" : "Edit", `<div class="field"><label>Name</label><input type="text" name="name" required value="${esc(ev.name || "")}" placeholder="Zanzibar trip"></div>
      <div class="grid2"><div class="field"><label>Date</label><input type="date" name="date" value="${ev.date}"></div>
      <div class="field"><label>Paid from</label><select name="fund"><option value="jamii" ${ev.fund === "jamii" ? "selected" : ""}>Jamii fund</option><option value="main" ${ev.fund === "main" ? "selected" : ""}>Main fund</option></select></div></div>`,
    (f) => { const d = { name: String(f.get("name")).trim(), date: f.get("date") || today(), fund: f.get("fund") }; if (!d.name) return false;
      if (isNew) { const e = Object.assign({ id: uid() }, d); S.events.push(e); save(); go("event/" + e.id); } else { Object.assign(S.events.find((x) => x.id === ev.id), d); save(); render(); } },
    isNew ? null : () => { S.events = S.events.filter((x) => x.id !== ev.id); S.eventPays = S.eventPays.filter((p) => p.eventId !== ev.id); S.eventOwed = S.eventOwed.filter((o) => o.eventId !== ev.id); S.txns.forEach((t) => { if (t.eventId === ev.id) t.eventId = ""; }); save(); go("events"); });
  }
  function eventPayForm(eventId) {
    const owing = eventOwedRows(S.events.find((e) => e.id === eventId) || { id: "" }).filter((r) => r.left >= 1);
    const opts = owing.length ? owing.map((r) => `<option value="${r.o.memberId}">${esc(mname(r.o.memberId))} (owes ${money(r.left)})</option>`).join("") + S.members.filter((m) => m.active !== false && !owing.some((r) => r.o.memberId === m.id)).sort(byName).map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join("") : memberOptions();
    openSheet(owing.length ? "Trip payment" : "Member payment", `<div class="field"><label>Member</label><select name="memberId">${opts}</select></div>
      <div class="grid2"><div class="field"><label>Amount</label><input type="number" name="amount" required></div><div class="field"><label>Date</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="field"><label>Note <span class="muted">(optional)</span></label><input type="text" name="note"></div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; S.eventPays.push({ id: uid(), eventId, memberId: f.get("memberId"), amount: a, date: f.get("date") || today(), note: String(f.get("note") || "").trim() }); save(); toast("Saved"); render(); });
  }

  /* ================= Profit share ================= */
  const dayAfter = (d) => { const x = new Date(d + "T00:00:00"); x.setDate(x.getDate() + 1); return iso(x); };
  const dayBefore = (d) => { const x = new Date(d + "T00:00:00"); x.setDate(x.getDate() - 1); return iso(x); };
  let PF = null; // preview state
  function profitDefaults() {
    const last = [...S.profits].sort((a, b) => b.to.localeCompare(a.to))[0];
    const lastMonth = [...S.months].sort((a, b) => b.month.localeCompare(a.month))[0];
    return { from: last ? dayAfter(last.to) : dayAfter(S.settings.openingDate), to: lastMonth ? lastMonth.date : today(), other: {}, date: today() };
  }
  // Profit = loan interest + bank interest - bank charges - main-fund expenses (not trips) in the period,
  // shared by each member's contributions excluding fines (annual + Jamii + hisa), as the AGM report does.
  function profitCalc(from, to, other = {}) {
    let interest = 0, bankNet = 0, exp = 0;
    for (const l of S.loans) { if (l.closed) continue; for (const x of ledger(l, to).rows) if (x.r.date >= from) interest += x.interest; }
    for (const x of S.txns) {
      if (x.date < from || x.date > to) continue;
      if (x.type === "bankInterest") bankNet += x.amount; else if (x.type === "bankCharge") bankNet -= x.amount; else if (x.fund !== "jamii" && !x.eventId) exp += x.amount;
    }
    const profit = interest + bankNet - exp;
    const ms = S.members.filter((m) => m.active !== false).sort(byName).map((m) => { const t = memberTotals(m.id, to); return { m, base: t.annual + t.jamii + t.shares, fines: t.unpaidFines }; });
    const totalBase = ms.reduce((a, x) => a + x.base, 0) || 1;
    const lines = ms.map((x) => { const share = (profit * x.base) / totalBase; const o = num(other[x.m.id]); return { memberId: x.m.id, base: x.base, ratio: x.base / totalBase, share, fines: x.fines, other: o, paid: Math.max(0, share - x.fines - o) }; });
    return { from, to, interest, bankNet, exp, profit, lines, totalBase };
  }
  function profitTable(P, editable) {
    const T = (x) => `<td class="n">${fmt(x)}</td>`; const sum = (k) => P.lines.reduce((a, l) => a + l[k], 0);
    return `<div class="rp-tiles"><div><small>Interest on loans</small><b>${money(P.interest)}</b></div><div><small>Bank interest less charges</small><b>${money(P.bankNet)}</b></div>
        <div><small>Group expenses</small><b>${money(P.exp)}</b></div><div><small>Profit to share</small><b>${money(P.profit)}</b></div></div>
      <h2>Allocation</h2>
      <div class="rp-scroll"><table><thead><tr><th>#</th><th>Name</th><th>Contributions</th><th>Share %</th><th>Profit share</th><th>Unpaid fines</th><th>Other deductions</th><th>To be paid</th></tr></thead>
      <tbody>${P.lines.map((l, i) => `<tr><td>${i + 1}</td><td class="nm">${esc(mname(l.memberId))}</td>${T(l.base)}<td class="n">${(l.ratio * 100).toFixed(2)}%</td>${T(l.share)}<td class="n ${l.fines ? "pk" : ""}">${l.fines ? fmt(l.fines) : "-"}</td>
        ${editable ? `<td class="n"><input class="cell" type="number" data-other="${l.memberId}" value="${l.other || ""}" placeholder="0"></td>` : `<td class="n">${l.other ? fmt(l.other) : "-"}</td>`}<td class="n b">${fmt(l.paid)}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td></td><td>Total</td>${T(P.totalBase || sum("base"))}<td class="n">100%</td>${T(sum("share"))}${T(sum("fines"))}${T(sum("other"))}${T(sum("paid"))}</tr></tfoot></table></div>`;
  }
  function viewProfit(id) {
    if (id) {
      const pr = S.profits.find((x) => x.id === id); if (!pr) return topbar("Profit share", "profit") + empty("Not found");
      return `<div class="no-print">${topbar("Profit share", "profit")}<div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="printReport">${ic("print")}Save as PDF</button><button class="btn ghost" data-act="excelProfit" data-id="${pr.id}">${ic("sheet")}Excel</button></div></div>
        <div class="report"><div class="rp-head"><div><div class="rp-kicker">Profit share · paid ${fdate(pr.date)}</div><h1>${styledName(S.settings.groupName)}</h1></div><div class="rp-date"><b>${fdate(pr.from)} to ${fdate(pr.to)}</b><span>Shared by contributions</span></div></div>
        ${profitTable(pr, false)}<div class="rp-foot">Prepared ${fdate(today())} · ${esc(S.settings.groupName)}</div></div>
        <button class="btn danger block mt no-print" data-act="delProfit" data-id="${pr.id}">Delete this record</button>`;
    }
    if (!PF) PF = profitDefaults();
    const P = profitCalc(PF.from, PF.to, PF.other);
    const hist = [...S.profits].sort((a, b) => b.date.localeCompare(a.date));
    return `<div class="no-print">${topbar("Profit share", "more")}
      <div class="card blue"><div class="grid2"><div class="field"><label>From</label><input type="date" id="pfrom" value="${PF.from}"></div><div class="field"><label>To</label><input type="date" id="pto" value="${PF.to}"></div></div>
        <p class="muted small nomargin">Interest earned in these dates, plus bank interest, less charges and group expenses, shared by each member's contributions excluding fines.</p></div>
      <div class="btn-row" style="margin-bottom:16px"><button class="btn" data-act="printReport">${ic("print")}Save as PDF</button><button class="btn ghost" data-act="excelProfit" data-id="preview">${ic("sheet")}Excel</button></div></div>
      <div class="report"><div class="rp-head"><div><div class="rp-kicker">Profit share</div><h1>${styledName(S.settings.groupName)}</h1></div><div class="rp-date"><b>${fdate(PF.from)} to ${fdate(PF.to)}</b><span>Shared by contributions</span></div></div>
      ${profitTable(P, true)}<div class="rp-foot">Prepared ${fdate(today())} · ${esc(S.settings.groupName)}</div></div>
      <div class="card mt no-print"><h3>Record the payout</h3><p class="muted small nomargin" style="margin-bottom:12px">Takes the amounts paid out of the bank balance and marks the deducted fines as paid.</p>
        <div class="grid2"><div class="field nomargin"><label>Date paid</label><input type="date" id="pdate" value="${PF.date}"></div><button class="btn" data-act="recordProfit" style="align-self:end">Record payout</button></div></div>
      ${hist.length ? `<div class="section-title no-print"><h2>Past profit shares</h2></div><div class="list no-print">${hist.map((pr) => `<a class="row" href="#/profit/${pr.id}">${dblock(pr.to.slice(0, 7))}<div class="main"><div class="title">${fdate(pr.from)} to ${fdate(pr.to)}</div><div class="meta">Paid ${fdate(pr.date)}</div></div><div class="end">${money(pr.lines.reduce((a, l) => a + l.paid, 0))}</div></a>`).join("")}</div>` : ""}`;
  }
  function bindProfit() {
    const f = document.getElementById("pfrom"), t = document.getElementById("pto"), d = document.getElementById("pdate");
    if (!f) return;
    f.onchange = () => { PF.from = f.value; render(); }; t.onchange = () => { PF.to = t.value; render(); }; d.onchange = () => (PF.date = d.value);
    document.querySelectorAll("[data-other]").forEach((inp) => (inp.onchange = () => { PF.other[inp.dataset.other] = num(inp.value); const y = window.scrollY; render(); window.scrollTo(0, y); }));
  }
  function recordProfit() {
    const P = profitCalc(PF.from, PF.to, PF.other);
    if (P.profit <= 0) { toast("There is no profit to share for these dates"); return; }
    if (!confirm(`Record a payout of ${money(P.lines.reduce((a, l) => a + l.paid, 0))}?`)) return;
    const id = uid(), date = PF.date || today();
    S.profits.push({ id, from: P.from, to: P.to, date, interest: P.interest, bankNet: P.bankNet, exp: P.exp, profit: P.profit, totalBase: P.totalBase, lines: P.lines });
    for (const l of P.lines) if (l.fines) S.fines.forEach((fi) => { if (fi.memberId === l.memberId && !fi.paid && fi.date <= P.to) { fi.paid = true; fi.paidFull = true; fi.paidDate = date; fi.paidProfit = id; } });
    PF = null; save(); toast("Payout recorded"); go("profit/" + id);
  }
  async function excelProfit(id) {
    const XLSX = await loadXLSX(); const P = id === "preview" ? profitCalc(PF.from, PF.to, PF.other) : S.profits.find((x) => x.id === id);
    const r0 = r2;
    const rows = [[S.settings.groupName.toUpperCase() + " - PROFIT SHARE " + fdate(P.from).toUpperCase() + " TO " + fdate(P.to).toUpperCase()], [],
      ["Interest on loans", r0(P.interest)], ["Bank interest less charges", r0(P.bankNet)], ["Group expenses", -r0(P.exp)], ["Profit to share", r0(P.profit)], [],
      ["S/N", "Name", "Contributions (excl. fines)", "Share %", "Profit share", "Unpaid fines", "Other deductions", "To be paid"]];
    P.lines.forEach((l, i) => rows.push([i + 1, mname(l.memberId), r0(l.base), +(l.ratio * 100).toFixed(2), r0(l.share), r0(l.fines), r0(l.other), r0(l.paid)]));
    const s = (k) => r0(P.lines.reduce((a, l) => a + l[k], 0));
    rows.push(["", "TOTAL", s("base"), 100, s("share"), s("fines"), s("other"), s("paid")]);
    const wb = XLSX.utils.book_new(), ws = XLSX.utils.aoa_to_sheet(rows); ws["!cols"] = [{ wch: 28 }, { wch: 24 }].concat(Array(6).fill({ wch: 16 }));
    XLSX.utils.book_append_sheet(wb, ws, "Profit share"); XLSX.writeFile(wb, `${S.settings.groupName.replace(/\W+/g, "-")}-profit-share-${P.to}.xlsx`);
  }

  /* ================= Group records (encrypted in the repo) ================= */
  const b64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
  async function unlockRecords(password) {
    const res = await fetch("data/group.enc.json", { cache: "no-store" }); if (!res.ok) throw new Error("missing");
    const f = await res.json();
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.trim()), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(f.salt), iterations: f.iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(f.iv) }, key, b64(f.data));
    return JSON.parse(new TextDecoder().decode(plain));
  }
  function recordsForm() {
    openSheet("Load the group's records", `<p class="muted small nomargin" style="margin-bottom:14px">The 12 members with their balances, current and past loans, as at 30 November 2026. Enter the password you were given.</p>
      <div class="field"><label>Password</label><input type="text" name="pw" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="xxxx-xxxx-xxxx-xxxx"></div><div class="err" id="rerr"></div>
      ${S.members.length ? `<div class="note pink">This replaces the ${S.members.length} members already on this device.</div>` : ""}`,
    (f) => {
      const err = document.getElementById("rerr"); err.textContent = "Unlocking...";
      unlockRecords(String(f.get("pw"))).then((d) => {
        const keep = { pin: S.settings.pin }; const name = S.settings.groupName;
        S = normalise(d); S.settings.pin = keep.pin; if (name) S.settings.groupName = name;
        save(); closeSheet(); toast("Records loaded"); go("home"); render();
      }).catch(() => { err.textContent = "That password did not work"; });
      return false;
    });
  }

  /* ================= Settings ================= */
  function viewSettings() {
    const s = S.settings;
    const f = (k, label, extra = "") => `<div class="field"><label>${label}</label><input type="number" name="${k}" value="${esc(s[k])}" ${extra}></div>`;
    return topbar("Settings", "more") + `
      <form id="setf">
        <div class="card"><h3>Group</h3>${setupFields(s)}</div>
        <div class="card"><h3>Contributions</h3><div class="grid2">${f("minShare", "Minimum hisa")}${f("maxShare", "Maximum hisa")}</div>
          <div class="grid2">${f("jamiiFee", "Jamii a month")}${f("annualFee", "Annual contribution")}</div>
          <div class="grid2">${f("missFine", "Fine for no hisa")}${f("latePct", "Late repayment fine %")}</div></div>
        <div class="card"><h3>Loans</h3><div class="grid2">${f("loanRate", "Interest % a year")}${f("loanMax", "Maximum loan")}</div>
          <div class="grid2">${f("coverRatio", "Loan up to × contributions")}${f("loanMonths", "Usual term (months)")}</div>
          <div class="grid2">${f("emergMax", "Emergency maximum")}${f("emergRate", "Emergency interest %")}</div>${f("emergMonths", "Emergency term (months)")}</div>
        <div class="card"><h3>Year-to-date report</h3><div class="field nomargin"><label>Year starts in</label><select name="fyStart">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${num(s.fyStart || 1) === i + 1 ? "selected" : ""}>${new Date(2026, i, 1).toLocaleDateString("en-GB", { month: "long" })}</option>`).join("")}</select></div></div>
        <div class="card"><h3>Rambi rambi</h3><div class="grid2">${f("payParent", "Parent or child")}${f("payInlaw", "Parent-in-law")}</div>${f("payMember", "Member")}</div>
        <div class="card"><h3>PIN lock on this device</h3><div class="field nomargin"><input type="password" inputmode="numeric" name="pin" maxlength="4" value="${esc(s.pin)}" placeholder="4 digits, optional"></div></div>
        <button class="btn block" type="submit" style="margin-bottom:14px">Save settings</button>
      </form>
      ${onlineCard()}
      <div class="card"><h3>Backup</h3><p class="muted small nomargin" style="margin-bottom:14px">A file with all the group's records. Keep it private.</p>
        <div class="btn-row"><button class="btn blue" id="exp">${ic("dl")}Download</button><label class="btn ghost">${ic("ul")}Load a backup<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
        <button class="btn soft block mt" data-act="loadRecords">${ic("key")}Load the group's records</button></div>
      <button class="btn danger block" id="reset">${isAdmin() ? "Sign out" : "Erase everything on this device"}</button>`;
  }
  function onlineCard() {
    if (!sb) return `<div class="card blue"><h3>Logins</h3><p class="muted small nomargin">Logins are switched off until the database is connected in config.js. Until then the records stay on this device.</p></div>`;
    if (isAdmin()) return `<div class="card blue"><h3>Logins</h3><div class="kv"><span>Signed in as</span><b>${prettyPhone(C.phone)}</b></div><div class="kv"><span>Status</span><b>${syncPill()}</b></div>
      <button class="btn ghost block mt" data-act="changePw">${ic("key")}Change password</button></div>`;
    return `<form class="card blue" id="of" novalidate><h3>Put the group online</h3><p class="muted small nomargin" style="margin-bottom:14px">Create the treasurer login. Members can then sign in to see their own records.</p>
      <div class="field"><label>Phone number</label><input type="tel" name="phone" required></div>
      <div class="grid2"><div class="field"><label>Password</label><input type="password" name="pw" required minlength="6"></div><div class="field"><label>Repeat</label><input type="password" name="pw2" required></div></div>
      <div class="err" id="oerr"></div><button class="btn blue block" type="submit">${ic("cloud")}Create treasurer login</button></form>`;
  }
  function bindSettings() {
    document.getElementById("setf").onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target), s = S.settings;
      readSetup(f);
      ["minShare", "maxShare", "jamiiFee", "annualFee", "missFine", "latePct", "loanRate", "loanMax", "coverRatio", "loanMonths", "emergMax", "emergRate", "emergMonths", "payParent", "payInlaw", "payMember", "fyStart"].forEach((k) => (s[k] = num(f.get(k))));
      const pin = String(f.get("pin")).trim(); s.pin = /^\d{4}$/.test(pin) ? pin : "";
      if (s.pin) { unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1"); }
      save(); toast("Saved");
    };
    const of = document.getElementById("of");
    if (of) of.onsubmit = async (e) => {
      e.preventDefault(); const err = document.getElementById("oerr"), d = new FormData(of), pw = String(d.get("pw"));
      if (!normPhone(d.get("phone"))) { of.reportValidity(); return; }
      if (pw.length < 6) { err.textContent = "Password needs at least 6 characters"; return; }
      if (pw !== d.get("pw2")) { err.textContent = "The passwords do not match"; return; }
      try { await goOnline(d.get("phone"), pw); toast("Saved online"); render(); } catch (ex) { err.textContent = authError(ex); }
    };
    document.getElementById("exp").onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }), a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `kikoba-backup-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    document.getElementById("imp").onchange = (e) => {
      const file = e.target.files[0]; if (!file) return; const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result); if (!d.settings || !Array.isArray(d.members)) throw 0;
          const pin = S.settings.pin; S = normalise(d); S.settings.pin = pin; save(); toast("Backup loaded"); go("home"); render();
        } catch (err) { toast("That file is not a kikoba backup"); }
      };
      r.readAsText(file);
    };
    document.getElementById("reset").onclick = () => {
      if (isAdmin()) { if (confirm("Sign out of this device? The records stay saved online.")) logout(); return; }
      if (confirm("Erase all records on this device? This cannot be undone.")) { S = blank(); save(); go("home"); render(); }
    };
  }

  /* ================= Member's own view ================= */
  function viewMe() {
    const D = C.statement;
    const top = `<div class="topbar"><h1>My kikoba</h1><button class="icon-btn" data-act="logout" aria-label="Sign out">${ic("out")}</button></div>`;
    if (!D) return top + empty("Your records appear after the treasurer saves the next month.", "heart");
    const t = D.totals;
    return top + `
      <div class="hero">
        <div class="hero-top"><div><div class="date">${longDate()}</div><h1 class="gname">Habari, <em>${esc(first(D.name))}</em></h1></div></div>
        <div class="hero-rule"></div>
        <div class="eyebrow">My contributions</div><div class="big">${bigMoney(t.total)}</div>
        <div class="split"><div><small>Loan balance</small><b>${money(t.principal)}</b></div><div><small>Can borrow up to</small><b>${money(D.limit)}</b></div></div>
      </div>
      <div class="card"><div class="kv"><span>Annual contribution</span><b>${money(t.annual)}</b></div><div class="kv"><span>Shares (hisa)</span><b>${money(t.shares)}</b></div>
        <div class="kv"><span>Jamii</span><b>${money(t.jamii)}</b></div><div class="kv"><span>Fines paid</span><b>${money(t.fines)}</b></div><div class="kv"><span>Interest paid</span><b>${money(t.interest)}</b></div>
        ${t.unpaidFines ? `<div class="kv"><span>Fines to pay</span><b class="bad-t">${money(t.unpaidFines)}</b></div>` : ""}</div>
      <div class="section-title"><h2>My loans</h2></div>
      ${D.loans.length ? `<div class="list">${D.loans.map((l) => `<div class="row"><div class="avatar">${ic(l.type === "emergency" ? "bolt" : "coins")}</div><div class="main"><div class="title">${money(l.amount)}${l.type === "emergency" ? " · Emergency" : ""}</div><div class="meta">${fdate(l.date)}${l.type === "emergency" ? (l.status === "closed" || l.status === "cleared" ? "" : " · due by " + fdate(addMonths(l.date, 3))) : l.instalment ? " · " + money(l.instalment) + " a month" : ""}</div></div><div class="end">${statusPill(l.status)}<small>${l.status === "closed" ? fdate(l.closedDate) : money(l.type === "emergency" ? l.owed : l.balance)}</small></div></div>`).join("")}</div>` : empty("No loans.", "coins")}
      <div class="section-title"><h2>Recent months</h2></div>
      ${D.months.length ? `<div class="list">${D.months.map((x) => `<div class="row">${dblock(x.month)}<div class="main"><div class="title">${money(x.shares)}</div><div class="meta">Jamii ${money(x.jamii)}</div></div><div class="end">${x.repay ? money(x.repay) + "<small>repaid</small>" : ""}</div></div>`).join("")}</div>` : empty("Nothing recorded yet.", "cal")}
      <div class="card"><div class="kv"><span>Group bank balance</span><b>${money(D.group.bank)}</b></div><div class="kv"><span>Jamii fund</span><b>${money(D.group.jamii)}</b></div></div>
      <button class="btn block" data-act="claimNew" style="margin-bottom:10px">${ic("plus")}I have made a payment</button>
      ${claimList()}
      <button class="btn ghost block" data-act="changePw">${ic("key")}Change password</button>
      <p class="muted small center">Updated ${fdate(D.updated.slice(0, 10))}</p>`;
  }

  /* ================= Sheet ================= */
  function openSheet(title, body, onSubmit, onDelete, saveLabel, allowRO) {
    const root = document.getElementById("sheet-root");
    const ro = isRO() && !allowRO; if (ro) { onDelete = null; }
    root.innerHTML = `<div class="sheet-bg"><form class="sheet" novalidate><div class="grab"></div><h2>${esc(title)}</h2>${body}
      <div class="btn-row mt"><button type="button" class="btn ghost" data-close>${ro ? "Close" : "Cancel"}</button>${ro ? "" : `<button class="btn" type="submit">${saveLabel || "Save"}</button>`}</div>
      ${onDelete ? `<button type="button" class="btn danger block mt" data-delete>Delete</button>` : ""}</form></div>`;
    const bg = root.firstElementChild, form = bg.querySelector("form");
    if (ro) { form.querySelectorAll("input,select,textarea").forEach((x) => (x.disabled = true)); form.onsubmit = (e) => e.preventDefault(); }
    form.querySelectorAll('input[type=number]:not([step])').forEach((x) => (x.step = "any")); // amounts can have cents
    bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-close]")) closeSheet(); });
    form.onsubmit = (e) => { e.preventDefault(); anyStep(form); if (!form.checkValidity()) { form.reportValidity(); return; } if (onSubmit(new FormData(form)) !== false) closeSheet(); };
    if (onDelete) form.querySelector("[data-delete]").onclick = () => { if (confirm("Delete this? This cannot be undone.")) { closeSheet(); onDelete(); toast("Deleted"); } };
  }
  function closeSheet() { const r = document.getElementById("sheet-root"); if (r) r.innerHTML = ""; }

  /* ================= Actions ================= */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    e.preventDefault(); const id = el.dataset.id;
    if (isRO() && !RO_ACTS.has(el.dataset.act)) { toast("Only the treasurer can change this"); return; }
    const acts = {
      addMember: () => memberForm(), editMember: () => memberForm(member(id)),
      newLoan: () => loanForm(id), existingLoan: () => existingLoanForm(id), pastLoan: () => pastLoanForm(id), repay: () => repayForm(id),
      delRepay: () => { if (confirm("Delete this repayment?")) { S.repayments = S.repayments.filter((r) => r.id !== id); save(); render(); } },
      editLoan: () => editLoanForm(id),
      delLoan: () => { if (confirm("Delete this loan and its repayments?")) { S.loans = S.loans.filter((l) => l.id !== id); S.repayments = S.repayments.filter((r) => r.loanId !== id && r.offsetBy !== id); save(); toast("Deleted"); go("loans"); } },
      addPayout: () => payoutForm(), delPayout: () => { if (confirm("Delete this entry?")) { S.payouts = S.payouts.filter((p) => p.id !== id); save(); render(); } },
      addFine: () => fineForm(id),
      fineInfo: () => fineInfo(id),
      addFineLine: () => { closeSheet(); fineLineForm(id); },
      delFineLine: () => { const f = S.fines.find((x) => x.id === id); if (!f || !confirm("Take this line off the fine?")) return; f.items.splice(Number(el.dataset.i), 1); f.amount = fineTotal(f.items); const mt = f.monthId && S.months.find((m) => m.id === f.monthId); if (mt && mt.entries[f.memberId]) mt.entries[f.memberId].fine = f.amount; settleFine(f); save(); render(); fineInfo(id); },
      waiveItem: () => {
        const f = S.fines.find((x) => x.id === id), it = f && f.items[Number(el.dataset.i)]; if (!it) return;
        if (!it.waived) { const r = prompt("Reason for waiving (optional), e.g. bank delay", ""); if (r === null) return; it.waived = true; it.waiveNote = r.trim(); it.waivedOn = today(); }
        else { delete it.waived; delete it.waiveNote; delete it.waivedOn; }
        f.amount = fineTotal(f.items);
        const mt = f.monthId && S.months.find((m) => m.id === f.monthId); if (mt && mt.entries[f.memberId]) mt.entries[f.memberId].fine = f.amount;
        save(); render(); fineInfo(id); toast(it.waived ? "Waived" : "Charged again");
      },
      monthMember: () => monthMemberSheet(id, el.dataset.ym),
      editPay: () => { closeSheet(); editPayForm(id, el.dataset.ym, Number(el.dataset.i)); },
      editRepay: () => editRepayForm(id),
      claimNew: () => claimForm(),
      claimCancel: () => { if (confirm("Cancel this report?")) sb.rpc("cancel_claim", { p_id: id }).then(pullClaims).then(render).catch(() => toast("Could not cancel")); },
      claimOk: () => { const c = CLAIMS.find((x) => x.id === id), m = c && claimMember(c); if (!m) { toast("No member has this phone number"); return; } paymentForm(m.id, (c.paid_on || today()).slice(0, 7), c); },
      claimNo: () => { const r = prompt("Why was it not received? (she will see this)", ""); if (r === null) return; decideClaim(id, "rejected", r); },
      payFine: () => { const f = S.fines.find((x) => x.id === id); f.paid = true; f.paidFull = true; f.paidDate = today(); save(); render(); },
      unpayFine: () => { const f = S.fines.find((x) => x.id === id); f.paid = false; delete f.paidFull; delete f.paidDate; delete f.paidMonth; save(); render(); },
      pay: () => paymentForm(id, el.dataset.ym), applyFines: () => applyFines(id),
      addTxn: () => txnForm(id), loadRecords: () => recordsForm(),
      addEvent: () => eventForm(), editEvent: () => eventForm(S.events.find((e) => e.id === id)),
      addEventPay: () => eventPayForm(id), addOwed: () => owedForm(id), editOwed: () => owedForm(null, S.eventOwed.find((o) => o.id === id)),
      toggleGoing: () => { const o = S.eventOwed.find((x) => x.id === id); if (!o) return; o.going = !isGoing(o); save(); toast(o.going ? mname(o.memberId) + " is going" : mname(o.memberId) + " is not going"); render(); },
      delEventPay: () => { if (confirm("Delete this payment?")) { S.eventPays = S.eventPays.filter((x) => x.id !== id); save(); render(); } },
      recordProfit: () => recordProfit(),
      delProfit: () => { if (confirm("Delete this profit share record? Fines it marked as paid go back to unpaid.")) { const pr = S.profits.find((x) => x.id === id); S.fines.forEach((f) => { if (f.paidProfit === id) { f.paid = false; delete f.paidDate; delete f.paidProfit; } }); S.profits = S.profits.filter((x) => x.id !== id); save(); go("profit"); } },
      excelProfit: () => excelProfit(id).catch(() => toast("Could not create the Excel file")),
      excelYtd: () => excelYtd().catch(() => toast("Could not create the Excel file")),
      exitDemo: () => { sessionStorage.removeItem("kikoba.demo"); localStorage.removeItem("kikoba.demo"); location.href = location.pathname; },
      startDemo: () => { location.href = location.pathname + "#demo"; location.reload(); }, delTxn: () => { if (confirm("Delete this entry?")) { S.txns = S.txns.filter((x) => x.id !== id); save(); render(); } },
      printReport: () => { document.querySelectorAll("details.sched").forEach((d) => (d.open = true)); window.print(); },
      excelGeneral: () => excelGeneral(id).catch(() => toast("Could not create the Excel file")),
      excelSchedule: () => excelSchedule(id).catch(() => toast("Could not create the Excel file")),
      waInvite: () => {
        const m = member(id), url = location.origin + location.pathname;
        const msg = `Karibu ${S.settings.groupName}! Open ${url} and sign in with your phone number ${prettyPhone(m.phone)}. If you have not changed it yet, your password is kikoba123. Please change it after you sign in.`;
        window.open(`https://wa.me/${normPhone(m.phone)}?text=` + encodeURIComponent(msg), "_blank");
      },
      makeAdmin: async () => { const { data, error } = await sb.rpc("make_admin", { gid: C.groupId, p_phone: normPhone(member(id).phone) }); toast(error ? authError(error) : data > 0 ? "She can now manage the books" : "She must sign in once first"); },
      changePw: () => passwordForm(),
      resetPw: async () => {
        const m = member(id); if (!m || !sb) return;
        if (!confirm(`Reset ${first(m.name)}'s password to kikoba123? She will be signed out and can then sign in with ${prettyPhone(m.phone)} and kikoba123.`)) return;
        const { data, error } = await sb.rpc("reset_member_password", { gid: C.groupId, p_phone: normPhone(m.phone) });
        toast(error ? "Could not reset. Check the connection and try again." : data > 0 ? `Done. ${first(m.name)}'s password is now kikoba123` : "She has no login yet");
      },
      memberNote: () => { const m = member(id); noteForm("Notes on " + first(m.name), m.notes, (t) => (m.notes = t)); },
      loanNote: () => { const l = S.loans.find((x) => x.id === id); noteForm("Loan note", l.note, (t) => (l.note = t)); },
      logout: () => { if (confirm("Sign out of this device?")) logout(); }
    };
    if (acts[el.dataset.act]) acts[el.dataset.act]();
  });

  /* ================= Demo ================= */
  function demoBanner() {
    if (!DEMO || document.getElementById("demo-bar")) return;
    const b = document.createElement("div"); b.id = "demo-bar"; b.className = "demo-bar no-print";
    b.innerHTML = `<span><b>Demo</b> · sample group, nothing here is real</span><button data-act="exitDemo">Exit</button>`;
    document.body.prepend(b); document.body.classList.add("has-demo");
  }
  // A made-up group: 12 members, opening balances on 31 Aug 2026, then Sep to Nov 2026 recorded month by month
  function demoData() {
    let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    S = blank(); const st = S.settings;
    Object.assign(st, { groupName: "Ladies Kikoba", openingDate: "2026-08-31", openingBank: 52400000, openingJamii: 4500000 });
    const names = ["Amina Juma", "Beatrice Mushi", "Catherine Lyimo", "Dorothy Kimaro", "Elizabeth Swai", "Faraja Massawe", "Grace Mrema", "Halima Said", "Imani Mollel", "Joyce Temba", "Khadija Omari", "Lucy Shirima"];
    const roles = { "Grace Mrema": "Chairperson", "Joyce Temba": "Secretary", "Catherine Lyimo": "Treasurer" };
    const monthly = {};
    names.forEach((n, i) => {
      const id = "d" + i; monthly[id] = pick([200000, 200000, 400000, 400000, 1000000, 2000000]);
      const shares = Math.round((8 + rnd() * 40) * 10) * 100000;
      S.members.push({ id, name: n, phone: "07" + String(54100000 + i * 731117).slice(0, 8), role: roles[n] || "", active: true,
        open: { annual: 3000000, shares, jamii: 1800000 + Math.round(rnd() * 25) * 10000, fines: rnd() < 0.5 ? 0 : Math.round(rnd() * 90) * 10000, interest: Math.round((0.2 + rnd() * 5.5) * 1e6) } });
    });
    const loanPlan = [[0, 70000000, "2026-03-02", 0.72], [1, 50000000, "2025-01-31", 0.18], [2, 15000000, "2025-03-03", 0.22], [4, 40000000, "2025-03-28", 0.27],
      [5, 70000000, "2025-12-28", 0.64], [7, 33600000, "2026-04-28", 0.82], [8, 70000000, "2026-06-01", 0.85], [10, 34800000, "2026-06-30", 0.92], [11, 37800000, "2026-08-01", 0.97]];
    for (const [i, orig, d, frac] of loanPlan) S.loans.push({ id: "dl" + i, memberId: "d" + i, type: "normal", opening: true, amount: Math.round(orig * frac), origAmount: orig, origDate: d, date: st.openingDate, months: 24, rate: 10, instalment: Math.round(pmt(orig, 10, 24)) });
    S.loans.push({ id: "de1", memberId: "d4", type: "emergency", opening: true, amount: 2000000, origAmount: 2000000, origDate: "2026-08-10", date: st.openingDate, months: 3, rate: 2, instalment: 680000 });
    const months = ["2026-09", "2026-10", "2026-11"];
    months.forEach((ym, k) => {
      if (ym === "2026-10") {
        // New loan for Joyce, which also clears nothing; emergency loan for Halima
        S.loans.push({ id: "dn1", memberId: "d9", type: "normal", amount: 20000000, months: 24, rate: 10, instalment: Math.round(pmt(20000000, 10, 24)), date: "2026-10-06" });
        S.loans.push({ id: "dn2", memberId: "d7", type: "emergency", amount: 1500000, months: 3, rate: 2, instalment: 510000, date: "2026-10-18" });
      }
      const date = monthEnd(ym), mid = "dm" + k, entries = {};
      for (const m of S.members) {
        const e = { shares: monthly[m.id], jamii: st.jamiiFee, repay: 0, erepay: 0, fine: 0 };
        if (ym === "2026-10" && m.id === "d3") e.shares = 0;
        const nl = S.loans.find((l) => l.memberId === m.id && l.type === "normal" && l.date <= date && ledger(l).balance >= 1);
        const el = S.loans.find((l) => l.memberId === m.id && l.type === "emergency" && l.date < date && ledger(l).owed >= 1);
        if (nl) { e.repay = nl.instalment; if (ym === "2026-11" && m.id === "d10") e.repay = Math.round(nl.instalment / 2); S.repayments.push({ id: uid(), loanId: nl.id, date, amount: e.repay, monthId: mid }); }
        if (el) { e.erepay = Math.min(el.instalment, Math.round(ledger(el).owed)); S.repayments.push({ id: uid(), loanId: el.id, date, amount: e.erepay, monthId: mid }); }
        if (e.shares <= 0) e.fine += st.missFine;
        if (nl && e.repay < nl.instalment) e.fine += Math.round((st.latePct / 100) * (nl.instalment - e.repay));
        if (e.fine) S.fines.push({ id: uid(), memberId: m.id, date, amount: e.fine, reason: e.shares <= 0 ? "Missed contribution" : "Late repayment", paid: ym === "2026-10", paidDate: ym === "2026-10" ? "2026-11-30" : undefined, monthId: mid });
        entries[m.id] = e;
      }
      S.months.push({ id: mid, month: ym, date, entries, bank: "", notes: "" });
      S.txns.push({ id: uid(), type: "bankInterest", fund: "main", desc: "", amount: 118000 + k * 4000, date });
      S.txns.push({ id: uid(), type: "bankCharge", fund: "main", desc: "", amount: 11800, date });
    });
    S.payouts.push({ id: uid(), memberId: "d6", kind: "parent", label: "Parent", amount: 3000000, date: "2026-10-12", fromJamii: 3000000, fromMain: 0 });
    S.events.push({ id: "dev1", name: "Zanzibar trip", date: "2026-11-21", fund: "jamii" });
    ["d0", "d1", "d4", "d5", "d6", "d9", "d11"].forEach((m, i) => S.eventPays.push({ id: uid(), eventId: "dev1", memberId: m, amount: i % 3 ? 1500000 : 2000000, date: i < 4 ? "2026-09-28" : "2026-10-30" }));
    S.txns.push({ id: uid(), type: "expense", fund: "jamii", eventId: "dev1", desc: "Hotel deposit", amount: 9805000, date: "2026-10-05" });
    S.txns.push({ id: uid(), type: "expense", fund: "jamii", eventId: "dev1", desc: "Boat fare", amount: 1690000, date: "2026-11-15" });
    S.txns.push({ id: uid(), type: "expense", fund: "main", eventId: "", desc: "Quarterly meeting lunch", amount: 375000, date: "2026-09-26" });
    S.months[2].bank = Math.round(groupTotals(monthEnd("2026-11")).bank);
    return S;
  }

  /* ================= Boot ================= */
  if (!S) { S = demoData(); localStorage.setItem(KEY, JSON.stringify(S)); }
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  render();
  (async function refresh() {
    if (!sb || !C.role) return;
    try {
      const { data } = await sb.auth.getSession();
      if (!data.session) { if (C.dirty) { setSync("off"); return; } C = {}; saveC(); S = blank(); save(true); render(); return; }
      if (C.role === "member") { const v = C.version; await pullGroup(); if (C.version !== v) render(); }
      else if (C.dirty) await push();
      else { const v = C.version; await pullGroup(); if (C.version !== v) render(); }
    } catch (e) { setSync(C.dirty ? "off" : syncState); }
  })();
  window.addEventListener("online", () => { if (C.dirty) push(); });
})();
