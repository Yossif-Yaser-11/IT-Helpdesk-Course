/* ================================================================
   أكاديمية IT Help Desk — محرك التعلم التفاعلي (Vanilla JS)
   ================================================================ */
(function () {
  "use strict";

  const DATA = window.IT_COURSE_DATA;
  const STORAGE_KEY = "it_helpdesk_academy_v1";

  const DEFAULT_STATE = {
    studentName: "مهندس المستقبل",
    xp: 0,
    completedLessons: [],    // ['sec1', 'sec2', ...]
    solvedChallenges: [],    // ['m1_c1', ...]
    completedModules: [],    // ['mod-1', ...]
    labBonusModules: [],     // ['mod-1', ...]
    terminalRuns: 0,
    achievements: [],        // ['first_lesson', ...]
    freeMode: false,
    lastModuleId: "mod-1",
    lastLessonId: "sec1",
    certificateDate: null,
    certificateSerial: null
  };

  let state = loadState();
  let currentFilter = "all";
  let activeModuleId = state.lastModuleId || "mod-1";
  let activeLessonId = state.lastLessonId || "sec1";

  // -------------------- حفظ واسترجاع LocalStorage بأمان --------------------
  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_STATE, parsed);
    } catch (e) {
      return Object.assign({}, DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // تجاهل قيود التخزين في وضع التصفح الخاص
    }
  }

  // -------------------- أدوات مساعدة --------------------
  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getRank(xp) {
    let rank = DATA.ranks[0];
    for (let i = 0; i < DATA.ranks.length; i++) {
      if (xp >= DATA.ranks[i].minXp) rank = DATA.ranks[i];
    }
    return rank;
  }

  function isModuleUnlocked(modIndex) {
    if (state.freeMode || modIndex === 0) return true;
    const prevMod = DATA.modules[modIndex - 1];
    if (!prevMod) return true;
    return state.completedModules.includes(prevMod.id);
  }

  function getModuleSolvedCount(mod) {
    return mod.challenges.filter((c) => state.solvedChallenges.includes(c.id)).length;
  }

  function getModuleReadCount(mod) {
    return mod.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
  }

  function showToast(msg, type) {
    const container = byId("toastContainer");
    const div = document.createElement("div");
    div.className = "toast" + (type ? " " + type : "");
    div.textContent = msg;
    container.appendChild(div);
    setTimeout(() => {
      div.style.opacity = "0";
      div.style.transform = "translateY(10px)";
      div.style.transition = "all 0.25s ease";
      setTimeout(() => div.remove(), 260);
    }, 3200);
  }

  // -------------------- احتفال Confetti بسيط وخفيف --------------------
  function launchConfetti() {
    const canvas = byId("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#FFE066", "#FF6B9D", "#4ADE80", "#38BDF8", "#C084FC", "#FF8C42"];
    const pieces = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
        ctx.restore();
      });
      if (frames < 95) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // -------------------- فحص وفتح الإنجازات --------------------
  function checkAchievements() {
    const checks = {
      first_lesson: state.completedLessons.length >= 1,
      first_ticket: state.solvedChallenges.length >= 1,
      cmd_hero: state.terminalRuns >= 5,
      mod_first: state.completedModules.length >= 1,
      lessons_20: state.completedLessons.length >= 20,
      network_pro:
        state.completedModules.includes("mod-7") ||
        state.completedModules.includes("mod-8") ||
        state.completedModules.includes("mod-9"),
      domain_master:
        state.completedModules.includes("mod-10") &&
        state.completedModules.includes("mod-11"),
      xp_500: state.xp >= 500,
      halfway: state.completedModules.length >= 8,
      graduate: state.completedModules.length >= DATA.totalModules
    };

    let unlockedNew = false;
    DATA.achievements.forEach((ach) => {
      if (checks[ach.id] && !state.achievements.includes(ach.id)) {
        state.achievements.push(ach.id);
        unlockedNew = true;
        showToast("🏆 إنجاز جديد: " + ach.title + "!", "gold");
      }
    });

    if (checks.graduate && !state.certificateDate) {
      state.certificateDate = new Date().toISOString().slice(0, 10);
      state.certificateSerial = "IT-HD-" + new Date().getFullYear() + "-" + String(Math.floor(1000 + Math.random() * 9000));
    }

    if (unlockedNew) saveState();
  }

  // -------------------- تحديث الشريط العلوي والداشبورد --------------------
  function updateHeaderStats() {
    byId("navXp").textContent = state.xp;
    byId("navStars").textContent = state.solvedChallenges.length + " / " + DATA.totalChallenges;
    byId("navStudentName").textContent = state.studentName;
  }

  function renderDashboard() {
    updateHeaderStats();
    const rank = getRank(state.xp);
    byId("heroRankBadge").textContent = rank.badge + " المستوى " + rank.level + " • " + rank.title;

    const doneMods = state.completedModules.length;
    const doneLessons = state.completedLessons.length;
    const pct = Math.round(((doneLessons / DATA.totalLessons) * 0.5 + (state.solvedChallenges.length / DATA.totalChallenges) * 0.5) * 100);

    byId("heroProgressLabel").textContent =
      "التقدم العام: " + doneMods + " / " + DATA.totalModules + " محورًا • " + doneLessons + " / " + DATA.totalLessons + " درسًا";
    byId("heroProgressPercent").textContent = pct + "%";
    byId("heroProgressFill").style.width = pct + "%";

    byId("statLessons").textContent = doneLessons + " / " + DATA.totalLessons;
    byId("statChallenges").textContent = state.solvedChallenges.length + " / " + DATA.totalChallenges;
    byId("statCmds").textContent = state.terminalRuns;
    byId("statAchievements").textContent = state.achievements.length + " / " + DATA.achievements.length;

    const btnResume = byId("btnResumeLearning");
    btnResume.textContent =
      doneLessons > 0 || state.solvedChallenges.length > 0 ? "▶ استكمال التعلم" : "▶ ابدأ التعلم الآن";

    const speech = byId("mascotSpeech");
    if (doneMods >= DATA.totalModules) {
      speech.innerHTML = "مبروك يا بطل! 🎓 أكملت الـ 16 محورًا وشهادتك جاهزة الآن للتحميل!";
    } else if (doneLessons > 0) {
      speech.innerHTML = "أداء رائع! أنجزت <strong>" + doneLessons + "</strong> درسًا و<strong>" + state.solvedChallenges.length + "</strong> تحديًا. كمّل المسار! 💪";
    } else {
      speech.innerHTML = "أهلًا بك! أنا <strong>تيكو</strong>، جاهز نحل أول تذكرة دعم فني مع بعض؟ 🎧";
    }

    const freeBtn = byId("btnToggleFreeMode");
    freeBtn.classList.toggle("active", state.freeMode);
    byId("freeModeLabel").textContent = state.freeMode ? "مفعّل" : "مغلق";

    renderModulesGrid();
    renderAchievementsGrid();
  }

  function renderModulesGrid() {
    const grid = byId("modulesGrid");
    grid.innerHTML = "";

    DATA.modules.forEach((mod, idx) => {
      const unlocked = isModuleUnlocked(idx);
      const isDone = state.completedModules.includes(mod.id);
      const solved = getModuleSolvedCount(mod);
      const readCount = getModuleReadCount(mod);

      if (currentFilter === "open" && !unlocked) return;
      if (currentFilter === "done" && !isDone) return;

      const card = document.createElement("article");
      card.className = "module-card-dash" + (unlocked ? "" : " locked");

      const statusText = isDone ? "✔ مكتمل" : unlocked ? "🔓 مفتوح" : "🔒 مقفول";
      const statusCls = isDone ? "done" : unlocked ? "open" : "locked";
      const starsStr = "⭐".repeat(solved) + "☆".repeat(mod.challenges.length - solved);

      card.innerHTML =
        '<div class="mod-card-top" style="background:' + mod.color + '">' +
          '<div class="mod-icon-circle">' + mod.icon + "</div>" +
          '<span class="mod-status-tag ' + statusCls + '">' + statusText + "</span>" +
        "</div>" +
        '<div class="mod-card-body">' +
          '<span class="mod-card-num">المحور ' + mod.number + " • " + mod.lessons.length + " دروس</span>" +
          '<h3 class="mod-card-title">' + escapeHtml(mod.title) + "</h3>" +
          '<p class="mod-card-desc">' + escapeHtml(mod.subtitle) + "</p>" +
          '<div class="mod-meta-row">' +
            "<span>📖 " + readCount + " / " + mod.lessons.length + "</span>" +
            '<span class="mod-stars" title="النجوم">' + starsStr + "</span>" +
          "</div>" +
          '<button type="button" class="btn ' + (unlocked ? "btn-primary" : "btn-secondary") + ' btn-sm" ' +
            (unlocked ? "" : "disabled") + ">" +
            (isDone ? "🔁 مراجعة المحور" : unlocked ? "🚀 افتح المحور" : "🔒 أكمل المحور السابق") +
          "</button>" +
        "</div>";

      const openBtn = card.querySelector("button");
      if (unlocked) {
        openBtn.addEventListener("click", () => openModule(mod.id));
      }
      grid.appendChild(card);
    });

    if (!grid.children.length) {
      grid.innerHTML = '<div class="pane-card" style="grid-column:1/-1;text-align:center;font-weight:800;">لا توجد محاور تطابق هذا الفلتر حاليًا.</div>';
    }
  }

  function renderAchievementsGrid() {
    const grid = byId("achievementsGrid");
    grid.innerHTML = "";
    DATA.achievements.forEach((ach) => {
      const unlocked = state.achievements.includes(ach.id);
      const card = document.createElement("div");
      card.className = "ach-card" + (unlocked ? " unlocked" : "");
      card.innerHTML =
        '<div class="ach-icon">' + (unlocked ? ach.icon : "🔒") + "</div>" +
        "<div><strong>" + escapeHtml(ach.title) + "</strong><small>" + escapeHtml(ach.desc) + "</small></div>";
      grid.appendChild(card);
    });
  }

  // -------------------- البحث الفوري في جميع الـ 88 درسًا --------------------
  function handleGlobalSearch() {
    const input = byId("globalSearchInput");
    const box = byId("searchResultsBox");
    const clearBtn = byId("btnClearSearch");
    const q = input.value.trim().toLowerCase();

    clearBtn.classList.toggle("hidden", !q);
    if (!q) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }

    const matches = [];
    DATA.modules.forEach((mod, modIdx) => {
      mod.lessons.forEach((lesson) => {
        if (lesson.searchText.toLowerCase().includes(q) || lesson.title.toLowerCase().includes(q)) {
          matches.push({ mod, modIdx, lesson });
        }
      });
    });

    box.classList.remove("hidden");
    if (!matches.length) {
      box.innerHTML = '<div style="padding:10px;text-align:center;font-weight:800;">لم يتم العثور على نتائج لـ "' + escapeHtml(input.value) + '"</div>';
      return;
    }

    box.innerHTML = "";
    matches.slice(0, 14).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML =
        "<div><strong>درس " + item.lesson.num + ": " + escapeHtml(item.lesson.title) + "</strong>" +
        "<small>المحور " + item.mod.number + ": " + escapeHtml(item.mod.title) +
        (item.lesson.enTitle ? " • " + escapeHtml(item.lesson.enTitle) : "") + "</small></div>" +
        '<span class="pill pill-yellow">فتح ⬅</span>';
      btn.addEventListener("click", () => {
        if (!isModuleUnlocked(item.modIdx)) {
          state.freeMode = true;
          saveState();
          showToast("🔓 تم تفعيل وضع التصفح الحر للوصول مباشرة إلى الدرس!", "gold");
        }
        box.classList.add("hidden");
        openModule(item.mod.id, item.lesson.id);
      });
      box.appendChild(btn);
    });
  }

  // -------------------- فتح واجهة المحور والدرس --------------------
  function openModule(modId, specificLessonId) {
    const modIndex = DATA.modules.findIndex((m) => m.id === modId);
    if (modIndex === -1) return;
    const mod = DATA.modules[modIndex];

    activeModuleId = mod.id;
    activeLessonId =
      specificLessonId && mod.lessons.some((l) => l.id === specificLessonId)
        ? specificLessonId
        : mod.lessons[0].id;

    state.lastModuleId = activeModuleId;
    state.lastLessonId = activeLessonId;
    saveState();

    byId("dashboardView").classList.add("hidden");
    byId("lessonView").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });

    renderActiveModule(modIndex);
  }

  function renderActiveModule(modIndex) {
    const mod = DATA.modules[modIndex];
    byId("activeModNum").textContent = "محور " + mod.number + " / " + DATA.totalModules;
    byId("activeModTitle").textContent = mod.icon + " " + mod.title;

    const readCount = getModuleReadCount(mod);
    const solvedCount = getModuleSolvedCount(mod);
    byId("activeModLessonsCount").textContent = "📖 " + readCount + " / " + mod.lessons.length + " دروس";
    byId("activeModStarsCount").textContent = "⭐ " + solvedCount + " / " + mod.challenges.length;

    const btnPrev = byId("btnPrevModule");
    const btnNext = byId("btnNextModule");
    btnPrev.disabled = modIndex === 0;
    btnNext.disabled = modIndex === DATA.modules.length - 1 || !isModuleUnlocked(modIndex + 1);

    renderLessonPills(mod);
    renderActiveLesson(mod);
    renderCmdLab(mod);
    renderChallenges(mod);
  }

  function renderLessonPills(mod) {
    const strip = byId("lessonPillsStrip");
    strip.innerHTML = "";
    mod.lessons.forEach((lesson) => {
      const isRead = state.completedLessons.includes(lesson.id);
      const isActive = lesson.id === activeLessonId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lesson-pill-btn" + (isActive ? " active" : "") + (isRead ? " read" : "");
      btn.textContent = (isRead ? "✔ " : "") + lesson.num + ". " + lesson.title.replace(/^\d+\.\s*/, "");
      btn.addEventListener("click", () => {
        activeLessonId = lesson.id;
        state.lastLessonId = activeLessonId;
        saveState();
        renderLessonPills(mod);
        renderActiveLesson(mod);
      });
      strip.appendChild(btn);
    });
  }

  function renderActiveLesson(mod) {
    const lIdx = mod.lessons.findIndex((l) => l.id === activeLessonId);
    const lesson = mod.lessons[lIdx >= 0 ? lIdx : 0];
    activeLessonId = lesson.id;

    byId("currentLessonSeq").textContent = "درس " + lesson.num + " من " + DATA.totalLessons;
    byId("currentLessonTitle").textContent = lesson.title.replace(/^\d+\.\s*/, "");

    const enBadge = byId("currentLessonEnTitle");
    if (lesson.enTitle) {
      enBadge.textContent = lesson.enTitle;
      enBadge.classList.remove("hidden");
    } else {
      enBadge.classList.add("hidden");
    }

    const bodyEl = byId("lessonBodyHtml");
    bodyEl.innerHTML = lesson.html;

    // تفعيل النسخ الفوري للمصطلحات الإنجليزية
    bodyEl.querySelectorAll(".en-term").forEach((el) => {
      el.title = "اضغط لنسخ المصطلح";
      el.addEventListener("click", () => copyTerm(el.textContent.trim()));
    });

    const isRead = state.completedLessons.includes(lesson.id);
    const markBtn = byId("btnMarkLessonRead");
    if (isRead) {
      markBtn.textContent = "✔ درس مكتمل (تم احتساب XP)";
      markBtn.disabled = true;
    } else {
      markBtn.textContent = "✔ تم قراءة الدرس (+10 XP)";
      markBtn.disabled = false;
    }

    byId("btnPrevLesson").disabled = lIdx <= 0;
    byId("btnNextLesson").disabled = lIdx >= mod.lessons.length - 1;
  }

  function copyTerm(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast("📋 تم نسخ المصطلح: " + text, "success");
      }).catch(() => {
        showToast("📌 المصطلح: " + text);
      });
    } else {
      showToast("📌 المصطلح: " + text);
    }
  }

  // -------------------- محاكي موجه الأوامر CMD --------------------
  function renderCmdLab(mod) {
    byId("cmdLabTitle").textContent = "💻 " + mod.lab.title;
    byId("cmdLabPrompt").textContent = mod.lab.prompt;

    const bonusClaimed = state.labBonusModules.includes(mod.id);
    const bonusPill = byId("cmdLabBonusPill");
    bonusPill.textContent = bonusClaimed ? "✔ تم ربح +15 XP" : "مكافأة المختبر: +15 XP";

    const chips = byId("cmdQuickChips");
    chips.innerHTML = "";
    mod.lab.quickCmds.forEach((cmd) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-chip";
      btn.textContent = cmd;
      btn.addEventListener("click", () => {
        byId("cmdInput").value = cmd;
        executeCmd(cmd, mod);
      });
      chips.appendChild(btn);
    });
  }

  function getCmdOutput(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (cmd === "cls" || cmd === "clear") return { clear: true };
    if (cmd === "help") {
      return {
        ok: true,
        text:
          "Available IT Help Desk Lab Commands:\n" +
          "  ipconfig | ipconfig /all | ipconfig /release | ipconfig /renew | ipconfig /flushdns\n" +
          "  ping <host> | tracert <host> | nslookup <host> | netstat\n" +
          "  whoami | hostname | winver | systeminfo | gpupdate /force\n" +
          "  diskmgmt.msc | devmgmt.msc | services.msc | sysdm.cpl | ncpa.cpl | msconfig | control\n" +
          "  sfc /scannow | chkdsk | clear"
      };
    }
    if (cmd === "whoami") return { ok: true, text: "corp-domain\\it-support-engineer" };
    if (cmd === "hostname") return { ok: true, text: "WKSTN-IT-HELPDESK-01" };
    if (cmd === "winver") return { ok: true, text: "[GUI Opened] Microsoft Windows 10 Pro — Version 22H2 (OS Build 19045.4170) — Licensed." };
    if (cmd === "systeminfo") {
      return {
        ok: true,
        text:
          "Host Name:         WKSTN-IT-HELPDESK-01\n" +
          "OS Name:           Microsoft Windows 10 Pro\n" +
          "BIOS Mode:         UEFI (Secure Boot: Enabled)\n" +
          "System Model:      Dell OptiPlex 7090\n" +
          "Domain:            corp.company.local\n" +
          "Total Memory:      16,384 MB"
      };
    }
    if (cmd === "ipconfig") {
      return {
        ok: true,
        text:
          "Ethernet adapter Ethernet0:\n" +
          "   IPv4 Address. . . . . : 192.168.1.45\n" +
          "   Subnet Mask . . . . . : 255.255.255.0\n" +
          "   Default Gateway . . . : 192.168.1.1"
      };
    }
    if (cmd === "ipconfig /all") {
      return {
        ok: true,
        text:
          "Ethernet adapter Ethernet0:\n" +
          "   Physical Address (MAC): A4-BB-6D-19-4F-22\n" +
          "   DHCP Enabled. . . . . : Yes\n" +
          "   IPv4 Address. . . . . : 192.168.1.45 (Preferred)\n" +
          "   Subnet Mask . . . . . : 255.255.255.0\n" +
          "   Default Gateway . . . : 192.168.1.1\n" +
          "   DHCP Server . . . . . : 192.168.1.10\n" +
          "   DNS Servers . . . . . : 192.168.1.10, 8.8.8.8"
      };
    }
    if (cmd === "ipconfig /release" || cmd === "ipconfig/release") {
      return { ok: true, text: "IPv4 Address released successfully for Ethernet0. (Current IP: 0.0.0.0)" };
    }
    if (cmd === "ipconfig /renew" || cmd === "ipconfig/renew") {
      return {
        ok: true,
        text:
          "Requesting new lease from DHCP Server 192.168.1.10...\n" +
          "✔ New IPv4 Address Assigned: 192.168.1.72 (Subnet: 255.255.255.0)"
      };
    }
    if (cmd === "ipconfig /flushdns" || cmd === "ipconfig/flushdns") {
      return { ok: true, text: "Successfully flushed the DNS Resolver Cache." };
    }
    if (cmd.startsWith("ping ")) {
      const target = rawCmd.trim().slice(5).trim() || "192.168.1.1";
      return {
        ok: true,
        text:
          "Pinging " + target + " with 32 bytes of data:\n" +
          "Reply from " + target + ": bytes=32 time=2ms TTL=64\n" +
          "Reply from " + target + ": bytes=32 time=1ms TTL=64\n" +
          "Reply from " + target + ": bytes=32 time=2ms TTL=64\n" +
          "Packets: Sent = 3, Received = 3, Lost = 0 (0% loss)"
      };
    }
    if (cmd.startsWith("tracert")) {
      const target = rawCmd.trim().slice(7).trim() || "google.com";
      return {
        ok: true,
        text:
          "Tracing route to " + target + " [142.250.185.78]:\n" +
          "  1   <1 ms   192.168.1.1 (Default Gateway)\n" +
          "  2    8 ms   10.40.0.1 (ISP Core)\n" +
          "  3   24 ms   142.250.185.78\nTrace complete."
      };
    }
    if (cmd.startsWith("nslookup")) {
      const target = rawCmd.trim().slice(8).trim() || "google.com";
      return {
        ok: true,
        text:
          "Server:  dc01.corp.company.local\nAddress:  192.168.1.10\n\n" +
          "Name:    " + target + "\nAddress:  142.250.185.78"
      };
    }
    if (cmd === "netstat") {
      return {
        ok: true,
        text:
          "Active Connections:\n" +
          "  TCP  192.168.1.45:51420  192.168.1.10:389   ESTABLISHED (LDAP/Domain)\n" +
          "  TCP  192.168.1.45:51488  52.96.164.18:993   ESTABLISHED (IMAP SSL)"
      };
    }
    if (cmd === "diskmgmt.msc") return { ok: true, text: "[GUI Opened] Disk Management — Disk 0 (512 GB NVMe SSD - GPT - NTFS Healthy)." };
    if (cmd === "devmgmt.msc") return { ok: true, text: "[GUI Opened] Device Manager — All Hardware Drivers Installed & Working Properly." };
    if (cmd === "services.msc") return { ok: true, text: "[GUI Opened] Windows Services — Print Spooler: Running | DHCP Client: Running." };
    if (cmd === "sysdm.cpl") return { ok: true, text: "[GUI Opened] System Properties — Computer Name, Domain Join, and User Profiles Settings." };
    if (cmd === "ncpa.cpl") return { ok: true, text: "[GUI Opened] Network Connections — Ethernet0 (Connected, 1 Gbps) | Wi-Fi." };
    if (cmd === "msconfig") return { ok: true, text: "[GUI Opened] System Configuration — Boot Tab (Safe Boot available), Services & Startup." };
    if (cmd === "control") return { ok: true, text: "[GUI Opened] Windows Control Panel — Devices & Printers, Network, Programs." };
    if (cmd === "gpupdate /force") return { ok: true, text: "Updating policy...\nComputer Policy update has completed successfully.\nUser Policy update has completed successfully." };
    if (cmd === "sfc /scannow") return { ok: true, text: "Beginning verification phase of system scan... Verification 100% complete.\nWindows Resource Protection did not find any integrity violations." };
    if (cmd === "chkdsk") return { ok: true, text: "The type of the file system is NTFS.\nWindows has scanned the file system and found no problems." };

    return {
      ok: false,
      text: "'" + rawCmd + "' is not recognized as an internal command. Type 'help' to see supported IT commands."
    };
  }

  function executeCmd(rawCmd, mod) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const screen = byId("cmdOutputScreen");
    const res = getCmdOutput(trimmed);

    if (res.clear) {
      screen.innerHTML = '<div class="cmd-line cmd-sys">Screen cleared. Type \'help\' for commands.</div>';
      return;
    }

    const userLine = document.createElement("div");
    userLine.className = "cmd-line cmd-user";
    userLine.textContent = "C:\\Users\\IT-Support> " + trimmed;
    screen.appendChild(userLine);

    const outLine = document.createElement("div");
    outLine.className = "cmd-line " + (res.ok ? "cmd-ok" : "cmd-err");
    outLine.textContent = res.text;
    screen.appendChild(outLine);
    screen.scrollTop = screen.scrollHeight;

    if (res.ok) {
      state.terminalRuns += 1;
      const lower = trimmed.toLowerCase();
      const hitTarget = mod.lab.targetCmds.some((t) => lower.startsWith(t.toLowerCase()));
      if (hitTarget && !state.labBonusModules.includes(mod.id)) {
        state.labBonusModules.push(mod.id);
        state.xp += 15;
        byId("cmdLabBonusPill").textContent = "✔ تم ربح +15 XP";
        showToast("💻 أحسنت! أنجزت مختبر CMD وحصلت على +15 XP", "success");
      }
      checkAchievements();
      saveState();
      updateHeaderStats();
    }
  }

  // -------------------- عرض وحل التحديات (48 تحديًا) --------------------
  function renderChallenges(mod) {
    const list = byId("challengesList");
    list.innerHTML = "";
    const solvedCount = getModuleSolvedCount(mod);
    byId("challengesSolvedBadge").textContent = solvedCount + " / " + mod.challenges.length + " محلول";

    mod.challenges.forEach((ch, idx) => {
      const isSolved = state.solvedChallenges.includes(ch.id);
      const box = document.createElement("div");
      box.className = "challenge-box" + (isSolved ? " solved" : "");

      const typeLabel =
        ch.type === "mcq" ? "🎫 تذكرة اختيار من متعدد" :
        ch.type === "tf" ? "⚖️ صح أم خطأ" : "⌨️ اكتب الأمر / المصطلح";

      box.innerHTML =
        '<div class="challenge-meta">' +
          '<span class="challenge-type-tag">' + (idx + 1) + ". " + typeLabel + "</span>" +
          '<span class="challenge-xp-tag">' + (isSolved ? "⭐ تم الحل" : "+" + ch.xp + " XP") + "</span>" +
        "</div>" +
        '<div class="challenge-q">' + escapeHtml(ch.question) + "</div>" +
        '<div class="challenge-body"></div>' +
        '<div class="challenge-feedback hidden"></div>';

      const body = box.querySelector(".challenge-body");
      const fb = box.querySelector(".challenge-feedback");

      if (isSolved) {
        fb.className = "challenge-feedback ok";
        fb.textContent = "✔ إجابة صحيحة! " + ch.explanation;
      }

      if (ch.type === "mcq") {
        const optsWrap = document.createElement("div");
        optsWrap.className = "challenge-options";
        ch.options.forEach((optText, oIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "opt-btn" + (isSolved && oIdx === ch.answer ? " correct" : "");
          btn.textContent = optText;
          btn.disabled = isSolved;
          btn.addEventListener("click", () => {
            if (oIdx === ch.answer) {
              btn.classList.add("correct");
              optsWrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
              handleChallengeSuccess(mod, ch, box, fb);
            } else {
              btn.classList.add("wrong");
              fb.className = "challenge-feedback err";
              fb.textContent = "✖ إجابة غير دقيقة، حاول مرة أخرى! تلميح: راجع الشرح في الجزء الأيمن.";
            }
          });
          optsWrap.appendChild(btn);
        });
        body.appendChild(optsWrap);
      } else if (ch.type === "tf") {
        const optsWrap = document.createElement("div");
        optsWrap.className = "challenge-options";
        [{ label: "✔ عبارة صحيحة (صح)", val: true }, { label: "✖ عبارة خاطئة (خطأ)", val: false }].forEach((item) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "opt-btn" + (isSolved && item.val === ch.answer ? " correct" : "");
          btn.textContent = item.label;
          btn.disabled = isSolved;
          btn.addEventListener("click", () => {
            if (item.val === ch.answer) {
              btn.classList.add("correct");
              optsWrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
              handleChallengeSuccess(mod, ch, box, fb);
            } else {
              btn.classList.add("wrong");
              fb.className = "challenge-feedback err";
              fb.textContent = "✖ ليس تمامًا! فكّر في الممارسة الصحيحة في بيئة الـ IT وحاول مجددًا.";
            }
          });
          optsWrap.appendChild(btn);
        });
        body.appendChild(optsWrap);
      } else if (ch.type === "cmd") {
        const form = document.createElement("form");
        form.className = "cmd-challenge-form";
        const inp = document.createElement("input");
        inp.type = "text";
        inp.className = "cmd-challenge-input";
        inp.placeholder = ch.placeholder || "اكتب الإجابة...";
        inp.value = isSolved ? ch.accepted[0] : "";
        inp.disabled = isSolved;
        const subBtn = document.createElement("button");
        subBtn.type = "submit";
        subBtn.className = "btn btn-primary btn-sm";
        subBtn.textContent = "تحقق";
        subBtn.disabled = isSolved;
        form.appendChild(inp);
        form.appendChild(subBtn);
        form.addEventListener("submit", (ev) => {
          ev.preventDefault();
          const val = inp.value.trim().toLowerCase().replace(/\s+/g, " ");
          const ok = ch.accepted.some((a) => a.toLowerCase() === val);
          if (ok) {
            inp.disabled = true;
            subBtn.disabled = true;
            handleChallengeSuccess(mod, ch, box, fb);
          } else {
            fb.className = "challenge-feedback err";
            fb.textContent = "✖ الأمر أو المصطلح غير مطابق. تأكد من الإملاء الإنجليزي وحاول مجددًا.";
          }
        });
        body.appendChild(form);
      }

      list.appendChild(box);
    });
  }

  function handleChallengeSuccess(mod, ch, box, fb) {
    box.classList.add("solved");
    fb.className = "challenge-feedback ok";
    fb.textContent = "✔ ممتاز! " + ch.explanation;

    if (!state.solvedChallenges.includes(ch.id)) {
      state.solvedChallenges.push(ch.id);
      state.xp += ch.xp;
      showToast("⭐ إجابة صحيحة! +" + ch.xp + " XP", "success");

      const allSolved = mod.challenges.every((c) => state.solvedChallenges.includes(c.id));
      if (allSolved && !state.completedModules.includes(mod.id)) {
        state.completedModules.push(mod.id);
        state.xp += 50;
        launchConfetti();
        showToast("🎉 مبروك! أتممت المحور " + mod.number + " (+50 XP مكافأة) وفتحت المحور التالي!", "gold");
      }

      checkAchievements();
      saveState();
      updateHeaderStats();

      const modIdx = DATA.modules.findIndex((m) => m.id === mod.id);
      byId("activeModStarsCount").textContent = "⭐ " + getModuleSolvedCount(mod) + " / " + mod.challenges.length;
      byId("challengesSolvedBadge").textContent = getModuleSolvedCount(mod) + " / " + mod.challenges.length + " محلول";
      byId("btnNextModule").disabled = modIdx === DATA.modules.length - 1 || !isModuleUnlocked(modIdx + 1);
      const xpTag = box.querySelector(".challenge-xp-tag");
      if (xpTag) xpTag.textContent = "⭐ تم الحل";
    }
  }

  // -------------------- نظام شهادة التخرج (PNG + PDF) --------------------
  function openCertificateModal() {
    const unlocked = state.completedModules.length >= DATA.totalModules;
    const banner = byId("certStatusBanner");
    const watermark = byId("certWatermark");

    if (unlocked) {
      banner.className = "cert-status-banner unlocked";
      banner.textContent = "🎉 مبروك! أكملت جميع المحاور الـ 16 وشهادتك الرسمية جاهزة للتحميل والطباعة.";
      watermark.classList.add("hidden");
    } else {
      banner.className = "cert-status-banner";
      banner.textContent =
        "📌 هذه معاينة للشهادة (أكملت " + state.completedModules.length + " / " + DATA.totalModules +
        " محورًا). عند إتمام جميع المحاور تُزال علامة المعاينة تلقائيًا.";
      watermark.classList.remove("hidden");
    }

    byId("certNameInput").value = state.studentName;
    byId("certDisplayName").textContent = state.studentName;
    byId("certDisplayDate").textContent = state.certificateDate || new Date().toISOString().slice(0, 10);
    byId("certDisplaySerial").textContent = state.certificateSerial || "IT-HD-PREVIEW-001";
    byId("certificateModal").classList.remove("hidden");
  }

  function downloadCertificatePng() {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 1131;
    const ctx = canvas.getContext("2d");

    // خلفية الشهادة
    const grad = ctx.createLinearGradient(0, 0, 1600, 1131);
    grad.addColorStop(0, "#FFFDF5");
    grad.addColorStop(0.5, "#FEF9E7");
    grad.addColorStop(1, "#E0F2FE");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1600, 1131);

    // الإطار الخارجي والداخلي
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 22;
    ctx.strokeRect(36, 36, 1528, 1059);

    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 6;
    ctx.setLineDash([18, 12]);
    ctx.strokeRect(72, 72, 1456, 987);
    ctx.setLineDash([]);

    ctx.textAlign = "center";
    ctx.fillStyle = "#0F172A";
    ctx.font = "900 44px Cairo, sans-serif";
    ctx.fillText("أكاديمية IT Help Desk التفاعلية", 800, 210);

    ctx.fillStyle = "#D97706";
    ctx.font = "800 32px Cairo, sans-serif";
    ctx.fillText("شهادة إتمام مسار احترافي", 800, 275);

    ctx.fillStyle = "#475569";
    ctx.font = "700 30px Cairo, sans-serif";
    ctx.fillText("تشهد الأكاديمية بأن المتدرب", 800, 365);

    ctx.fillStyle = "#1D4ED8";
    ctx.font = "900 66px Cairo, sans-serif";
    ctx.fillText(state.studentName, 800, 465);

    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(460, 495);
    ctx.lineTo(1140, 495);
    ctx.stroke();

    ctx.fillStyle = "#1E293B";
    ctx.font = "700 28px Cairo, sans-serif";
    ctx.fillText("قد أتمّ بنجاح البرنامج التدريبي العملي الشامل في الدعم الفني لتكنولوجيا المعلومات (IT Help Desk)", 800, 585);
    ctx.fillText("بإجمالي 16 محورًا و88 درسًا تطبيقيًا و48 تذكرة وتحديًا عمليًا ومحاكي CMD", 800, 640);
    ctx.fillText("في صيانة الأنظمة، البايوس، الأقراص، الشبكات، TCP/IP، DHCP، الدومين، وأمن المعلومات", 800, 695);

    // الختم الذهبي
    ctx.beginPath();
    ctx.arc(800, 880, 74, 0, Math.PI * 2);
    ctx.fillStyle = "#FFB703";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#1E1E24";
    ctx.stroke();
    ctx.fillStyle = "#1E1E24";
    ctx.font = "900 34px Cairo, sans-serif";
    ctx.fillText("IT", 800, 875);
    ctx.font = "800 22px Cairo, sans-serif";
    ctx.fillText("معتمد", 800, 912);

    // التاريخ والرقم التسلسلي
    const dateVal = state.certificateDate || new Date().toISOString().slice(0, 10);
    const serialVal = state.certificateSerial || "IT-HD-PREVIEW-001";
    ctx.fillStyle = "#475569";
    ctx.font = "700 24px Cairo, sans-serif";
    ctx.fillText("تاريخ الإصدار: " + dateVal, 1220, 895);
    ctx.fillText("رقم الشهادة: " + serialVal, 380, 895);

    // علامة معاينة إن لم يكتمل الكورس
    if (state.completedModules.length < DATA.totalModules) {
      ctx.save();
      ctx.translate(800, 565);
      ctx.rotate(-0.28);
      ctx.fillStyle = "rgba(239, 68, 68, 0.22)";
      ctx.font = "900 72px Cairo, sans-serif";
      ctx.fillText("نموذج معاينة — أكمل الكورس", 0, 0);
      ctx.restore();
    }

    const link = document.createElement("a");
    link.download = "IT-Help-Desk-Certificate.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("⬇️ تم تحميل الشهادة بصيغة PNG!", "success");
  }

  // -------------------- ربط الأحداث --------------------
  function bindEvents() {
    byId("btnHomeBrand").addEventListener("click", goDashboard);
    byId("btnBackToDashboard").addEventListener("click", goDashboard);

    byId("btnResumeLearning").addEventListener("click", () => {
      openModule(state.lastModuleId || "mod-1", state.lastLessonId || "sec1");
    });

    byId("globalSearchInput").addEventListener("input", handleGlobalSearch);
    byId("btnClearSearch").addEventListener("click", () => {
      byId("globalSearchInput").value = "";
      handleGlobalSearch();
    });

    byId("moduleFilters").querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        byId("moduleFilters").querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        currentFilter = pill.getAttribute("data-filter");
        renderModulesGrid();
      });
    });

    byId("btnToggleFreeMode").addEventListener("click", () => {
      state.freeMode = !state.freeMode;
      saveState();
      renderDashboard();
      showToast(state.freeMode ? "🔓 تم فتح جميع الـ 16 محورًا للتصفح الحر!" : "🔒 تم العودة لوضع التقدم التدريجي", "gold");
    });

    // التنقل بين الدروس
    byId("btnPrevLesson").addEventListener("click", () => navigateLesson(-1));
    byId("btnNextLesson").addEventListener("click", () => navigateLesson(1));
    byId("btnMarkLessonRead").addEventListener("click", () => {
      const mod = DATA.modules.find((m) => m.id === activeModuleId);
      if (!mod) return;
      if (!state.completedLessons.includes(activeLessonId)) {
        state.completedLessons.push(activeLessonId);
        state.xp += 10;
        checkAchievements();
        saveState();
        updateHeaderStats();
        showToast("📘 أحسنت! تم احتساب قراءة الدرس (+10 XP)", "success");
        const modIdx = DATA.modules.findIndex((m) => m.id === activeModuleId);
        renderActiveModule(modIdx);
      }
    });

    byId("currentLessonEnTitle").addEventListener("click", () => {
      copyTerm(byId("currentLessonEnTitle").textContent.trim());
    });

    // التنقل بين المحاور
    byId("btnPrevModule").addEventListener("click", () => {
      const idx = DATA.modules.findIndex((m) => m.id === activeModuleId);
      if (idx > 0) openModule(DATA.modules[idx - 1].id);
    });
    byId("btnNextModule").addEventListener("click", () => {
      const idx = DATA.modules.findIndex((m) => m.id === activeModuleId);
      if (idx < DATA.modules.length - 1 && isModuleUnlocked(idx + 1)) {
        openModule(DATA.modules[idx + 1].id);
      }
    });

    // تبويبات الموبايل
    byId("mobilePaneTabs").querySelectorAll(".mobile-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        byId("mobilePaneTabs").querySelectorAll(".mobile-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const pane = tab.getAttribute("data-pane");
        byId("paneContent").classList.toggle("active-mobile", pane === "content");
        byId("paneLab").classList.toggle("active-mobile", pane === "lab");
      });
    });

    // محاكي CMD
    byId("cmdForm").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const inp = byId("cmdInput");
      const mod = DATA.modules.find((m) => m.id === activeModuleId);
      if (mod) executeCmd(inp.value, mod);
      inp.value = "";
    });
    byId("btnCmdClear").addEventListener("click", () => {
      const mod = DATA.modules.find((m) => m.id === activeModuleId);
      if (mod) executeCmd("clear", mod);
    });

    // ملف المتدرب
    byId("btnOpenProfile").addEventListener("click", () => {
      byId("studentNameInput").value = state.studentName;
      byId("resetConfirmBox").classList.add("hidden");
      byId("profileModal").classList.remove("hidden");
    });
    byId("btnSaveProfile").addEventListener("click", () => {
      const val = byId("studentNameInput").value.trim();
      if (val) {
        state.studentName = val;
        saveState();
        updateHeaderStats();
        showToast("💾 تم حفظ اسم المتدرب بنجاح!", "success");
      }
      byId("profileModal").classList.add("hidden");
    });
    byId("btnOpenResetConfirm").addEventListener("click", () => {
      byId("resetConfirmBox").classList.remove("hidden");
    });
    byId("btnCancelReset").addEventListener("click", () => {
      byId("resetConfirmBox").classList.add("hidden");
    });
    byId("btnConfirmReset").addEventListener("click", () => {
      state = Object.assign({}, DEFAULT_STATE, { studentName: state.studentName });
      saveState();
      byId("profileModal").classList.add("hidden");
      goDashboard();
      showToast("🔄 تم إعادة ضبط التقدم بنجاح");
    });

    // الشهادة
    byId("btnOpenCertificate").addEventListener("click", openCertificateModal);
    byId("btnUpdateCertName").addEventListener("click", () => {
      const val = byId("certNameInput").value.trim();
      if (val) {
        state.studentName = val;
        saveState();
        updateHeaderStats();
        byId("certDisplayName").textContent = val;
        showToast("✔ تم تحديث الاسم على الشهادة", "success");
      }
    });
    byId("btnDownloadCertPng").addEventListener("click", downloadCertificatePng);
    byId("btnPrintCertPdf").addEventListener("click", () => window.print());

    // إغلاق النوافذ المنبثقة
    document.querySelectorAll(".modal-close").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-close");
        if (target) byId(target).classList.add("hidden");
      });
    });
    document.querySelectorAll(".modal-overlay").forEach((ov) => {
      ov.addEventListener("click", (ev) => {
        if (ev.target === ov) ov.classList.add("hidden");
      });
    });
  }

  function navigateLesson(delta) {
    const mod = DATA.modules.find((m) => m.id === activeModuleId);
    if (!mod) return;
    const idx = mod.lessons.findIndex((l) => l.id === activeLessonId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < mod.lessons.length) {
      activeLessonId = mod.lessons[nextIdx].id;
      state.lastLessonId = activeLessonId;
      saveState();
      renderLessonPills(mod);
      renderActiveLesson(mod);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goDashboard() {
    byId("lessonView").classList.add("hidden");
    byId("dashboardView").classList.remove("hidden");
    renderDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------- التشغيل المبدئي --------------------
  bindEvents();
  renderDashboard();
})();
