/* Kikoba: savings group manager. All data lives in this browser (localStorage). */
(function () {
  "use strict";

  const KEY = "kikoba.v1";
  const UNLOCK_KEY = "kikoba.unlocked";

  /* ================= Translations ================= */
  const I18N = {
    en: {
      home: "Home", members: "Members", meetings: "Meetings", loans: "Loans", more: "More",
      cashBox: "Cash in the box", loanFund: "Loan fund", socialFund: "Social fund",
      sharesBought: "Shares bought", loansOut: "Loans outstanding", unpaidFines: "Unpaid fines",
      activeMembers: "Members", startMeeting: "Start meeting", addMember: "Add member", newLoan: "New loan",
      recent: "Recent meetings", seeAll: "See all", noMeetings: "No meetings yet. Start the first one when the group sits.",
      noMembers: "No members yet. Add the women in your group to begin.", noLoans: "No loans given yet.",
      name: "Full name", phone: "Phone", role: "Role", kin: "Next of kin", joined: "Joined",
      save: "Save", cancel: "Cancel", del: "Delete", edit: "Edit", close: "Close",
      r_member: "Member", r_chair: "Chairperson", r_secretary: "Secretary", r_treasurer: "Treasurer", r_keyholder: "Key holder",
      present: "Present", late: "Late", absent: "Absent",
      shares: "Shares", social: "Social fund", repay: "Loan repayment", balance: "Balance",
      meetingDate: "Meeting date", notes: "Notes", saveMeeting: "Save meeting", newMeeting: "New meeting", editMeeting: "Edit meeting",
      attendance: "Attendance", collected: "Collected", amount: "Amount", months: "Months",
      interest: "Interest (% per month)", guarantors: "Guarantors", purpose: "Purpose",
      issueLoan: "Issue loan", maxLoan: "Her limit: {x}", totalDue: "Total to repay", monthly: "Per month",
      paid: "Paid", due: "Due", overdue: "Overdue", activeL: "Active", cleared: "Cleared",
      recordRepayment: "Record repayment", repayments: "Repayments", noRepayments: "No repayments yet.",
      fines: "Fines", addFine: "Add fine", reason: "Reason", markPaid: "Mark paid", unpaid: "Unpaid",
      f_late: "Late arrival", f_absent: "Absence", f_lateRepay: "Late repayment", f_other: "Other",
      noFines: "No fines. A well behaved group!",
      payouts: "Social fund", addPayout: "Record payout", noPayouts: "No payouts from the social fund yet.",
      p_illness: "Illness", p_funeral: "Funeral", p_birth: "New baby", p_wedding: "Wedding", p_other: "Other",
      shareout: "Share-out", settings: "Settings", backup: "Backup",
      groupName: "Group name", sharePrice: "Share price (TSh)", maxShares: "Max shares per meeting",
      socialFee: "Social fund per meeting (TSh)", loanMultiple: "Loan limit (times her savings)",
      cycleStart: "Cycle started", language: "Language",
      pin: "PIN lock", pinHint: "4 digits. Leave empty for no lock.",
      fineLateAmt: "Fine for lateness (TSh)", fineAbsentAmt: "Fine for absence (TSh)", fineRepayAmt: "Fine for late repayment (TSh)",
      rules: "Group rules", exportB: "Download backup", importB: "Restore backup", reset: "Erase all data",
      backupText: "Data is kept only on this phone. Download a backup after each meeting and keep it safe, for example on WhatsApp or Google Drive.",
      confirmReset: "Erase everything on this phone? This cannot be undone.",
      confirmDelete: "Delete this? This cannot be undone.",
      perShare: "Value per share", distributable: "Total to share", profit: "Profit earned",
      interestEarned: "Interest earned", finesPaid: "Fines collected", payout: "Gets",
      lessLoan: "less loan {x}", shareWA: "Send on WhatsApp", statement: "Statement",
      welcome: "Karibu", welcomeText: "Savings, loans and share-out for your kikoba, in one place.",
      start: "Create our kikoba", demo: "Try with sample data",
      enterPin: "Enter PIN", wrongPin: "Wrong PIN", search: "Search members",
      inactive: "Left group", stillActive: "Still in group", savings: "Savings",
      loanTooBig: "Above her limit of {x}", lowCash: "The loan fund only has {x}",
      outstandingWarn: "Loans still outstanding: {x}. Each borrower's balance is taken from her payout.",
      autoFines: "Fines for late and absent members are added automatically.",
      saved: "Saved", deletedT: "Deleted", restored: "Backup restored", badFile: "That file is not a kikoba backup",
      total: "Total", date: "Date", member: "Member", meeting: "Meeting",
      openLoan: "Open loan", noOpen: "No open loan", contributions: "Contributions",
      ofShares: "{n} shares", sharesShort: "sh",
      shareoutNote: "Profit from interest and fines is shared according to how many shares each woman bought.",
      totalSharesN: "Total shares", status: "Status", issued: "Issued",
      quickAdd: "Quick actions", presentN: "{n} present", wa_meeting: "Meeting summary",
      noData: "Nothing here yet", optional: "optional", pick: "Choose",
      loanFor: "Loan for", fromWho: "Who", lastMeeting: "Last meeting",
      installNote: "Tip: open in Chrome and choose \"Add to Home screen\" to use it like an app, even offline.",
      or: "or", myLimit: "My loan limit", synced: "Saved online", syncing: "Saving", notSynced: "Not synced", localOnly: "This phone only",
      iAmAdmin: "I run the books", adminSub: "Katibu, mwenyekiti or treasurer",
      iAmMember: "I'm a member", memberSub: "See my savings, loans and share-out",
      newGroup: "Start a new kikoba", newGroupSub: "Set up your group for the first time",
      login: "Log in", logout: "Log out", pin6: "PIN (6 digits)", pinNew: "Choose a 6-digit PIN", pinAgain: "Repeat the PIN",
      joinCode: "Join code from the katibu", firstTime: "First time here? Use your join code", haveAccount: "Already set up? Log in",
      register: "Create my login", badLogin: "Phone or PIN is wrong", badCode: "Phone or join code is wrong",
      noAccess: "This login is not linked to any kikoba", netErr: "Could not connect. Check the internet and try again.",
      pinMismatch: "The two PINs are different", pinShort: "The PIN must be 6 digits",
      onlineCard: "Online access", goOnline: "Put the books online",
      goOnlineText: "Create your admin login. The books are then saved online and every member can see her own statement.",
      notConfigured: "Online logins are not switched on yet. The database details go in config.js.",
      signedInAs: "Signed in as {x}", yourPhone: "Your phone number",
      inviteTitle: "Member login", inviteText: "Give this code to {x}. She uses it once with her phone number to create her login.",
      sendInvite: "Send invite on WhatsApp", needPhone: "Add her phone number to give her a login.",
      makeAdmin: "Give admin access", adminDone: "She can now manage the books", adminWait: "She must log in once first",
      conflict: "Updated from another device", myKikoba: "My kikoba", hello: "Habari, {x}",
      expectedPayout: "Expected share-out", group: "Group", updatedAt: "Updated {x}",
      noStatement: "Your statement appears after the katibu saves the next meeting.",
      inviteMsg: "Karibu {g}! Open {u} and choose \"I'm a member\". Phone: {p}. Join code: {c}",
      confirmLogout: "Log out of this phone? The books stay saved online.", wait: "Please wait"
    },
    sw: {
      home: "Nyumbani", members: "Wanachama", meetings: "Vikao", loans: "Mikopo", more: "Zaidi",
      cashBox: "Fedha sandukuni", loanFund: "Mfuko wa mikopo", socialFund: "Mfuko wa jamii",
      sharesBought: "Hisa zilizonunuliwa", loansOut: "Mikopo inayodaiwa", unpaidFines: "Faini zisizolipwa",
      activeMembers: "Wanachama", startMeeting: "Anza kikao", addMember: "Mwanachama mpya", newLoan: "Mkopo mpya",
      recent: "Vikao vya karibuni", seeAll: "Vyote", noMeetings: "Hakuna vikao bado. Anzeni kikao cha kwanza.",
      noMembers: "Hakuna wanachama bado. Ongeza akina mama wa kikundi chako.", noLoans: "Hakuna mikopo bado.",
      name: "Jina kamili", phone: "Simu", role: "Wadhifa", kin: "Mtu wa karibu", joined: "Alijiunga",
      save: "Hifadhi", cancel: "Ghairi", del: "Futa", edit: "Hariri", close: "Funga",
      r_member: "Mwanachama", r_chair: "Mwenyekiti", r_secretary: "Katibu", r_treasurer: "Mweka hazina", r_keyholder: "Mtunza ufunguo",
      present: "Yupo", late: "Kachelewa", absent: "Hayupo",
      shares: "Hisa", social: "Mfuko wa jamii", repay: "Rejesho la mkopo", balance: "Salio",
      meetingDate: "Tarehe ya kikao", notes: "Kumbukumbu", saveMeeting: "Hifadhi kikao", newMeeting: "Kikao kipya", editMeeting: "Hariri kikao",
      attendance: "Mahudhurio", collected: "Makusanyo", amount: "Kiasi", months: "Miezi",
      interest: "Riba (% kwa mwezi)", guarantors: "Wadhamini", purpose: "Madhumuni",
      issueLoan: "Toa mkopo", maxLoan: "Kikomo chake: {x}", totalDue: "Jumla ya kurejesha", monthly: "Kwa mwezi",
      paid: "Amelipa", due: "Mwisho", overdue: "Umechelewa", activeL: "Unaendelea", cleared: "Umemalizika",
      recordRepayment: "Weka rejesho", repayments: "Marejesho", noRepayments: "Hakuna marejesho bado.",
      fines: "Faini", addFine: "Ongeza faini", reason: "Sababu", markPaid: "Imelipwa", unpaid: "Haijalipwa",
      f_late: "Kuchelewa kikaoni", f_absent: "Kutohudhuria", f_lateRepay: "Kuchelewa kurejesha", f_other: "Nyingine",
      noFines: "Hakuna faini. Kikundi chenye nidhamu!",
      payouts: "Mfuko wa jamii", addPayout: "Weka malipo", noPayouts: "Hakuna malipo ya mfuko wa jamii bado.",
      p_illness: "Ugonjwa", p_funeral: "Msiba", p_birth: "Kujifungua", p_wedding: "Harusi", p_other: "Nyingine",
      shareout: "Mgao", settings: "Mipangilio", backup: "Nakala",
      groupName: "Jina la kikundi", sharePrice: "Bei ya hisa (TSh)", maxShares: "Hisa za juu kwa kikao",
      socialFee: "Mchango wa jamii kwa kikao (TSh)", loanMultiple: "Kikomo cha mkopo (mara akiba yake)",
      cycleStart: "Mzunguko ulianza", language: "Lugha",
      pin: "Namba ya siri", pinHint: "Tarakimu 4. Acha wazi kama hutaki.",
      fineLateAmt: "Faini ya kuchelewa (TSh)", fineAbsentAmt: "Faini ya kutohudhuria (TSh)", fineRepayAmt: "Faini ya kuchelewa kurejesha (TSh)",
      rules: "Kanuni za kikundi", exportB: "Pakua nakala", importB: "Rejesha nakala", reset: "Futa data yote",
      backupText: "Taarifa zinakaa kwenye simu hii tu. Pakua nakala baada ya kila kikao na uitunze, mfano WhatsApp au Google Drive.",
      confirmReset: "Futa kila kitu kwenye simu hii? Haiwezi kurudishwa.",
      confirmDelete: "Futa hii? Haiwezi kurudishwa.",
      perShare: "Thamani ya hisa moja", distributable: "Jumla ya kugawa", profit: "Faida iliyopatikana",
      interestEarned: "Riba iliyopatikana", finesPaid: "Faini zilizolipwa", payout: "Anapata",
      lessLoan: "toa deni {x}", shareWA: "Tuma WhatsApp", statement: "Taarifa",
      welcome: "Karibu", welcomeText: "Akiba, mikopo na mgao wa kikoba chenu, sehemu moja.",
      start: "Anzisha kikoba chetu", demo: "Jaribu na data ya mfano",
      enterPin: "Weka namba ya siri", wrongPin: "Namba si sahihi", search: "Tafuta mwanachama",
      inactive: "Ameondoka", stillActive: "Bado yupo", savings: "Akiba",
      loanTooBig: "Imezidi kikomo chake cha {x}", lowCash: "Mfuko wa mikopo una {x} tu",
      outstandingWarn: "Mikopo bado inadaiwa: {x}. Deni la kila mkopaji linakatwa kwenye mgao wake.",
      autoFines: "Faini za waliochelewa na wasiohudhuria zinaongezwa zenyewe.",
      saved: "Imehifadhiwa", deletedT: "Imefutwa", restored: "Nakala imerejeshwa", badFile: "Faili hili si nakala ya kikoba",
      total: "Jumla", date: "Tarehe", member: "Mwanachama", meeting: "Kikao",
      openLoan: "Mkopo unaoendelea", noOpen: "Hana mkopo", contributions: "Michango",
      ofShares: "Hisa {n}", sharesShort: "hisa",
      shareoutNote: "Faida ya riba na faini inagawanywa kulingana na idadi ya hisa alizonunua kila mama.",
      totalSharesN: "Jumla ya hisa", status: "Hali", issued: "Ulitolewa",
      quickAdd: "Haraka", presentN: "{n} walihudhuria", wa_meeting: "Muhtasari wa kikao",
      noData: "Hakuna kitu bado", optional: "si lazima", pick: "Chagua",
      loanFor: "Mkopo kwa", fromWho: "Nani", lastMeeting: "Kikao cha mwisho",
      installNote: "Dokezo: fungua kwenye Chrome kisha chagua \"Add to Home screen\" uitumie kama app, hata bila mtandao.",
      or: "au", myLimit: "Kikomo changu cha mkopo", synced: "Imehifadhiwa", syncing: "Inahifadhi", notSynced: "Haijahifadhiwa", localOnly: "Simu hii tu",
      iAmAdmin: "Mimi ni katibu", adminSub: "Katibu, mwenyekiti au mweka hazina",
      iAmMember: "Mimi ni mwanachama", memberSub: "Ona akiba, mikopo na mgao wangu",
      newGroup: "Anzisha kikoba kipya", newGroupSub: "Sajili kikundi chako mara ya kwanza",
      login: "Ingia", logout: "Toka", pin6: "Namba ya siri (tarakimu 6)", pinNew: "Chagua namba ya siri ya tarakimu 6", pinAgain: "Rudia namba ya siri",
      joinCode: "Namba ya kujiunga kutoka kwa katibu", firstTime: "Mara ya kwanza? Tumia namba ya kujiunga", haveAccount: "Tayari umejisajili? Ingia",
      register: "Fungua akaunti yangu", badLogin: "Simu au namba ya siri si sahihi", badCode: "Simu au namba ya kujiunga si sahihi",
      noAccess: "Akaunti hii haijaunganishwa na kikoba chochote", netErr: "Imeshindwa kuunganisha. Angalia mtandao ujaribu tena.",
      pinMismatch: "Namba mbili hazifanani", pinShort: "Namba ya siri iwe tarakimu 6",
      onlineCard: "Huduma ya mtandaoni", goOnline: "Weka vitabu mtandaoni",
      goOnlineText: "Fungua akaunti yako ya katibu. Vitabu vitahifadhiwa mtandaoni na kila mwanachama ataona taarifa yake.",
      notConfigured: "Akaunti za mtandaoni bado hazijawashwa. Taarifa za database zinawekwa kwenye config.js.",
      signedInAs: "Umeingia kama {x}", yourPhone: "Namba yako ya simu",
      inviteTitle: "Akaunti ya mwanachama", inviteText: "Mpe {x} namba hii. Ataitumia mara moja pamoja na simu yake kufungua akaunti.",
      sendInvite: "Tuma mwaliko WhatsApp", needPhone: "Weka namba ya simu yake ili apate akaunti.",
      makeAdmin: "Mpe ruhusa ya katibu", adminDone: "Sasa anaweza kusimamia vitabu", adminWait: "Lazima aingie mara moja kwanza",
      conflict: "Imesasishwa kutoka kifaa kingine", myKikoba: "Kikoba changu", hello: "Habari, {x}",
      expectedPayout: "Mgao unaotarajiwa", group: "Kikundi", updatedAt: "Imesasishwa {x}",
      noStatement: "Taarifa yako itaonekana baada ya katibu kuhifadhi kikao kijacho.",
      inviteMsg: "Karibu {g}! Fungua {u} kisha chagua \"Mimi ni mwanachama\". Simu: {p}. Namba ya kujiunga: {c}",
      confirmLogout: "Toka kwenye simu hii? Vitabu vinabaki mtandaoni.", wait: "Subiri kidogo"
    }
  };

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
    pie: '<path d="M12 3a9 9 0 1 0 9 9h-9V3Z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5Z"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    dl: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    ul: '<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8.5 19L4 20Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.6 3.6 0 0 1-1.8-1.8l.8-1-1-2L9 9.5Z"/>',
    piggy: '<path d="M5 11a7 6 0 0 1 12.5-3.6L20 6.5V10l1 1.5v3l-2 .5-1.4 2.5V20h-3v-1.6a8 8 0 0 1-3.2 0V20h-3v-2.4A6 6 0 0 1 5 13.5"/><path d="M3 10.5c.5 1.4 1.3 2 2 2"/><circle cx="15.5" cy="10.5" r=".6" fill="currentColor"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    out: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15Z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7h6"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .7-7.9A6 6 0 0 0 6.2 9 4.5 4.5 0 0 0 7 18Z"/>'
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

  /* ================= State ================= */
  function blank() {
    return {
      settings: {
        groupName: "", sharePrice: 2000, maxShares: 5, socialFee: 1000, interestRate: 10,
        loanMultiple: 3, fineLate: 500, fineAbsent: 1000, fineLateRepay: 2000,
        cycleStart: today(), lang: "en", pin: ""
      },
      members: [], meetings: [], loans: [], repayments: [], fines: [], payouts: []
    };
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const d = JSON.parse(raw);
      const b = blank();
      return Object.assign(b, d, { settings: Object.assign(b.settings, d.settings || {}) });
    } catch (e) { return blank(); }
  }
  let S = load();
  function save(noPush) {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Storage full"); }
    if (!noPush) schedulePush();
  }

  /* ================= Helpers ================= */
  function today() { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (v) => { const n = parseFloat(String(v).replace(/,/g, "")); return isFinite(n) ? n : 0; };
  const money = (n) => "TSh " + Math.round(n).toLocaleString("en-US");
  function t(k, vars) {
    let s = (I18N[S.settings.lang] || I18N.en)[k];
    if (s == null) s = I18N.en[k] ?? k;
    if (vars) for (const v in vars) s = s.replace("{" + v + "}", vars[v]);
    return s;
  }
  function fdate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    try { return d.toLocaleDateString(S.settings.lang === "sw" ? "sw-TZ" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); }
    catch (e) { return iso; }
  }
  function addMonths(iso, m) { const d = new Date(iso + "T00:00:00"); d.setMonth(d.getMonth() + Number(m)); return d.toISOString().slice(0, 10); }
  const initials = (n) => String(n || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const member = (id) => S.members.find((m) => m.id === id);
  const mname = (id) => (member(id) || {}).name || "?";
  let toastTimer;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
  }
  function wa(text) { window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank"); }

  /* ================= Calculations ================= */
  function memberShares(id) {
    let n = 0, v = 0;
    for (const mt of S.meetings) { const e = mt.entries[id]; if (e) { n += e.shares || 0; v += (e.shares || 0) * (mt.sharePrice || S.settings.sharePrice); } }
    return { n, v };
  }
  function memberSocial(id) { let v = 0; for (const mt of S.meetings) { const e = mt.entries[id]; if (e && e.social) v += e.social; } return v; }
  const loanDue = (l) => l.amount * (1 + (l.rate / 100) * l.months);
  const loanPaid = (l) => S.repayments.filter((r) => r.loanId === l.id).reduce((a, r) => a + r.amount, 0);
  const loanBal = (l) => Math.max(0, loanDue(l) - loanPaid(l));
  function loanStatus(l) {
    if (loanBal(l) < 1) return "cleared";
    if (today() > addMonths(l.date, l.months)) return "overdue";
    return "active";
  }
  const openLoans = (id) => S.loans.filter((l) => l.memberId === id && loanBal(l) >= 1).sort((a, b) => a.date.localeCompare(b.date));
  const memberLoanBal = (id) => openLoans(id).reduce((a, l) => a + loanBal(l), 0);
  const memberUnpaidFines = (id) => S.fines.filter((f) => f.memberId === id && !f.paid).reduce((a, f) => a + f.amount, 0);
  function loanLimit(id) { return Math.max(0, memberShares(id).v * S.settings.loanMultiple - memberLoanBal(id)); }

  function totals() {
    let sharesN = 0, sharesV = 0, socialIn = 0;
    for (const mt of S.meetings) for (const id in mt.entries) {
      const e = mt.entries[id]; sharesN += e.shares || 0; sharesV += (e.shares || 0) * (mt.sharePrice || S.settings.sharePrice); socialIn += e.social || 0;
    }
    const issued = S.loans.reduce((a, l) => a + l.amount, 0);
    const repaid = S.repayments.reduce((a, r) => a + r.amount, 0);
    let interest = 0;
    for (const l of S.loans) { const due = loanDue(l); if (due > 0) interest += loanPaid(l) * ((due - l.amount) / due); }
    const finesPaid = S.fines.filter((f) => f.paid).reduce((a, f) => a + f.amount, 0);
    const finesUnpaid = S.fines.filter((f) => !f.paid).reduce((a, f) => a + f.amount, 0);
    const payouts = S.payouts.reduce((a, p) => a + p.amount, 0);
    const outstanding = S.loans.reduce((a, l) => a + loanBal(l), 0);
    const loanFund = sharesV + repaid + finesPaid - issued;
    const socialFund = socialIn - payouts;
    return { sharesN, sharesV, socialIn, issued, repaid, interest, finesPaid, finesUnpaid, payouts, outstanding, loanFund, socialFund, cash: loanFund + socialFund };
  }

  /* ================= Cloud (Supabase) ================= */
  const CFG = window.KIKOBA_CONFIG || {};
  const sb = CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;
  const CLOUD_KEY = "kikoba.cloud";
  let C = (() => { try { return JSON.parse(localStorage.getItem(CLOUD_KEY)) || {}; } catch (e) { return {}; } })();
  const saveC = () => localStorage.setItem(CLOUD_KEY, JSON.stringify(C));
  let syncState = C.dirty ? "off" : "ok";

  function normPhone(p) {
    let d = String(p || "").replace(/\D/g, "");
    if (d.startsWith("0")) d = "255" + d.slice(1);
    if (d.length === 9) d = "255" + d;
    return d;
  }
  const emailOf = (p) => normPhone(p) + "@kikoba.app";
  const prettyPhone = (p) => { const d = normPhone(p); return d.startsWith("255") ? "0" + d.slice(3) : d; };
  const isAdmin = () => sb && C.role === "admin" && C.groupId;

  function setSync(s) {
    syncState = s;
    const el = document.getElementById("sync"); if (el) el.outerHTML = syncPill();
  }
  function syncPill() {
    if (!isAdmin()) return `<span class="sync" id="sync"><i></i>${t("localOnly")}</span>`;
    const cls = syncState === "busy" ? "busy" : syncState === "off" ? "off" : "ok";
    return `<span class="sync ${cls}" id="sync"><i></i>${t(cls === "busy" ? "syncing" : cls === "off" ? "notSynced" : "synced")}</span>`;
  }

  async function signIn(phone, pin) {
    const { data, error } = await sb.auth.signInWithPassword({ email: emailOf(phone), password: pin });
    if (error) throw error;
    return data.user;
  }
  async function signUpOrIn(phone, pin) {
    const { data, error } = await sb.auth.signUp({ email: emailOf(phone), password: pin });
    if (error) { if (/registered|exists/i.test(error.message)) return signIn(phone, pin); throw error; }
    if (!data.session) return signIn(phone, pin);
    return data.user;
  }
  function keepLocal(state) {
    const lang = S.settings.lang, pin = S.settings.pin;
    const b = blank();
    const n = Object.assign(b, state, { settings: Object.assign(b.settings, (state && state.settings) || {}) });
    n.settings.lang = lang; n.settings.pin = pin;
    return n;
  }
  async function pullGroup() {
    const { data, error } = await sb.from("groups").select("state,version").eq("id", C.groupId).single();
    if (error) throw error;
    S = keepLocal(data.state); C.version = data.version; C.dirty = false; saveC(); save(true);
  }
  async function pullStatement() {
    const { data, error } = await sb.from("statements").select("data").eq("group_id", C.groupId).eq("phone", C.phone).maybeSingle();
    if (error) throw error;
    C.statement = data ? data.data : null; saveC();
  }
  async function resolveAccess(user) {
    const { data: adm, error } = await sb.from("group_admins").select("group_id").eq("user_id", user.id);
    if (error) throw error;
    if (adm && adm.length) { C = { role: "admin", groupId: adm[0].group_id, phone: normPhone(user.email) }; await pullGroup(); saveC(); return; }
    const { data: links } = await sb.from("member_links").select("group_id,phone").eq("user_id", user.id);
    if (links && links.length) { C = { role: "member", groupId: links[0].group_id, phone: links[0].phone }; await pullStatement(); saveC(); return; }
    await sb.auth.signOut();
    throw new Error("noAccess");
  }

  // Each member's private statement, published by the admin on every save
  function statementData(m) {
    const T = totals(); const pot = sharePot(T); const perShare = T.sharesN ? pot / T.sharesN : 0;
    const sh = memberShares(m.id);
    const hist = [...S.meetings].filter((mt) => mt.entries[m.id]).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12)
      .map((mt) => { const e = mt.entries[m.id]; return { date: mt.date, att: e.att, shares: e.shares || 0, social: e.social || 0 }; });
    return {
      name: m.name, role: m.role || "member", groupName: S.settings.groupName, sharePrice: S.settings.sharePrice,
      shares: sh.n, savings: sh.v, social: memberSocial(m.id), loanBal: memberLoanBal(m.id), limit: loanLimit(m.id),
      unpaidFines: memberUnpaidFines(m.id), payout: sh.n * perShare - memberLoanBal(m.id) - memberUnpaidFines(m.id),
      loans: S.loans.filter((l) => l.memberId === m.id).sort((a, b) => b.date.localeCompare(a.date)).map((l) => ({
        amount: l.amount, date: l.date, due: addMonths(l.date, l.months), total: loanDue(l), paid: loanPaid(l), bal: loanBal(l), status: loanStatus(l)
      })),
      fines: S.fines.filter((f) => f.memberId === m.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20).map((f) => ({ date: f.date, amount: f.amount, reason: f.reason, paid: !!f.paid })),
      history: hist,
      group: { cash: T.cash, loanFund: T.loanFund, socialFund: T.socialFund, members: S.members.filter((x) => x.active !== false).length, perShare },
      updated: new Date().toISOString()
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
    const state = JSON.parse(JSON.stringify(S)); state.settings.pin = ""; delete state.settings.lang;
    return { state, statements, codes };
  }

  let pushTimer = null, pushing = false, pushAgain = false;
  function schedulePush() {
    if (!isAdmin()) return;
    C.dirty = true; saveC(); setSync("busy");
    clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200);
  }
  async function push() {
    if (!isAdmin()) return;
    if (pushing) { pushAgain = true; return; }
    pushing = true; setSync("busy");
    try {
      const p = buildPayload();
      const { data, error } = await sb.rpc("save_group", { gid: C.groupId, p_state: p.state, p_version: C.version || 0, p_statements: p.statements, p_codes: p.codes });
      if (error) {
        if (/conflict/.test(error.message)) { await pullGroup(); toast(t("conflict")); render(); setSync("ok"); }
        else throw error;
      } else { C.version = data; C.dirty = false; saveC(); setSync("ok"); }
    } catch (e) { setSync("off"); }
    pushing = false;
    if (pushAgain) { pushAgain = false; push(); }
  }
  async function goOnline(phone, pin) {
    await signUpOrIn(phone, pin);
    const st = JSON.parse(JSON.stringify(S)); st.settings.pin = ""; delete st.settings.lang;
    const { data, error } = await sb.rpc("create_group", { p_state: st });
    if (error) throw error;
    C = { role: "admin", groupId: data, version: 0, phone: normPhone(phone) }; saveC();
    await push();
  }
  async function logout() {
    if (C.dirty) await push();
    try { await sb.auth.signOut(); } catch (e) {}
    const lang = S.settings.lang;
    C = {}; saveC(); S = blank(); S.settings.lang = lang; save(true);
    unlocked = false; sessionStorage.removeItem(UNLOCK_KEY);
    go("home"); render();
  }
  function authError(e, fallback) {
    const m = String((e && e.message) || e);
    if (m === "noAccess") return t("noAccess");
    if (/bad_code/.test(m)) return t("badCode");
    if (/invalid login|credentials/i.test(m)) return t(fallback || "badLogin");
    if (/fetch|network|failed to/i.test(m)) return t("netErr");
    return m;
  }

  /* ================= Router ================= */
  let unlocked = sessionStorage.getItem(UNLOCK_KEY) === "1";
  function route() { return (location.hash.replace(/^#\/?/, "") || "home").split("/"); }
  function go(h) { location.hash = "#/" + h; }
  window.addEventListener("hashchange", render);

  function render() {
    document.documentElement.lang = S.settings.lang;
    const app = document.getElementById("app");
    const tabs = document.getElementById("tabs");
    closeSheet();
    const bare = (html) => { tabs.hidden = true; document.body.classList.remove("has-side"); app.innerHTML = `<div class="page">${html}</div>`; window.scrollTo(0, 0); };
    if (S.settings.pin && !unlocked) { bare(viewLock()); bindLock(); return; }
    const [r, a] = route();
    if (C.role === "member") { bare(viewMe()); countUp(); return; }
    if (!S.settings.groupName) {
      if (r === "auth" && sb) { bare(viewAuth(a)); bindAuth(a); return; }
      bare(viewWelcome()); bindWelcome(); return;
    }
    const views = {
      home: viewHome, members: viewMembers, member: () => viewMember(a), meetings: viewMeetings,
      meeting: () => viewMeetingForm(a), loans: viewLoans, loan: () => viewLoan(a), more: viewMore,
      social: viewSocial, fines: viewFines, shareout: viewShareout, settings: viewSettings
    };
    const v = views[r] || viewHome;
    app.innerHTML = `<div class="page">${v()}</div>`;
    renderTabs(r);
    window.scrollTo(0, 0);
    if (r === "meeting") bindMeeting(a);
    if (r === "members") bindSearch();
    if (r === "settings") bindSettings();
    countUp();
  }

  // Smoothly count big figures up from zero
  function countUp() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count); if (!isFinite(target) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const t0 = performance.now(), dur = 900;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur); const e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * e).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  const bigMoney = (n) => `<small>TSh</small><span data-count="${Math.round(n)}">${Math.round(n).toLocaleString("en-US")}</span>`;

  function renderTabs(r) {
    const tabs = document.getElementById("tabs");
    const map = { home: "home", members: "members", member: "members", meetings: "meetings", meeting: "meetings", loans: "loans", loan: "loans" };
    const cur = map[r] || "more";
    const items = [["home", "home"], ["members", "users"], ["meetings", "cal"], ["loans", "coins"], ["more", "grid"]];
    tabs.innerHTML = `<a class="brand" href="#/home"><b>Ki<em>koba</em></b><small>${esc(S.settings.groupName)}</small></a>` +
      items.map(([k, i]) => `<a href="#/${k}" class="${cur === k ? "on" : ""}">${ic(i)}<span>${t(k)}</span></a>`).join("") +
      `<div class="side-foot">${isAdmin() ? t("signedInAs", { x: prettyPhone(C.phone) }) : t("localOnly")}</div>`;
    tabs.hidden = false;
    document.body.classList.add("has-side");
  }

  const topbar = (title, back, right = "") =>
    `<div class="topbar">${back ? `<a class="icon-btn" href="#/${back}" aria-label="back">${ic("back")}</a>` : ""}<h1>${esc(title)}</h1>${right}</div>`;
  const empty = (msg, icon = "heart") => `<div class="empty">${ic(icon)}<div>${esc(msg)}</div></div>`;

  /* ================= Welcome & Lock ================= */
  const logo = `<svg class="logo" viewBox="0 0 120 120"><rect width="120" height="120" rx="32" fill="#fbe6ee"/><rect x="30" y="50" width="60" height="40" rx="9" fill="#fff"/><path d="M30 60h60" stroke="#f08bb3" stroke-width="4"/><circle cx="60" cy="70" r="6" fill="#d4447f"/><path d="M42 50c0-10 8-18 18-18s18 8 18 18" fill="none" stroke="#3a86c8" stroke-width="5" stroke-linecap="round"/></svg>`;

  const logoMark = `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="32" fill="#fbe6ee"/><rect x="30" y="50" width="60" height="40" rx="9" fill="#fff"/><path d="M30 60h60" stroke="#e692b3" stroke-width="4"/><circle cx="60" cy="70" r="6" fill="#c45a85"/><path d="M42 50c0-10 8-18 18-18s18 8 18 18" fill="none" stroke="#3f74bd" stroke-width="5" stroke-linecap="round"/></svg>`;
  function langSwitch() {
    return `<div class="lang-switch">${["en", "sw"].map((l) => `<button data-lang="${l}" class="${S.settings.lang === l ? "on" : ""}">${l.toUpperCase()}</button>`).join("")}</div>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) { S.settings.lang = b.dataset.lang; save(); render(); }
  });

  function viewWelcome() {
    const s = S.settings;
    const choice = (h, i, title, sub, pink) => `<button data-go="${h}"><span class="avatar ${pink ? "" : "b"}">${ic(i)}</span><span><b>${title}</b></span>${ic("chev")}</button>`;
    if (sb) return `<div class="welcome">${logo}<div style="margin-bottom:18px">${langSwitch()}</div>
      <h1>${t("welcome")}</h1><p>${t("welcomeText")}</p>
      <div class="choice">
        ${choice("auth/join", "heart", t("iAmMember"), t("memberSub"), true)}
        ${choice("auth/login", "book", t("iAmAdmin"), t("adminSub"))}
        ${choice("auth/new", "spark", t("newGroup"), t("newGroupSub"), true)}
      </div>
      <div class="or">${t("or") || "·"}</div>
      <button class="btn ghost block" id="demo">${t("demo")}</button></div>`;
    return `<div class="welcome">${logo}<div style="margin-bottom:18px">${langSwitch()}</div>
      <h1>${t("welcome")}</h1><p>${t("welcomeText")}</p>
      <form id="wf" class="card">
        <div class="field"><label>${t("groupName")}</label><input type="text" name="groupName" required placeholder="Wanawake Imara"></div>
        <div class="grid2">
          <div class="field"><label>${t("sharePrice")}</label><input type="number" name="sharePrice" value="${s.sharePrice}" min="0"></div>
          <div class="field"><label>${t("socialFee")}</label><input type="number" name="socialFee" value="${s.socialFee}" min="0"></div>
        </div>
        <button class="btn block" type="submit">${t("start")}</button>
      </form>
      <button class="btn ghost block" id="demo">${t("demo")}</button></div>`;
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });

  function viewAuth(mode) {
    const s = S.settings;
    const phone = `<div class="field"><label>${t(mode === "new" ? "yourPhone" : "phone")}</label><input type="tel" name="phone" required placeholder="07xx xxx xxx" autocomplete="username"></div>`;
    const pinF = (name, label) => `<div class="field"><label>${label}</label><input type="password" name="${name}" inputmode="numeric" maxlength="6" required autocomplete="${name === "pin" && mode === "login" ? "current-password" : "new-password"}"></div>`;
    let body = "", title = "", foot = "";
    if (mode === "join") {
      title = t("iAmMember");
      body = phone + `<div class="field"><label>${t("joinCode")}</label><input type="text" name="code" inputmode="numeric" maxlength="6" required></div>` + `<div class="grid2">${pinF("pin", t("pinNew"))}${pinF("pin2", t("pinAgain"))}</div>`;
      foot = `<a href="#/auth/login" class="muted" style="font-weight:600;font-size:14px">${t("haveAccount")}</a>`;
    } else if (mode === "new") {
      title = t("newGroup");
      body = `<div class="field"><label>${t("groupName")}</label><input type="text" name="groupName" required placeholder="Wanawake Imara"></div>
        <div class="grid2"><div class="field"><label>${t("sharePrice")}</label><input type="number" name="sharePrice" value="${s.sharePrice}" min="0"></div>
        <div class="field"><label>${t("socialFee")}</label><input type="number" name="socialFee" value="${s.socialFee}" min="0"></div></div>` +
        phone + `<div class="grid2">${pinF("pin", t("pinNew"))}${pinF("pin2", t("pinAgain"))}</div>`;
    } else {
      title = t("login");
      body = phone + pinF("pin", t("pin6"));
      foot = `<a href="#/auth/join" class="muted" style="font-weight:600;font-size:14px">${t("firstTime")}</a>`;
    }
    return `<div class="topbar"><a class="icon-btn" href="#/home" aria-label="back">${ic("back")}</a><h1></h1>${langSwitch()}</div>
      <div class="welcome" style="padding-top:0">${logo}<h1 style="font-size:26px;margin-bottom:22px">${title}</h1>
      <form id="af" class="card" novalidate>${body}<div class="err" id="aerr"></div>
      <button class="btn block" type="submit">${mode === "join" ? t("register") : mode === "new" ? t("start") : t("login")}</button></form>
      <div style="text-align:center">${foot}</div></div>`;
  }
  function bindAuth(mode) {
    const f = document.getElementById("af"); const err = document.getElementById("aerr");
    f.onsubmit = async (e) => {
      e.preventDefault(); err.textContent = "";
      if (!f.checkValidity()) { f.reportValidity(); return; }
      const d = new FormData(f); const phone = d.get("phone"); const pin = String(d.get("pin") || "");
      if (!/^\d{6}$/.test(pin)) { err.textContent = t("pinShort"); return; }
      if (d.get("pin2") != null && d.get("pin2") !== pin) { err.textContent = t("pinMismatch"); return; }
      const btn = f.querySelector("button[type=submit]"); const label = btn.textContent; btn.disabled = true; btn.textContent = t("wait");
      try {
        if (mode === "new") {
          S.settings.groupName = String(d.get("groupName")).trim(); S.settings.sharePrice = num(d.get("sharePrice")); S.settings.socialFee = num(d.get("socialFee"));
          await goOnline(phone, pin); save(true);
        } else if (mode === "join") {
          await signUpOrIn(phone, pin);
          const { error } = await sb.rpc("claim_member", { p_phone: normPhone(phone), p_code: String(d.get("code")).trim() });
          if (error) { await sb.auth.signOut(); throw error; }
          const { data } = await sb.auth.getUser(); await resolveAccess(data.user);
        } else {
          const user = await signIn(phone, pin); await resolveAccess(user);
        }
        unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1");
        go(C.role === "member" ? "me" : "home"); render();
      } catch (ex) {
        if (mode === "new") S.settings.groupName = "";
        err.textContent = authError(ex, mode === "join" ? "badCode" : "badLogin");
        btn.disabled = false; btn.textContent = label;
      }
    };
  }

  function bindWelcome() {
    const demo = document.getElementById("demo");
    if (demo) demo.onclick = () => { S = demoData(S.settings.lang); save(); go("home"); render(); };
    if (!document.getElementById("wf")) return;
    document.getElementById("wf").onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target);
      S.settings.groupName = f.get("groupName").trim(); S.settings.sharePrice = num(f.get("sharePrice")); S.settings.socialFee = num(f.get("socialFee"));
      save(); go("home"); render();
    };
  }

  function viewLock() {
    return `<div class="lock">${logo}<h2>${esc(S.settings.groupName)}</h2><p class="muted">${t("enterPin")}</p>
      <div class="dots" id="dots">${"<i></i>".repeat(4)}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k) => `<button class="${k === "" ? "blank" : ""}" data-k="${k}">${k}</button>`).join("")}</div></div>`;
  }
  function bindLock() {
    let code = "";
    const dots = document.getElementById("dots");
    const paint = () => dots.querySelectorAll("i").forEach((d, i) => d.classList.toggle("f", i < code.length));
    document.querySelector(".keypad").onclick = (e) => {
      const k = e.target.dataset.k; if (k == null || k === "") return;
      code = k === "⌫" ? code.slice(0, -1) : (code + k).slice(0, 4); paint();
      if (code.length === 4) {
        if (code === S.settings.pin) { unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1"); render(); }
        else { dots.classList.remove("shake"); void dots.offsetWidth; dots.classList.add("shake"); toast(t("wrongPin")); code = ""; setTimeout(paint, 300); }
      }
    };
  }

  /* ================= Home ================= */
  function viewHome() {
    const T = totals();
    const active = S.members.filter((m) => m.active !== false).length;
    const recent = [...S.meetings].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
    return `
      <div class="hero">
        <div class="hero-top"><div><div class="date">${longDate()}</div><h1 class="gname">${styledName(S.settings.groupName)}</h1></div>${langSwitch()}</div>
        <div class="hero-rule"></div>
        <div class="head"><div class="eyebrow">${t("cashBox")}</div>${syncPill()}</div>
        <div class="big">${bigMoney(T.cash)}</div>
        <div class="split">
          <div><small>${t("loanFund")}</small><b>${money(T.loanFund)}</b></div>
          <div><small>${t("socialFund")}</small><b>${money(T.socialFund)}</b></div>
        </div>
      </div>
      <div class="quick">
        <a href="#/meeting/new" class="primary"><span>${ic("cal")}</span>${t("startMeeting")}</a>
        <a href="#" data-act="addMember"><span>${ic("plus")}</span>${t("addMember")}</a>
        <a href="#" data-act="newLoan"><span>${ic("coins")}</span>${t("newLoan")}</a>
      </div>
      <div class="stats">
        <div class="stat"><div class="ic">${ic("users")}</div><small>${t("activeMembers")}</small><b>${active}</b></div>
        <div class="stat"><div class="ic">${ic("piggy")}</div><small>${t("sharesBought")}</small><b>${T.sharesN}</b></div>
        <div class="stat p"><div class="ic">${ic("coins")}</div><small>${t("loansOut")}</small><b>${money(T.outstanding)}</b></div>
        <div class="stat p"><div class="ic">${ic("alert")}</div><small>${t("unpaidFines")}</small><b>${money(T.finesUnpaid)}</b></div>
      </div>
      <div class="section-title"><h2>${t("recent")}</h2><a href="#/meetings">${t("seeAll")}</a></div>
      ${recent.length ? `<div class="list">${recent.map(meetingRow).join("")}</div>` : empty(t("noMeetings"), "cal")}`;
  }
  function longDate() {
    try { return new Date().toLocaleDateString(S.settings.lang === "sw" ? "sw-TZ" : "en-GB", { weekday: "long", day: "numeric", month: "long" }); }
    catch (e) { return fdate(today()); }
  }
  // Last word of the name in pink: "Wanawake <em>Imara</em>"
  function styledName(n) {
    const w = String(n || "").trim().split(/\s+/);
    if (w.length < 2) return esc(n);
    return esc(w.slice(0, -1).join(" ")) + " <em>" + esc(w[w.length - 1]) + "</em>";
  }

  /* ================= Members ================= */
  function memberRow(m) {
    const sh = memberShares(m.id); const bal = memberLoanBal(m.id);
    const role = m.role && m.role !== "member" ? ` · ${t("r_" + m.role)}` : "";
    return `<a class="row" href="#/member/${m.id}" data-name="${esc(m.name.toLowerCase())}">
      <div class="avatar ${m.role && m.role !== "member" ? "b" : ""}">${esc(initials(m.name))}</div>
      <div class="main"><div class="title">${esc(m.name)}</div><div class="meta">${t("ofShares", { n: sh.n })}${role}${m.active === false ? " · " + t("inactive") : ""}</div></div>
      <div class="end">${money(sh.v)}${bal ? `<small class="bad-t">${t("balance")} ${money(bal)}</small>` : ""}</div></a>`;
  }
  function viewMembers() {
    const list = [...S.members].sort((a, b) => (a.active === false) - (b.active === false) || a.name.localeCompare(b.name));
    return topbar(t("members"), null, `<button class="icon-btn" data-act="addMember" aria-label="add">${ic("plus")}</button>`) +
      (list.length ? `<div class="search">${ic("search")}<input type="text" id="q" placeholder="${t("search")}"></div><div class="list" id="mlist">${list.map(memberRow).join("")}</div>`
        : empty(t("noMembers"), "users") + `<button class="btn block" data-act="addMember">${ic("plus")}${t("addMember")}</button>`);
  }
  function bindSearch() {
    const q = document.getElementById("q"); if (!q) return;
    q.oninput = () => { const v = q.value.toLowerCase(); document.querySelectorAll("#mlist .row").forEach((r) => (r.style.display = r.dataset.name.includes(v) ? "" : "none")); };
  }

  function memberStatementText(m) {
    const sh = memberShares(m.id);
    const lines = [`*${S.settings.groupName}*`, `${t("statement")}: ${m.name}`, `${t("date")}: ${fdate(today())}`, "",
      `${t("shares")}: ${sh.n} (${money(sh.v)})`, `${t("social")}: ${money(memberSocial(m.id))}`,
      `${t("loansOut")}: ${money(memberLoanBal(m.id))}`, `${t("unpaidFines")}: ${money(memberUnpaidFines(m.id))}`];
    return lines.join("\n");
  }

  function viewMember(id) {
    const m = member(id); if (!m) return topbar(t("members"), "members") + empty(t("noData"));
    const sh = memberShares(id); const lim = loanLimit(id);
    const loans = S.loans.filter((l) => l.memberId === id).sort((a, b) => b.date.localeCompare(a.date));
    const fines = S.fines.filter((f) => f.memberId === id).sort((a, b) => b.date.localeCompare(a.date));
    const history = [...S.meetings].filter((mt) => mt.entries[id]).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
    return topbar("", "members", `<button class="icon-btn" data-act="editMember" data-id="${id}" aria-label="edit">${ic("edit")}</button>`) + `
      <div class="card pink profile">
        <div class="avatar lg">${esc(initials(m.name))}</div>
        <h2>${esc(m.name)}</h2>
        <div class="muted">${t("r_" + (m.role || "member"))}${m.active === false ? " · " + t("inactive") : ""}</div>
        ${m.phone ? `<div class="mt"><a href="tel:${esc(m.phone)}">${esc(m.phone)}</a></div>` : ""}
      </div>
      <div class="stats">
        <div class="stat p"><div class="ic">${ic("piggy")}</div><small>${t("savings")}</small><b>${money(sh.v)}</b><div class="muted" style="font-size:13px">${t("ofShares", { n: sh.n })}</div></div>
        <div class="stat"><div class="ic">${ic("heart")}</div><small>${t("social")}</small><b>${money(memberSocial(id))}</b></div>
        <div class="stat p"><div class="ic">${ic("coins")}</div><small>${t("loansOut")}</small><b>${money(memberLoanBal(id))}</b><div class="muted" style="font-size:13px">${t("maxLoan", { x: money(lim) })}</div></div>
        <div class="stat"><div class="ic">${ic("alert")}</div><small>${t("unpaidFines")}</small><b>${money(memberUnpaidFines(id))}</b></div>
      </div>
      <div class="btn-row"><button class="btn" data-act="newLoan" data-id="${id}">${ic("coins")}${t("newLoan")}</button>
        <button class="btn ghost" data-act="waMember" data-id="${id}">${ic("wa")}${t("shareWA")}</button></div>
      <div class="section-title"><h2>${t("loans")}</h2></div>
      ${loans.length ? `<div class="list">${loans.map(loanRow).join("")}</div>` : empty(t("noLoans"), "coins")}
      <div class="section-title"><h2>${t("fines")}</h2></div>
      ${fines.length ? `<div class="list">${fines.map(fineRow).join("")}</div>` : empty(t("noFines"), "heart")}
      <div class="section-title"><h2>${t("contributions")}</h2></div>
      ${history.length ? `<div class="list">${history.map((mt) => { const e = mt.entries[id]; return `<a class="row" href="#/meeting/${mt.id}"><div class="main"><div class="title">${fdate(mt.date)}</div><div class="meta">${t(e.att === "p" ? "present" : e.att === "l" ? "late" : "absent")}</div></div><div class="end">${e.shares || 0} ${t("sharesShort")}<small>${e.social ? t("social") + " ✓" : ""}</small></div></a>`; }).join("")}</div>` : empty(t("noMeetings"), "cal")}
      ${loginCard(m)}
      <div class="card"><div class="kv"><span>${t("kin")}</span><b>${esc(m.kin || "-")}</b></div>
      <div class="kv"><span>${t("joined")}</span><b>${fdate(m.joined)}</b></div></div>`;
  }
  function loginCard(m) {
    if (!isAdmin()) return "";
    if (!normPhone(m.phone)) return `<div class="section-title"><h2>${t("inviteTitle")}</h2></div><div class="note">${t("needPhone")}</div>`;
    const had = !!m.code; const code = ensureCode(m);
    if (!had) setTimeout(schedulePush, 0);
    return `<div class="section-title"><h2>${t("inviteTitle")}</h2></div>
      <div class="card blue"><p class="muted" style="margin:0;font-size:14px">${t("inviteText", { x: esc(m.name.split(" ")[0]) })}</p>
      <div class="code">${code}</div>
      <div class="btn-row"><button class="btn blue" data-act="waInvite" data-id="${m.id}">${ic("wa")}${t("sendInvite")}</button>
      ${m.role && m.role !== "member" ? `<button class="btn ghost" data-act="makeAdmin" data-id="${m.id}">${ic("key")}${t("makeAdmin")}</button>` : ""}</div></div>`;
  }

  function memberForm(m) {
    m = m || { role: "member", joined: today(), active: true };
    const roles = ["member", "chair", "secretary", "treasurer", "keyholder"];
    openSheet(m.id ? t("edit") : t("addMember"), `
      <div class="field"><label>${t("name")}</label><input type="text" name="name" required value="${esc(m.name || "")}"></div>
      <div class="field"><label>${t("phone")}</label><input type="tel" name="phone" value="${esc(m.phone || "")}" placeholder="07xx xxx xxx"></div>
      <div class="grid2">
        <div class="field"><label>${t("role")}</label><select name="role">${roles.map((r) => `<option value="${r}" ${m.role === r ? "selected" : ""}>${t("r_" + r)}</option>`).join("")}</select></div>
        <div class="field"><label>${t("joined")}</label><input type="date" name="joined" value="${m.joined || today()}"></div>
      </div>
      <div class="field"><label>${t("kin")} <span class="muted">(${t("optional")})</span></label><input type="text" name="kin" value="${esc(m.kin || "")}"></div>
      ${m.id ? `<div class="field"><label>${t("status")}</label><select name="active"><option value="1" ${m.active !== false ? "selected" : ""}>${t("stillActive")}</option><option value="0" ${m.active === false ? "selected" : ""}>${t("inactive")}</option></select></div>` : ""}
    `, (f) => {
      const data = { name: f.get("name").trim(), phone: f.get("phone").trim(), role: f.get("role"), joined: f.get("joined"), kin: f.get("kin").trim(), active: f.get("active") !== "0" };
      if (!data.name) return false;
      if (m.id) Object.assign(member(m.id), data); else S.members.push(Object.assign({ id: uid() }, data));
      save(); toast(t("saved")); render();
    }, m.id ? () => {
      if (S.loans.some((l) => l.memberId === m.id) || S.meetings.some((mt) => mt.entries[m.id])) { // keep history, mark inactive instead
        member(m.id).active = false; save(); render(); return;
      }
      S.members = S.members.filter((x) => x.id !== m.id); save(); go("members");
    } : null);
  }

  /* ================= Meetings ================= */
  function meetingTotals(mt) {
    let shares = 0, sharesV = 0, social = 0, present = 0;
    for (const id in mt.entries) { const e = mt.entries[id]; shares += e.shares || 0; sharesV += (e.shares || 0) * (mt.sharePrice || S.settings.sharePrice); social += e.social || 0; if (e.att !== "a") present++; }
    const repay = S.repayments.filter((r) => r.meetingId === mt.id).reduce((a, r) => a + r.amount, 0);
    return { shares, sharesV, social, repay, present, total: sharesV + social + repay };
  }
  function meetingRow(mt) {
    const x = meetingTotals(mt);
    const d = new Date(mt.date + "T00:00:00");
    let mon = ""; try { mon = d.toLocaleDateString(S.settings.lang === "sw" ? "sw-TZ" : "en-GB", { month: "short" }); } catch (e) {}
    return `<a class="row" href="#/meeting/${mt.id}"><div class="dblock"><b>${d.getDate()}</b><small>${esc(mon)}</small></div>
      <div class="main"><div class="title">${t("presentN", { n: x.present })}</div><div class="meta">${t("ofShares", { n: x.shares })} · ${d.getFullYear()}</div></div>
      <div class="end">${money(x.total)}</div></a>`;
  }
  function viewMeetings() {
    const list = [...S.meetings].sort((a, b) => b.date.localeCompare(a.date));
    return topbar(t("meetings"), null, `<a class="icon-btn" href="#/meeting/new" aria-label="new">${ic("plus")}</a>`) +
      `<a class="btn block" href="#/meeting/new" style="margin-bottom:16px">${ic("cal")}${t("newMeeting")}</a>` +
      (list.length ? `<div class="list">${list.map(meetingRow).join("")}</div>` : empty(t("noMeetings"), "cal"));
  }

  let draft = null;
  function viewMeetingForm(id) {
    const existing = S.meetings.find((m) => m.id === id);
    const active = S.members.filter((m) => m.active !== false || (existing && existing.entries[m.id])).sort((a, b) => a.name.localeCompare(b.name));
    if (!S.members.length) return topbar(t("newMeeting"), "meetings") + empty(t("noMembers"), "users") + `<button class="btn block" data-act="addMember">${ic("plus")}${t("addMember")}</button>`;
    draft = existing ? JSON.parse(JSON.stringify(existing)) : { id: null, date: today(), notes: "", sharePrice: S.settings.sharePrice, entries: {} };
    draft.repay = {};
    if (existing) for (const r of S.repayments.filter((r) => r.meetingId === existing.id)) {
      const l = S.loans.find((x) => x.id === r.loanId); if (l) draft.repay[l.memberId] = (draft.repay[l.memberId] || 0) + r.amount;
    }
    for (const m of active) if (!draft.entries[m.id]) draft.entries[m.id] = { att: "p", shares: 1, social: S.settings.socialFee };
    const rows = active.map((m) => {
      const e = draft.entries[m.id];
      const own = existing ? (draft.repay[m.id] || 0) : 0;
      const bal = memberLoanBal(m.id) + own;
      return `<div class="mrow ${e.att === "a" ? "absent" : ""}" data-id="${m.id}">
        <div class="head"><div class="avatar">${esc(initials(m.name))}</div><div class="main"><div class="title">${esc(m.name)}</div><div class="meta">${t("ofShares", { n: memberShares(m.id).n })}</div></div></div>
        <div class="seg">${["p", "l", "a"].map((v) => `<button type="button" data-v="${v}" class="${e.att === v ? "on" : ""}">${t(v === "p" ? "present" : v === "l" ? "late" : "absent")}</button>`).join("")}</div>
        <div class="mline"><span>${t("shares")}</span><div class="stepper"><button type="button" data-s="-1">−</button><b>${e.shares || 0}</b><button type="button" data-s="1">+</button></div></div>
        <div class="mline"><span>${t("social")}</span><label class="toggle"><input type="checkbox" data-social ${e.social ? "checked" : ""}><span></span></label></div>
        ${bal >= 1 ? `<div class="mline"><span>${t("repay")}<small>${t("balance")} ${money(bal)}</small></span><input type="number" inputmode="numeric" min="0" data-repay value="${draft.repay[m.id] || ""}" placeholder="0"></div>` : ""}
      </div>`;
    }).join("");
    return topbar(existing ? t("editMeeting") : t("newMeeting"), "meetings", existing ? `<button class="icon-btn" data-act="waMeeting" data-id="${existing.id}" aria-label="whatsapp">${ic("wa")}</button>` : "") + `
      <div class="card blue">
        <div class="field"><label>${t("meetingDate")}</label><input type="date" id="mdate" value="${draft.date}"></div>
        <div class="note" style="margin:0">${t("autoFines")}</div>
      </div>
      ${rows}
      <div class="card"><div class="field" style="margin:0"><label>${t("notes")}</label><textarea id="mnotes">${esc(draft.notes || "")}</textarea></div></div>
      ${existing ? `<button class="btn danger block" id="mdel">${t("del")}</button>` : ""}
      <div class="totals" id="mtot"></div>`;
  }
  function paintMeetingTotals() {
    let shares = 0, social = 0, repay = 0, present = 0;
    for (const id in draft.entries) { const e = draft.entries[id]; shares += e.shares || 0; social += e.social || 0; if (e.att !== "a") present++; }
    for (const id in draft.repay) repay += draft.repay[id] || 0;
    const sv = shares * draft.sharePrice;
    document.getElementById("mtot").innerHTML = `
      <div class="tl"><span>${t("shares")} ${shares} · ${money(sv)}</span><span>${t("social")} ${money(social)}</span></div>
      <div class="tl"><span>${t("repay")} ${money(repay)}</span><span>${t("presentN", { n: present })}</span></div>
      <div class="tt"><b>${money(sv + social + repay)}</b><button class="btn small" id="msave">${t("saveMeeting")}</button></div>`;
    document.getElementById("msave").onclick = saveMeeting;
  }
  function bindMeeting() {
    if (!document.getElementById("mtot")) return;
    paintMeetingTotals();
    const max = S.settings.maxShares;
    document.querySelectorAll(".mrow").forEach((row) => {
      const id = row.dataset.id; const e = draft.entries[id];
      row.addEventListener("click", (ev) => {
        const seg = ev.target.closest("[data-v]");
        if (seg) {
          e.att = seg.dataset.v; row.querySelectorAll(".seg button").forEach((b) => b.classList.toggle("on", b === seg));
          row.classList.toggle("absent", e.att === "a"); paintMeetingTotals();
        }
        const st = ev.target.closest("[data-s]");
        if (st) { e.shares = Math.min(max, Math.max(0, (e.shares || 0) + Number(st.dataset.s))); row.querySelector(".stepper b").textContent = e.shares; paintMeetingTotals(); }
      });
      const so = row.querySelector("[data-social]");
      so.onchange = () => { e.social = so.checked ? S.settings.socialFee : 0; paintMeetingTotals(); };
      const rp = row.querySelector("[data-repay]");
      if (rp) rp.oninput = () => { draft.repay[id] = num(rp.value); paintMeetingTotals(); };
    });
    document.getElementById("mdate").onchange = (e) => (draft.date = e.target.value || today());
    document.getElementById("mnotes").oninput = (e) => (draft.notes = e.target.value);
    const del = document.getElementById("mdel");
    if (del) del.onclick = () => {
      if (!confirm(t("confirmDelete"))) return;
      const mid = draft.id;
      S.meetings = S.meetings.filter((m) => m.id !== mid);
      S.repayments = S.repayments.filter((r) => r.meetingId !== mid);
      S.fines = S.fines.filter((f) => f.meetingId !== mid);
      save(); toast(t("deletedT")); go("meetings");
    };
  }
  function saveMeeting() {
    const isNew = !draft.id;
    const mid = draft.id || uid();
    const oldFines = S.fines.filter((f) => f.meetingId === mid);
    S.repayments = S.repayments.filter((r) => r.meetingId !== mid);
    S.fines = S.fines.filter((f) => f.meetingId !== mid);
    const rec = { id: mid, date: draft.date, notes: draft.notes, sharePrice: draft.sharePrice, entries: draft.entries };
    if (isNew) S.meetings.push(rec); else S.meetings[S.meetings.findIndex((m) => m.id === mid)] = rec;
    for (const id in draft.entries) {
      const e = draft.entries[id];
      if (e.att === "a") e.shares = e.shares || 0;
      const reason = e.att === "l" ? "late" : e.att === "a" ? "absent" : null;
      if (reason) {
        const prev = oldFines.find((f) => f.memberId === id && f.reason === reason);
        const amt = reason === "late" ? S.settings.fineLate : S.settings.fineAbsent;
        if (amt > 0) S.fines.push({ id: prev ? prev.id : uid(), memberId: id, date: draft.date, amount: amt, reason, paid: prev ? prev.paid : false, meetingId: mid });
      }
      let amt = draft.repay[id] || 0;
      if (amt > 0) {
        const loans = openLoans(id);
        for (let i = 0; i < loans.length && amt > 0; i++) {
          const bal = loanBal(loans[i]); const pay = i === loans.length - 1 ? amt : Math.min(bal, amt);
          S.repayments.push({ id: uid(), loanId: loans[i].id, date: draft.date, amount: pay, meetingId: mid }); amt -= pay;
        }
      }
    }
    save(); toast(t("saved")); go("meetings");
  }
  function meetingText(mt) {
    const x = meetingTotals(mt); const T = totals();
    return [`*${S.settings.groupName}*`, `${t("wa_meeting")}: ${fdate(mt.date)}`, "", t("presentN", { n: x.present }),
      `${t("shares")}: ${x.shares} (${money(x.sharesV)})`, `${t("social")}: ${money(x.social)}`, `${t("repay")}: ${money(x.repay)}`,
      `${t("collected")}: *${money(x.total)}*`, "", `${t("cashBox")}: ${money(T.cash)}`].join("\n");
  }

  /* ================= Loans ================= */
  function statusPill(s) { return `<span class="pill ${s === "cleared" ? "ok" : s === "overdue" ? "bad" : "pink"}">${t(s === "active" ? "activeL" : s)}</span>`; }
  function loanRow(l) {
    const due = loanDue(l); const paid = loanPaid(l);
    return `<a class="row" href="#/loan/${l.id}"><div class="avatar">${esc(initials(mname(l.memberId)))}</div>
      <div class="main"><div class="title">${esc(mname(l.memberId))}</div><div class="meta">${money(l.amount)} · ${fdate(l.date)}</div>
      <div class="progress"><i style="width:${Math.min(100, (paid / due) * 100).toFixed(0)}%"></i></div></div>
      <div class="end">${statusPill(loanStatus(l))}<small>${money(loanBal(l))}</small></div></a>`;
  }
  function viewLoans() {
    const order = { overdue: 0, active: 1, cleared: 2 };
    const list = [...S.loans].sort((a, b) => order[loanStatus(a)] - order[loanStatus(b)] || b.date.localeCompare(a.date));
    const T = totals();
    return topbar(t("loans"), null, `<button class="icon-btn" data-act="newLoan" aria-label="new">${ic("plus")}</button>`) + `
      <div class="stats">
        <div class="stat p"><div class="ic">${ic("coins")}</div><small>${t("loansOut")}</small><b>${money(T.outstanding)}</b></div>
        <div class="stat"><div class="ic">${ic("piggy")}</div><small>${t("interestEarned")}</small><b>${money(T.interest)}</b></div>
      </div>
      <button class="btn block" data-act="newLoan" style="margin-bottom:16px">${ic("plus")}${t("newLoan")}</button>
      ${list.length ? `<div class="list">${list.map(loanRow).join("")}</div>` : empty(t("noLoans"), "coins")}`;
  }
  function viewLoan(id) {
    const l = S.loans.find((x) => x.id === id); if (!l) return topbar(t("loans"), "loans") + empty(t("noData"));
    const due = loanDue(l); const paid = loanPaid(l); const s = loanStatus(l);
    const reps = S.repayments.filter((r) => r.loanId === id).sort((a, b) => b.date.localeCompare(a.date));
    return topbar(t("loans"), "loans") + `
      <div class="hero">
        <div class="eyebrow">${t("loanFor")}</div>
        <div class="group"><a href="#/member/${l.memberId}" style="color:inherit;text-decoration:none">${esc(mname(l.memberId))}</a></div>
        <div class="big">${bigMoney(loanBal(l))}</div><div class="sub">${t("balance")} · ${statusPill(s)}</div>
        <div class="progress" style="background:rgba(255,255,255,.7)"><i style="width:${Math.min(100, (paid / due) * 100).toFixed(0)}%"></i></div>
      </div>
      <div class="card">
        <div class="kv"><span>${t("amount")}</span><b>${money(l.amount)}</b></div>
        <div class="kv"><span>${t("interest")}</span><b>${l.rate}% × ${l.months}</b></div>
        <div class="kv"><span>${t("totalDue")}</span><b>${money(due)}</b></div>
        <div class="kv"><span>${t("monthly")}</span><b>${money(due / l.months)}</b></div>
        <div class="kv"><span>${t("paid")}</span><b class="ok-t">${money(paid)}</b></div>
        <div class="kv"><span>${t("issued")}</span><b>${fdate(l.date)}</b></div>
        <div class="kv"><span>${t("due")}</span><b>${fdate(addMonths(l.date, l.months))}</b></div>
        <div class="kv"><span>${t("guarantors")}</span><b>${l.guarantors && l.guarantors.length ? l.guarantors.map((g) => esc(mname(g))).join(", ") : "-"}</b></div>
        ${l.purpose ? `<div class="kv"><span>${t("purpose")}</span><b>${esc(l.purpose)}</b></div>` : ""}
      </div>
      ${s !== "cleared" ? `<button class="btn block" data-act="repay" data-id="${id}">${ic("plus")}${t("recordRepayment")}</button>` : ""}
      <div class="section-title"><h2>${t("repayments")}</h2></div>
      ${reps.length ? `<div class="list">${reps.map((r) => `<div class="row"><div class="main"><div class="title">${fdate(r.date)}</div><div class="meta">${r.meetingId ? t("meeting") : ""}</div></div><div class="end">${money(r.amount)}</div>${r.meetingId ? "" : `<button class="icon-btn" style="width:36px;height:36px;box-shadow:none" data-act="delRepay" data-id="${r.id}" aria-label="delete">×</button>`}</div>`).join("")}</div>` : empty(t("noRepayments"), "coins")}
      <button class="btn danger block mt" data-act="delLoan" data-id="${id}">${t("del")}</button>`;
  }
  function memberOptions(sel, onlyActive = true) {
    return S.members.filter((m) => !onlyActive || m.active !== false).sort((a, b) => a.name.localeCompare(b.name))
      .map((m) => `<option value="${m.id}" ${m.id === sel ? "selected" : ""}>${esc(m.name)}</option>`).join("");
  }
  function loanForm(memberId) {
    if (!S.members.length) { toast(t("noMembers")); return; }
    const s = S.settings;
    openSheet(t("newLoan"), `
      <div class="field"><label>${t("member")}</label><select name="memberId" id="lm">${memberOptions(memberId)}</select><div class="hint" id="llim"></div></div>
      <div class="grid2">
        <div class="field"><label>${t("amount")}</label><input type="number" inputmode="numeric" name="amount" id="la" required min="1"></div>
        <div class="field"><label>${t("months")}</label><input type="number" name="months" id="lmo" value="3" min="1" max="24"></div>
      </div>
      <div class="grid2">
        <div class="field"><label>${t("interest")}</label><input type="number" name="rate" id="lr" value="${s.interestRate}" min="0" step="0.5"></div>
        <div class="field"><label>${t("date")}</label><input type="date" name="date" value="${today()}"></div>
      </div>
      <div class="note pink" id="lsum"></div>
      <div class="field"><label>${t("guarantors")}</label><div class="checks" id="lg"></div></div>
      <div class="field"><label>${t("purpose")} <span class="muted">(${t("optional")})</span></label><input type="text" name="purpose"></div>
    `, (f) => {
      const amount = num(f.get("amount")); if (amount <= 0) return false;
      S.loans.push({ id: uid(), memberId: f.get("memberId"), amount, months: Math.max(1, num(f.get("months"))), rate: num(f.get("rate")), date: f.get("date") || today(), purpose: f.get("purpose").trim(), guarantors: f.getAll("g") });
      save(); toast(t("saved")); render();
    });
    const lm = document.getElementById("lm"), la = document.getElementById("la"), lmo = document.getElementById("lmo"), lr = document.getElementById("lr");
    const upd = () => {
      const lim = loanLimit(lm.value); const a = num(la.value); const cash = totals().loanFund;
      const h = document.getElementById("llim");
      h.textContent = a > lim ? t("loanTooBig", { x: money(lim) }) : a > cash ? t("lowCash", { x: money(cash) }) : t("maxLoan", { x: money(lim) });
      h.className = "hint" + (a > lim || a > cash ? " bad" : "");
      const due = a * (1 + (num(lr.value) / 100) * Math.max(1, num(lmo.value)));
      document.getElementById("lsum").innerHTML = `${t("totalDue")}: <b>${money(due)}</b> · ${t("monthly")}: <b>${money(due / Math.max(1, num(lmo.value)))}</b>`;
    };
    const guar = () => {
      document.getElementById("lg").innerHTML = S.members.filter((m) => m.active !== false && m.id !== lm.value).sort((a, b) => a.name.localeCompare(b.name))
        .map((m) => `<label class="chip"><input type="checkbox" name="g" value="${m.id}">${esc(m.name)}</label>`).join("");
    };
    lm.onchange = () => { guar(); upd(); }; [la, lmo, lr].forEach((x) => (x.oninput = upd)); guar(); upd();
  }
  function repayForm(loanId) {
    const l = S.loans.find((x) => x.id === loanId);
    openSheet(t("recordRepayment"), `
      <div class="note">${esc(mname(l.memberId))} · ${t("balance")} <b>${money(loanBal(l))}</b></div>
      <div class="grid2"><div class="field"><label>${t("amount")}</label><input type="number" inputmode="numeric" name="amount" required min="1"></div>
      <div class="field"><label>${t("date")}</label><input type="date" name="date" value="${today()}"></div></div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; S.repayments.push({ id: uid(), loanId, amount: a, date: f.get("date") || today() }); save(); toast(t("saved")); render(); });
  }

  /* ================= More ================= */
  function viewMore() {
    const T = totals();
    const item = (h, i, title, meta, pink) => `<a class="row" href="#/${h}"><div class="avatar ${pink ? "" : "b"}">${ic(i).replace("<svg", '<svg style="width:20px;height:20px"')}</div><div class="main"><div class="title">${title}</div><div class="meta">${meta}</div></div>${ic("chev").replace("<svg", '<svg style="width:18px;height:18px;color:#9aa8bb"')}</a>`;
    return topbar(t("more")) + `<div class="list">
      ${item("shareout", "pie", t("shareout"), money(sharePot(T)), true)}
      ${item("social", "heart", t("payouts"), money(T.socialFund), false)}
      ${item("fines", "alert", t("fines"), t("unpaidFines") + ": " + money(T.finesUnpaid), true)}
      ${item("settings", "cog", t("settings"), t("rules") + ", " + t("backup").toLowerCase(), false)}
      </div>`;
  }

  /* Social fund */
  function viewSocial() {
    const T = totals(); const list = [...S.payouts].sort((a, b) => b.date.localeCompare(a.date));
    return topbar(t("payouts"), "more") + `
      <div class="hero"><div class="eyebrow">${t("balance")}</div><div class="big">${bigMoney(T.socialFund)}</div>
        <div class="split"><div><small>${t("collected")}</small><b>${money(T.socialIn)}</b></div><div><small>${t("paid")}</small><b>${money(T.payouts)}</b></div></div></div>
      <button class="btn block" data-act="addPayout" style="margin-bottom:16px">${ic("heart")}${t("addPayout")}</button>
      ${list.length ? `<div class="list">${list.map((p) => `<div class="row"><div class="avatar">${esc(initials(mname(p.memberId)))}</div><div class="main"><div class="title">${esc(mname(p.memberId))}</div><div class="meta">${t("p_" + p.reason)} · ${fdate(p.date)}</div></div><div class="end">${money(p.amount)}</div><button class="icon-btn" style="width:36px;height:36px;box-shadow:none" data-act="delPayout" data-id="${p.id}" aria-label="delete">×</button></div>`).join("")}</div>` : empty(t("noPayouts"))}`;
  }
  function payoutForm() {
    if (!S.members.length) { toast(t("noMembers")); return; }
    const reasons = ["illness", "funeral", "birth", "wedding", "other"];
    openSheet(t("addPayout"), `
      <div class="field"><label>${t("member")}</label><select name="memberId">${memberOptions()}</select></div>
      <div class="field"><label>${t("reason")}</label><div class="checks">${reasons.map((r, i) => `<label class="chip"><input type="radio" name="reason" value="${r}" ${i === 0 ? "checked" : ""}>${t("p_" + r)}</label>`).join("")}</div></div>
      <div class="grid2"><div class="field"><label>${t("amount")}</label><input type="number" inputmode="numeric" name="amount" required min="1"></div>
      <div class="field"><label>${t("date")}</label><input type="date" name="date" value="${today()}"></div></div>
      <div class="hint muted">${t("socialFund")}: ${money(totals().socialFund)}</div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; S.payouts.push({ id: uid(), memberId: f.get("memberId"), reason: f.get("reason"), amount: a, date: f.get("date") || today() }); save(); toast(t("saved")); render(); });
  }

  /* Fines */
  function fineRow(f) {
    return `<div class="row"><div class="avatar ${f.paid ? "b" : ""}">${esc(initials(mname(f.memberId)))}</div>
      <div class="main"><div class="title">${esc(mname(f.memberId))}</div><div class="meta">${t("f_" + f.reason)} · ${fdate(f.date)}</div></div>
      <div class="end">${money(f.amount)}<small>${f.paid ? `<span class="ok-t">${t("paid")}</span>` : ""}</small></div>
      ${f.paid ? `<button class="btn ghost small" data-act="unpayFine" data-id="${f.id}">↺</button>` : `<button class="btn soft small" data-act="payFine" data-id="${f.id}">${t("markPaid")}</button>`}</div>`;
  }
  function viewFines() {
    const list = [...S.fines].sort((a, b) => (a.paid - b.paid) || b.date.localeCompare(a.date));
    const T = totals();
    return topbar(t("fines"), "more", `<button class="icon-btn" data-act="addFine" aria-label="add">${ic("plus")}</button>`) + `
      <div class="stats"><div class="stat p"><div class="ic">${ic("alert")}</div><small>${t("unpaid")}</small><b>${money(T.finesUnpaid)}</b></div>
      <div class="stat"><div class="ic">${ic("piggy")}</div><small>${t("finesPaid")}</small><b>${money(T.finesPaid)}</b></div></div>
      <button class="btn block" data-act="addFine" style="margin-bottom:16px">${ic("plus")}${t("addFine")}</button>
      ${list.length ? `<div class="list">${list.map(fineRow).join("")}</div>` : empty(t("noFines"))}`;
  }
  function fineForm() {
    if (!S.members.length) { toast(t("noMembers")); return; }
    const s = S.settings; const reasons = [["lateRepay", s.fineLateRepay], ["late", s.fineLate], ["absent", s.fineAbsent], ["other", ""]];
    openSheet(t("addFine"), `
      <div class="field"><label>${t("member")}</label><select name="memberId">${memberOptions()}</select></div>
      <div class="field"><label>${t("reason")}</label><div class="checks" id="fr">${reasons.map(([r, a], i) => `<label class="chip"><input type="radio" name="reason" value="${r}" data-amt="${a}" ${i === 0 ? "checked" : ""}>${t("f_" + r)}</label>`).join("")}</div></div>
      <div class="grid2"><div class="field"><label>${t("amount")}</label><input type="number" inputmode="numeric" name="amount" id="fa" value="${s.fineLateRepay}" required min="1"></div>
      <div class="field"><label>${t("date")}</label><input type="date" name="date" value="${today()}"></div></div>`,
    (f) => { const a = num(f.get("amount")); if (a <= 0) return false; S.fines.push({ id: uid(), memberId: f.get("memberId"), reason: f.get("reason"), amount: a, date: f.get("date") || today(), paid: false }); save(); toast(t("saved")); render(); });
    document.getElementById("fr").onchange = (e) => { if (e.target.dataset.amt) document.getElementById("fa").value = e.target.dataset.amt; };
  }

  /* Share-out */
  function viewShareout() {
    const T = totals();
    const pot = sharePot(T);
    const perShare = T.sharesN ? pot / T.sharesN : 0;
    const rows = S.members.map((m) => { const sh = memberShares(m.id); const debt = memberLoanBal(m.id) + memberUnpaidFines(m.id); return { m, sh, debt, gross: sh.n * perShare }; })
      .filter((r) => r.sh.n > 0).sort((a, b) => b.gross - a.gross);
    return topbar(t("shareout"), "more") + `
      <div class="hero"><div class="eyebrow">${t("distributable")}</div><div class="big">${bigMoney(pot)}</div>
        <div class="split"><div><small>${t("perShare")}</small><b>${money(perShare)}</b></div><div><small>${t("profit")}</small><b>${money(pot - T.sharesV)}</b></div></div></div>
      <div class="card">
        <div class="kv"><span>${t("totalSharesN")}</span><b>${T.sharesN} · ${money(T.sharesV)}</b></div>
        <div class="kv"><span>${t("interestEarned")}</span><b>${money(T.interest)}</b></div>
        <div class="kv"><span>${t("fines")}</span><b>${money(T.finesPaid + T.finesUnpaid)}</b></div>
      </div>
      <div class="note">${t("shareoutNote")}</div>
      ${T.outstanding >= 1 ? `<div class="note pink">${t("outstandingWarn", { x: money(T.outstanding) })}</div>` : ""}
      ${rows.length ? `<div class="list">${rows.map((r) => `<a class="row" href="#/member/${r.m.id}"><div class="avatar">${esc(initials(r.m.name))}</div>
        <div class="main"><div class="title">${esc(r.m.name)}</div><div class="meta">${t("ofShares", { n: r.sh.n })}${r.debt >= 1 ? " · " + t("lessLoan", { x: money(r.debt) }) : ""}</div></div>
        <div class="end">${money(r.gross - r.debt)}</div></a>`).join("")}</div>` : empty(t("noMeetings"), "pie")}
      ${rows.length ? `<button class="btn ghost block" data-act="waShareout">${ic("wa")}${t("shareWA")}</button>` : ""}`;
  }
  // The pot as if every loan and fine were settled. Each debt is then taken from that member's payout.
  function sharePot(T) { return T.loanFund + T.outstanding + T.finesUnpaid; }
  function shareoutText() {
    const T = totals(); const pot = sharePot(T); const perShare = T.sharesN ? pot / T.sharesN : 0;
    const lines = [`*${S.settings.groupName}: ${t("shareout")}*`, `${t("distributable")}: ${money(pot)}`, `${t("perShare")}: ${money(perShare)}`, ""];
    S.members.forEach((m) => { const n = memberShares(m.id).n; if (n) lines.push(`${m.name}: ${money(n * perShare - memberLoanBal(m.id) - memberUnpaidFines(m.id))}`); });
    return lines.join("\n");
  }

  /* Settings */
  function viewSettings() {
    const s = S.settings;
    const f = (k, type = "number", extra = "") => `<div class="field"><label>${t(k === "interestRate" ? "interest" : k === "fineLate" ? "fineLateAmt" : k === "fineAbsent" ? "fineAbsentAmt" : k === "fineLateRepay" ? "fineRepayAmt" : k)}</label><input type="${type}" name="${k}" value="${esc(s[k])}" ${extra}></div>`;
    return topbar(t("settings"), "more") + `
      <form id="sf">
        <div class="card"><h3 style="margin-bottom:12px">${t("rules")}</h3>
          ${f("groupName", "text", "required")}
          <div class="grid2">${f("sharePrice")}${f("maxShares", "number", 'min="1"')}</div>
          <div class="grid2">${f("socialFee")}${f("loanMultiple", "number", 'step="0.5"')}</div>
          <div class="grid2">${f("interestRate", "number", 'step="0.5"')}${f("cycleStart", "date")}</div>
          <div class="grid2">${f("fineLate")}${f("fineAbsent")}</div>
          ${f("fineLateRepay")}
        </div>
        <div class="card"><h3 style="margin-bottom:12px">${ic("lock").replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px"')} ${t("pin")}</h3>
          <div class="field" style="margin:0"><input type="password" inputmode="numeric" name="pin" maxlength="4" pattern="\\d{4}" value="${esc(s.pin)}"><div class="hint">${t("pinHint")}</div></div>
          <div class="field mt" style="margin-bottom:0"><label>${t("language")}</label>${langSwitch()}</div>
        </div>
        <button class="btn block" type="submit" style="margin-bottom:14px">${t("save")}</button>
      </form>
      ${onlineCard()}
      <div class="card pink"><h3 style="margin-bottom:8px">${t("backup")}</h3><p class="muted" style="margin:0 0 14px;font-size:14px">${t("backupText")}</p>
        <div class="btn-row"><button class="btn blue" id="exp">${ic("dl")}${t("exportB")}</button>
        <label class="btn ghost">${ic("ul")}${t("importB")}<input type="file" id="imp" accept=".json,application/json" hidden></label></div></div>
      <button class="btn danger block" id="reset">${t("reset")}</button>`;
  }
  function onlineCard() {
    const head = `<h3>${ic("cloud").replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;margin-right:4px"')}${t("onlineCard")}</h3>`;
    if (!sb) return `<div class="card blue">${head}<p class="muted" style="margin:0;font-size:14px">${t("notConfigured")}</p></div>`;
    if (isAdmin()) return `<div class="card blue">${head}
      <div class="kv"><span>${t("signedInAs", { x: "" }).trim()}</span><b>${prettyPhone(C.phone)}</b></div>
      <div class="kv"><span>${t("status")}</span><b>${syncPill()}</b></div>
      <button class="btn ghost block mt" data-act="logout">${ic("out")}${t("logout")}</button></div>`;
    return `<form class="card blue" id="of" novalidate>${head}<p class="muted" style="margin:0 0 14px;font-size:14px">${t("goOnlineText")}</p>
      <div class="field"><label>${t("yourPhone")}</label><input type="tel" name="phone" required placeholder="07xx xxx xxx"></div>
      <div class="grid2"><div class="field"><label>${t("pinNew")}</label><input type="password" name="pin" inputmode="numeric" maxlength="6" required></div>
      <div class="field"><label>${t("pinAgain")}</label><input type="password" name="pin2" inputmode="numeric" maxlength="6" required></div></div>
      <div class="err" id="oerr"></div><button class="btn blue block" type="submit">${ic("cloud")}${t("goOnline")}</button></form>`;
  }
  function bindOnline() {
    const f = document.getElementById("of"); if (!f) return;
    f.onsubmit = async (e) => {
      e.preventDefault(); const err = document.getElementById("oerr"); err.textContent = "";
      const d = new FormData(f); const pin = String(d.get("pin"));
      if (!normPhone(d.get("phone"))) { f.reportValidity(); return; }
      if (!/^\d{6}$/.test(pin)) { err.textContent = t("pinShort"); return; }
      if (pin !== d.get("pin2")) { err.textContent = t("pinMismatch"); return; }
      const btn = f.querySelector("button"); btn.disabled = true;
      try { await goOnline(d.get("phone"), pin); toast(t("synced")); render(); }
      catch (ex) { err.textContent = authError(ex); btn.disabled = false; }
    };
  }
  function bindSettings() {
    bindOnline();
    document.getElementById("sf").onsubmit = (e) => {
      e.preventDefault(); const f = new FormData(e.target); const s = S.settings;
      ["sharePrice", "maxShares", "socialFee", "loanMultiple", "interestRate", "fineLate", "fineAbsent", "fineLateRepay"].forEach((k) => (s[k] = num(f.get(k))));
      s.groupName = f.get("groupName").trim() || s.groupName; s.cycleStart = f.get("cycleStart");
      const pin = f.get("pin").trim(); s.pin = /^\d{4}$/.test(pin) ? pin : "";
      if (s.pin) { unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1"); }
      save(); toast(t("saved"));
    };
    document.getElementById("exp").onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `kikoba-${S.settings.groupName.replace(/\W+/g, "-").toLowerCase()}-${today()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    document.getElementById("imp").onchange = (e) => {
      const file = e.target.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result); if (!d.settings || !Array.isArray(d.members)) throw 0;
          localStorage.setItem(KEY, JSON.stringify(d)); S = load(); unlocked = true; sessionStorage.setItem(UNLOCK_KEY, "1"); toast(t("restored")); go("home"); render();
        } catch (err) { toast(t("badFile")); }
      };
      r.readAsText(file);
    };
    document.getElementById("reset").onclick = () => { if (isAdmin()) { if (confirm(t("confirmLogout"))) logout(); return; } if (confirm(t("confirmReset"))) { const lang = S.settings.lang; S = blank(); S.settings.lang = lang; save(); go("home"); render(); } };
  }

  /* ================= Member's own view ================= */
  function viewMe() {
    const D = C.statement;
    const top = `<div class="topbar"><h1>${t("myKikoba")}</h1>${langSwitch()}<button class="icon-btn" data-act="logout" aria-label="logout">${ic("out")}</button></div>`;
    if (!D) return top + empty(t("noStatement"), "heart");
    const att = (a) => t(a === "p" ? "present" : a === "l" ? "late" : "absent");
    return top + `
      <div class="hero">
        <div class="hero-top"><div><div class="date">${longDate()}</div><h1 class="gname">${esc(t("hello", { x: "" }))}<em>${esc(D.name.split(" ")[0])}</em></h1></div></div>
        <div class="hero-rule"></div>
        <div class="eyebrow">${t("savings")} · ${esc(D.groupName)}</div>
        <div class="big">${bigMoney(D.savings)}</div>
        <div class="sub">${t("ofShares", { n: D.shares })}</div>
        <div class="split">
          <div><small>${t("expectedPayout")}</small><b>${money(D.payout)}</b></div>
          <div><small>${t("loansOut")}</small><b>${money(D.loanBal)}</b></div>
        </div>
      </div>
      <div class="stats">
        <div class="stat p"><div class="ic">${ic("heart")}</div><small>${t("social")}</small><b>${money(D.social)}</b></div>
        <div class="stat"><div class="ic">${ic("coins")}</div><small>${t("myLimit")}</small><b>${money(D.limit)}</b></div>
        <div class="stat p"><div class="ic">${ic("alert")}</div><small>${t("unpaidFines")}</small><b>${money(D.unpaidFines)}</b></div>
        <div class="stat"><div class="ic">${ic("pie")}</div><small>${t("perShare")}</small><b>${money(D.group.perShare)}</b></div>
      </div>
      <div class="section-title"><h2>${t("loans")}</h2></div>
      ${D.loans.length ? `<div class="list">${D.loans.map((l) => `<div class="row"><div class="avatar">${ic("coins")}</div><div class="main"><div class="title">${money(l.amount)}</div><div class="meta">${fdate(l.date)} · ${t("due")} ${fdate(l.due)}</div><div class="progress"><i style="width:${Math.min(100, (l.paid / l.total) * 100).toFixed(0)}%"></i></div></div><div class="end">${statusPill(l.status)}<small>${money(l.bal)}</small></div></div>`).join("")}</div>` : empty(t("noLoans"), "coins")}
      <div class="section-title"><h2>${t("contributions")}</h2></div>
      ${D.history.length ? `<div class="list">${D.history.map((h) => `<div class="row"><div class="avatar b">${ic("cal")}</div><div class="main"><div class="title">${fdate(h.date)}</div><div class="meta">${att(h.att)}</div></div><div class="end">${t("ofShares", { n: h.shares })}<small>${h.social ? t("social") + " ✓" : ""}</small></div></div>`).join("")}</div>` : empty(t("noMeetings"), "cal")}
      ${D.fines.length ? `<div class="section-title"><h2>${t("fines")}</h2></div><div class="list">${D.fines.map((f) => `<div class="row"><div class="main"><div class="title">${t("f_" + f.reason)}</div><div class="meta">${fdate(f.date)}</div></div><div class="end">${money(f.amount)}<small>${f.paid ? `<span class="ok-t">${t("paid")}</span>` : t("unpaid")}</small></div></div>`).join("")}</div>` : ""}
      <div class="section-title"><h2>${t("group")}</h2></div>
      <div class="card">
        <div class="kv"><span>${t("cashBox")}</span><b>${money(D.group.cash)}</b></div>
        <div class="kv"><span>${t("loanFund")}</span><b>${money(D.group.loanFund)}</b></div>
        <div class="kv"><span>${t("socialFund")}</span><b>${money(D.group.socialFund)}</b></div>
        <div class="kv"><span>${t("activeMembers")}</span><b>${D.group.members}</b></div>
      </div>
      <p class="muted" style="text-align:center;font-size:12.5px">${t("updatedAt", { x: fdate(D.updated.slice(0, 10)) })}</p>`;
  }

  /* ================= Sheet ================= */
  function openSheet(title, body, onSubmit, onDelete) {
    const root = document.getElementById("sheet-root");
    root.innerHTML = `<div class="sheet-bg"><form class="sheet" novalidate><div class="grab"></div><h2>${esc(title)}</h2>${body}
      <div class="btn-row mt"><button type="button" class="btn ghost" data-close>${t("cancel")}</button><button class="btn" type="submit">${t("save")}</button></div>
      ${onDelete ? `<button type="button" class="btn danger block mt" data-delete>${t("del")}</button>` : ""}</form></div>`;
    const bg = root.firstElementChild; const form = bg.querySelector("form");
    bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-close]")) closeSheet(); });
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (onSubmit(new FormData(form)) !== false) closeSheet();
    };
    if (onDelete) form.querySelector("[data-delete]").onclick = () => { if (confirm(t("confirmDelete"))) { closeSheet(); onDelete(); toast(t("deletedT")); } };
    const first = form.querySelector("input[type=text],input[type=number]"); if (first && window.innerWidth > 700) first.focus();
  }
  function closeSheet() { const r = document.getElementById("sheet-root"); if (r) r.innerHTML = ""; }

  /* ================= Global actions ================= */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    e.preventDefault();
    const id = el.dataset.id;
    const acts = {
      addMember: () => memberForm(),
      editMember: () => memberForm(member(id)),
      newLoan: () => loanForm(id),
      repay: () => repayForm(id),
      delRepay: () => { if (confirm(t("confirmDelete"))) { S.repayments = S.repayments.filter((r) => r.id !== id); save(); render(); } },
      delLoan: () => { if (confirm(t("confirmDelete"))) { S.loans = S.loans.filter((l) => l.id !== id); S.repayments = S.repayments.filter((r) => r.loanId !== id); save(); toast(t("deletedT")); go("loans"); } },
      addPayout: () => payoutForm(),
      delPayout: () => { if (confirm(t("confirmDelete"))) { S.payouts = S.payouts.filter((p) => p.id !== id); save(); render(); } },
      addFine: () => fineForm(),
      payFine: () => { S.fines.find((f) => f.id === id).paid = true; save(); render(); },
      unpayFine: () => { S.fines.find((f) => f.id === id).paid = false; save(); render(); },
      waMember: () => wa(memberStatementText(member(id))),
      waMeeting: () => wa(meetingText(S.meetings.find((m) => m.id === id))),
      waShareout: () => wa(shareoutText()),
      waInvite: () => {
        const m = member(id); const url = location.origin + location.pathname;
        const msg = t("inviteMsg", { g: S.settings.groupName, u: url, p: prettyPhone(m.phone), c: ensureCode(m) });
        const p = normPhone(m.phone);
        window.open(`https://wa.me/${p}?text=` + encodeURIComponent(msg), "_blank");
      },
      makeAdmin: async () => {
        const { data, error } = await sb.rpc("make_admin", { gid: C.groupId, p_phone: normPhone(member(id).phone) });
        toast(error ? authError(error) : data > 0 ? t("adminDone") : t("adminWait"));
      },
      logout: () => { if (confirm(t("confirmLogout"))) logout(); }
    };
    if (acts[el.dataset.act]) acts[el.dataset.act]();
  });

  /* ================= Demo data ================= */
  function demoData(lang) {
    const d = blank(); d.settings.groupName = "Wanawake Imara"; d.settings.lang = lang;
    const names = ["Mwanaidi Hassan", "Neema Mushi", "Rehema Juma", "Agnes Mrema", "Zawadi Kimaro", "Fatuma Salim", "Upendo Lyimo", "Halima Omari", "Grace Massawe", "Mariam Mohamed", "Esther Swai", "Amina Ally"];
    const roles = ["chair", "secretary", "treasurer", "keyholder", "keyholder"];
    const start = new Date(); start.setDate(start.getDate() - 7 * 12);
    d.settings.cycleStart = start.toISOString().slice(0, 10);
    d.members = names.map((n, i) => ({ id: "m" + i, name: n, phone: "07" + (54000000 + i * 137911).toString().slice(0, 8), role: roles[i] || "member", joined: d.settings.cycleStart, kin: "", active: true }));
    let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let w = 0; w < 12; w++) {
      const dt = new Date(start); dt.setDate(dt.getDate() + w * 7); const iso = dt.toISOString().slice(0, 10);
      const mt = { id: "mt" + w, date: iso, notes: "", sharePrice: 2000, entries: {} };
      d.members.forEach((m) => {
        const r = rnd(); const att = r < 0.08 ? "a" : r < 0.18 ? "l" : "p";
        mt.entries[m.id] = { att, shares: att === "a" ? 0 : 1 + Math.floor(rnd() * 5), social: att === "a" ? 0 : 1000 };
        if (att !== "p") d.fines.push({ id: uid(), memberId: m.id, date: iso, amount: att === "l" ? 500 : 1000, reason: att === "l" ? "late" : "absent", paid: rnd() < 0.7, meetingId: mt.id });
      });
      d.meetings.push(mt);
    }
    const ld = (w) => d.meetings[w].date;
    d.loans = [
      { id: "l1", memberId: "m2", amount: 80000, months: 3, rate: 10, date: ld(3), purpose: "Mtaji wa genge", guarantors: ["m0", "m4"] },
      { id: "l2", memberId: "m5", amount: 50000, months: 2, rate: 10, date: ld(1), purpose: "Ada ya shule", guarantors: ["m1"] },
      { id: "l3", memberId: "m8", amount: 120000, months: 4, rate: 10, date: ld(6), purpose: "Kuku wa mayai", guarantors: ["m3", "m6"] }
    ];
    d.repayments = [
      { id: uid(), loanId: "l1", date: ld(7), amount: 35000, meetingId: "mt7" }, { id: uid(), loanId: "l1", date: ld(10), amount: 35000, meetingId: "mt10" },
      { id: uid(), loanId: "l2", date: ld(5), amount: 30000, meetingId: "mt5" }, { id: uid(), loanId: "l2", date: ld(9), amount: 30000, meetingId: "mt9" },
      { id: uid(), loanId: "l3", date: ld(10), amount: 40000, meetingId: "mt10" }
    ];
    d.payouts = [{ id: uid(), memberId: "m6", reason: "birth", amount: 30000, date: ld(8) }, { id: uid(), memberId: "m10", reason: "funeral", amount: 50000, date: ld(4) }];
    return d;
  }

  /* ================= Boot ================= */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  render();
  // Refresh from the shared database in the background
  (async function refresh() {
    if (!sb || !C.role) return;
    try {
      const { data } = await sb.auth.getSession();
      if (!data.session) {
        if (C.dirty) { setSync("off"); return; }
        const lang = S.settings.lang; C = {}; saveC(); S = blank(); S.settings.lang = lang; save(true); render(); return;
      }
      if (C.role === "member") { await pullStatement(); render(); }
      else if (C.dirty) await push();
      else { const v = C.version; await pullGroup(); if (C.version !== v) render(); }
    } catch (e) { setSync(C.dirty ? "off" : syncState); }
  })();
  window.addEventListener("online", () => { if (C.dirty) push(); });
})();
