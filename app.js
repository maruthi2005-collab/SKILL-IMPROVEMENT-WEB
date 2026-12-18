/* ==========================================================================
   SKILLORA — APPLICATION ENGINE, STATE, TIMER & VIEWS
   Preserves 100% of existing AIML_TRACKER_STATE_V4 data & roadmap logic
   ========================================================================== */

// ==========================================================================
// 1. STATE MANAGEMENT & LOCAL STORAGE (Backward-Compatible V4 Schema)
// ==========================================================================
class AppState {
  constructor() {
    this.STORAGE_KEY = "AIML_TRACKER_STATE_V4";
    this.state = this.loadState();
  }

  getDefaultState() {
    return {
      // Existing V4 fields (preserved identically)
      completedTasks: {}, // { "w1_d1": true }
      loggedTime: 0,      // total seconds logged via timer
      dailyLogs: {},      // { "YYYY-MM-DD": totalSeconds }
      timerSeconds: 0,
      activeFilter: "all", // "all", "this-week", "pending", "done"
      activePhase: "all",  // "all", "1", "2", "3", "4"
      searchQuery: "",
      openWeeks: { 1: true },

      // Additive UI & Stitch feature state
      theme: "dark",
      sidebarCollapsed: false,
      bookmarks: {},           // { key: { id, type, refId, title, meta, createdAt } }
      notes: {},               // { id: { id, title, category, weekRef, tags, content, updatedAt } }
      lessonChecks: {},        // { dayId: true }
      solvedChallenges: {},    // { cpId: true }
      challengeCode: {},       // { cpId: codeString }
      projectSteps: {},        // { "projId_idx": true }
      projectLinks: {},        // { projId: userRepoUrl }
      interviewMastered: {},   // { iqId: true }
      interviewRevised: {},    // { iqId: true }
      quizHistory: [],         // [{ quizId, title, type, score, total, pct, timeTakenSec, date }]
      mockHistory: [],         // [{ category, difficulty, answered, total, durationSec, date }]
      resumeChecks: {},        // { rcId: true }
      jobApplications: [],     // [{ id, company, role, appliedDate, status, notes }]
      dismissedWidgets: {},    // { widgetId: true }
      selectedLessonId: null,
      selectedChallengeId: "cp_cosine",
      selectedProjectId: "proj_churn_api",
      profile: {
        name: "AI/ML Learner",
        email: "",
        targetRole: "AI/ML Engineer",
        githubUrl: "",
        dailyGoalHrs: 2.0,
        defaultFocusMins: 25,
        streakReminder: true,
        weeklyDigest: true
      }
    };
  }

  loadState() {
    const defaults = this.getDefaultState();
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaults,
          ...parsed,
          profile: { ...defaults.profile, ...(parsed.profile || {}) }
        };
      }
    } catch (e) {
      console.warn("Failed to read localStorage:", e);
    }
    return defaults;
  }

  saveState() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  }

  toggleTask(taskId) {
    if (this.state.completedTasks[taskId]) {
      delete this.state.completedTasks[taskId];
    } else {
      this.state.completedTasks[taskId] = true;
    }
    this.saveState();
  }

  isTaskCompleted(taskId) {
    return !!this.state.completedTasks[taskId];
  }

  addLoggedSeconds(seconds) {
    this.state.loggedTime += seconds;
    const todayKey = new Date().toISOString().split("T")[0];
    this.state.dailyLogs[todayKey] = (this.state.dailyLogs[todayKey] || 0) + seconds;
    this.saveState();
  }

  getTodayLoggedHours() {
    const todayKey = new Date().toISOString().split("T")[0];
    const sec = this.state.dailyLogs[todayKey] || 0;
    return (sec / 3600).toFixed(1);
  }

  toggleBookmark(key, payload) {
    if (this.state.bookmarks[key]) {
      delete this.state.bookmarks[key];
      this.saveState();
      return false;
    }
    this.state.bookmarks[key] = {
      id: key,
      ...payload,
      createdAt: new Date().toISOString().split("T")[0]
    };
    this.saveState();
    return true;
  }

  isBookmarked(key) {
    return !!this.state.bookmarks[key];
  }

  saveNote(noteObj) {
    this.state.notes[noteObj.id] = {
      ...noteObj,
      updatedAt: new Date().toISOString().split("T")[0]
    };
    this.saveState();
  }

  deleteNote(noteId) {
    delete this.state.notes[noteId];
    this.saveState();
  }

  resetAll() {
    const theme = this.state.theme;
    this.state = this.getDefaultState();
    this.state.theme = theme;
    this.saveState();
  }
}

const appState = new AppState();

// ==========================================================================
// 2. FOCUS TIMER ENGINE (Preserves +25m/+50m/+90m, Start, Pause, Log, Reset)
// ==========================================================================
class FocusTimer {
  constructor(state, onTick, onStatusChange) {
    this.state = state;
    this.onTick = onTick;
    this.onStatusChange = onStatusChange;
    this.seconds = Number(state.state.timerSeconds) || 0;
    this.timerId = null;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.onStatusChange("FOCUSING");
    this.timerId = setInterval(() => {
      this.seconds++;
      this.state.state.timerSeconds = this.seconds;
      this.state.saveState();
      this.onTick(this.formatTime(this.seconds));
    }, 1000);
  }

  pause() {
    if (!this.isRunning) return;
    this.isRunning = false;
    clearInterval(this.timerId);
    this.timerId = null;
    this.state.state.timerSeconds = this.seconds;
    this.state.saveState();
    this.onStatusChange("PAUSED");
  }

  toggle() {
    if (this.isRunning) {
      this.pause();
    } else {
      this.start();
    }
  }

  reset() {
    this.pause();
    this.seconds = 0;
    this.state.state.timerSeconds = 0;
    this.state.saveState();
    this.onTick(this.formatTime(0));
    this.onStatusChange("STOPPED");
  }

  logTime() {
    if (this.seconds <= 0) return 0;
    const logged = this.seconds;
    this.state.addLoggedSeconds(logged);
    this.reset();
    return logged;
  }

  addMinutes(mins) {
    this.seconds += mins * 60;
    this.state.state.timerSeconds = this.seconds;
    this.state.saveState();
    this.onTick(this.formatTime(this.seconds));
  }

  formatTime(totalSec) {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
}

// ==========================================================================
// 3. UTILITIES
// ==========================================================================
function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name) {
  const parts = String(name || "ML").trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return String(name || "ML").slice(0, 2).toUpperCase();
}

function getGreetingPrefix() {
  const hr = new Date().getHours();
  if (hr < 12) return "Good morning";
  if (hr < 17) return "Good afternoon";
  return "Good evening";
}

function getYouTubeEmbedInfo(rawUrl) {
  if (!rawUrl) return null;
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    if (host !== "youtube.com" && host !== "m.youtube.com" && host !== "youtu.be" && host !== "youtube-nocookie.com") {
      return null;
    }

    if (host === "youtu.be") {
      const id = u.pathname.replace(/^\//, "").split("/")[0];
      if (!id) return null;
      return {
        kind: "video",
        id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`
      };
    }

    if (u.pathname === "/watch") {
      const id = u.searchParams.get("v");
      if (!id) return null;
      const list = u.searchParams.get("list");
      const qs = list ? `autoplay=1&rel=0&list=${encodeURIComponent(list)}` : "autoplay=1&rel=0";
      return {
        kind: "video",
        id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${qs}`
      };
    }

    if (u.pathname === "/playlist") {
      const list = u.searchParams.get("list");
      if (!list) return null;
      return {
        kind: "playlist",
        id: list,
        embedUrl: `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(list)}&autoplay=1`
      };
    }

    const pathMatch = u.pathname.match(/^\/(shorts|live|embed)\/([^/?]+)/);
    if (pathMatch) {
      const id = pathMatch[2];
      return {
        kind: "video",
        id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`
      };
    }

    return null;
  } catch {
    return null;
  }
}

// ==========================================================================
// 4. UI CONTROLLER & 11-PAGE ROUTER
// ==========================================================================
const ROUTES = [
  "overview",
  "roadmap",
  "my-learning",
  "projects",
  "interview-prep",
  "mock-interviews",
  "assessments",
  "career",
  "analytics",
  "bookmarks",
  "settings"
];

class UIController {
  constructor() {
    this.currentRoute = "overview";
    this.mockSession = null;
    this.mockTimerId = null;
    this.activeQuizId = ASSESSMENTS_BANK[0].id;
    this.quizSession = null;
    this.quizTimerId = null;
    this.interviewDomain = "All";
    this.projectCategory = "All";
    this.analyticsRange = "20w";
    this.bookmarkTab = "all";
    this.selectedNoteId = null;

    this.timer = new FocusTimer(
      appState,
      (formatted) => this.updateTimerDisplay(formatted),
      (status) => this.updateTimerStatus(status)
    );

    this.initDOM();
    this.applyTheme(appState.state.theme);
    this.applySidebarCollapsed(appState.state.sidebarCollapsed);
    this.bindGlobalEvents();
    this.syncHeaderProfile();
    this.updateTimerDisplay(this.timer.formatTime(this.timer.seconds));
    this.updateTimerStatus(this.timer.seconds > 0 ? "PAUSED" : "STOPPED");
    this.handleHashChange();
  }

  initDOM() {
    this.sidebar = document.getElementById("app-sidebar");
    this.mobileBackdrop = document.getElementById("mobile-backdrop");
    this.collapseSidebarBtn = document.getElementById("collapse-sidebar-btn");
    this.openMobileBtn = document.getElementById("open-mobile-sidebar");
    this.closeMobileBtn = document.getElementById("close-mobile-sidebar");

    this.viewRoot = document.getElementById("view-root");
    this.globalSearch = document.getElementById("global-search");

    // Topbar status & controls
    this.headerStatusBadge = document.getElementById("headerStatusBadge");
    this.statusText = document.getElementById("statusText");
    this.headerStreakText = document.getElementById("headerStreakText");
    this.currentDateStr = document.getElementById("currentDateStr");
    this.themeToggleBtn = document.getElementById("theme-toggle-btn");
    this.themeIcon = document.getElementById("theme-icon");
    this.notifBtn = document.getElementById("notifications-btn");
    this.notifPopover = document.getElementById("notifications-popover");
    this.notifList = document.getElementById("notifications-list");
    this.closeNotifBtn = document.getElementById("close-notif-btn");
    this.headerAvatarInitials = document.getElementById("headerAvatarInitials");
    this.headerUserName = document.getElementById("headerUserName");

    // Sidebar Timer
    this.sidebarTimerCard = document.getElementById("sidebarTimerCard");
    this.timerDisplay = document.getElementById("timerDisplay");
    this.timerModeBadge = document.getElementById("timerModeBadge");
    this.btnStartTimer = document.getElementById("btnStartTimer");
    this.startTimerIcon = document.getElementById("startTimerIcon");
    this.startTimerLabel = document.getElementById("startTimerLabel");
    this.btnLogTimer = document.getElementById("btnLogTimer");
    this.btnResetTimer = document.getElementById("btnResetTimer");
    this.todayLoggedHrs = document.getElementById("todayLoggedHrs");

    // Command palette, Video Modal & Toasts
    this.cmdModal = document.getElementById("cmd-modal");
    this.cmdInput = document.getElementById("cmd-input");
    this.cmdResults = document.getElementById("cmd-results");
    this.cmdTrigger = document.getElementById("cmd-palette-trigger");
    this.cmdClose = document.getElementById("cmd-close-btn");

    this.videoModal = document.getElementById("video-modal");
    this.videoModalIframe = document.getElementById("videoModalIframe");
    this.videoModalTitle = document.getElementById("videoModalTitle");
    this.videoModalContext = document.getElementById("videoModalContext");
    this.videoModalExternalLink = document.getElementById("videoModalExternalLink");
    this.videoModalCloseBtn = document.getElementById("videoModalCloseBtn");
    this.videoModalCompleteBtn = document.getElementById("videoModalCompleteBtn");
    this.videoModalCompleteLabel = document.getElementById("videoModalCompleteLabel");
    this.videoModalQueue = document.getElementById("videoModalQueue");
    this.activeVideoDayId = null;

    this.toastContainer = document.getElementById("toastContainer");

    const now = new Date();
    this.currentDateStr.textContent = now.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  bindGlobalEvents() {
    window.addEventListener("hashchange", () => this.handleHashChange());

    // Sidebar collapse & mobile drawer
    this.collapseSidebarBtn?.addEventListener("click", () => {
      const next = !appState.state.sidebarCollapsed;
      appState.state.sidebarCollapsed = next;
      appState.saveState();
      this.applySidebarCollapsed(next);
    });

    this.openMobileBtn?.addEventListener("click", () => this.toggleMobileDrawer(true));
    this.closeMobileBtn?.addEventListener("click", () => this.toggleMobileDrawer(false));
    this.mobileBackdrop?.addEventListener("click", () => this.toggleMobileDrawer(false));

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => this.toggleMobileDrawer(false));
    });

    // Theme switcher
    this.themeToggleBtn?.addEventListener("click", () => {
      const nextTheme = appState.state.theme === "dark" ? "light" : "dark";
      appState.state.theme = nextTheme;
      appState.saveState();
      this.applyTheme(nextTheme);
      this.showToast(`Switched to ${nextTheme} theme`);
    });

    // Notifications popover
    this.notifBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.renderNotifications();
      this.notifPopover.hidden = !this.notifPopover.hidden;
    });
    this.closeNotifBtn?.addEventListener("click", () => {
      this.notifPopover.hidden = true;
    });
    document.addEventListener("click", (e) => {
      if (this.notifPopover && !this.notifPopover.hidden && !this.notifPopover.contains(e.target) && e.target !== this.notifBtn) {
        this.notifPopover.hidden = true;
      }
    });

    // Global Search -> filters roadmap and jumps to roadmap on Enter
    this.globalSearch?.addEventListener("input", (e) => {
      appState.state.searchQuery = e.target.value.trim().toLowerCase();
      if (this.currentRoute === "roadmap") {
        this.renderRoadmapListOnly();
      }
    });
    this.globalSearch?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        appState.state.searchQuery = e.target.value.trim().toLowerCase();
        if (this.currentRoute !== "roadmap") {
          window.location.hash = "#roadmap";
        } else {
          this.renderRoadmapListOnly();
        }
      }
    });

    // Timer controls
    this.btnStartTimer?.addEventListener("click", () => this.timer.toggle());
    this.btnResetTimer?.addEventListener("click", () => this.timer.reset());
    this.btnLogTimer?.addEventListener("click", () => {
      const loggedSec = this.timer.logTime();
      if (loggedSec > 0) {
        const mins = Math.round(loggedSec / 60);
        this.showToast(`Logged ${mins} minute${mins === 1 ? "" : "s"} of deep work!`);
        this.refreshGlobalMetrics();
        this.renderCurrentRoute();
      } else {
        this.showToast("No active timer duration to log.");
      }
    });

    document.querySelectorAll(".chip-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = parseInt(btn.dataset.mins, 10);
        this.timer.addMinutes(mins);
        this.showToast(`Added +${mins}m to focus timer.`);
      });
    });

    document.getElementById("btnQuickFocus")?.addEventListener("click", () => {
      this.timer.start();
      this.showToast("Focus timer started.");
    });

    // Command Palette & Video Theater Modal
    this.cmdTrigger?.addEventListener("click", () => this.openCmdModal());
    this.cmdClose?.addEventListener("click", () => this.closeCmdModal());
    this.cmdModal?.addEventListener("click", (e) => {
      if (e.target === this.cmdModal) this.closeCmdModal();
    });
    this.cmdInput?.addEventListener("input", () => this.renderCmdResults());

    this.videoModalCloseBtn?.addEventListener("click", () => this.closeVideoModal());
    this.videoModal?.addEventListener("click", (e) => {
      if (e.target === this.videoModal) this.closeVideoModal();
    });
    this.videoModalCompleteBtn?.addEventListener("click", () => {
      if (!this.activeVideoDayId) return;
      appState.toggleTask(this.activeVideoDayId);
      const done = appState.isTaskCompleted(this.activeVideoDayId);
      if (this.videoModalCompleteLabel) {
        this.videoModalCompleteLabel.textContent = done ? "Completed ✓" : "Mark done";
      }
      this.refreshGlobalMetrics();
      this.renderCurrentRoute();
      if (done) this.showToast("Task completed! Keep pushing!");
    });

    this.viewRoot?.addEventListener("click", (e) => {
      const btn = e.target.closest?.(".js-video-trigger");
      if (!btn) return;
      e.preventDefault();
      this.openVideoModal({
        url: btn.dataset.videoUrl,
        title: btn.dataset.videoTitle,
        dayId: btn.dataset.dayId || null
      });
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        this.openCmdModal();
      }
      if (e.key === "Escape") {
        this.closeCmdModal();
        this.closeVideoModal();
        if (this.notifPopover) this.notifPopover.hidden = true;
      }
    });
  }

  applyTheme(theme) {
    const isDark = theme !== "light";
    document.documentElement.classList.toggle("dark", isDark);
    if (this.themeIcon) {
      this.themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
    }
  }

  applySidebarCollapsed(collapsed) {
    if (!this.sidebar) return;
    this.sidebar.classList.toggle("collapsed", !!collapsed);
  }

  toggleMobileDrawer(open) {
    if (!this.sidebar || !this.mobileBackdrop) return;
    this.sidebar.classList.toggle("mobile-open", open);
    this.mobileBackdrop.hidden = !open;
  }

  syncHeaderProfile() {
    const name = appState.state.profile?.name || "AI/ML Learner";
    if (this.headerAvatarInitials) this.headerAvatarInitials.textContent = getInitials(name);
    if (this.headerUserName) this.headerUserName.textContent = name;
  }

  updateTimerDisplay(timeStr) {
    if (this.timerDisplay) this.timerDisplay.textContent = timeStr;
  }

  updateTimerStatus(statusStr) {
    if (this.timerModeBadge) {
      this.timerModeBadge.textContent = statusStr;
      this.timerModeBadge.classList.toggle("focusing", statusStr === "FOCUSING");
    }
    if (this.sidebarTimerCard) {
      this.sidebarTimerCard.classList.toggle("is-focusing", statusStr === "FOCUSING");
    }
    if (statusStr === "FOCUSING") {
      if (this.startTimerLabel) this.startTimerLabel.textContent = "PAUSE";
      if (this.startTimerIcon) this.startTimerIcon.textContent = "pause";
      if (this.headerStatusBadge) this.headerStatusBadge.classList.add("focusing");
      if (this.statusText) this.statusText.textContent = "FOCUSING";
    } else {
      if (this.startTimerLabel) this.startTimerLabel.textContent = statusStr === "PAUSED" ? "RESUME" : "START";
      if (this.startTimerIcon) this.startTimerIcon.textContent = "play_arrow";
      if (this.headerStatusBadge) this.headerStatusBadge.classList.remove("focusing");
      if (this.statusText) this.statusText.textContent = statusStr === "PAUSED" ? "PAUSED" : "READY";
    }
  }

  handleHashChange() {
    const raw = (window.location.hash || "#overview").replace(/^#/, "");
    let route = raw.split("/")[0];

    if (raw.startsWith("lesson-")) {
      const targetId = raw.replace("lesson-", "");
      if (this.findDayById(targetId)) {
        appState.state.selectedLessonId = targetId;
        appState.saveState();
      }
      route = "my-learning";
    }

    if (!ROUTES.includes(route)) route = "overview";
    this.currentRoute = route;

    document.querySelectorAll(".nav-link").forEach((el) => {
      const isMatch = el.dataset.route === route;
      el.classList.toggle("active", isMatch);
      if (isMatch) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });

    this.refreshGlobalMetrics();
    this.renderCurrentRoute();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  navigate(route) {
    window.location.hash = `#${route}`;
  }

  // ==========================================================================
  // METRICS & HELPERS (100% Computed from SYLLABUS_DATA + appState)
  // ==========================================================================
  getAllDaysFlat() {
    const list = [];
    SYLLABUS_DATA.forEach((week) => {
      week.days.forEach((day, idx) => {
        list.push({ week, day, dayIndexInWeek: idx + 1, globalIndex: list.length + 1 });
      });
    });
    return list;
  }

  findDayById(dayId) {
    for (const week of SYLLABUS_DATA) {
      for (let i = 0; i < week.days.length; i++) {
        if (week.days[i].id === dayId) {
          return { week, day: week.days[i], indexInWeek: i + 1 };
        }
      }
    }
    return null;
  }

  calculateMetrics() {
    let totalTasks = 0;
    let completedCount = 0;
    let completedTaskHours = 0;
    let completedWeeksCount = 0;
    let nextModule = null;
    let lastCompletedModule = null;
    let currentWeek = SYLLABUS_DATA[SYLLABUS_DATA.length - 1];
    let foundCurrentWeek = false;

    const phaseStats = {
      1: { total: 0, done: 0, name: "Python + Mathematics", weeksLabel: "Weeks 1–4" },
      2: { total: 0, done: 0, name: "Core ML + NLP", weeksLabel: "Weeks 5–8" },
      3: { total: 0, done: 0, name: "Deep Learning", weeksLabel: "Weeks 9–12" },
      4: { total: 0, done: 0, name: "MLOps + Jobs", weeksLabel: "Weeks 13–20" }
    };

    let globalDayNum = 0;
    SYLLABUS_DATA.forEach((week) => {
      let weekDoneCount = 0;
      week.days.forEach((day) => {
        globalDayNum++;
        totalTasks++;
        phaseStats[week.phase].total++;
        if (appState.isTaskCompleted(day.id)) {
          completedCount++;
          completedTaskHours += day.hours;
          weekDoneCount++;
          phaseStats[week.phase].done++;
          lastCompletedModule = { week, day, globalDayNum };
        } else if (!nextModule) {
          nextModule = { week, day, globalDayNum };
        }
      });

      if (weekDoneCount === week.days.length) {
        completedWeeksCount++;
      } else if (!foundCurrentWeek) {
        currentWeek = week;
        foundCurrentWeek = true;
      }
    });

    if (!nextModule) {
      const lastWeek = SYLLABUS_DATA[SYLLABUS_DATA.length - 1];
      nextModule = { week: lastWeek, day: lastWeek.days[lastWeek.days.length - 1], globalDayNum: totalTasks };
    }

    const timerHours = appState.state.loggedTime / 3600;
    const aggregateTotalHours = completedTaskHours + timerHours;
    const overallPct = Math.round((completedCount / totalTasks) * 100) || 0;

    // Streak calculation: preserve existing formula and combine with dailyLogs streak
    const fallbackStreak = completedCount > 0 ? Math.min(completedCount, Math.ceil(completedCount / 2)) : 0;
    let logStreak = 0;
    const today = new Date();
    for (let i = 0; i < 140; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().split("T")[0];
      if ((appState.state.dailyLogs[key] || 0) > 0) logStreak++;
      else if (i > 0) break;
    }
    const streak = Math.max(fallbackStreak, logStreak);

    const completedProjectsCount = PROJECT_LABS.filter((p) =>
      p.steps.every((_, idx) => appState.state.projectSteps[`${p.id}_${idx}`])
    ).length;

    const iqMastered = Object.keys(appState.state.interviewMastered || {}).length;
    const iqPct = Math.round((iqMastered / INTERVIEW_BANK.length) * 100);
    const quizAvg = appState.state.quizHistory.length
      ? Math.round(appState.state.quizHistory.reduce((acc, q) => acc + q.pct, 0) / appState.state.quizHistory.length)
      : 0;
    const interviewReadiness = Math.min(100, Math.round(overallPct * 0.5 + iqPct * 0.3 + quizAvg * 0.2));

    let levelLabel = "Lv.1 · Foundations";
    if (overallPct >= 75) levelLabel = "Lv.4 · MLOps Builder";
    else if (overallPct >= 45) levelLabel = "Lv.3 · Deep Learning";
    else if (overallPct >= 20) levelLabel = "Lv.2 · Core ML";

    return {
      totalTasks,
      completedCount,
      completedWeeksCount,
      aggregateTotalHours,
      timerHours,
      overallPct,
      streak,
      phaseStats,
      currentWeek,
      nextModule,
      lastCompletedModule,
      completedProjectsCount,
      interviewReadiness,
      iqMastered,
      quizAvg,
      levelLabel
    };
  }

  refreshGlobalMetrics() {
    const m = this.calculateMetrics();
    if (this.headerStreakText) this.headerStreakText.textContent = `${m.streak} Day Streak`;
    if (this.todayLoggedHrs) this.todayLoggedHrs.textContent = appState.getTodayLoggedHours();
    return m;
  }

  renderNotifications() {
    const m = this.calculateMetrics();
    const todayHrs = parseFloat(appState.getTodayLoggedHours());
    const goal = Number(appState.state.profile?.dailyGoalHrs) || 2.0;
    const items = [
      {
        icon: "play_circle",
        color: "text-blue",
        text: `Next module: ${m.nextModule.day.title} (Week ${m.nextModule.week.weekNum})`
      },
      {
        icon: "timer",
        color: todayHrs >= goal ? "text-success" : "text-warning",
        text: `Today's logged focus: ${todayHrs.toFixed(1)}h / ${goal.toFixed(1)}h daily goal`
      },
      {
        icon: "fact_check",
        color: "text-cyan",
        text: `${m.completedCount} of ${m.totalTasks} roadmap modules completed (${m.overallPct}%)`
      }
    ];
    this.notifList.innerHTML = items.map((it) => `
      <div class="vp-subcard" style="padding: 8px 10px; display: flex; align-items: flex-start; gap: 8px;">
        <span class="material-symbols-outlined icon-sm ${it.color}">${it.icon}</span>
        <span class="t-body-sm">${escapeHTML(it.text)}</span>
      </div>
    `).join("");
  }

  // ==========================================================================
  // COMMAND PALETTE (⌘K)
  // ==========================================================================
  openCmdModal() {
    if (!this.cmdModal) return;
    this.cmdModal.hidden = false;
    this.cmdInput.value = "";
    this.renderCmdResults();
    setTimeout(() => this.cmdInput.focus(), 10);
  }

  closeCmdModal() {
    if (this.cmdModal) this.cmdModal.hidden = true;
  }

  openVideoModal({ url, title, dayId = null }) {
    const info = getYouTubeEmbedInfo(url);
    if (!info || !this.videoModal || !this.videoModalIframe) {
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    this.activeVideoDayId = dayId;
    if (this.videoModalTitle) this.videoModalTitle.textContent = title || "Video Lesson";
    if (this.videoModalExternalLink) this.videoModalExternalLink.href = url;
    this.videoModalIframe.src = info.embedUrl;

    const found = dayId ? this.findDayById(dayId) : null;
    if (this.videoModalContext) {
      this.videoModalContext.textContent = found
        ? `Week ${found.week.weekNum} · ${found.day.dayCode} · ${found.day.title}`
        : "In-App Video Player";
    }

    if (this.videoModalCompleteBtn) {
      if (dayId) {
        this.videoModalCompleteBtn.hidden = false;
        const done = appState.isTaskCompleted(dayId);
        if (this.videoModalCompleteLabel) {
          this.videoModalCompleteLabel.textContent = done ? "Completed ✓" : "Mark done";
        }
      } else {
        this.videoModalCompleteBtn.hidden = true;
      }
    }

    if (this.videoModalQueue) {
      const siblingVideos = found
        ? (found.day.resources || []).filter((r) => getYouTubeEmbedInfo(r.url))
        : [];
      if (siblingVideos.length > 1) {
        this.videoModalQueue.hidden = false;
        this.videoModalQueue.innerHTML = `
          <span class="t-label-sm text-muted">Module videos:</span>
          ${siblingVideos.map((v) => {
            const isActive = v.url === url;
            return `
              <button type="button" class="vp-btn vp-btn-sm ${isActive ? "vp-btn-primary" : "vp-btn-secondary"} video-queue-btn" data-url="${escapeHTML(v.url)}" data-title="${escapeHTML(v.label)}">
                <span class="material-symbols-outlined icon-sm">play_circle</span>
                <span>${escapeHTML(v.label)}</span>
              </button>
            `;
          }).join("")}
        `;
        this.videoModalQueue.querySelectorAll(".video-queue-btn").forEach((qBtn) => {
          qBtn.addEventListener("click", () => {
            this.openVideoModal({ url: qBtn.dataset.url, title: qBtn.dataset.title, dayId });
          });
        });
      } else {
        this.videoModalQueue.hidden = true;
        this.videoModalQueue.innerHTML = "";
      }
    }

    this.videoModal.hidden = false;
  }

  closeVideoModal() {
    if (!this.videoModal || this.videoModal.hidden) return;
    this.videoModal.hidden = true;
    this.activeVideoDayId = null;
    if (this.videoModalIframe) {
      this.videoModalIframe.src = "about:blank";
    }
  }

  renderCmdResults() {
    const q = (this.cmdInput?.value || "").trim().toLowerCase();
    const navShortcuts = [
      { label: "Overview Dashboard", meta: "Route", route: "overview", icon: "space_dashboard" },
      { label: "20-Week Learning Roadmap", meta: "Route", route: "roadmap", icon: "route" },
      { label: "Interactive Lesson View", meta: "Route", route: "my-learning", icon: "menu_book" },
      { label: "AI/ML Project Lab", meta: "Projects", route: "projects", icon: "deployed_code" },
      { label: "Interview Preparation Center", meta: "Prep", route: "interview-prep", icon: "psychology" },
      { label: "Mock Interview Session", meta: "Practice", route: "mock-interviews", icon: "record_voice_over" },
      { label: "Assessments & Quiz Center", meta: "Quizzes", route: "assessments", icon: "fact_check" },
      { label: "Career Prep & Job Tracker", meta: "Career", route: "career", icon: "work" },
      { label: "Analytics & Progress", meta: "Metrics", route: "analytics", icon: "monitoring" },
      { label: "Bookmarks & Notes", meta: "Saved", route: "bookmarks", icon: "bookmarks" },
      { label: "Settings & Profile", meta: "Config", route: "settings", icon: "settings" }
    ];

    const matchingRoutes = navShortcuts.filter((s) => !q || s.label.toLowerCase().includes(q) || s.meta.toLowerCase().includes(q));
    const matchingDays = q
      ? this.getAllDaysFlat()
          .filter((item) => item.day.title.toLowerCase().includes(q) || item.day.tags.some((t) => t.toLowerCase().includes(q)))
          .slice(0, 6)
      : [];

    let html = matchingRoutes.slice(0, 6).map((s) => `
      <button type="button" class="cmd-item" data-cmd-route="${s.route}" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:6px;text-align:left;width:100%;">
        <span style="display:flex;align-items:center;gap:8px;">
          <span class="material-symbols-outlined icon-sm text-blue">${s.icon}</span>
          <span class="t-body-sm">${escapeHTML(s.label)}</span>
        </span>
        <span class="t-mono-sm text-muted">${s.meta}</span>
      </button>
    `).join("");

    if (matchingDays.length) {
      html += `<div class="nav-divider"></div>` + matchingDays.map((item) => `
        <button type="button" class="cmd-item" data-cmd-lesson="${item.day.id}" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:6px;text-align:left;width:100%;">
          <span style="display:flex;align-items:center;gap:8px;">
            <span class="material-symbols-outlined icon-sm text-cyan">menu_book</span>
            <span class="t-body-sm">W${item.week.weekNum}: ${escapeHTML(item.day.title)}</span>
          </span>
          <span class="t-mono-sm text-muted">${escapeHTML(item.day.dayCode)}</span>
        </button>
      `).join("");
    }

    if (!html) {
      html = `<div class="t-body-sm text-muted" style="padding:16px;text-align:center;">No matching shortcuts or modules found.</div>`;
    }

    this.cmdResults.innerHTML = html;
    this.cmdResults.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("mouseenter", () => { btn.style.background = "var(--bg-card)"; });
      btn.addEventListener("mouseleave", () => { btn.style.background = "transparent"; });
      btn.addEventListener("click", () => {
        if (btn.dataset.cmdRoute) {
          this.navigate(btn.dataset.cmdRoute);
        } else if (btn.dataset.cmdLesson) {
          appState.state.selectedLessonId = btn.dataset.cmdLesson;
          appState.saveState();
          this.navigate("my-learning");
        }
        this.closeCmdModal();
      });
    });
  }

  renderCurrentRoute() {
    switch (this.currentRoute) {
      case "overview": this.renderOverview(); break;
      case "roadmap": this.renderRoadmap(); break;
      case "my-learning": this.renderLessonView(); break;
      case "projects": this.renderProjects(); break;
      case "interview-prep": this.renderInterviewPrep(); break;
      case "mock-interviews": this.renderMockInterviews(); break;
      case "assessments": this.renderAssessments(); break;
      case "career": this.renderCareer(); break;
      case "analytics": this.renderAnalytics(); break;
      case "bookmarks": this.renderBookmarks(); break;
      case "settings": this.renderSettings(); break;
      default: this.renderOverview();
    }
  }

  // ==========================================================================
  // VIEW 1: OVERVIEW DASHBOARD (Stitch: overview_dashboard)
  // ==========================================================================
  renderOverview() {
    const m = this.calculateMetrics();
    const profile = appState.state.profile;
    const todayHrs = appState.getTodayLoggedHours();
    const goalHrs = Number(profile.dailyGoalHrs || 2.0).toFixed(1);
    const quote = MOTIVATIONAL_QUOTES[m.completedCount % MOTIVATIONAL_QUOTES.length];

    const cw = m.currentWeek;
    const cwDone = cw.days.filter((d) => appState.isTaskCompleted(d.id)).length;
    const cwPct = Math.round((cwDone / cw.days.length) * 100);
    const cwPlannedHrs = cw.days.reduce((sum, d) => sum + d.hours, 0);
    const cwCompletedHrs = cw.days.filter((d) => appState.isTaskCompleted(d.id)).reduce((sum, d) => sum + d.hours, 0);

    const nm = m.nextModule;
    const nextPhase = m.phaseStats[nm.week.phase];
    const nextPhasePct = Math.round((nextPhase.done / nextPhase.total) * 100) || 0;

    // Heatmap (20 weeks x 6 modules = 120 real roadmap modules)
    const activeWeekCount = SYLLABUS_DATA.filter((w) => w.days.some((d) => appState.isTaskCompleted(d.id))).length;

    // Active project for widget
    const activeProject = PROJECT_LABS.find((p) => p.id === appState.state.selectedProjectId) || PROJECT_LABS[1];
    const projDoneSteps = activeProject.steps.filter((_, i) => appState.state.projectSteps[`${activeProject.id}_${i}`]).length;

    this.viewRoot.innerHTML = `
      <!-- Welcome Banner -->
      <section class="vp-card" aria-label="Welcome summary">
        <div class="flex-row-between">
          <div class="flex-col-gap-sm">
            <div class="flex-wrap-gap-sm">
              <span class="vp-badge badge-cyan">Phase ${cw.phase} · Week ${cw.weekNum}</span>
              <span class="t-body-sm text-muted">Today's focus: <strong class="tabular-nums" style="color:var(--text-main);">${todayHrs}h / ${goalHrs}h</strong></span>
              <span class="vp-badge badge-neutral">${escapeHTML(m.levelLabel)}</span>
            </div>
            <h1 class="t-headline-lg">${getGreetingPrefix()}, ${escapeHTML(profile.name)}</h1>
            <p class="t-body-md text-muted" style="max-width: 66ch;">
              ${m.completedCount === 0
                ? "Your 20-week AI/ML engineering roadmap is ready. Start Day 1 or launch the focus timer in the sidebar to log your first deep-work block."
                : `You have completed ${m.completedCount} of ${m.totalTasks} daily modules (${m.overallPct}%). Next up: Week ${nm.week.weekNum} — ${escapeHTML(nm.day.title)}.`}
            </p>
          </div>
          <div class="flex-wrap-gap-sm">
            <button type="button" class="vp-btn vp-btn-secondary" id="ovViewRoadmapBtn">View roadmap</button>
            <button type="button" class="vp-btn vp-btn-primary" id="ovContinueBtn">
              <span class="material-symbols-outlined icon-sm">play_arrow</span>
              <span>Continue learning</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 8 Compact Metric Cards -->
      <section class="grid-metrics-4" aria-label="Learning statistics">
        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Total progress</span>
            <span class="material-symbols-outlined icon-sm text-blue">donut_large</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.overallPct}%</div>
          <div class="vp-progress-track"><div class="vp-progress-fill" style="width:${m.overallPct}%;"></div></div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Completed modules</span>
            <span class="material-symbols-outlined icon-sm text-success">check_circle</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.completedCount} <span class="t-body-sm text-muted">/ ${m.totalTasks}</span></div>
          <div class="t-body-sm text-muted tabular-nums">${m.totalTasks - m.completedCount} remaining</div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Completed weeks</span>
            <span class="material-symbols-outlined icon-sm text-cyan">calendar_today</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.completedWeeksCount} <span class="t-body-sm text-muted">/ 20</span></div>
          <div class="t-body-sm text-muted">Week ${cw.weekNum} active</div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Learning hours</span>
            <span class="material-symbols-outlined icon-sm text-blue">schedule</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.aggregateTotalHours.toFixed(1)}h</div>
          <div class="t-body-sm text-success tabular-nums">${todayHrs}h logged today</div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Current streak</span>
            <span class="material-symbols-outlined icon-sm text-warning">local_fire_department</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.streak} days</div>
          <div class="t-body-sm text-muted">Consistent daily progress</div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Assessments taken</span>
            <span class="material-symbols-outlined icon-sm text-cyan">fact_check</span>
          </div>
          <div class="t-headline-md tabular-nums">${appState.state.quizHistory.length}</div>
          <div class="t-body-sm text-muted tabular-nums">${m.quizAvg}% avg accuracy</div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Projects completed</span>
            <span class="material-symbols-outlined icon-sm text-blue">deployed_code</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.completedProjectsCount} <span class="t-body-sm text-muted">/ ${PROJECT_LABS.length}</span></div>
          <div class="t-body-sm text-muted">Portfolio blueprints</div>
        </article>

        <article class="vp-card vp-card-compact">
          <div class="flex-row-between">
            <span class="t-label-md text-muted">Interview readiness</span>
            <span class="material-symbols-outlined icon-sm text-success">verified</span>
          </div>
          <div class="t-headline-md tabular-nums">${m.interviewReadiness}%</div>
          <div class="t-body-sm text-muted tabular-nums">${m.iqMastered}/${INTERVIEW_BANK.length} Q&amp;A mastered</div>
        </article>
      </section>

      <!-- Continue Learning + Weekly Learning Schedule -->
      <section class="grid-12">
        <article class="vp-card col-span-7" style="justify-content: space-between;">
          <div class="flex-col-gap-md">
            <div class="flex-row-between">
              <div class="flex-wrap-gap-sm">
                <span class="vp-badge badge-blue">Continue learning</span>
                <span class="t-mono-sm text-muted">Phase ${nm.week.phase}: ${escapeHTML(nm.week.phaseName)} · Week ${nm.week.weekNum}</span>
              </div>
              <span class="t-mono-sm text-cyan tabular-nums">${nextPhasePct}% phase complete</span>
            </div>

            <div class="flex-col-gap-sm">
              <h2 class="t-headline-md">${escapeHTML(nm.day.title)}</h2>
              <p class="t-body-md text-muted">${escapeHTML(nm.day.study)}</p>
            </div>

            <div class="grid-2 vp-subcard">
              <div class="flex-col-gap-sm" style="gap: 4px;">
                <span class="t-label-sm text-muted">Last completed</span>
                <span class="t-body-sm" style="display:flex;align-items:center;gap:6px;">
                  <span class="material-symbols-outlined icon-sm text-success">check_circle</span>
                  ${m.lastCompletedModule
                    ? `Day ${m.lastCompletedModule.globalDayNum} · ${escapeHTML(m.lastCompletedModule.day.title)}`
                    : "None yet — start Day 1"}
                </span>
              </div>
              <div class="flex-col-gap-sm" style="gap: 4px;">
                <span class="t-label-sm text-muted">Next recommended</span>
                <span class="t-body-sm" style="display:flex;align-items:center;gap:6px;">
                  <span class="material-symbols-outlined icon-sm text-blue">arrow_forward</span>
                  Day ${nm.globalDayNum} · ${escapeHTML(nm.day.dayCode)}
                </span>
              </div>
            </div>
          </div>

          <div class="flex-row-between" style="padding-top: 12px; border-top: 1px solid var(--border-hairline);">
            <div class="flex-wrap-gap-sm">
              <span class="t-mono-sm text-muted tabular-nums">${nm.day.hours}h est.</span>
              <span class="vp-badge badge-neutral">Week ${nm.week.weekNum}: ${escapeHTML(nm.week.title)}</span>
            </div>
            <button type="button" class="vp-btn vp-btn-primary" id="ovResumeLessonBtn" data-day-id="${nm.day.id}">
              <span class="material-symbols-outlined icon-sm">play_arrow</span>
              <span>Resume learning</span>
            </button>
          </div>
        </article>

        <article class="vp-card col-span-5">
          <div class="flex-row-between">
            <div>
              <h2 class="t-title-lg">Weekly learning schedule</h2>
              <p class="t-body-sm text-muted tabular-nums">${cwCompletedHrs.toFixed(1)}h / ${cwPlannedHrs.toFixed(1)}h · ${cwDone} of ${cw.days.length} modules</p>
            </div>
            <span class="t-mono-md text-blue tabular-nums">${cwPct}%</span>
          </div>
          <div class="vp-progress-track lg"><div class="vp-progress-fill cyan" style="width:${cwPct}%;"></div></div>
          <ul class="flex-col-gap-sm" style="list-style: none;">
            ${cw.days.map((day) => {
              const done = appState.isTaskCompleted(day.id);
              return `
                <li class="vp-subcard" style="padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                  <label style="display:flex;align-items:center;gap:8px;cursor:pointer;min-width:0;flex:1;">
                    <input type="checkbox" class="vp-checkbox ov-week-chk" data-day-id="${day.id}" ${done ? "checked" : ""}>
                    <span class="t-body-sm" style="${done ? "text-decoration:line-through;color:var(--text-muted);" : ""} overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(day.title)}</span>
                  </label>
                  <span class="t-mono-sm ${done ? "text-success" : "text-muted"}">${done ? "Done" : escapeHTML(day.dayCode.split(" ")[0])}</span>
                </li>
              `;
            }).join("")}
          </ul>
        </article>
      </section>

      <!-- 20-Week Activity Heatmap -->
      <section class="vp-card" aria-label="Learning activity heatmap">
        <div class="flex-row-between">
          <div>
            <h2 class="t-title-lg">Learning activity heatmap</h2>
            <p class="t-body-sm text-muted tabular-nums">${activeWeekCount} active weeks · ${m.aggregateTotalHours.toFixed(1)} study hours · ${m.completedCount} completed modules</p>
          </div>
          <div class="flex-wrap-gap-xs t-label-sm text-muted">
            <span>Pending</span>
            <span class="heatmap-cell" style="cursor:default;"></span>
            <span class="heatmap-cell lvl-2" style="cursor:default;"></span>
            <span class="heatmap-cell lvl-4" style="cursor:default;"></span>
            <span>Done</span>
          </div>
        </div>
        <div class="heatmap-scroll">
          <div class="heatmap-grid" id="ovHeatmapGrid">
            ${SYLLABUS_DATA.map((week) => week.days.map((day) => {
              const done = appState.isTaskCompleted(day.id);
              const isCur = week.weekNum === cw.weekNum;
              const cls = done ? "lvl-4" : (isCur ? "is-active-week" : "");
              return `<button type="button" class="heatmap-cell ${cls}" data-heat-day="${day.id}" data-heat-week="${week.weekNum}" title="W${week.weekNum} ${escapeHTML(day.dayCode)}: ${escapeHTML(day.title)} (${done ? "Completed" : "Pending"})"></button>`;
            }).join("")).join("")}
          </div>
        </div>
      </section>

      <!-- 4-Phase Breakdown + Bottom Widgets -->
      <section class="grid-3">
        ${!appState.state.dismissedWidgets["phase_progress"] ? `
        <article class="vp-card">
          <div class="flex-row-between">
            <h2 class="t-title-md">Phase progress</h2>
            <button type="button" class="vp-icon-btn vp-icon-btn-sm dismiss-widget" data-widget="phase_progress" aria-label="Dismiss widget"><span class="material-symbols-outlined icon-sm">close</span></button>
          </div>
          <div class="flex-col-gap-sm">
            ${[1, 2, 3, 4].map((p) => {
              const ps = m.phaseStats[p];
              const pct = Math.round((ps.done / ps.total) * 100) || 0;
              return `
                <div>
                  <div class="flex-row-between t-body-sm" style="margin-bottom:4px;">
                    <span>P${p}: ${escapeHTML(ps.name)}</span>
                    <span class="t-mono-sm text-cyan tabular-nums">${pct}%</span>
                  </div>
                  <div class="vp-progress-track"><div class="vp-progress-fill ${p === 3 ? "cyan" : p === 1 ? "success" : ""}" style="width:${pct}%;"></div></div>
                </div>
              `;
            }).join("")}
          </div>
          <a href="#roadmap" class="t-label-md text-blue" style="display:inline-flex;align-items:center;gap:4px;">Open 20-week roadmap <span class="material-symbols-outlined icon-sm">arrow_forward</span></a>
        </article>` : ""}

        ${!appState.state.dismissedWidgets["latest_project"] ? `
        <article class="vp-card">
          <div class="flex-row-between">
            <h2 class="t-title-md">Latest project activity</h2>
            <button type="button" class="vp-icon-btn vp-icon-btn-sm dismiss-widget" data-widget="latest_project" aria-label="Dismiss widget"><span class="material-symbols-outlined icon-sm">close</span></button>
          </div>
          <a href="#projects" class="vp-subcard vp-card-interactive" style="display:block;">
            <div class="flex-row-between" style="margin-bottom:6px;">
              <strong class="t-title-md">${escapeHTML(activeProject.title)}</strong>
              <span class="vp-badge badge-warning t-mono-sm">Step ${projDoneSteps}/${activeProject.steps.length}</span>
            </div>
            <p class="t-body-sm text-muted">${escapeHTML(activeProject.weekRef)} · ${escapeHTML(activeProject.estHours)} est.</p>
          </a>
          <div class="flex-wrap-gap-xs">
            ${activeProject.stack.map((s) => `<span class="mono-tag">${escapeHTML(s)}</span>`).join("")}
          </div>
        </article>` : ""}

        ${!appState.state.dismissedWidgets["quote_card"] ? `
        <article class="vp-card">
          <div class="flex-row-between">
            <h2 class="t-title-md">Milestones &amp; daily focus</h2>
            <button type="button" class="vp-icon-btn vp-icon-btn-sm dismiss-widget" data-widget="quote_card" aria-label="Dismiss widget"><span class="material-symbols-outlined icon-sm">close</span></button>
          </div>
          <div class="flex-wrap-gap-xs">
            <span class="vp-badge ${m.completedCount >= 1 ? "badge-soft-success" : "badge-neutral"}">First Module</span>
            <span class="vp-badge ${m.streak >= 7 ? "badge-soft-warning" : "badge-neutral"}">7-Day Streak</span>
            <span class="vp-badge ${m.phaseStats[1].done === m.phaseStats[1].total ? "badge-soft-success" : "badge-neutral"}">Phase 1 Clear</span>
          </div>
          <blockquote class="vp-subcard t-body-sm text-muted" style="border-left: 3px solid var(--electric-blue); font-style: italic;">
            "${escapeHTML(quote)}"
          </blockquote>
        </article>` : ""}
      </section>
    `;

    document.getElementById("ovViewRoadmapBtn")?.addEventListener("click", () => this.navigate("roadmap"));
    document.getElementById("ovContinueBtn")?.addEventListener("click", () => {
      appState.state.selectedLessonId = nm.day.id;
      appState.saveState();
      this.navigate("my-learning");
    });
    document.getElementById("ovResumeLessonBtn")?.addEventListener("click", (e) => {
      appState.state.selectedLessonId = e.currentTarget.dataset.dayId;
      appState.saveState();
      this.navigate("my-learning");
    });

    this.viewRoot.querySelectorAll(".ov-week-chk").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const dayId = e.target.dataset.dayId;
        appState.toggleTask(dayId);
        if (appState.isTaskCompleted(dayId)) this.showToast("Task completed! Keep pushing!");
        this.refreshGlobalMetrics();
        this.renderOverview();
      });
    });

    this.viewRoot.querySelectorAll("[data-heat-day]").forEach((cell) => {
      cell.addEventListener("click", () => {
        appState.state.selectedLessonId = cell.dataset.heatDay;
        appState.saveState();
        this.navigate("my-learning");
      });
    });

    this.viewRoot.querySelectorAll(".dismiss-widget").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.state.dismissedWidgets[btn.dataset.widget] = true;
        appState.saveState();
        this.renderOverview();
      });
    });
  }

  // ==========================================================================
  // VIEW 2: 20-WEEK LEARNING ROADMAP (Preserves 100% of Original Functionality)
  // ==========================================================================
  renderRoadmap() {
    const m = this.calculateMetrics();
    const activePhase = String(appState.state.activePhase || "all");
    const activeFilter = appState.state.activeFilter || "all";

    this.viewRoot.innerHTML = `
      <!-- Header -->
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">20-Week AI/ML Learning Roadmap</h1>
          <p class="t-body-md text-muted">${m.completedCount} of ${m.totalTasks} daily modules completed · ${m.overallPct}% overall progress</p>
        </div>
        <div class="flex-wrap-gap-sm">
          <button type="button" id="btnExpandAll" class="vp-btn vp-btn-secondary vp-btn-sm">
            <span class="material-symbols-outlined icon-sm">unfold_more</span> Expand All
          </button>
          <button type="button" id="btnCollapseAll" class="vp-btn vp-btn-secondary vp-btn-sm">
            <span class="material-symbols-outlined icon-sm">unfold_less</span> Collapse All
          </button>
          <button type="button" id="btnResetApp" class="vp-btn vp-btn-danger vp-btn-sm" title="Reset All Local Progress">
            <span class="material-symbols-outlined icon-sm">restart_alt</span> Reset Progress
          </button>
        </div>
      </section>

      <!-- 4 Clickable Phase Progress Cards -->
      <section class="grid-metrics-4" aria-label="Learning phases">
        ${[1, 2, 3, 4].map((p) => {
          const ps = m.phaseStats[p];
          const pct = Math.round((ps.done / ps.total) * 100) || 0;
          const isSelected = activePhase === String(p);
          const isDone = ps.done === ps.total;
          return `
            <button type="button" class="vp-card vp-card-compact vp-card-interactive roadmap-phase-card ${isSelected ? "vp-card-active" : ""}" data-phase="${p}" style="text-align:left;">
              <div class="flex-row-between">
                <span class="t-mono-sm ${isDone ? "text-success" : "text-blue"}">Phase ${p} · ${ps.weeksLabel}</span>
                <span class="material-symbols-outlined icon-sm ${isDone ? "text-success" : "text-muted"}">${isDone ? "check_circle" : "layers"}</span>
              </div>
              <div class="t-title-md">${escapeHTML(ps.name)}</div>
              <div class="flex-row-between t-body-sm text-muted tabular-nums">
                <span>${ps.done} / ${ps.total} modules</span>
                <span class="t-mono-sm ${isDone ? "text-success" : "text-blue"}">${pct}%</span>
              </div>
              <div class="vp-progress-track"><div class="vp-progress-fill ${isDone ? "success" : ""}" style="width:${pct}%;"></div></div>
            </button>
          `;
        }).join("")}
      </section>

      <!-- Search & Filters -->
      <section class="vp-card vp-card-compact" aria-label="Roadmap filters">
        <div class="flex-row-between">
          <div class="vp-tablist" role="tablist" aria-label="Module status filter">
            <button type="button" class="vp-tab filter-tab ${activeFilter === "all" ? "active" : ""}" data-filter="all">All Weeks</button>
            <button type="button" class="vp-tab filter-tab ${activeFilter === "this-week" ? "active" : ""}" data-filter="this-week">This Week</button>
            <button type="button" class="vp-tab filter-tab ${activeFilter === "pending" ? "active" : ""}" data-filter="pending">Pending</button>
            <button type="button" class="vp-tab filter-tab ${activeFilter === "done" ? "active" : ""}" data-filter="done">Done</button>
          </div>

          <div class="flex-wrap-gap-xs">
            <button type="button" class="vp-btn vp-btn-sm phase-chip ${activePhase === "all" ? "vp-btn-primary" : "vp-btn-secondary"}" data-phase="all">All Phases</button>
            <button type="button" class="vp-btn vp-btn-sm phase-chip ${activePhase === "1" ? "vp-btn-primary" : "vp-btn-secondary"}" data-phase="1">P1: Python &amp; Math</button>
            <button type="button" class="vp-btn vp-btn-sm phase-chip ${activePhase === "2" ? "vp-btn-primary" : "vp-btn-secondary"}" data-phase="2">P2: ML &amp; NLP</button>
            <button type="button" class="vp-btn vp-btn-sm phase-chip ${activePhase === "3" ? "vp-btn-primary" : "vp-btn-secondary"}" data-phase="3">P3: Deep Learning</button>
            <button type="button" class="vp-btn vp-btn-sm phase-chip ${activePhase === "4" ? "vp-btn-primary" : "vp-btn-secondary"}" data-phase="4">P4: MLOps &amp; Jobs</button>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:8px;position:relative;margin-top:4px;">
          <span class="material-symbols-outlined icon-sm text-muted" style="position:absolute;left:12px;pointer-events:none;">search</span>
          <input type="text" id="searchInput" class="vp-input" style="padding-left:36px;padding-right:36px;" value="${escapeHTML(appState.state.searchQuery)}" placeholder="Search topic, tag, or task (e.g. NumPy, PyTorch, RAG)...">
          <button type="button" id="btnClearSearch" class="vp-icon-btn vp-icon-btn-sm" style="position:absolute;right:6px;" title="Clear search" ${appState.state.searchQuery ? "" : "hidden"}>
            <span class="material-symbols-outlined icon-sm">close</span>
          </button>
        </div>
      </section>

      <!-- Weekly Accordions Container -->
      <section id="weeksContainer" class="flex-col-gap-md" aria-label="Weekly curriculum"></section>
    `;

    this.bindRoadmapEvents();
    this.renderRoadmapListOnly();
  }

  bindRoadmapEvents() {
    document.getElementById("btnExpandAll")?.addEventListener("click", () => {
      SYLLABUS_DATA.forEach((w) => { appState.state.openWeeks[w.weekNum] = true; });
      appState.saveState();
      this.renderRoadmapListOnly();
    });

    document.getElementById("btnCollapseAll")?.addEventListener("click", () => {
      appState.state.openWeeks = {};
      appState.saveState();
      this.renderRoadmapListOnly();
    });

    document.getElementById("btnResetApp")?.addEventListener("click", () => {
      if (confirm("Are you sure you want to reset all progress, streak, and logged hours?")) {
        appState.resetAll();
        this.timer.reset();
        this.refreshGlobalMetrics();
        this.renderRoadmap();
        this.showToast("All progress reset.");
      }
    });

    this.viewRoot.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        appState.state.activeFilter = tab.dataset.filter;
        appState.saveState();
        this.renderRoadmap();
      });
    });

    const selectPhase = (phaseVal) => {
      appState.state.activePhase = String(appState.state.activePhase) === String(phaseVal) && phaseVal !== "all" ? "all" : String(phaseVal);
      appState.saveState();
      this.renderRoadmap();
    };

    this.viewRoot.querySelectorAll(".phase-chip").forEach((chip) => {
      chip.addEventListener("click", () => selectPhase(chip.dataset.phase));
    });
    this.viewRoot.querySelectorAll(".roadmap-phase-card").forEach((card) => {
      card.addEventListener("click", () => selectPhase(card.dataset.phase));
    });

    const searchInput = document.getElementById("searchInput");
    const clearBtn = document.getElementById("btnClearSearch");
    searchInput?.addEventListener("input", (e) => {
      appState.state.searchQuery = e.target.value.trim().toLowerCase();
      if (this.globalSearch) this.globalSearch.value = e.target.value;
      if (clearBtn) clearBtn.hidden = !appState.state.searchQuery;
      this.renderRoadmapListOnly();
    });
    clearBtn?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (this.globalSearch) this.globalSearch.value = "";
      appState.state.searchQuery = "";
      clearBtn.hidden = true;
      this.renderRoadmapListOnly();
    });
  }

  renderRoadmapListOnly() {
    const container = document.getElementById("weeksContainer");
    if (!container) return;

    const filter = appState.state.activeFilter;
    const phaseFilter = String(appState.state.activePhase);
    const query = (appState.state.searchQuery || "").toLowerCase();
    const metrics = this.calculateMetrics();

    let renderedCount = 0;
    const htmlParts = [];

    SYLLABUS_DATA.forEach((week) => {
      if (phaseFilter !== "all" && week.phase !== parseInt(phaseFilter, 10)) return;

      const totalDays = week.days.length;
      const completedDays = week.days.filter((d) => appState.isTaskCompleted(d.id)).length;
      const weekPct = Math.round((completedDays / totalDays) * 100);
      const isWeekDone = completedDays === totalDays;
      const isCurrentWeek = week.weekNum === metrics.currentWeek.weekNum;

      if (filter === "done" && !isWeekDone) return;
      if (filter === "pending" && isWeekDone) return;
      if (filter === "this-week" && !isCurrentWeek && week.weekNum !== 1 && completedDays === 0) return;

      let matchingDays = week.days;
      if (query) {
        matchingDays = week.days.filter((day) => {
          return (
            day.title.toLowerCase().includes(query) ||
            day.dayCode.toLowerCase().includes(query) ||
            day.tags.some((t) => t.toLowerCase().includes(query)) ||
            week.title.toLowerCase().includes(query) ||
            (day.study || "").toLowerCase().includes(query) ||
            (day.build || "").toLowerCase().includes(query)
          );
        });
        if (matchingDays.length === 0) return;
      }

      renderedCount++;
      const isOpen = !!appState.state.openWeeks[week.weekNum] || !!query;
      const codeBoxCls = isWeekDone ? "done" : isCurrentWeek ? "current" : "";

      htmlParts.push(`
        <article class="week-card ${isCurrentWeek ? "is-current" : ""}">
          <button type="button" class="week-toggle-btn" data-week="${week.weekNum}" aria-expanded="${isOpen}">
            <div style="display:flex;align-items:center;gap:14px;min-width:0;">
              <span class="week-code-box ${codeBoxCls}">W${String(week.weekNum).padStart(2, "0")}</span>
              <div style="min-width:0;">
                <div class="flex-wrap-gap-xs">
                  <h2 class="t-title-lg">Week ${week.weekNum}: ${escapeHTML(week.title)}</h2>
                  ${isCurrentWeek ? `<span class="vp-badge badge-cyan">Current week</span>` : ""}
                  ${isWeekDone ? `<span class="vp-badge badge-success">Completed</span>` : ""}
                </div>
                <p class="t-body-sm text-muted">${escapeHTML(week.phaseName)} · Starts ${escapeHTML(week.startDate)}</p>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:14px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="t-mono-sm text-blue tabular-nums">${completedDays}/${totalDays} (${weekPct}%)</span>
                <div class="vp-progress-track" style="width:92px;"><div class="vp-progress-fill ${isWeekDone ? "success" : ""}" style="width:${weekPct}%;"></div></div>
              </div>
              <span class="material-symbols-outlined text-muted">${isOpen ? "expand_less" : "expand_more"}</span>
            </div>
          </button>

          <div class="week-body" ${isOpen ? "" : "hidden"}>
            ${matchingDays.map((day) => this.createModuleRowHTML(day, week, metrics.nextModule.day.id)).join("")}
          </div>
        </article>
      `);
    });

    if (renderedCount === 0) {
      container.innerHTML = `
        <div class="vp-card" style="text-align:center;padding:40px;">
          <h3 class="t-title-md">No matching modules found</h3>
          <p class="t-body-sm text-muted">Try clearing your search query or switching phase/status filters.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = htmlParts.join("");

    container.querySelectorAll(".week-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const weekNum = parseInt(btn.dataset.week, 10);
        const nextOpen = !appState.state.openWeeks[weekNum];
        appState.state.openWeeks[weekNum] = nextOpen;
        appState.saveState();
        this.renderRoadmapListOnly();
      });
    });

    container.querySelectorAll(".roadmap-day-chk").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const dayId = e.target.dataset.dayId;
        appState.toggleTask(dayId);
        if (appState.isTaskCompleted(dayId)) {
          this.showToast("Task completed! Keep pushing!");
        }
        this.refreshGlobalMetrics();
        this.renderRoadmap();
      });
    });

    container.querySelectorAll(".roadmap-bookmark-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dayId = btn.dataset.dayId;
        const found = this.findDayById(dayId);
        if (!found) return;
        const added = appState.toggleBookmark(`lesson_${dayId}`, {
          type: "lesson",
          refId: dayId,
          title: found.day.title,
          meta: `Week ${found.week.weekNum} · ${found.day.dayCode}`
        });
        this.showToast(added ? "Lesson bookmarked." : "Bookmark removed.");
        this.renderRoadmapListOnly();
      });
    });

    container.querySelectorAll(".roadmap-open-lesson").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.state.selectedLessonId = btn.dataset.dayId;
        appState.saveState();
        this.navigate("my-learning");
      });
    });
  }

  createModuleRowHTML(day, week, nextDayId) {
    const isCompleted = appState.isTaskCompleted(day.id);
    const isNext = !isCompleted && day.id === nextDayId;
    const bookmarked = appState.isBookmarked(`lesson_${day.id}`);

    return `
      <div class="module-row ${isCompleted ? "is-completed" : ""} ${isNext ? "is-next" : ""}">
        <div class="module-row-top">
          <div class="module-row-main">
            <input type="checkbox" class="vp-checkbox roadmap-day-chk" style="margin-top:3px;" data-day-id="${day.id}" ${isCompleted ? "checked" : ""} aria-label="Mark ${escapeHTML(day.title)} completed">
            <div class="flex-col-gap-sm" style="gap:6px;min-width:0;flex:1;">
              <div class="flex-wrap-gap-xs">
                <span class="t-mono-sm ${isCompleted ? "text-success" : "text-blue"}">${escapeHTML(day.dayCode)}</span>
                <h3 class="t-title-md" style="${isCompleted ? "text-decoration:line-through;color:var(--text-muted);" : ""}">${escapeHTML(day.title)}</h3>
                ${isCompleted ? `<span class="vp-badge badge-success">Completed</span>` : isNext ? `<span class="vp-badge badge-warning">Up next</span>` : `<span class="vp-badge badge-neutral">Pending</span>`}
                <span class="mono-tag tabular-nums">${day.hours}h</span>
              </div>
              <div class="flex-wrap-gap-xs">
                ${day.tags.map((tag) => `<span class="mono-tag">#${escapeHTML(tag)}</span>`).join("")}
              </div>
            </div>
          </div>

          <div class="module-row-actions">
            <button type="button" class="vp-icon-btn vp-icon-btn-sm roadmap-bookmark-btn ${bookmarked ? "text-warning" : ""}" data-day-id="${day.id}" title="Bookmark module">
              <span class="material-symbols-outlined icon-sm ${bookmarked ? "filled" : ""}">${bookmarked ? "bookmark" : "bookmark_border"}</span>
            </button>
            <button type="button" class="vp-btn vp-btn-sm ${isNext ? "vp-btn-primary" : "vp-btn-secondary"} roadmap-open-lesson" data-day-id="${day.id}">
              ${isCompleted ? "Review" : "Open lesson"}
            </button>
          </div>
        </div>

        <div class="module-details-grid">
          ${day.study ? `<div class="detail-box"><div class="detail-box-title"><span class="material-symbols-outlined icon-sm text-blue">menu_book</span>WHAT TO STUDY</div><p>${escapeHTML(day.study)}</p></div>` : ""}
          ${day.build ? `<div class="detail-box"><div class="detail-box-title"><span class="material-symbols-outlined icon-sm text-cyan">build</span>WHAT TO BUILD</div><p>${escapeHTML(day.build)}</p></div>` : ""}
          ${day.masteryGate ? `<div class="detail-box mastery"><div class="detail-box-title"><span class="material-symbols-outlined icon-sm">bolt</span>MASTERY GATE</div><p>${escapeHTML(day.masteryGate)}</p></div>` : ""}
        </div>

        ${day.resources && day.resources.length ? `
          <div class="flex-wrap-gap-xs" style="padding-left:32px;">
            ${day.resources.map((r) => {
              const yt = getYouTubeEmbedInfo(r.url);
              if (yt) {
                return `
                  <button type="button" class="resource-chip resource-chip-video js-video-trigger" data-video-url="${escapeHTML(r.url)}" data-video-title="${escapeHTML(r.label)}" data-day-id="${day.id}" title="Watch inside Skillora">
                    <span class="material-symbols-outlined" style="font-size:14px;">play_circle</span>
                    <span>${escapeHTML(r.label)}</span>
                  </button>
                `;
              }
              return `
                <a href="${escapeHTML(r.url)}" target="_blank" rel="noopener noreferrer" class="resource-chip">
                  <span>${escapeHTML(r.label)}</span>
                  <span class="material-symbols-outlined" style="font-size:13px;">open_in_new</span>
                </a>
              `;
            }).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 3: INTERACTIVE LESSON VIEW (Stitch: interactive_lesson_view)
  // ==========================================================================
  renderLessonView() {
    const flat = this.getAllDaysFlat();
    const m = this.calculateMetrics();
    const targetId = appState.state.selectedLessonId || m.nextModule.day.id;
    let idx = flat.findIndex((item) => item.day.id === targetId);
    if (idx === -1) idx = 0;

    const current = flat[idx];
    const prev = idx > 0 ? flat[idx - 1] : null;
    const next = idx < flat.length - 1 ? flat[idx + 1] : null;
    const { week, day, globalIndex } = current;
    const isCompleted = appState.isTaskCompleted(day.id);
    const isBookmarked = appState.isBookmarked(`lesson_${day.id}`);
    const masteryChecked = !!appState.state.lessonChecks[day.id];
    const noteId = `note_${day.id}`;
    const existingNote = appState.state.notes[noteId]?.content || "";

    this.viewRoot.innerHTML = `
      <!-- Header & Breadcrumb -->
      <section class="vp-card">
        <div class="flex-row-between">
          <div class="flex-col-gap-sm" style="gap:6px;">
            <div class="flex-wrap-gap-xs t-mono-sm text-muted">
              <a href="#roadmap" class="text-blue">Roadmap</a>
              <span>/</span>
              <span>${escapeHTML(week.phaseName)}</span>
              <span>/</span>
              <span>Week ${week.weekNum}</span>
              <span>/</span>
              <span>Day ${globalIndex}</span>
            </div>
            <h1 class="t-headline-lg">${escapeHTML(day.title)}</h1>
            <div class="flex-wrap-gap-xs">
              <span class="vp-badge badge-cyan">${escapeHTML(day.dayCode)}</span>
              <span class="mono-tag tabular-nums">${day.hours}h study target</span>
              ${day.tags.map((t) => `<span class="mono-tag">#${escapeHTML(t)}</span>`).join("")}
            </div>
          </div>

          <div class="flex-wrap-gap-sm">
            <select id="lessonQuickSelect" class="vp-select" style="width:auto;max-width:240px;" aria-label="Jump to module">
              ${flat.map((item) => `<option value="${item.day.id}" ${item.day.id === day.id ? "selected" : ""}>W${item.week.weekNum} · ${escapeHTML(item.day.title)}</option>`).join("")}
            </select>
            <button type="button" id="lessonBookmarkBtn" class="vp-icon-btn ${isBookmarked ? "text-warning" : ""}" title="Bookmark lesson">
              <span class="material-symbols-outlined ${isBookmarked ? "filled" : ""}">${isBookmarked ? "bookmark" : "bookmark_border"}</span>
            </button>
            <button type="button" id="lessonCompleteBtn" class="vp-btn ${isCompleted ? "vp-btn-secondary" : "vp-btn-primary"}">
              <span class="material-symbols-outlined icon-sm">${isCompleted ? "check_circle" : "task_alt"}</span>
              <span>${isCompleted ? "Completed" : "Mark completed"}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 2-Column Body + Sticky TOC -->
      <div class="grid-12" style="align-items:start;">
        <aside class="vp-card vp-card-compact col-span-3" style="position:sticky;top:76px;">
          <h2 class="t-label-md">Lesson sections</h2>
          <nav class="flex-col-gap-sm" style="gap:4px;">
            <a href="#sec-study" class="nav-link lesson-toc-link">1. Study objectives</a>
            <a href="#sec-build" class="nav-link lesson-toc-link">2. Build &amp; practice</a>
            <a href="#sec-mastery" class="nav-link lesson-toc-link">3. Mastery gate</a>
            <a href="#sec-resources" class="nav-link lesson-toc-link">4. Curated resources</a>
            <a href="#sec-notes" class="nav-link lesson-toc-link">5. Personal notes</a>
          </nav>
        </aside>

        <div class="col-span-9 flex-col-gap-md">
          <section id="sec-study" class="vp-card">
            <h2 class="t-title-lg">Study objectives</h2>
            <p class="t-body-md text-muted">${escapeHTML(day.study || "Review core concepts for this module.")}</p>
          </section>

          <section id="sec-build" class="vp-card">
            <h2 class="t-title-lg">Practical build exercise</h2>
            <p class="t-body-md text-muted">${escapeHTML(day.build || "Practice implementing this module in code.")}</p>
          </section>

          <section id="sec-mastery" class="vp-card" style="border-color: rgba(245, 185, 66, 0.4);">
            <div class="flex-row-between">
              <h2 class="t-title-lg text-warning" style="display:flex;align-items:center;gap:6px;">
                <span class="material-symbols-outlined">bolt</span> Mastery gate verification
              </h2>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;" class="t-label-sm">
                <input type="checkbox" class="vp-checkbox" id="lessonMasteryChk" ${masteryChecked ? "checked" : ""}>
                <span>Passed self-check</span>
              </label>
            </div>
            <p class="t-body-md">${escapeHTML(day.masteryGate || "Verify you can implement this from memory.")}</p>
          </section>

          <section id="sec-resources" class="vp-card">
            <h2 class="t-title-lg">Curated resources</h2>
            <div class="flex-wrap-gap-sm">
              ${(day.resources || []).map((r) => {
                const yt = getYouTubeEmbedInfo(r.url);
                if (yt) {
                  return `
                    <button type="button" class="vp-btn vp-btn-sm resource-chip-video js-video-trigger" data-video-url="${escapeHTML(r.url)}" data-video-title="${escapeHTML(r.label)}" data-day-id="${day.id}" title="Watch inside Skillora">
                      <span class="material-symbols-outlined icon-sm">play_circle</span>
                      <span>${escapeHTML(r.label)}</span>
                    </button>
                  `;
                }
                return `
                  <a href="${escapeHTML(r.url)}" target="_blank" rel="noopener noreferrer" class="vp-btn vp-btn-secondary vp-btn-sm">
                    <span>${escapeHTML(r.label)}</span>
                    <span class="material-symbols-outlined icon-sm">open_in_new</span>
                  </a>
                `;
              }).join("")}
            </div>
          </section>

          <section id="sec-notes" class="vp-card">
            <div class="flex-row-between">
              <h2 class="t-title-md">Personal notes</h2>
              <span id="lessonNoteStatus" class="t-mono-sm text-success">${existingNote ? "Saved" : "Auto-saves locally"}</span>
            </div>
            <textarea id="lessonNoteTextarea" rows="4" class="vp-textarea" placeholder="Write key takeaways, formulas, or interview reminders for ${escapeHTML(day.title)}...">${escapeHTML(existingNote)}</textarea>
          </section>

          <!-- Pagination -->
          <nav class="flex-row-between" aria-label="Lesson pagination">
            ${prev ? `
              <button type="button" class="vp-card vp-card-compact vp-card-interactive lesson-nav-btn" data-target="${prev.day.id}" style="flex-direction:row;align-items:center;gap:10px;">
                <span class="material-symbols-outlined">arrow_back</span>
                <div style="text-align:left;">
                  <div class="t-label-sm text-muted">Previous</div>
                  <div class="t-title-md">Day ${prev.globalIndex} · ${escapeHTML(prev.day.title)}</div>
                </div>
              </button>
            ` : `<span></span>`}

            ${next ? `
              <button type="button" class="vp-card vp-card-compact vp-card-interactive lesson-nav-btn" data-target="${next.day.id}" style="flex-direction:row;align-items:center;gap:10px;">
                <div style="text-align:right;">
                  <div class="t-label-sm text-muted">Next</div>
                  <div class="t-title-md">Day ${next.globalIndex} · ${escapeHTML(next.day.title)}</div>
                </div>
                <span class="material-symbols-outlined">arrow_forward</span>
              </button>
            ` : `<span></span>`}
          </nav>
        </div>
      </div>
    `;

    document.getElementById("lessonQuickSelect")?.addEventListener("change", (e) => {
      appState.state.selectedLessonId = e.target.value;
      appState.saveState();
      this.renderLessonView();
    });

    document.getElementById("lessonCompleteBtn")?.addEventListener("click", () => {
      appState.toggleTask(day.id);
      this.refreshGlobalMetrics();
      this.showToast(appState.isTaskCompleted(day.id) ? "Module marked completed!" : "Marked as pending.");
      this.renderLessonView();
    });

    document.getElementById("lessonBookmarkBtn")?.addEventListener("click", () => {
      const added = appState.toggleBookmark(`lesson_${day.id}`, {
        type: "lesson",
        refId: day.id,
        title: day.title,
        meta: `Week ${week.weekNum} · ${day.dayCode}`
      });
      this.showToast(added ? "Lesson bookmarked." : "Bookmark removed.");
      this.renderLessonView();
    });

    document.getElementById("lessonMasteryChk")?.addEventListener("change", (e) => {
      appState.state.lessonChecks[day.id] = e.target.checked;
      appState.saveState();
    });

    const noteArea = document.getElementById("lessonNoteTextarea");
    const noteStatus = document.getElementById("lessonNoteStatus");
    noteArea?.addEventListener("input", () => {
      const val = noteArea.value;
      if (val.trim()) {
        appState.saveNote({
          id: noteId,
          title: day.title,
          category: "Lesson Note",
          weekRef: `Week ${week.weekNum}`,
          tags: day.tags || [],
          content: val
        });
        if (noteStatus) noteStatus.textContent = "Saved";
      } else {
        appState.deleteNote(noteId);
        if (noteStatus) noteStatus.textContent = "Cleared";
      }
    });

    this.viewRoot.querySelectorAll(".lesson-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.state.selectedLessonId = btn.dataset.target;
        appState.saveState();
        this.renderLessonView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    this.viewRoot.querySelectorAll(".lesson-toc-link").forEach((lnk) => {
      lnk.addEventListener("click", (e) => {
        e.preventDefault();
        const targetEl = document.querySelector(lnk.getAttribute("href"));
        targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ==========================================================================
  // VIEW 4: AI/ML PROJECT LAB (Stitch: ai_ml_project_lab)
  // ==========================================================================
  renderProjects() {
    const categories = ["All", "Beginner", "Intermediate", "Advanced", "Generative AI", "Industry"];
    const visible = this.projectCategory === "All"
      ? PROJECT_LABS
      : PROJECT_LABS.filter((p) => p.category === this.projectCategory);

    const active = PROJECT_LABS.find((p) => p.id === appState.state.selectedProjectId) || PROJECT_LABS[0];
    const userRepoUrl = (appState.state.projectLinks && appState.state.projectLinks[active.id]) || "";
    const resourceIcon = (type) => type === "repo" ? "code" : type === "dataset" ? "database" : "menu_book";
    const resourceLabel = (type) => type === "repo" ? "GitHub Repo" : type === "dataset" ? "Dataset" : "Guide / Docs";

    this.viewRoot.innerHTML = `
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">AI/ML Project Lab</h1>
          <p class="t-body-md text-muted">End-to-end portfolio builds with curated GitHub repositories, datasets, and setup guides.</p>
        </div>
        <span class="mono-tag text-cyan tabular-nums">${PROJECT_LABS.length} curated projects</span>
      </section>

      <div class="vp-tablist" role="tablist">
        ${categories.map((cat) => `<button type="button" class="vp-tab proj-cat-tab ${this.projectCategory === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`).join("")}
      </div>

      <section class="grid-3">
        ${visible.map((p) => {
          const doneSteps = p.steps.filter((_, i) => appState.state.projectSteps[`${p.id}_${i}`]).length;
          const isComplete = doneSteps === p.steps.length;
          const isSelected = p.id === active.id;
          return `
            <article class="vp-card ${isSelected ? "vp-card-active" : ""}" style="justify-content:space-between;">
              <div class="flex-col-gap-sm">
                <div class="flex-row-between">
                  <span class="vp-badge ${isComplete ? "badge-success" : "badge-neutral"}">${escapeHTML(p.category)}</span>
                  <span class="t-mono-sm text-cyan tabular-nums">${escapeHTML(p.estHours)} est.</span>
                </div>
                <h2 class="t-title-lg">${escapeHTML(p.title)}</h2>
                <p class="t-body-sm text-muted">${escapeHTML(p.description)}</p>
                <div class="flex-wrap-gap-xs">
                  ${p.stack.map((s) => `<span class="mono-tag">${escapeHTML(s)}</span>`).join("")}
                </div>
              </div>
              <div class="flex-row-between" style="padding-top:12px;border-top:1px solid var(--border-hairline);">
                <span class="t-mono-sm ${isComplete ? "text-success" : "text-blue"} tabular-nums">${doneSteps} / ${p.steps.length} steps</span>
                <div class="flex-wrap-gap-xs">
                  <a href="${escapeHTML(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="vp-btn vp-btn-sm vp-btn-ghost" title="Open reference GitHub repository">
                    <span>Repo</span>
                    <span class="material-symbols-outlined icon-sm">open_in_new</span>
                  </a>
                  <button type="button" class="vp-btn vp-btn-sm ${isSelected ? "vp-btn-primary" : "vp-btn-secondary"} proj-select-btn" data-id="${p.id}">
                    ${isSelected ? "Active" : "Open blueprint"}
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </section>

      <section id="activeProjectBlueprint" class="vp-card grid-12" aria-label="Active project blueprint">
        <div class="col-span-7 flex-col-gap-md">
          <div class="flex-row-between">
            <h2 class="t-title-lg">Active Blueprint: ${escapeHTML(active.title)}</h2>
            <span class="t-mono-sm text-cyan">${escapeHTML(active.weekRef)}</span>
          </div>
          <p class="t-body-sm text-muted">${escapeHTML(active.description)}</p>

          <div class="flex-col-gap-sm" style="gap:6px;">
            <h3 class="t-label-md">Implementation checklist</h3>
            ${active.steps.map((step, i) => {
              const key = `${active.id}_${i}`;
              const checked = !!appState.state.projectSteps[key];
              return `
                <label class="vp-subcard" style="padding:10px 12px;display:flex;align-items:center;gap:10px;cursor:pointer;">
                  <input type="checkbox" class="vp-checkbox proj-step-chk" data-key="${key}" ${checked ? "checked" : ""}>
                  <span class="t-body-sm" style="${checked ? "text-decoration:line-through;color:var(--text-muted);" : ""}">${i + 1}. ${escapeHTML(step)}</span>
                </label>
              `;
            }).join("")}
          </div>

          <div class="vp-subcard flex-col-gap-sm" style="gap:8px;">
            <div class="flex-row-between">
              <h3 class="t-label-md">Your project repository / live demo URL</h3>
              ${userRepoUrl ? `<a href="${escapeHTML(userRepoUrl)}" target="_blank" rel="noopener noreferrer" class="t-label-sm text-blue" style="display:inline-flex;align-items:center;gap:4px;">Visit yours <span class="material-symbols-outlined icon-sm">open_in_new</span></a>` : ""}
            </div>
            <div style="display:flex;gap:8px;">
              <input type="url" id="projUserRepoInput" class="vp-input t-mono-sm" value="${escapeHTML(userRepoUrl)}" placeholder="https://github.com/your-username/your-project-repo">
              <button type="button" id="projSaveRepoBtn" class="vp-btn vp-btn-primary vp-btn-sm">Save</button>
            </div>
          </div>
        </div>

        <div class="col-span-5 flex-col-gap-md">
          <div class="vp-subcard flex-col-gap-sm">
            <h3 class="t-label-md">System architecture</h3>
            <p class="t-mono-sm text-muted" style="line-height:1.7;">${escapeHTML(active.architecture)}</p>
          </div>

          <div class="vp-subcard flex-col-gap-sm">
            <div class="flex-row-between">
              <h3 class="t-label-md">Quickstart clone &amp; run</h3>
              <button type="button" id="projCopyCmdBtn" class="vp-btn vp-btn-ghost vp-btn-sm">Copy</button>
            </div>
            <pre id="projQuickstartPre" class="t-mono-sm text-cyan" style="white-space:pre-wrap;line-height:1.6;">${escapeHTML(active.quickstart || "")}</pre>
          </div>

          <div class="vp-subcard flex-col-gap-sm">
            <h3 class="t-label-md">Reference Repositories, Datasets &amp; Docs</h3>
            <div class="flex-col-gap-sm" style="gap:6px;">
              ${(active.resources || []).map((res) => `
                <a href="${escapeHTML(res.url)}" target="_blank" rel="noopener noreferrer" class="vp-btn vp-btn-secondary vp-btn-sm" style="justify-content:space-between;width:100%;">
                  <span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;">
                    <span class="material-symbols-outlined icon-sm text-blue">${resourceIcon(res.type)}</span>
                    <span style="overflow:hidden;text-overflow:ellipsis;">${escapeHTML(res.label)}</span>
                  </span>
                  <span style="display:inline-flex;align-items:center;gap:4px;flex-shrink:0;" class="t-mono-sm text-muted">
                    <span>${resourceLabel(res.type)}</span>
                    <span class="material-symbols-outlined icon-sm">open_in_new</span>
                  </span>
                </a>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;

    this.viewRoot.querySelectorAll(".proj-cat-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        this.projectCategory = tab.dataset.cat;
        this.renderProjects();
      });
    });

    this.viewRoot.querySelectorAll(".proj-select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.state.selectedProjectId = btn.dataset.id;
        appState.saveState();
        this.renderProjects();
        document.getElementById("activeProjectBlueprint")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    this.viewRoot.querySelectorAll(".proj-step-chk").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const key = e.target.dataset.key;
        if (e.target.checked) appState.state.projectSteps[key] = true;
        else delete appState.state.projectSteps[key];
        appState.saveState();
        this.refreshGlobalMetrics();
        this.renderProjects();
      });
    });

    document.getElementById("projSaveRepoBtn")?.addEventListener("click", () => {
      const val = document.getElementById("projUserRepoInput")?.value.trim() || "";
      appState.state.projectLinks = appState.state.projectLinks || {};
      if (val) appState.state.projectLinks[active.id] = val;
      else delete appState.state.projectLinks[active.id];
      appState.saveState();
      this.showToast(val ? "Your project repository URL saved!" : "Project URL cleared.");
      this.renderProjects();
    });

    document.getElementById("projCopyCmdBtn")?.addEventListener("click", async () => {
      const txt = active.quickstart || "";
      try {
        await navigator.clipboard.writeText(txt);
        this.showToast("Quickstart commands copied!");
      } catch {
        this.showToast("Copy failed — select commands manually.");
      }
    });
  }

  // ==========================================================================
  // VIEW 7: INTERVIEW PREPARATION CENTER (Stitch: interview_preparation_center)
  // ==========================================================================
  renderInterviewPrep() {
    const domains = ["All", "Machine Learning", "Python", "Deep Learning", "NLP & GenAI", "SQL & Stats", "HR Behavioral"];
    const masteredCount = Object.keys(appState.state.interviewMastered || {}).length;
    const revisedCount = Object.keys(appState.state.interviewRevised || {}).length;

    const filtered = this.interviewDomain === "All"
      ? INTERVIEW_BANK
      : INTERVIEW_BANK.filter((q) => q.domain === this.interviewDomain);

    this.viewRoot.innerHTML = `
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">Interview Preparation Center</h1>
          <p class="t-body-md text-muted">High-frequency AI/ML interview questions, structured answers, and revision tracking.</p>
        </div>
        <div class="flex-wrap-gap-sm">
          <span class="mono-tag text-success tabular-nums">${masteredCount} mastered · ${revisedCount} revised</span>
          <a href="#mock-interviews" class="vp-btn vp-btn-primary vp-btn-sm">
            <span class="material-symbols-outlined icon-sm">record_voice_over</span> Start mock interview
          </a>
        </div>
      </section>

      <div class="vp-tablist" role="tablist">
        ${domains.map((dom) => `<button type="button" class="vp-tab iq-domain-tab ${this.interviewDomain === dom ? "active" : ""}" data-domain="${dom}">${dom}</button>`).join("")}
      </div>

      <section class="flex-col-gap-md">
        ${filtered.map((q) => {
          const isMastered = !!appState.state.interviewMastered[q.id];
          const isRevised = !!appState.state.interviewRevised[q.id];
          const isBookmarked = appState.isBookmarked(`iq_${q.id}`);
          return `
            <article class="vp-card iq-card">
              <div class="flex-row-between" style="align-items:flex-start;">
                <div class="flex-col-gap-sm" style="gap:6px;flex:1;">
                  <div class="flex-wrap-gap-sm">
                    <span class="t-mono-sm text-blue">${escapeHTML(q.code)}</span>
                    <span class="vp-badge ${q.difficulty === "Easy" ? "badge-success" : q.difficulty === "Hard" ? "badge-error" : "badge-warning"}">${q.difficulty}</span>
                    <span class="t-mono-sm text-muted">${escapeHTML(q.domain)} · ${escapeHTML(q.topic)}</span>
                  </div>
                  <h2 class="t-title-lg">${escapeHTML(q.question)}</h2>
                </div>
                <div class="flex-wrap-gap-xs">
                  <button type="button" class="vp-icon-btn vp-icon-btn-sm iq-bookmark-btn ${isBookmarked ? "text-warning" : ""}" data-id="${q.id}" title="Bookmark question">
                    <span class="material-symbols-outlined icon-sm ${isBookmarked ? "filled" : ""}">${isBookmarked ? "bookmark" : "bookmark_border"}</span>
                  </button>
                  <button type="button" class="vp-btn vp-btn-sm ${isMastered ? "badge-soft-success" : "vp-btn-secondary"} iq-master-btn" data-id="${q.id}">
                    ${isMastered ? "Mastered ✓" : "Mark mastered"}
                  </button>
                </div>
              </div>

              <div class="vp-subcard iq-answer" hidden>
                <p class="t-body-sm">${escapeHTML(q.answer)}</p>
              </div>

              <div class="flex-row-between">
                <button type="button" class="vp-btn vp-btn-sm vp-btn-primary iq-reveal-btn">
                  <span class="material-symbols-outlined icon-sm">visibility</span>
                  <span>Reveal answer</span>
                </button>
                <button type="button" class="vp-btn vp-btn-sm ${isRevised ? "badge-soft-success" : "vp-btn-secondary"} iq-revise-btn" data-id="${q.id}">
                  ${isRevised ? "Revised ✓" : "Mark as revised"}
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </section>
    `;

    this.viewRoot.querySelectorAll(".iq-domain-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        this.interviewDomain = tab.dataset.domain;
        this.renderInterviewPrep();
      });
    });

    this.viewRoot.querySelectorAll(".iq-reveal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".iq-card");
        const ans = card?.querySelector(".iq-answer");
        if (!ans) return;
        const willShow = ans.hidden;
        ans.hidden = !willShow;
        btn.querySelector("span:last-child").textContent = willShow ? "Hide answer" : "Reveal answer";
        btn.classList.toggle("vp-btn-primary", !willShow);
        btn.classList.toggle("vp-btn-secondary", willShow);
      });
    });

    this.viewRoot.querySelectorAll(".iq-master-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (appState.state.interviewMastered[id]) delete appState.state.interviewMastered[id];
        else appState.state.interviewMastered[id] = true;
        appState.saveState();
        this.refreshGlobalMetrics();
        this.renderInterviewPrep();
      });
    });

    this.viewRoot.querySelectorAll(".iq-revise-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (appState.state.interviewRevised[id]) delete appState.state.interviewRevised[id];
        else appState.state.interviewRevised[id] = true;
        appState.saveState();
        this.renderInterviewPrep();
      });
    });

    this.viewRoot.querySelectorAll(".iq-bookmark-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = INTERVIEW_BANK.find((item) => item.id === btn.dataset.id);
        if (!q) return;
        const added = appState.toggleBookmark(`iq_${q.id}`, {
          type: "interview",
          refId: q.id,
          title: q.question,
          meta: `${q.code} · ${q.domain}`
        });
        this.showToast(added ? "Question bookmarked." : "Bookmark removed.");
        this.renderInterviewPrep();
      });
    });
  }

  // ==========================================================================
  // VIEW 8: MOCK INTERVIEW SESSION (Stitch: mock_interview_session)
  // ==========================================================================
  renderMockInterviews() {
    if (!this.mockSession) {
      const history = appState.state.mockHistory || [];
      this.viewRoot.innerHTML = `
        <div>
          <h1 class="t-headline-lg">Mock Interview Session</h1>
          <p class="t-body-md text-muted">Timed technical and behavioral practice simulations saved to your history.</p>
        </div>

        <section class="vp-card" style="max-width:760px;">
          <h2 class="t-title-lg">Configure interview session</h2>
          <div class="grid-2">
            <label class="flex-col-gap-sm" style="gap:6px;">
              <span class="t-label-md">Interview track</span>
              <select id="mockCategory" class="vp-select">
                <option value="All">Mixed AI/ML Technical</option>
                <option value="Machine Learning">Machine Learning</option>
                <option value="Python">Python</option>
                <option value="Deep Learning">Deep Learning</option>
                <option value="NLP & GenAI">NLP &amp; GenAI</option>
                <option value="HR Behavioral">HR Behavioral</option>
              </select>
            </label>
            <label class="flex-col-gap-sm" style="gap:6px;">
              <span class="t-label-md">Duration &amp; Questions</span>
              <select id="mockLength" class="vp-select">
                <option value="3">3 Questions · 15m</option>
                <option value="5" selected>5 Questions · 25m</option>
              </select>
            </label>
          </div>
          <div>
            <button type="button" id="startMockBtn" class="vp-btn vp-btn-primary">
              <span class="material-symbols-outlined icon-sm">play_arrow</span> Start mock interview
            </button>
          </div>
        </section>

        ${history.length ? `
          <section class="vp-table-wrap">
            <div style="padding:14px 16px;border-bottom:1px solid var(--border-hairline);">
              <h2 class="t-title-md">Completed mock sessions</h2>
            </div>
            <table class="vp-table">
              <thead><tr><th>Track</th><th>Answered</th><th>Duration</th><th>Date</th></tr></thead>
              <tbody>
                ${history.slice().reverse().map((h) => `
                  <tr>
                    <td><strong>${escapeHTML(h.category)}</strong></td>
                    <td class="t-mono-sm text-success tabular-nums">${h.answered} / ${h.total}</td>
                    <td class="t-mono-sm tabular-nums">${Math.floor(h.durationSec / 60)}m ${h.durationSec % 60}s</td>
                    <td class="t-mono-sm text-muted">${escapeHTML(h.date)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </section>
        ` : ""}
      `;

      document.getElementById("startMockBtn")?.addEventListener("click", () => {
        const cat = document.getElementById("mockCategory").value;
        const count = parseInt(document.getElementById("mockLength").value, 10);
        const pool = cat === "All" ? INTERVIEW_BANK : INTERVIEW_BANK.filter((q) => q.domain === cat);
        const questions = pool.slice(0, Math.min(count, pool.length));
        this.mockSession = {
          category: cat === "All" ? "Mixed AI/ML Technical" : cat,
          questions,
          idx: 0,
          answers: {},
          totalSecs: count * 300,
          remainingSecs: count * 300,
          finished: false
        };
        if (this.mockTimerId) clearInterval(this.mockTimerId);
        this.mockTimerId = setInterval(() => {
          if (!this.mockSession || this.mockSession.finished) return;
          if (this.mockSession.remainingSecs > 0) {
            this.mockSession.remainingSecs--;
            const el = document.getElementById("mockTimerText");
            if (el) {
              const m = String(Math.floor(this.mockSession.remainingSecs / 60)).padStart(2, "0");
              const s = String(this.mockSession.remainingSecs % 60).padStart(2, "0");
              el.textContent = `${m}:${s} remaining`;
            }
          }
        }, 1000);
        this.renderMockInterviews();
      });
      return;
    }

    const ms = this.mockSession;
    if (ms.finished) {
      const answered = Object.values(ms.answers).filter((a) => a && a.trim().length > 0).length;
      this.viewRoot.innerHTML = `
        <section class="flex-row-between">
          <div>
            <h1 class="t-headline-lg">Mock Interview Summary</h1>
            <p class="t-body-md text-muted">${escapeHTML(ms.category)} · ${answered} of ${ms.questions.length} questions answered</p>
          </div>
          <button type="button" id="mockNewBtn" class="vp-btn vp-btn-primary">New session</button>
        </section>

        <section class="flex-col-gap-md">
          ${ms.questions.map((q, i) => `
            <article class="vp-card">
              <div class="t-mono-sm text-blue">Q${i + 1} · ${escapeHTML(q.topic)}</div>
              <h2 class="t-title-md">${escapeHTML(q.question)}</h2>
              <div class="vp-subcard">
                <div class="t-label-sm text-muted">Your response</div>
                <p class="t-body-sm">${escapeHTML(ms.answers[q.id] || "(Skipped)")}</p>
              </div>
              <div class="vp-subcard" style="border-color:rgba(54,201,143,0.35);">
                <div class="t-label-sm text-success">Reference answer</div>
                <p class="t-body-sm">${escapeHTML(q.answer)}</p>
              </div>
            </article>
          `).join("")}
        </section>
      `;
      document.getElementById("mockNewBtn")?.addEventListener("click", () => {
        this.mockSession = null;
        this.renderMockInterviews();
      });
      return;
    }

    const q = ms.questions[ms.idx];
    const pct = Math.round(((ms.idx + 1) / ms.questions.length) * 100);
    const mins = String(Math.floor(ms.remainingSecs / 60)).padStart(2, "0");
    const secs = String(ms.remainingSecs % 60).padStart(2, "0");

    this.viewRoot.innerHTML = `
      <div class="vp-card vp-card-compact flex-row-between">
        <div class="flex-wrap-gap-sm">
          <span class="vp-badge badge-cyan">${escapeHTML(ms.category)}</span>
          <span class="t-mono-sm text-muted tabular-nums">Question ${ms.idx + 1} of ${ms.questions.length}</span>
        </div>
        <div class="flex-wrap-gap-sm">
          <span id="mockTimerText" class="t-mono-md text-warning tabular-nums">${mins}:${secs} remaining</span>
          <button type="button" id="mockFinishBtn" class="vp-btn vp-btn-danger vp-btn-sm">Finish interview</button>
        </div>
      </div>

      <div class="vp-progress-track"><div class="vp-progress-fill" style="width:${pct}%;"></div></div>

      <article class="vp-card" style="max-width:860px;">
        <span class="t-mono-sm text-blue">Q${ms.idx + 1} · ${escapeHTML(q.domain)} · ${escapeHTML(q.topic)}</span>
        <h2 class="t-headline-md">${escapeHTML(q.question)}</h2>
        <textarea id="mockAnswerInput" rows="6" class="vp-textarea" placeholder="Structure your response clearly (concepts, trade-offs, metrics, real example)...">${escapeHTML(ms.answers[q.id] || "")}</textarea>
        <div class="flex-row-between" style="padding-top:12px;border-top:1px solid var(--border-hairline);">
          <button type="button" id="mockPrevBtn" class="vp-btn vp-btn-secondary vp-btn-sm" ${ms.idx === 0 ? "disabled" : ""}>Previous</button>
          <button type="button" id="mockNextBtn" class="vp-btn vp-btn-primary vp-btn-sm">
            ${ms.idx === ms.questions.length - 1 ? "Submit & Review" : "Next question"}
          </button>
        </div>
      </article>
    `;

    const ansEl = document.getElementById("mockAnswerInput");
    ansEl?.addEventListener("input", () => {
      ms.answers[q.id] = ansEl.value;
    });

    const finishSession = () => {
      ms.finished = true;
      if (this.mockTimerId) { clearInterval(this.mockTimerId); this.mockTimerId = null; }
      const answered = Object.values(ms.answers).filter((a) => a && a.trim().length > 0).length;
      const durationSec = Math.max(1, ms.totalSecs - ms.remainingSecs);
      appState.state.mockHistory.push({
        category: ms.category,
        answered,
        total: ms.questions.length,
        durationSec,
        date: new Date().toISOString().split("T")[0]
      });
      appState.saveState();
      this.renderMockInterviews();
    };

    document.getElementById("mockFinishBtn")?.addEventListener("click", finishSession);
    document.getElementById("mockPrevBtn")?.addEventListener("click", () => {
      if (ms.idx > 0) { ms.idx--; this.renderMockInterviews(); }
    });
    document.getElementById("mockNextBtn")?.addEventListener("click", () => {
      if (ms.idx < ms.questions.length - 1) {
        ms.idx++;
        this.renderMockInterviews();
      } else {
        finishSession();
      }
    });
  }

  // ==========================================================================
  // VIEW 9: ASSESSMENTS & QUIZ CENTER (Stitch: assessments_quiz_center)
  // ==========================================================================
  renderAssessments() {
    const history = appState.state.quizHistory || [];
    const avgAcc = history.length
      ? Math.round(history.reduce((s, h) => s + h.pct, 0) / history.length)
      : 0;

    if (!this.quizSession || this.quizSession.quizId !== this.activeQuizId) {
      const quiz = ASSESSMENTS_BANK.find((q) => q.id === this.activeQuizId) || ASSESSMENTS_BANK[0];
      this.quizSession = {
        quizId: quiz.id,
        idx: 0,
        answers: {},
        flagged: {},
        submitted: false,
        startedAt: Date.now()
      };
    }

    const quiz = ASSESSMENTS_BANK.find((q) => q.id === this.activeQuizId) || ASSESSMENTS_BANK[0];
    const qs = this.quizSession;
    const currentQ = quiz.questions[qs.idx];

    this.viewRoot.innerHTML = `
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">Assessments &amp; Quiz Center</h1>
          <p class="t-body-md text-muted">Phase checkpoints and concept quizzes with instant grading.</p>
        </div>
        <div class="flex-wrap-gap-sm">
          <span class="mono-tag text-success tabular-nums">${avgAcc}% avg accuracy</span>
          <span class="mono-tag text-blue tabular-nums">${history.length} completed</span>
        </div>
      </section>

      <div class="vp-tablist">
        ${ASSESSMENTS_BANK.map((qz) => `
          <button type="button" class="vp-tab quiz-select-tab ${qz.id === quiz.id ? "active" : ""}" data-quiz="${qz.id}">${escapeHTML(qz.title)}</button>
        `).join("")}
      </div>

      ${!qs.submitted ? `
        <section class="grid-12" style="align-items:start;">
          <article class="vp-card vp-card-active col-span-8">
            <div class="flex-row-between" style="padding-bottom:12px;border-bottom:1px solid var(--border-hairline);">
              <div>
                <span class="t-mono-sm text-cyan">${escapeHTML(quiz.type)}</span>
                <h2 class="t-title-lg">Question ${qs.idx + 1} of ${quiz.questions.length}</h2>
              </div>
              <span class="t-mono-sm text-muted">${quiz.durationMins}m suggested</span>
            </div>

            <p class="t-body-md">${escapeHTML(currentQ.q)}</p>

            <div class="flex-col-gap-sm" style="gap:8px;">
              ${currentQ.opts.map((opt, oIdx) => {
                const selected = qs.answers[qs.idx] === oIdx;
                return `
                  <label class="vp-subcard" style="display:flex;align-items:center;gap:10px;cursor:pointer;${selected ? "border-color:var(--electric-blue);background:var(--bg-elevated);" : ""}">
                    <input type="radio" name="quiz_opt" class="quiz-radio" value="${oIdx}" ${selected ? "checked" : ""}>
                    <span class="t-mono-sm">${String.fromCharCode(65 + oIdx)}. ${escapeHTML(opt)}</span>
                  </label>
                `;
              }).join("")}
            </div>

            <div class="flex-row-between" style="padding-top:12px;border-top:1px solid var(--border-hairline);">
              <button type="button" id="quizFlagBtn" class="vp-btn vp-btn-secondary vp-btn-sm text-warning">
                ${qs.flagged[qs.idx] ? "Flagged ✓" : "Mark for review"}
              </button>
              <div class="flex-wrap-gap-xs">
                <button type="button" id="quizPrevBtn" class="vp-btn vp-btn-secondary vp-btn-sm" ${qs.idx === 0 ? "disabled" : ""}>Previous</button>
                <button type="button" id="quizNextBtn" class="vp-btn vp-btn-primary vp-btn-sm" ${qs.idx === quiz.questions.length - 1 ? "disabled" : ""}>Next</button>
              </div>
            </div>
          </article>

          <aside class="vp-card col-span-4">
            <h3 class="t-title-md">Question navigator</h3>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
              ${quiz.questions.map((_, qIdx) => {
                const isCur = qIdx === qs.idx;
                const isAns = qs.answers[qIdx] !== undefined;
                const isFlg = !!qs.flagged[qIdx];
                let bg = "var(--bg-secondary)";
                let col = "var(--text-main)";
                if (isCur) { bg = "var(--primary)"; col = "var(--on-primary)"; }
                else if (isFlg) { bg = "var(--warning)"; col = "var(--on-warning)"; }
                else if (isAns) { bg = "var(--success)"; col = "var(--on-success)"; }
                return `<button type="button" class="quiz-nav-dot" data-idx="${qIdx}" style="height:36px;border-radius:6px;background:${bg};color:${col};font-family:var(--font-mono);font-size:12px;border:1px solid var(--border-hairline);">${qIdx + 1}</button>`;
              }).join("")}
            </div>
            <button type="button" id="quizSubmitBtn" class="vp-btn vp-btn-primary">Submit assessment</button>
          </aside>
        </section>
      ` : `
        <section class="vp-card">
          <div class="flex-row-between">
            <div>
              <h2 class="t-headline-md">Assessment Results: ${qs.lastScore} / ${quiz.questions.length} (${qs.lastPct}%)</h2>
              <p class="t-body-sm text-muted">Review explanations for each question below.</p>
            </div>
            <button type="button" id="quizRetakeBtn" class="vp-btn vp-btn-primary vp-btn-sm">Retake quiz</button>
          </div>
          <div class="flex-col-gap-sm">
            ${quiz.questions.map((item, i) => {
              const userAns = qs.answers[i];
              const isRight = userAns === item.correct;
              return `
                <div class="vp-subcard" style="border-color:${isRight ? "var(--success)" : "var(--error)"};">
                  <div class="flex-row-between">
                    <strong>Q${i + 1}: ${escapeHTML(item.q)}</strong>
                    <span class="vp-badge ${isRight ? "badge-success" : "badge-error"}">${isRight ? "Correct" : "Incorrect"}</span>
                  </div>
                  <p class="t-body-sm text-muted" style="margin-top:6px;">Correct answer: <strong>${escapeHTML(item.opts[item.correct])}</strong> — ${escapeHTML(item.explain)}</p>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      `}

      ${history.length ? `
        <section class="vp-table-wrap">
          <div style="padding:14px 16px;border-bottom:1px solid var(--border-hairline);">
            <h2 class="t-title-md">Recent assessment history</h2>
          </div>
          <table class="vp-table">
            <thead><tr><th>Assessment</th><th>Type</th><th>Score</th><th>Time taken</th><th>Date</th></tr></thead>
            <tbody>
              ${history.slice().reverse().map((h) => `
                <tr>
                  <td><strong>${escapeHTML(h.title)}</strong></td>
                  <td class="text-muted">${escapeHTML(h.type)}</td>
                  <td class="t-mono-sm ${h.pct >= 75 ? "text-success" : "text-blue"} tabular-nums">${h.score} / ${h.total} (${h.pct}%)</td>
                  <td class="t-mono-sm tabular-nums">${Math.floor(h.timeTakenSec / 60)}m ${h.timeTakenSec % 60}s</td>
                  <td class="t-mono-sm text-muted">${escapeHTML(h.date)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      ` : ""}
    `;

    this.viewRoot.querySelectorAll(".quiz-select-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        this.activeQuizId = tab.dataset.quiz;
        this.quizSession = null;
        this.renderAssessments();
      });
    });

    this.viewRoot.querySelectorAll(".quiz-radio").forEach((r) => {
      r.addEventListener("change", (e) => {
        qs.answers[qs.idx] = parseInt(e.target.value, 10);
        this.renderAssessments();
      });
    });

    document.getElementById("quizFlagBtn")?.addEventListener("click", () => {
      qs.flagged[qs.idx] = !qs.flagged[qs.idx];
      this.renderAssessments();
    });
    document.getElementById("quizPrevBtn")?.addEventListener("click", () => {
      if (qs.idx > 0) { qs.idx--; this.renderAssessments(); }
    });
    document.getElementById("quizNextBtn")?.addEventListener("click", () => {
      if (qs.idx < quiz.questions.length - 1) { qs.idx++; this.renderAssessments(); }
    });
    this.viewRoot.querySelectorAll(".quiz-nav-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        qs.idx = parseInt(dot.dataset.idx, 10);
        this.renderAssessments();
      });
    });

    document.getElementById("quizSubmitBtn")?.addEventListener("click", () => {
      let score = 0;
      quiz.questions.forEach((qItem, i) => {
        if (qs.answers[i] === qItem.correct) score++;
      });
      const pct = Math.round((score / quiz.questions.length) * 100);
      const timeTakenSec = Math.max(1, Math.round((Date.now() - qs.startedAt) / 1000));
      qs.submitted = true;
      qs.lastScore = score;
      qs.lastPct = pct;
      appState.state.quizHistory.push({
        quizId: quiz.id,
        title: quiz.title,
        type: quiz.type,
        score,
        total: quiz.questions.length,
        pct,
        timeTakenSec,
        date: new Date().toISOString().split("T")[0]
      });
      appState.saveState();
      this.showToast(`Assessment scored: ${score}/${quiz.questions.length} (${pct}%)`);
      this.renderAssessments();
    });

    document.getElementById("quizRetakeBtn")?.addEventListener("click", () => {
      this.quizSession = null;
      this.renderAssessments();
    });
  }

  // ==========================================================================
  // VIEW 10: CAREER PREPARATION & JOB TRACKER (Stitch: career_preparation_job_tracker)
  // ==========================================================================
  renderCareer() {
    const m = this.calculateMetrics();
    const resumeDone = RESUME_CHECKLIST_ITEMS.filter((item) => appState.state.resumeChecks[item.id]).length;
    const resumePct = Math.round((resumeDone / RESUME_CHECKLIST_ITEMS.length) * 100);
    const jobReadiness = Math.round(m.overallPct * 0.4 + m.interviewReadiness * 0.35 + resumePct * 0.25);
    const apps = appState.state.jobApplications || [];

    this.viewRoot.innerHTML = `
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">Career Preparation &amp; Job Tracker</h1>
          <p class="t-body-md text-muted">Track resume readiness, GitHub portfolio milestones, and AI/ML job applications.</p>
        </div>
      </section>

      <section class="grid-12">
        <article class="vp-card col-span-5">
          <div class="flex-row-between">
            <h2 class="t-title-lg">Job readiness score</h2>
            <span class="t-headline-md text-success tabular-nums">${jobReadiness}%</span>
          </div>
          <div class="flex-col-gap-sm">
            <div class="flex-row-between t-body-sm"><span>Roadmap Technical Skills</span><span class="t-mono-sm text-blue tabular-nums">${m.overallPct}%</span></div>
            <div class="vp-progress-track"><div class="vp-progress-fill" style="width:${m.overallPct}%;"></div></div>

            <div class="flex-row-between t-body-sm"><span>Interview Prep</span><span class="t-mono-sm text-cyan tabular-nums">${m.interviewReadiness}%</span></div>
            <div class="vp-progress-track"><div class="vp-progress-fill cyan" style="width:${m.interviewReadiness}%;"></div></div>

            <div class="flex-row-between t-body-sm"><span>Resume &amp; Portfolio</span><span class="t-mono-sm text-success tabular-nums">${resumePct}%</span></div>
            <div class="vp-progress-track"><div class="vp-progress-fill success" style="width:${resumePct}%;"></div></div>
          </div>
        </article>

        <article class="vp-card col-span-7">
          <h2 class="t-title-lg">Resume &amp; portfolio checklist</h2>
          <div class="flex-col-gap-sm" style="gap:6px;">
            ${RESUME_CHECKLIST_ITEMS.map((item) => {
              const checked = !!appState.state.resumeChecks[item.id];
              return `
                <label class="vp-subcard" style="padding:10px 12px;display:flex;align-items:center;gap:10px;cursor:pointer;">
                  <input type="checkbox" class="vp-checkbox career-resume-chk" data-id="${item.id}" ${checked ? "checked" : ""}>
                  <span class="t-body-sm" style="${checked ? "text-decoration:line-through;color:var(--text-muted);" : ""}">${escapeHTML(item.label)}</span>
                </label>
              `;
            }).join("")}
          </div>
        </article>
      </section>

      <!-- Add Application Form -->
      <section class="vp-card">
        <h2 class="t-title-md">Log new job application</h2>
        <form id="careerAddForm" class="grid-metrics-4" style="align-items:end;">
          <label class="flex-col-gap-sm" style="gap:4px;">
            <span class="t-label-sm text-muted">Company</span>
            <input type="text" id="jobCompany" class="vp-input" placeholder="e.g. Hugging Face" required>
          </label>
          <label class="flex-col-gap-sm" style="gap:4px;">
            <span class="t-label-sm text-muted">Role</span>
            <input type="text" id="jobRole" class="vp-input" placeholder="e.g. ML Engineer" required>
          </label>
          <label class="flex-col-gap-sm" style="gap:4px;">
            <span class="t-label-sm text-muted">Notes / Next step</span>
            <input type="text" id="jobNotes" class="vp-input" placeholder="Referral / Assessment link">
          </label>
          <button type="submit" class="vp-btn vp-btn-primary">
            <span class="material-symbols-outlined icon-sm">add</span> Add application
          </button>
        </form>
      </section>

      <section class="vp-table-wrap">
        <div class="flex-row-between" style="padding:14px 16px;border-bottom:1px solid var(--border-hairline);">
          <h2 class="t-title-md">Application pipeline (${apps.length} logged)</h2>
          <span class="t-mono-sm text-muted">Target: ${escapeHTML(appState.state.profile.targetRole)}</span>
        </div>
        ${apps.length ? `
          <table class="vp-table">
            <thead>
              <tr><th>Company</th><th>Role</th><th>Applied</th><th>Status</th><th>Notes</th><th style="text-align:right;">Remove</th></tr>
            </thead>
            <tbody>
              ${apps.map((app) => `
                <tr>
                  <td><strong>${escapeHTML(app.company)}</strong></td>
                  <td>${escapeHTML(app.role)}</td>
                  <td class="t-mono-sm text-muted tabular-nums">${escapeHTML(app.appliedDate)}</td>
                  <td>
                    <select class="vp-select job-status-sel" data-id="${app.id}" style="width:auto;padding:4px 8px;font-size:12px;">
                      ${["Wishlist", "Applied", "Assessment", "Interview", "Offer", "Rejected"].map((st) => `<option value="${st}" ${app.status === st ? "selected" : ""}>${st}</option>`).join("")}
                    </select>
                  </td>
                  <td class="text-muted">${escapeHTML(app.notes || "—")}</td>
                  <td style="text-align:right;">
                    <button type="button" class="vp-icon-btn vp-icon-btn-sm text-error job-del-btn" data-id="${app.id}" title="Delete application">
                      <span class="material-symbols-outlined icon-sm">delete</span>
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        ` : `<div style="padding:32px;text-align:center;" class="t-body-sm text-muted">No applications logged yet. Add your first target company above.</div>`}
      </section>
    `;

    this.viewRoot.querySelectorAll(".career-resume-chk").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        if (e.target.checked) appState.state.resumeChecks[chk.dataset.id] = true;
        else delete appState.state.resumeChecks[chk.dataset.id];
        appState.saveState();
        this.renderCareer();
      });
    });

    document.getElementById("careerAddForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("jobCompany").value.trim();
      const role = document.getElementById("jobRole").value.trim();
      const notes = document.getElementById("jobNotes").value.trim();
      if (!company || !role) return;
      appState.state.jobApplications.unshift({
        id: "job_" + Date.now(),
        company,
        role,
        appliedDate: new Date().toISOString().split("T")[0],
        status: "Applied",
        notes
      });
      appState.saveState();
      this.showToast(`Added application for ${company}`);
      this.renderCareer();
    });

    this.viewRoot.querySelectorAll(".job-status-sel").forEach((sel) => {
      sel.addEventListener("change", () => {
        const target = appState.state.jobApplications.find((a) => a.id === sel.dataset.id);
        if (target) {
          target.status = sel.value;
          appState.saveState();
        }
      });
    });

    this.viewRoot.querySelectorAll(".job-del-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        appState.state.jobApplications = appState.state.jobApplications.filter((a) => a.id !== btn.dataset.id);
        appState.saveState();
        this.renderCareer();
      });
    });
  }

  // ==========================================================================
  // VIEW 11: ANALYTICS & PROGRESS (Stitch: analytics_progress)
  // ==========================================================================
  renderAnalytics() {
    const m = this.calculateMetrics();
    const weeksSlice = this.analyticsRange === "7d" ? SYLLABUS_DATA.slice(0, 4)
      : this.analyticsRange === "30d" ? SYLLABUS_DATA.slice(0, 10)
      : SYLLABUS_DATA;

    const maxWeekHours = 15;

    const achievements = [
      { label: "First Module", icon: "flag", unlocked: m.completedCount >= 1 },
      { label: "7-Day Streak", icon: "local_fire_department", unlocked: m.streak >= 7 },
      { label: "Phase 1 Clear", icon: "verified", unlocked: m.phaseStats[1].done === m.phaseStats[1].total },
      { label: "Phase 2 Clear", icon: "psychology", unlocked: m.phaseStats[2].done === m.phaseStats[2].total },
      { label: "10h Studied", icon: "schedule", unlocked: m.aggregateTotalHours >= 10 },
      { label: "Lab Shipped", icon: "deployed_code", unlocked: m.completedProjectsCount >= 1 }
    ];

    this.viewRoot.innerHTML = `
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">Analytics &amp; Progress</h1>
          <p class="t-body-md text-muted">Study velocity, domain mastery, and milestone tracking across the 20-week curriculum.</p>
        </div>
        <div class="vp-tablist">
          <button type="button" class="vp-tab an-range-tab ${this.analyticsRange === "7d" ? "active" : ""}" data-range="7d">W1–W4</button>
          <button type="button" class="vp-tab an-range-tab ${this.analyticsRange === "30d" ? "active" : ""}" data-range="30d">W1–W10</button>
          <button type="button" class="vp-tab an-range-tab ${this.analyticsRange === "20w" ? "active" : ""}" data-range="20w">20w Full</button>
        </div>
      </section>

      <section class="grid-metrics-4">
        <article class="vp-card vp-card-compact">
          <span class="t-label-sm text-muted">Total study hours</span>
          <div class="t-headline-md tabular-nums">${m.aggregateTotalHours.toFixed(1)}h</div>
          <span class="t-mono-sm text-success">${m.timerHours.toFixed(1)}h via focus timer</span>
        </article>
        <article class="vp-card vp-card-compact">
          <span class="t-label-sm text-muted">Learning streak</span>
          <div class="t-headline-md tabular-nums">${m.streak} days</div>
          <span class="t-mono-sm text-muted">Active study streak</span>
        </article>
        <article class="vp-card vp-card-compact">
          <span class="t-label-sm text-muted">Roadmap modules</span>
          <div class="t-headline-md tabular-nums">${m.completedCount} / ${m.totalTasks}</div>
          <span class="t-mono-sm text-cyan">Week ${m.currentWeek.weekNum} · ${m.overallPct}%</span>
        </article>
        <article class="vp-card vp-card-compact">
          <span class="t-label-sm text-muted">Avg assessment score</span>
          <div class="t-headline-md tabular-nums">${m.quizAvg}%</div>
          <span class="t-mono-sm text-muted">${appState.state.quizHistory.length} quizzes taken</span>
        </article>
      </section>

      <section class="grid-12" style="align-items:start;">
        <div class="col-span-8 flex-col-gap-md">
          <article class="vp-card">
            <div class="flex-row-between">
              <div>
                <h2 class="t-title-lg">Weekly completed hours</h2>
                <p class="t-body-sm text-muted">Completed module hours per week vs. 15h weekly syllabus pace</p>
              </div>
              <span class="t-mono-sm text-cyan">15h target</span>
            </div>
            <div class="velocity-chart-wrap">
              <div class="velocity-chart">
                <div class="velocity-bars">
                  <div class="velocity-target-line" style="bottom: 80%;"></div>
                  ${weeksSlice.map((w) => {
                    const hrs = w.days.filter((d) => appState.isTaskCompleted(d.id)).reduce((s, d) => s + d.hours, 0);
                    const barPct = Math.min(100, Math.round((hrs / maxWeekHours) * 100));
                    const isCur = w.weekNum === m.currentWeek.weekNum;
                    return `
                      <div class="velocity-col" title="Week ${w.weekNum}: ${hrs.toFixed(1)}h">
                        <span class="t-mono-sm text-muted tabular-nums" style="font-size:10px;">${hrs.toFixed(0)}h</span>
                        <div class="velocity-bar ${isCur ? "current" : ""}" style="height:${Math.max(4, barPct)}%;"></div>
                      </div>
                    `;
                  }).join("")}
                </div>
                <div class="velocity-labels t-mono-sm text-muted" style="font-size:10px;">
                  ${weeksSlice.map((w) => `<span class="${w.weekNum === m.currentWeek.weekNum ? "text-cyan" : ""}">W${w.weekNum}</span>`).join("")}
                </div>
              </div>
            </div>
          </article>

          <article class="vp-card">
            <h2 class="t-title-lg">20-Week module completion grid</h2>
            <div class="heatmap-scroll">
              <div class="heatmap-grid">
                ${SYLLABUS_DATA.map((week) => week.days.map((day) => {
                  const done = appState.isTaskCompleted(day.id);
                  return `<span class="heatmap-cell ${done ? "lvl-4" : ""}" title="W${week.weekNum} ${escapeHTML(day.dayCode)}: ${escapeHTML(day.title)}"></span>`;
                }).join("")).join("")}
              </div>
            </div>
          </article>
        </div>

        <div class="col-span-4 flex-col-gap-md">
          <article class="vp-card">
            <h2 class="t-title-lg">Phase mastery</h2>
            <div class="flex-col-gap-sm">
              ${[1, 2, 3, 4].map((p) => {
                const ps = m.phaseStats[p];
                const pct = Math.round((ps.done / ps.total) * 100) || 0;
                return `
                  <div>
                    <div class="flex-row-between t-body-sm" style="margin-bottom:4px;">
                      <span>${escapeHTML(ps.name)}</span>
                      <span class="t-mono-sm text-blue tabular-nums">${pct}%</span>
                    </div>
                    <div class="vp-progress-track"><div class="vp-progress-fill ${pct === 100 ? "success" : ""}" style="width:${pct}%;"></div></div>
                  </div>
                `;
              }).join("")}
            </div>
          </article>

          <article class="vp-card">
            <div class="flex-row-between">
              <h2 class="t-title-lg">Achievements</h2>
              <span class="t-mono-sm text-cyan tabular-nums">${achievements.filter((a) => a.unlocked).length} / ${achievements.length}</span>
            </div>
            <div class="grid-2">
              ${achievements.map((a) => `
                <div class="vp-subcard" style="padding:10px;display:flex;align-items:center;gap:6px;opacity:${a.unlocked ? 1 : 0.45};">
                  <span class="material-symbols-outlined icon-sm ${a.unlocked ? "text-warning" : "text-muted"}">${a.icon}</span>
                  <span class="t-label-sm">${a.label}</span>
                </div>
              `).join("")}
            </div>
          </article>
        </div>
      </section>
    `;

    this.viewRoot.querySelectorAll(".an-range-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        this.analyticsRange = tab.dataset.range;
        this.renderAnalytics();
      });
    });
  }

  // ==========================================================================
  // VIEW 12: BOOKMARKS & NOTES (Stitch: bookmarks_notes)
  // ==========================================================================
  renderBookmarks() {
    const bookmarkEntries = Object.values(appState.state.bookmarks || {});
    const noteEntries = Object.values(appState.state.notes || {});

    const allItems = [
      ...noteEntries.map((n) => ({
        kind: "note",
        id: n.id,
        badge: n.category || "Note",
        title: n.title || "Untitled Note",
        date: n.updatedAt || "",
        preview: n.content || "",
        weekRef: n.weekRef || "Personal Note",
        refId: n.id.startsWith("note_") ? n.id.replace("note_", "") : null
      })),
      ...bookmarkEntries.map((b) => ({
        kind: "bookmark",
        id: b.id,
        badge: b.type === "interview" ? "Interview Q&A" : "Bookmarked Lesson",
        title: b.title,
        date: b.createdAt || "",
        preview: b.meta || "",
        weekRef: b.meta || "",
        refId: b.refId,
        bType: b.type
      }))
    ];

    const filtered = allItems.filter((item) => {
      if (this.bookmarkTab === "notes") return item.kind === "note";
      if (this.bookmarkTab === "lessons") return item.bType === "lesson" || (item.kind === "note" && item.refId);
      if (this.bookmarkTab === "interview") return item.bType === "interview";
      return true;
    });

    if (!this.selectedNoteId || !filtered.some((i) => i.id === this.selectedNoteId)) {
      this.selectedNoteId = filtered[0]?.id || null;
    }
    const activeItem = filtered.find((i) => i.id === this.selectedNoteId) || null;

    this.viewRoot.innerHTML = `
      <section class="flex-row-between">
        <div>
          <h1 class="t-headline-lg">Bookmarks &amp; Notes</h1>
          <p class="t-body-md text-muted">Saved lessons, interview questions, and personal markdown study notes.</p>
        </div>
        <button type="button" id="bmNewNoteBtn" class="vp-btn vp-btn-primary vp-btn-sm">
          <span class="material-symbols-outlined icon-sm">note_add</span> New note
        </button>
      </section>

      <div class="vp-tablist">
        <button type="button" class="vp-tab bm-tab ${this.bookmarkTab === "all" ? "active" : ""}" data-tab="all">All (${allItems.length})</button>
        <button type="button" class="vp-tab bm-tab ${this.bookmarkTab === "notes" ? "active" : ""}" data-tab="notes">Notes (${noteEntries.length})</button>
        <button type="button" class="vp-tab bm-tab ${this.bookmarkTab === "lessons" ? "active" : ""}" data-tab="lessons">Lessons</button>
        <button type="button" class="vp-tab bm-tab ${this.bookmarkTab === "interview" ? "active" : ""}" data-tab="interview">Interview Q&amp;A</button>
      </div>

      ${filtered.length ? `
        <section class="grid-12" style="align-items:start;">
          <div class="col-span-5 flex-col-gap-sm">
            ${filtered.map((item) => `
              <article class="vp-card vp-card-compact vp-card-interactive bm-list-item ${item.id === this.selectedNoteId ? "vp-card-active" : ""}" data-id="${escapeHTML(item.id)}" style="cursor:pointer;">
                <div class="flex-row-between">
                  <span class="mono-tag text-cyan">${escapeHTML(item.badge)}</span>
                  <span class="t-mono-sm text-muted">${escapeHTML(item.date)}</span>
                </div>
                <h2 class="t-title-md">${escapeHTML(item.title)}</h2>
                <p class="t-body-sm text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(item.preview)}</p>
              </article>
            `).join("")}
          </div>

          <article class="vp-card col-span-7">
            ${activeItem ? `
              <div class="flex-row-between" style="padding-bottom:12px;border-bottom:1px solid var(--border-hairline);">
                <div class="flex-wrap-gap-sm">
                  <span class="material-symbols-outlined text-blue">bookmark</span>
                  <span class="t-mono-sm text-cyan">${escapeHTML(activeItem.weekRef)}</span>
                </div>
                <div class="flex-wrap-gap-xs">
                  ${activeItem.bType === "lesson" || (activeItem.kind === "note" && activeItem.refId) ? `
                    <button type="button" id="bmOpenLessonBtn" data-day="${escapeHTML(activeItem.refId)}" class="vp-btn vp-btn-secondary vp-btn-sm">Open lesson</button>
                  ` : ""}
                  <button type="button" id="bmDeleteBtn" class="vp-btn vp-btn-danger vp-btn-sm">Delete</button>
                </div>
              </div>

              ${activeItem.kind === "note" ? `
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Title</span>
                  <input type="text" id="bmEditTitle" class="vp-input" value="${escapeHTML(activeItem.title)}">
                </label>
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Content</span>
                  <textarea id="bmEditContent" rows="8" class="vp-textarea">${escapeHTML(activeItem.preview)}</textarea>
                </label>
                <div>
                  <button type="button" id="bmSaveNoteBtn" class="vp-btn vp-btn-primary vp-btn-sm">Save changes</button>
                </div>
              ` : `
                <h2 class="t-headline-md">${escapeHTML(activeItem.title)}</h2>
                <p class="t-body-md text-muted">${escapeHTML(activeItem.preview)}</p>
              `}
            ` : ""}
          </article>
        </section>
      ` : `
        <div class="vp-card" style="text-align:center;padding:48px;">
          <h2 class="t-title-md">No saved bookmarks or notes yet</h2>
          <p class="t-body-sm text-muted">Bookmark lessons in the roadmap, save interview Q&amp;As, or click "New note" above.</p>
        </div>
      `}
    `;

    this.viewRoot.querySelectorAll(".bm-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        this.bookmarkTab = tab.dataset.tab;
        this.renderBookmarks();
      });
    });

    this.viewRoot.querySelectorAll(".bm-list-item").forEach((el) => {
      el.addEventListener("click", () => {
        this.selectedNoteId = el.dataset.id;
        this.renderBookmarks();
      });
    });

    document.getElementById("bmNewNoteBtn")?.addEventListener("click", () => {
      const id = "custom_" + Date.now();
      appState.saveNote({
        id,
        title: "New Study Note",
        category: "Personal Note",
        weekRef: "General",
        tags: [],
        content: ""
      });
      this.bookmarkTab = "all";
      this.selectedNoteId = id;
      this.renderBookmarks();
    });

    document.getElementById("bmSaveNoteBtn")?.addEventListener("click", () => {
      if (!activeItem || activeItem.kind !== "note") return;
      const existing = appState.state.notes[activeItem.id] || { id: activeItem.id };
      appState.saveNote({
        ...existing,
        title: document.getElementById("bmEditTitle").value.trim() || "Untitled Note",
        content: document.getElementById("bmEditContent").value
      });
      this.showToast("Note saved.");
      this.renderBookmarks();
    });

    document.getElementById("bmDeleteBtn")?.addEventListener("click", () => {
      if (!activeItem) return;
      if (activeItem.kind === "note") appState.deleteNote(activeItem.id);
      else {
        delete appState.state.bookmarks[activeItem.id];
        appState.saveState();
      }
      this.selectedNoteId = null;
      this.showToast("Deleted.");
      this.renderBookmarks();
    });

    document.getElementById("bmOpenLessonBtn")?.addEventListener("click", (e) => {
      appState.state.selectedLessonId = e.currentTarget.dataset.day;
      appState.saveState();
      this.navigate("my-learning");
    });
  }

  // ==========================================================================
  // VIEW 13: SETTINGS & PROFILE (Stitch: settings_profile)
  // ==========================================================================
  renderSettings() {
    const p = appState.state.profile;
    const isDark = appState.state.theme !== "light";

    this.viewRoot.innerHTML = `
      <div>
        <h1 class="t-headline-lg">Settings &amp; Profile</h1>
        <p class="t-body-md text-muted">Manage your learner profile, daily study goals, theme, and local data backup.</p>
      </div>

      <section class="grid-12" style="align-items:start;">
        <div class="vp-card vp-card-compact col-span-4">
          <nav class="flex-col-gap-sm" style="gap:4px;">
            <a href="#settings" class="nav-link active">Account &amp; Profile</a>
            <span class="t-body-sm text-muted" style="padding:8px 10px;">All settings are persisted locally in <code>localStorage</code> under <code>AIML_TRACKER_STATE_V4</code>.</span>
          </nav>
        </div>

        <div class="col-span-8 flex-col-gap-md">
          <form id="settingsForm" class="flex-col-gap-md">
            <article class="vp-card">
              <h2 class="t-title-lg">Account &amp; profile</h2>
              <div class="grid-2">
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Display name</span>
                  <input type="text" id="setName" class="vp-input" value="${escapeHTML(p.name)}">
                </label>
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Email address</span>
                  <input type="email" id="setEmail" class="vp-input" value="${escapeHTML(p.email)}" placeholder="you@example.com">
                </label>
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Target role</span>
                  <input type="text" id="setRole" class="vp-input" value="${escapeHTML(p.targetRole)}">
                </label>
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">GitHub profile</span>
                  <input type="url" id="setGithub" class="vp-input t-mono-sm" value="${escapeHTML(p.githubUrl)}" placeholder="https://github.com/username">
                </label>
              </div>
            </article>

            <article class="vp-card">
              <h2 class="t-title-lg">Learning goals &amp; appearance</h2>
              <div class="grid-2">
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Daily study goal (hours)</span>
                  <select id="setDailyGoal" class="vp-select">
                    <option value="1" ${Number(p.dailyGoalHrs) === 1 ? "selected" : ""}>1.0 hour / day</option>
                    <option value="2" ${Number(p.dailyGoalHrs) === 2 ? "selected" : ""}>2.0 hours / day</option>
                    <option value="2.5" ${Number(p.dailyGoalHrs) === 2.5 ? "selected" : ""}>2.5 hours / day</option>
                    <option value="3" ${Number(p.dailyGoalHrs) === 3 ? "selected" : ""}>3.0 hours / day</option>
                  </select>
                </label>
                <label class="flex-col-gap-sm" style="gap:4px;">
                  <span class="t-label-sm text-muted">Color theme</span>
                  <select id="setTheme" class="vp-select">
                    <option value="dark" ${isDark ? "selected" : ""}>Dark (Obsidian)</option>
                    <option value="light" ${!isDark ? "selected" : ""}>Light</option>
                  </select>
                </label>
              </div>
              <div>
                <button type="submit" class="vp-btn vp-btn-primary">Save preferences</button>
              </div>
            </article>
          </form>

          <article class="vp-card">
            <h2 class="t-title-lg">Data backup &amp; reset</h2>
            <p class="t-body-sm text-muted">Export your learning progress, notes, and logged hours as JSON or restore from a backup.</p>
            <div class="flex-wrap-gap-sm">
              <button type="button" id="setExportBtn" class="vp-btn vp-btn-secondary vp-btn-sm">
                <span class="material-symbols-outlined icon-sm">download</span> Export JSON backup
              </button>
              <label class="vp-btn vp-btn-secondary vp-btn-sm" style="cursor:pointer;">
                <span class="material-symbols-outlined icon-sm">upload</span> Import JSON
                <input type="file" id="setImportInput" accept="application/json" hidden>
              </label>
              <button type="button" id="setResetAllBtn" class="vp-btn vp-btn-danger vp-btn-sm">
                <span class="material-symbols-outlined icon-sm">restart_alt</span> Reset all progress
              </button>
            </div>
          </article>
        </div>
      </section>
    `;

    document.getElementById("settingsForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      appState.state.profile.name = document.getElementById("setName").value.trim() || "AI/ML Learner";
      appState.state.profile.email = document.getElementById("setEmail").value.trim();
      appState.state.profile.targetRole = document.getElementById("setRole").value.trim() || "AI/ML Engineer";
      appState.state.profile.githubUrl = document.getElementById("setGithub").value.trim();
      appState.state.profile.dailyGoalHrs = parseFloat(document.getElementById("setDailyGoal").value) || 2.0;
      appState.state.theme = document.getElementById("setTheme").value;
      appState.saveState();
      this.applyTheme(appState.state.theme);
      this.syncHeaderProfile();
      this.showToast("Settings saved.");
    });

    document.getElementById("setExportBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(appState.state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `skillora-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.showToast("Backup exported.");
    });

    document.getElementById("setImportInput")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object") throw new Error("Invalid backup file");
          appState.state = { ...appState.getDefaultState(), ...parsed };
          appState.saveState();
          this.applyTheme(appState.state.theme);
          this.syncHeaderProfile();
          this.refreshGlobalMetrics();
          this.renderSettings();
          this.showToast("Progress imported successfully!");
        } catch (err) {
          this.showToast("Failed to import JSON backup.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("setResetAllBtn")?.addEventListener("click", () => {
      if (confirm("Are you sure you want to reset all progress, streak, and logged hours?")) {
        appState.resetAll();
        this.timer.reset();
        this.refreshGlobalMetrics();
        this.syncHeaderProfile();
        this.renderSettings();
        this.showToast("All progress reset.");
      }
    });
  }

  // ==========================================================================
  // TOAST NOTIFICATIONS
  // ==========================================================================
  showToast(message) {
    if (!this.toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="material-symbols-outlined icon-sm text-cyan">bolt</span><span>${escapeHTML(message)}</span>`;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 200ms ease";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }
}

// ==========================================================================
// 5. INITIALIZE APPLICATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  window.ui = new UIController();
});
