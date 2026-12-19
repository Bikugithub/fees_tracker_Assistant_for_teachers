import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";
import { TRANSLATIONS } from "./i18n.js";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

// Delimiters for zero-schema-change cloud sync of Area & Student Leave
const AREA_SEP = " ||AREA::";
const LEAVE_PREFIX = "[STUDENT_LEAVE::";

// Built-in National & State-Wise Holiday Templates (Month-Day format, applies to selected year)
const STATE_HOLIDAYS = {
  ALL_INDIA: {
    label: "All India (National)",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  WB: {
    label: "West Bengal",
    items: [
      { md: "01-12", title: "Swami Vivekananda Jayanti" },
      { md: "01-23", title: "Netaji Subhas Chandra Bose Jayanti" },
      { md: "01-26", title: "Republic Day" },
      { md: "02-02", title: "Saraswati Puja (Vasant Panchami)" },
      { md: "03-14", title: "Doljatra / Holi" },
      { md: "04-14", title: "Dr. B. R. Ambedkar Jayanti" },
      { md: "04-15", title: "Bengali New Year (Poila Boishakh)" },
      { md: "05-01", title: "May Day" },
      { md: "05-09", title: "Rabindra Jayanti" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "10-18", title: "Durga Puja (Saptami – Dashami)" },
      { md: "11-08", title: "Kali Puja / Diwali" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  AS: {
    label: "Assam",
    items: [
      { md: "01-14", title: "Magh Bihu" },
      { md: "01-26", title: "Republic Day" },
      { md: "04-14", title: "Bohag Bihu (Rongali Bihu)" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "10-18", title: "Kati Bihu" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  BR: {
    label: "Bihar",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "03-22", title: "Bihar Diwas" },
      { md: "04-14", title: "Ambedkar Jayanti" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-15", title: "Chhath Puja" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  DL: {
    label: "Delhi",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "03-14", title: "Holi" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-08", title: "Diwali" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  GJ: {
    label: "Gujarat",
    items: [
      { md: "01-14", title: "Makar Sankranti (Uttarayan)" },
      { md: "01-26", title: "Republic Day" },
      { md: "05-01", title: "Gujarat Foundation Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-08", title: "Diwali" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  KA: {
    label: "Karnataka",
    items: [
      { md: "01-14", title: "Makara Sankranti" },
      { md: "01-26", title: "Republic Day" },
      { md: "05-01", title: "May Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-01", title: "Kannada Rajyotsava" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  KL: {
    label: "Kerala",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "04-14", title: "Vishu" },
      { md: "05-01", title: "May Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "09-05", title: "Onam (Thiruvonam)" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-01", title: "Kerala Piravi" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  MH: {
    label: "Maharashtra",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "02-19", title: "Chhatrapati Shivaji Maharaj Jayanti" },
      { md: "05-01", title: "Maharashtra Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-08", title: "Diwali" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  OD: {
    label: "Odisha",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "04-01", title: "Utkal Dibasa (Odisha Day)" },
      { md: "04-14", title: "Maha Vishuba Sankranti" },
      { md: "06-15", title: "Raja Sankranti" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  RJ: {
    label: "Rajasthan",
    items: [
      { md: "01-26", title: "Republic Day" },
      { md: "03-30", title: "Rajasthan Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-08", title: "Diwali" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  TN: {
    label: "Tamil Nadu",
    items: [
      { md: "01-14", title: "Pongal" },
      { md: "01-26", title: "Republic Day" },
      { md: "04-14", title: "Tamil New Year" },
      { md: "05-01", title: "May Day" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "12-25", title: "Christmas Day" }
    ]
  },
  UP: {
    label: "Uttar Pradesh",
    items: [
      { md: "01-24", title: "Uttar Pradesh Foundation Day" },
      { md: "01-26", title: "Republic Day" },
      { md: "03-14", title: "Holi" },
      { md: "08-15", title: "Independence Day" },
      { md: "10-02", title: "Gandhi Jayanti" },
      { md: "11-08", title: "Diwali" },
      { md: "12-25", title: "Christmas Day" }
    ]
  }
};

const state = {
  user: null,
  profile: null,
  lang: localStorage.getItem("tt_lang") || "en",
  theme: localStorage.getItem("tt_theme") || "dark",
  authMode: "login",
  activeTab: "attendance",
  classes: [],
  activeClassId: localStorage.getItem("tt_active_class") || null,
  activeArea: "ALL",
  students: [],
  customDates: [],
  attendanceMap: {},
  feeMap: {},
  holidays: [],
  attMonth: new Date().getMonth() + 1,
  attYear: new Date().getFullYear(),
  feeYear: new Date().getFullYear(),
  holidayYear: new Date().getFullYear(),
  selectedHolidayState: "", // "" (Select your state) | "ALL_STATES" | state code
  deferredInstallPrompt: null
};

const $ = (id) => document.getElementById(id);

function t(key) {
  return TRANSLATIONS[state.lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function openModal(id) { $(id).classList.remove("hidden"); }
function closeModal(id) { $(id).classList.add("hidden"); }

/* --- Present/Past Date Guard Helpers (Blocks Future Dates in Attendance) --- */
function getTodayParts() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

function isFutureDate(year, month, day) {
  const today = getTodayParts();
  if (year !== today.year) return year > today.year;
  if (month !== today.month) return month > today.month;
  return day > today.day;
}

function isFutureMonth(year, month) {
  const today = getTodayParts();
  if (year !== today.year) return year > today.year;
  return month > today.month;
}

function clampAttendanceToPresent() {
  const today = getTodayParts();
  if (state.attYear > today.year) state.attYear = today.year;
  if (state.attYear === today.year && state.attMonth > today.month) {
    state.attMonth = today.month;
  }
}

// Parse & encode student Area cleanly inside existing students.name column
function parseStudentRow(row) {
  const raw = row.name || "";
  if (raw.includes(AREA_SEP)) {
    const [displayName, area] = raw.split(AREA_SEP);
    return { ...row, displayName: displayName.trim(), area: (area || "").trim() };
  }
  return { ...row, displayName: raw.trim(), area: "" };
}

function encodeStudentName(name, area) {
  const cleanName = name.trim();
  const cleanArea = (area || "").trim();
  return cleanArea ? `${cleanName}${AREA_SEP}${cleanArea}` : cleanName;
}

// Parse & encode Student Leave cleanly inside existing holidays table
function parseHolidayRow(row) {
  const rawTitle = row.title || "";
  if (row.category === "teacher" && rawTitle.startsWith(LEAVE_PREFIX)) {
    const endIdx = rawTitle.indexOf("]");
    if (endIdx > LEAVE_PREFIX.length) {
      const studentName = rawTitle.slice(LEAVE_PREFIX.length, endIdx).trim();
      const reason = rawTitle.slice(endIdx + 1).trim();
      return { ...row, uiCategory: "student_leave", studentName, displayTitle: reason || "Leave" };
    }
  }
  return { ...row, uiCategory: row.category, studentName: "", displayTitle: rawTitle };
}

function encodeStudentLeaveTitle(studentName, reason) {
  return `${LEAVE_PREFIX}${studentName.trim()}] ${reason.trim()}`;
}

function getFilteredStudents() {
  if (state.activeArea === "ALL") return state.students;
  if (state.activeArea === "__NONE__") return state.students.filter((s) => !s.area);
  return state.students.filter((s) => s.area.toLowerCase() === state.activeArea.toLowerCase());
}

function getCustomDatesStorageKey() {
  return `tt_att_dates_${state.activeClassId}_${state.attYear}_${state.attMonth}`;
}

function saveCustomDatesToLocal() {
  if (!state.activeClassId) return;
  localStorage.setItem(getCustomDatesStorageKey(), JSON.stringify(state.customDates));
}

function checkStandalonePWA() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  if (isStandalone) {
    $("btn-install").classList.add("hidden");
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  $("btn-theme").textContent = state.theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("tt_theme", state.theme);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  $("btn-lang").textContent = state.lang === "en" ? "বাংলা" : "EN";
  localStorage.setItem("tt_lang", state.lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[state.lang][key]) {
      el.textContent = TRANSLATIONS[state.lang][key];
    }
  });

  $("auth-name").placeholder = t("fullNamePlaceholder");
  $("auth-email").placeholder = t("emailPlaceholder");
  $("auth-password").placeholder = t("passwordPlaceholder");
  $("profile-name-input").placeholder = t("fullNamePlaceholder");
  $("profile-area-input").placeholder = t("areaPlaceholder");
  $("class-label-input").placeholder = t("classLabelPlaceholder");
  $("student-name-input").placeholder = t("studentNamePlaceholder");
  $("student-area-input").placeholder = t("studentAreaPlaceholder");
  $("student-fee-input").placeholder = t("monthlyFeePlaceholder");
  $("holiday-title-input").placeholder = t("holidayTitlePlaceholder");

  updateAuthModeUI();
  populateDateSelects();
  populateStateSelect();

  if (state.user) {
    renderProfile();
    renderClasses();
    renderAreaFilterBar();
    renderActiveModule();
  }
}

function populateDateSelects() {
  clampAttendanceToPresent();
  const today = getTodayParts();
  const months = TRANSLATIONS[state.lang].monthsFull;

  // Attendance Months: disable future months in current year
  $("att-month").innerHTML = months
    .map((m, i) => {
      const mNum = i + 1;
      const disabled = isFutureMonth(state.attYear, mNum) ? "disabled" : "";
      const selected = mNum === state.attMonth ? "selected" : "";
      return `<option value="${mNum}" ${selected} ${disabled}>${m}</option>`;
    })
    .join("");

  // Attendance Years: capped at current year (no future years accessible)
  const attYears = [];
  for (let y = today.year - 3; y <= today.year; y++) attYears.push(y);
  $("att-year").innerHTML = attYears
    .map((y) => `<option value="${y}" ${y === state.attYear ? "selected" : ""}>${y}</option>`)
    .join("");

  // Fees & Holiday Years: allow past and upcoming years
  const allYears = [];
  for (let y = today.year - 2; y <= today.year + 3; y++) allYears.push(y);
  const yearOptions = (selected) =>
    allYears.map((y) => `<option value="${y}" ${y === selected ? "selected" : ""}>${y}</option>`).join("");

  $("fee-year").innerHTML = yearOptions(state.feeYear);
  $("holiday-year-select").innerHTML = yearOptions(state.holidayYear);
}

function populateStateSelect() {
  const el = $("holiday-state-select");
  let html = `<option value="">${t("selectStateDefault")}</option>`;
  html += `<option value="ALL_STATES">${t("allStatesOption")}</option>`;
  Object.entries(STATE_HOLIDAYS).forEach(([code, info]) => {
    html += `<option value="${code}">${info.label}</option>`;
  });
  el.innerHTML = html;
  el.value = state.selectedHolidayState || "";
}

/* ==========================================================================
   AUTHENTICATION
   ========================================================================== */
function updateAuthModeUI() {
  const isSignup = state.authMode === "signup";
  $("auth-heading").textContent = isSignup ? t("signupTitle") : t("loginTitle");
  $("auth-submit").textContent = isSignup ? t("signUpBtn") : t("signInBtn");
  $("auth-toggle-mode").textContent = isSignup ? t("switchToLogin") : t("switchToSignup");
  $("auth-name-group").classList.toggle("hidden", !isSignup);
  $("auth-name").required = isSignup;
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  const errEl = $("auth-error");
  errEl.classList.add("hidden");

  const email = $("auth-email").value.trim();
  const password = $("auth-password").value;
  const fullName = $("auth-name").value.trim();
  const submitBtn = $("auth-submit");
  submitBtn.disabled = true;

  try {
    if (state.authMode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      });
      if (error) throw error;
      if (data.session) {
        showToast(t("authSuccessSignup"));
      } else {
        errEl.textContent = "Account created! Please check your email to confirm, then sign in.";
        errEl.classList.remove("hidden");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    }
  } catch (err) {
    errEl.textContent = err.message || "Authentication failed.";
    errEl.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
  }
}

/* ==========================================================================
   DATA LOADING (SUPABASE — ZERO SCHEMA CHANGES)
   ========================================================================== */
async function loadUserWorkspace() {
  $("loading-screen").classList.remove("hidden");
  try {
    const { data: prof } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", state.user.id)
      .maybeSingle();

    state.profile = prof || {
      id: state.user.id,
      full_name: state.user.user_metadata?.full_name || state.user.email.split("@")[0],
      area_covered: "",
      avatar_url: ""
    };

    if (prof?.preferred_lang && prof.preferred_lang !== state.lang) {
      state.lang = prof.preferred_lang;
      applyLanguage();
    }

    const { data: cls } = await supabase
      .from("classes")
      .select("*")
      .eq("teacher_id", state.user.id)
      .order("class_number", { ascending: true })
      .order("created_at", { ascending: true });

    state.classes = cls || [];

    if (!state.classes.some((c) => c.id === state.activeClassId)) {
      state.activeClassId = state.classes[0]?.id || null;
    }

    renderProfile();
    renderClasses();

    if (state.activeClassId) {
      await loadClassData();
    } else {
      state.students = [];
      updateStats();
      toggleWorkspaceVisibility();
    }
  } catch (err) {
    console.error(err);
    showToast(err.message || "Failed to load data");
  } finally {
    $("loading-screen").classList.add("hidden");
  }
}

async function loadClassData() {
  if (!state.activeClassId) return;
  localStorage.setItem("tt_active_class", state.activeClassId);

  const [studentsRes, holidaysRes] = await Promise.all([
    supabase
      .from("students")
      .select("*")
      .eq("class_id", state.activeClassId)
      .order("created_at", { ascending: true }),
    supabase
      .from("holidays")
      .select("*")
      .eq("teacher_id", state.user.id)
      .order("holiday_date", { ascending: true })
  ]);

  state.students = (studentsRes.data || []).map(parseStudentRow);
  state.holidays = (holidaysRes.data || []).map(parseHolidayRow);
  state.activeArea = "ALL";

  await Promise.all([loadAttendance(), loadFees()]);
  updateStats();
  populateAreaSuggestions();
  renderAreaFilterBar();
  toggleWorkspaceVisibility();
  renderActiveModule();
}

async function loadAttendance() {
  state.attendanceMap = {};
  state.customDates = [];
  if (!state.activeClassId) return;

  clampAttendanceToPresent();
  const daysInMonth = new Date(state.attYear, state.attMonth, 0).getDate();
  const startDate = `${state.attYear}-${String(state.attMonth).padStart(2, "0")}-01`;
  const endDate = `${state.attYear}-${String(state.attMonth).padStart(2, "0")}-${String(daysInMonth).padStart(2, "0")}`;

  const { data } = await supabase
    .from("attendance")
    .select("student_id, attendance_date, status")
    .eq("class_id", state.activeClassId)
    .gte("attendance_date", startDate)
    .lte("attendance_date", endDate);

  const dateSet = new Set();

  // Merge saved local custom dates (strip any future dates strictly after today)
  try {
    const saved = JSON.parse(localStorage.getItem(getCustomDatesStorageKey()) || "[]");
    saved.forEach((d) => {
      if (d >= 1 && d <= daysInMonth && !isFutureDate(state.attYear, state.attMonth, d)) {
        dateSet.add(d);
      }
    });
  } catch {}

  (data || []).forEach((row) => {
    const day = parseInt(row.attendance_date.split("-")[2], 10);
    if (day >= 1 && day <= daysInMonth && !isFutureDate(state.attYear, state.attMonth, day)) {
      dateSet.add(day);
      state.attendanceMap[`${row.student_id}_${day}`] = row.status;
    }
  });

  state.customDates = Array.from(dateSet).sort((a, b) => a - b);
  saveCustomDatesToLocal();
}

async function loadFees() {
  state.feeMap = {};
  if (!state.activeClassId) return;

  const { data } = await supabase
    .from("fee_payments")
    .select("student_id, month, is_paid")
    .eq("class_id", state.activeClassId)
    .eq("year", state.feeYear);

  (data || []).forEach((row) => {
    state.feeMap[`${row.student_id}_${row.month}`] = row.is_paid ? "paid" : "due";
  });
}

/* ==========================================================================
   RENDERING UI
   ========================================================================== */
function renderProfile() {
  const name = state.profile?.full_name || state.user?.email || "Teacher";
  const area = state.profile?.area_covered?.trim() || t("areaUnset");
  $("teacher-name-display").textContent = name;
  $("teacher-area-display").textContent = area;

  const imgEl = $("teacher-avatar");
  const fbEl = $("teacher-avatar-fallback");
  if (state.profile?.avatar_url) {
    imgEl.src = state.profile.avatar_url;
    imgEl.classList.remove("hidden");
    fbEl.classList.add("hidden");
  } else {
    imgEl.classList.add("hidden");
    fbEl.classList.remove("hidden");
    fbEl.textContent = name.charAt(0).toUpperCase();
  }
  populateAreaSuggestions();
}

function populateAreaSuggestions() {
  const set = new Set();
  const profileAreas = (state.profile?.area_covered || "").split(",");
  profileAreas.forEach((a) => { if (a.trim()) set.add(a.trim()); });
  state.students.forEach((s) => { if (s.area) set.add(s.area); });

  $("area-suggestions").innerHTML = Array.from(set)
    .map((a) => `<option value="${escapeHtml(a)}"></option>`)
    .join("");
}

function renderAreaFilterBar() {
  const bar = $("area-filter-bar");
  const pillsEl = $("area-filter-pills");

  const areaSet = new Set();
  let hasUnassigned = false;
  state.students.forEach((s) => {
    if (s.area) areaSet.add(s.area);
    else hasUnassigned = true;
  });

  const showBar = state.activeClassId && state.activeTab !== "holidays" && areaSet.size > 0;
  bar.classList.toggle("hidden", !showBar);
  if (!showBar) return;

  let html = `<button class="area-pill ${state.activeArea === "ALL" ? "active" : ""}" data-area="ALL">
    ${t("allAreas")} (${state.students.length})
  </button>`;

  Array.from(areaSet).sort().forEach((area) => {
    const cnt = state.students.filter((s) => s.area.toLowerCase() === area.toLowerCase()).length;
    const isActive = state.activeArea.toLowerCase() === area.toLowerCase();
    html += `<button class="area-pill ${isActive ? "active" : ""}" data-area="${escapeHtml(area)}">
      ${escapeHtml(area)} (${cnt})
    </button>`;
  });

  if (hasUnassigned) {
    const cnt = state.students.filter((s) => !s.area).length;
    html += `<button class="area-pill ${state.activeArea === "__NONE__" ? "active" : ""}" data-area="__NONE__">
      ${t("unassignedArea")} (${cnt})
    </button>`;
  }

  pillsEl.innerHTML = html;
}

function updateStats() {
  $("stat-classes").textContent = state.classes.length;
  $("stat-students").textContent = state.students.length;
}

function renderClasses() {
  const container = $("classes-list");
  $("btn-remove-class").classList.toggle("hidden", !state.activeClassId);

  if (!state.classes.length) {
    container.innerHTML = `<span class="muted small">${t("noClasses")}</span>`;
    return;
  }

  container.innerHTML = state.classes
    .map(
      (c) => `
      <button class="class-pill ${c.id === state.activeClassId ? "active" : ""}" data-class-id="${c.id}">
        ${escapeHtml(c.label)}
      </button>`
    )
    .join("");
}

function toggleWorkspaceVisibility() {
  const hasClass = !!state.activeClassId;
  $("no-class-empty").classList.toggle("hidden", hasClass);
  $("workspace-area").classList.toggle("hidden", !hasClass);
}

function renderActiveModule() {
  const activeClass = state.classes.find((c) => c.id === state.activeClassId);
  const classLabel = activeClass ? activeClass.label : "";

  $("attendance-class-title").textContent = `${t("tabAttendance")} — ${classLabel}`;
  $("fees-class-title").textContent = `${t("tabFees")} — ${classLabel}`;
  $("holiday-active-class-note").textContent = classLabel;

  document.querySelectorAll(".dock-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });

  $("panel-attendance").classList.toggle("hidden", state.activeTab !== "attendance");
  $("panel-fees").classList.toggle("hidden", state.activeTab !== "fees");
  $("panel-holidays").classList.toggle("hidden", state.activeTab !== "holidays");

  renderAreaFilterBar();

  if (state.activeTab === "attendance") renderAttendanceTable();
  if (state.activeTab === "fees") renderFeesTable();
  if (state.activeTab === "holidays") renderHolidays();
}

/* --- MODULE 1: CUSTOM-DATE ATTENDANCE TABLE (FUTURE DATES LOCKED) --- */
function renderAttendanceTable() {
  const table = $("attendance-table");
  const emptyEl = $("att-empty");
  const list = getFilteredStudents();

  if (!state.students.length) {
    table.innerHTML = "";
    emptyEl.textContent = t("noStudents");
    emptyEl.classList.remove("hidden");
    return;
  }

  if (!list.length) {
    table.innerHTML = "";
    emptyEl.textContent = t("noStudentsInArea");
    emptyEl.classList.remove("hidden");
    return;
  }

  if (!state.customDates.length) {
    table.innerHTML = "";
    emptyEl.textContent = t("noDatesYet");
    emptyEl.classList.remove("hidden");
    return;
  }

  emptyEl.classList.add("hidden");

  const monthShort = TRANSLATIONS[state.lang].monthsShort[state.attMonth - 1];
  let thead = `<thead><tr><th class="sticky-col">${t("studentName")}</th>`;

  state.customDates.forEach((d) => {
    const dt = new Date(state.attYear, state.attMonth - 1, d);
    const weekday = dt.toLocaleDateString(state.lang === "bn" ? "bn-IN" : "en-IN", { weekday: "short" });
    thead += `<th>
      <div class="date-th-wrap">
        <span>${d} ${monthShort}</span>
        <span class="date-weekday">${weekday}</span>
        <button class="btn-del-date" data-del-date="${d}" title="${t("delete")}">✕</button>
      </div>
    </th>`;
  });

  thead += `<th class="total-col">${t("totalPresent")}</th></tr></thead>`;

  let tbody = "<tbody>";
  list.forEach((s) => {
    let presentCount = 0;
    let cells = "";
    state.customDates.forEach((d) => {
      const future = isFutureDate(state.attYear, state.attMonth, d);
      const status = state.attendanceMap[`${s.id}_${d}`] || "";
      if (status === "present") presentCount++;
      const symbol = status === "present" ? "✓" : status === "absent" ? "✕" : "";
      cells += `<td>
        <button class="cell-btn ${status} ${future ? "future-disabled" : ""}" ${future ? "disabled" : ""} data-att-student="${s.id}" data-att-day="${d}" aria-label="Day ${d}">
          ${symbol}
        </button>
      </td>`;
    });

    const areaBadge = s.area ? `<span class="area-tag">${escapeHtml(s.area)}</span>` : "";

    tbody += `<tr>
      <td class="sticky-col">
        <div class="student-cell">
          <div class="student-meta">
            <span class="student-name-text">${escapeHtml(s.displayName)}</span>
            <div class="student-sub-row">${areaBadge}</div>
          </div>
          <button class="btn-del-student" data-del-student="${s.id}" title="${t("delete")}">✕</button>
        </div>
      </td>
      ${cells}
      <td class="total-col" id="att-total-${s.id}">${presentCount}/${state.customDates.length}</td>
    </tr>`;
  });
  tbody += "</tbody>";

  table.innerHTML = thead + tbody;
}

/* --- MODULE 2: MONTHLY FEES TABLE --- */
function renderFeesTable() {
  const table = $("fees-table");
  const emptyEl = $("fee-empty");
  const list = getFilteredStudents();

  if (!state.students.length) {
    table.innerHTML = "";
    emptyEl.textContent = t("noStudents");
    emptyEl.classList.remove("hidden");
    return;
  }

  if (!list.length) {
    table.innerHTML = "";
    emptyEl.textContent = t("noStudentsInArea");
    emptyEl.classList.remove("hidden");
    return;
  }

  emptyEl.classList.add("hidden");

  const monthsShort = TRANSLATIONS[state.lang].monthsShort;
  let thead = `<thead><tr><th class="sticky-col">${t("studentName")}</th>`;
  monthsShort.forEach((m) => { thead += `<th>${m}</th>`; });
  thead += `<th class="total-col">${t("totalAmount")}</th></tr></thead>`;

  const monthCollected = new Array(12).fill(0);
  const monthPaidCount = new Array(12).fill(0);
  const monthDueCount = new Array(12).fill(0);
  let grandTotalCollected = 0;
  let grandTotalDue = 0;

  let tbody = "<tbody>";

  list.forEach((s) => {
    const feeRate = Number(s.monthly_fee) || 0;
    let studentPaidTotal = 0;
    let studentDueTotal = 0;
    let cells = "";

    for (let m = 1; m <= 12; m++) {
      const status = state.feeMap[`${s.id}_${m}`] || "";
      if (status === "paid") {
        monthPaidCount[m - 1]++;
        monthCollected[m - 1] += feeRate;
        studentPaidTotal += feeRate;
        grandTotalCollected += feeRate;
      } else if (status === "due") {
        monthDueCount[m - 1]++;
        studentDueTotal += feeRate;
        grandTotalDue += feeRate;
      }

      const label = status === "paid" ? "✓" : status === "due" ? t("dueLabel") : "";
      cells += `<td>
        <button class="cell-btn ${status}" data-fee-student="${s.id}" data-fee-month="${m}" aria-label="${monthsShort[m - 1]}">
          ${label}
        </button>
      </td>`;
    }

    const areaBadge = s.area ? `<span class="area-tag">${escapeHtml(s.area)}</span>` : "";
    const feeSub = feeRate > 0 ? `<span class="student-fee-sub">₹${feeRate}/mo</span>` : "";
    const dueSub = studentDueTotal > 0 ? `<span class="total-amount-due">${t("dueLabel")} ₹${studentDueTotal}</span>` : "";

    tbody += `<tr>
      <td class="sticky-col">
        <div class="student-cell">
          <div class="student-meta">
            <span class="student-name-text">${escapeHtml(s.displayName)}</span>
            <div class="student-sub-row">${areaBadge}${feeSub}</div>
          </div>
          <button class="btn-del-student" data-del-student="${s.id}" title="${t("delete")}">✕</button>
        </div>
      </td>
      ${cells}
      <td class="total-col" id="fee-row-total-${s.id}">
        <span class="total-amount-paid">₹${studentPaidTotal}</span>
        ${dueSub}
      </td>
    </tr>`;
  });

  tbody += `<tr class="summary-row"><td class="sticky-col">${t("monthCollected")}</td>`;
  for (let i = 0; i < 12; i++) {
    tbody += `<td id="fee-sum-${i + 1}">
      <span class="total-amount-paid">₹${monthCollected[i]}</span>
      <span class="summary-sub">${monthPaidCount[i]}P · ${monthDueCount[i]}D</span>
    </td>`;
  }
  const grandDueHtml = grandTotalDue > 0 ? `<span class="total-amount-due">${t("dueLabel")} ₹${grandTotalDue}</span>` : "";
  tbody += `<td class="total-col" id="fee-grand-total">
    <span class="total-amount-paid">₹${grandTotalCollected}</span>
    ${grandDueHtml}
  </td></tr>`;

  tbody += `<tr class="add-more-row">
    <td class="sticky-col" colspan="14">
      <button class="link-btn" id="btn-inline-add-student">${t("addMoreStudent")}</button>
    </td>
  </tr>`;

  tbody += "</tbody>";
  table.innerHTML = thead + tbody;

  const inlineBtn = $("btn-inline-add-student");
  if (inlineBtn) inlineBtn.addEventListener("click", () => openModal("modal-student"));
}

/* --- MODULE 3: 3-SECTION HOLIDAYS (ALL NATIONAL & STATE HOLIDAYS SHOWN AT ONCE) --- */
function renderHolidays() {
  const teacherHolidays = state.holidays.filter(
    (h) => h.uiCategory === "teacher" && (!h.class_id || h.class_id === state.activeClassId)
  );
  const savedNational = state.holidays.filter((h) => h.uiCategory === "national_state");
  const studentLeaves = state.holidays.filter(
    (h) => h.uiCategory === "student_leave" && (!h.class_id || h.class_id === state.activeClassId)
  );

  const renderSavedList = (items, showStudentTag = false) => {
    if (!items.length) return `<p class="muted small">${t("noHolidays")}</p>`;
    return items
      .map(
        (h) => `
      <div class="holiday-item">
        <div>
          ${showStudentTag && h.studentName ? `<span class="holiday-item-student">${escapeHtml(h.studentName)}</span>` : ""}
          <div class="holiday-item-title">${escapeHtml(h.displayTitle)}</div>
          <div class="holiday-item-date">${formatDate(h.holiday_date)}</div>
        </div>
        <button class="btn-del-student" data-del-holiday="${h.id}" title="${t("delete")}">✕</button>
      </div>`
      )
      .join("");
  };

  $("holidays-teacher-list").innerHTML = renderSavedList(teacherHolidays);
  $("holidays-student-list").innerHTML = renderSavedList(studentLeaves, true);

  // National & State Holidays — show all selected state(s) at once + any saved custom holidays
  const natEl = $("holidays-national-list");
  const sel = state.selectedHolidayState;
  const yr = state.holidayYear;
  let natHtml = "";

  if (sel === "ALL_STATES") {
    Object.entries(STATE_HOLIDAYS).forEach(([_code, info]) => {
      natHtml += `<div class="holiday-state-group">
        <div class="holiday-state-group-title">
          <span>${escapeHtml(info.label)} (${yr})</span>
          <span>${info.items.length}</span>
        </div>
        ${info.items
          .map(
            (item) => `
          <div class="holiday-item">
            <div>
              <div class="holiday-item-title">${escapeHtml(item.title)}</div>
              <div class="holiday-item-date">${formatDate(`${yr}-${item.md}`)}</div>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
    });
  } else if (sel && STATE_HOLIDAYS[sel]) {
    const info = STATE_HOLIDAYS[sel];
    natHtml += `<div class="holiday-state-group">
      <div class="holiday-state-group-title">
        <span>${escapeHtml(info.label)} (${yr})</span>
        <span>${info.items.length}</span>
      </div>
      ${info.items
        .map(
          (item) => `
        <div class="holiday-item">
          <div>
            <div class="holiday-item-title">${escapeHtml(item.title)}</div>
            <div class="holiday-item-date">${formatDate(`${yr}-${item.md}`)}</div>
          </div>
        </div>`
        )
        .join("")}
    </div>`;
  }

  if (savedNational.length) {
    natHtml += `<div class="holiday-state-group">
      ${sel ? `<div class="holiday-state-group-title"><span>${t("savedCustomHolidays")}</span><span>${savedNational.length}</span></div>` : ""}
      ${renderSavedList(savedNational)}
    </div>`;
  }

  natEl.innerHTML = natHtml || `<p class="muted small">${t("noHolidays")}</p>`;
}

/* ==========================================================================
   INTERACTIVE ACTIONS (SUPABASE SYNC + ANIMATIONS)
   ========================================================================== */
async function toggleAttendance(studentId, day, btnEl) {
  if (isFutureDate(state.attYear, state.attMonth, day)) {
    showToast(t("futureDateBlocked"));
    return;
  }

  const key = `${studentId}_${day}`;
  const current = state.attendanceMap[key] || "";
  const next = current === "" ? "present" : current === "present" ? "absent" : "";

  if (next === "") delete state.attendanceMap[key];
  else state.attendanceMap[key] = next;

  btnEl.classList.remove("present", "absent", "anim-paid", "anim-due", "anim-clear");
  void btnEl.offsetWidth;
  if (next === "present") {
    btnEl.classList.add("present", "anim-paid");
    btnEl.textContent = "✓";
  } else if (next === "absent") {
    btnEl.classList.add("absent", "anim-due");
    btnEl.textContent = "✕";
  } else {
    btnEl.classList.add("anim-clear");
    btnEl.textContent = "";
  }

  let total = 0;
  state.customDates.forEach((d) => {
    if (state.attendanceMap[`${studentId}_${d}`] === "present") total++;
  });
  const totalEl = $(`att-total-${studentId}`);
  if (totalEl) totalEl.textContent = `${total}/${state.customDates.length}`;

  const dateStr = `${state.attYear}-${String(state.attMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  if (next === "") {
    await supabase
      .from("attendance")
      .delete()
      .eq("student_id", studentId)
      .eq("attendance_date", dateStr);
  } else {
    await supabase.from("attendance").upsert(
      {
        teacher_id: state.user.id,
        class_id: state.activeClassId,
        student_id: studentId,
        attendance_date: dateStr,
        status: next
      },
      { onConflict: "student_id,attendance_date" }
    );
  }
}

async function toggleFee(studentId, month, btnEl) {
  const key = `${studentId}_${month}`;
  const current = state.feeMap[key] || "";
  const next = current === "" ? "paid" : current === "paid" ? "due" : "";

  if (next === "") delete state.feeMap[key];
  else state.feeMap[key] = next;

  btnEl.classList.remove("paid", "due", "anim-paid", "anim-due", "anim-clear");
  void btnEl.offsetWidth;
  if (next === "paid") {
    btnEl.classList.add("paid", "anim-paid");
    btnEl.textContent = "✓";
  } else if (next === "due") {
    btnEl.classList.add("due", "anim-due");
    btnEl.textContent = t("dueLabel");
  } else {
    btnEl.classList.add("anim-clear");
    btnEl.textContent = "";
  }

  recalcFeeTotalsUI();

  if (next === "") {
    await supabase
      .from("fee_payments")
      .delete()
      .eq("student_id", studentId)
      .eq("year", state.feeYear)
      .eq("month", month);
  } else {
    await supabase.from("fee_payments").upsert(
      {
        teacher_id: state.user.id,
        class_id: state.activeClassId,
        student_id: studentId,
        year: state.feeYear,
        month,
        is_paid: next === "paid",
        paid_at: next === "paid" ? new Date().toISOString() : null
      },
      { onConflict: "student_id,year,month" }
    );
  }
}

function recalcFeeTotalsUI() {
  const list = getFilteredStudents();
  const monthCollected = new Array(12).fill(0);
  const monthPaidCount = new Array(12).fill(0);
  const monthDueCount = new Array(12).fill(0);
  let grandTotalCollected = 0;
  let grandTotalDue = 0;

  list.forEach((s) => {
    const feeRate = Number(s.monthly_fee) || 0;
    let sPaid = 0;
    let sDue = 0;
    for (let m = 1; m <= 12; m++) {
      const st = state.feeMap[`${s.id}_${m}`] || "";
      if (st === "paid") {
        monthPaidCount[m - 1]++;
        monthCollected[m - 1] += feeRate;
        sPaid += feeRate;
        grandTotalCollected += feeRate;
      } else if (st === "due") {
        monthDueCount[m - 1]++;
        sDue += feeRate;
        grandTotalDue += feeRate;
      }
    }
    const rowEl = $(`fee-row-total-${s.id}`);
    if (rowEl) {
      const dueSub = sDue > 0 ? `<span class="total-amount-due">${t("dueLabel")} ₹${sDue}</span>` : "";
      rowEl.innerHTML = `<span class="total-amount-paid">₹${sPaid}</span>${dueSub}`;
    }
  });

  for (let i = 0; i < 12; i++) {
    const sumEl = $(`fee-sum-${i + 1}`);
    if (sumEl) {
      sumEl.innerHTML = `<span class="total-amount-paid">₹${monthCollected[i]}</span>
        <span class="summary-sub">${monthPaidCount[i]}P · ${monthDueCount[i]}D</span>`;
    }
  }

  const grandEl = $("fee-grand-total");
  if (grandEl) {
    const grandDueHtml = grandTotalDue > 0 ? `<span class="total-amount-due">${t("dueLabel")} ₹${grandTotalDue}</span>` : "";
    grandEl.innerHTML = `<span class="total-amount-paid">₹${grandTotalCollected}</span>${grandDueHtml}`;
  }
}

/* --- Custom Attendance Date Picker Modal (Strictly Locks Future Dates) --- */
function openCustomDateModal() {
  clampAttendanceToPresent();
  const today = getTodayParts();
  const daysInMonth = new Date(state.attYear, state.attMonth, 0).getDate();
  const isCurrentMonth = state.attYear === today.year && state.attMonth === today.month;
  const maxAllowedDay = isCurrentMonth ? today.day : daysInMonth;

  const ym = `${state.attYear}-${String(state.attMonth).padStart(2, "0")}`;
  const picker = $("custom-date-picker");
  picker.min = `${ym}-01`;
  picker.max = `${ym}-${String(maxAllowedDay).padStart(2, "0")}`;
  picker.value = "";

  const grid = $("month-days-grid");
  let html = "";
  for (let d = 1; d <= daysInMonth; d++) {
    const future = isFutureDate(state.attYear, state.attMonth, d);
    const exists = state.customDates.includes(d);
    html += `<button type="button" class="day-chip ${exists ? "existing" : ""} ${future ? "future-disabled" : ""}" ${future ? "disabled" : ""} data-pick-day="${d}">${d}</button>`;
  }
  grid.innerHTML = html;
  openModal("modal-dates");
}

function handleSaveCustomDates(e) {
  e.preventDefault();
  const dateSet = new Set(state.customDates);
  let blockedFuture = false;

  const pickedDate = $("custom-date-picker").value;
  if (pickedDate) {
    const [y, m, d] = pickedDate.split("-").map(Number);
    if (isFutureDate(y, m, d)) {
      blockedFuture = true;
    } else if (y === state.attYear && m === state.attMonth) {
      dateSet.add(d);
    }
  }

  document.querySelectorAll("#month-days-grid .day-chip.selected").forEach((chip) => {
    const d = parseInt(chip.dataset.pickDay, 10);
    if (isFutureDate(state.attYear, state.attMonth, d)) {
      blockedFuture = true;
    } else {
      dateSet.add(d);
    }
  });

  if (blockedFuture) {
    showToast(t("futureDateBlocked"));
    return;
  }

  state.customDates = Array.from(dateSet).sort((a, b) => a - b);
  saveCustomDatesToLocal();
  closeModal("modal-dates");
  renderAttendanceTable();
  showToast(t("savedToast"));
}

async function handleRemoveDateColumn(day) {
  if (!confirm(t("confirmRemoveDate"))) return;
  const dateStr = `${state.attYear}-${String(state.attMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  await supabase
    .from("attendance")
    .delete()
    .eq("class_id", state.activeClassId)
    .eq("attendance_date", dateStr);

  state.customDates = state.customDates.filter((d) => d !== day);
  Object.keys(state.attendanceMap).forEach((k) => {
    if (k.endsWith(`_${day}`)) delete state.attendanceMap[k];
  });
  saveCustomDatesToLocal();
  renderAttendanceTable();
  showToast(t("deletedToast"));
}

/* --- Auto-Compress Avatar Image --- */
function compressImageFile(file, maxSize = 320, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let w = img.width;
        let h = img.height;
        if (w > h && w > maxSize) { h = Math.round((h * maxSize) / w); w = maxSize; }
        else if (h >= w && h > maxSize) { w = Math.round((w * maxSize) / h); h = maxSize; }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Image compression failed"))),
          "image/jpeg",
          quality
        );
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleSaveProfile(e) {
  e.preventDefault();
  const fullName = $("profile-name-input").value.trim();
  const area = $("profile-area-input").value.trim();
  const fileInput = $("profile-photo-input");
  let avatarUrl = state.profile?.avatar_url || "";

  try {
    if (fileInput.files && fileInput.files[0]) {
      const compressedBlob = await compressImageFile(fileInput.files[0]);
      const filePath = `${state.user.id}/avatar.jpg`;

      const { error: upErr } = await supabase.storage
        .from("avatars")
        .upload(filePath, compressedBlob, { upsert: true, contentType: "image/jpeg" });
      if (upErr) throw upErr;

      const { data: pub } = supabase.storage.from("avatars").getPublicUrl(filePath);
      avatarUrl = `${pub.publicUrl}?t=${Date.now()}`;
    }

    const { error } = await supabase.from("profiles").upsert(
      {
        id: state.user.id,
        full_name: fullName,
        area_covered: area,
        avatar_url: avatarUrl,
        preferred_lang: state.lang,
        updated_at: new Date().toISOString()
      },
      { onConflict: "id" }
    );
    if (error) throw error;

    state.profile = { ...state.profile, full_name: fullName, area_covered: area, avatar_url: avatarUrl };
    renderProfile();
    closeModal("modal-profile");
    showToast(t("savedToast"));
  } catch (err) {
    showToast(err.message || "Error saving profile");
  }
}

async function handleAddClass(e) {
  e.preventDefault();
  const num = parseInt($("class-number-input").value, 10);
  const customLabel = $("class-label-input").value.trim();
  const label = customLabel || `Class ${num}`;

  const { data, error } = await supabase
    .from("classes")
    .insert({ teacher_id: state.user.id, class_number: num, label })
    .select()
    .single();

  if (error) {
    showToast(error.message);
    return;
  }

  state.classes.push(data);
  state.classes.sort((a, b) => a.class_number - b.class_number);
  state.activeClassId = data.id;
  $("class-label-input").value = "";
  closeModal("modal-class");
  renderClasses();
  await loadClassData();
  showToast(t("savedToast"));
}

async function handleRemoveClass() {
  if (!state.activeClassId) return;
  if (!confirm(t("confirmDeleteClass"))) return;

  const { error } = await supabase.from("classes").delete().eq("id", state.activeClassId);
  if (error) {
    showToast(error.message);
    return;
  }

  state.classes = state.classes.filter((c) => c.id !== state.activeClassId);
  state.activeClassId = state.classes[0]?.id || null;
  renderClasses();
  if (state.activeClassId) {
    await loadClassData();
  } else {
    state.students = [];
    updateStats();
    toggleWorkspaceVisibility();
  }
  showToast(t("deletedToast"));
}

async function handleAddStudent(e) {
  e.preventDefault();
  const name = $("student-name-input").value.trim();
  const area = $("student-area-input").value.trim();
  const fee = parseFloat($("student-fee-input").value) || 0;
  if (!name || !state.activeClassId) return;

  const encodedName = encodeStudentName(name, area);

  const { data, error } = await supabase
    .from("students")
    .insert({
      teacher_id: state.user.id,
      class_id: state.activeClassId,
      name: encodedName,
      monthly_fee: fee
    })
    .select()
    .single();

  if (error) {
    showToast(error.message);
    return;
  }

  state.students.push(parseStudentRow(data));
  $("student-name-input").value = "";
  $("student-area-input").value = "";
  $("student-fee-input").value = "";
  closeModal("modal-student");
  updateStats();
  populateAreaSuggestions();
  renderAreaFilterBar();
  renderActiveModule();
  showToast(t("savedToast"));
}

async function handleDeleteStudent(studentId) {
  if (!confirm(t("confirmDeleteStudent"))) return;
  const { error } = await supabase.from("students").delete().eq("id", studentId);
  if (error) {
    showToast(error.message);
    return;
  }
  state.students = state.students.filter((s) => s.id !== studentId);
  updateStats();
  renderAreaFilterBar();
  renderActiveModule();
  showToast(t("deletedToast"));
}

async function handleAddHoliday(e) {
  e.preventDefault();
  const rawTitle = $("holiday-title-input").value.trim();
  const date = $("holiday-date-input").value;
  const uiCategory = $("holiday-cat-input").value;
  if (!rawTitle || !date) return;

  let dbCategory = uiCategory;
  let dbTitle = rawTitle;
  let dbClassId = null;

  if (uiCategory === "teacher") {
    dbClassId = state.activeClassId;
  } else if (uiCategory === "student_leave") {
    const studentName = $("holiday-student-select").value || "Student";
    dbCategory = "teacher";
    dbTitle = encodeStudentLeaveTitle(studentName, rawTitle);
    dbClassId = state.activeClassId;
  }

  const { data, error } = await supabase
    .from("holidays")
    .insert({
      teacher_id: state.user.id,
      class_id: dbClassId,
      title: dbTitle,
      holiday_date: date,
      category: dbCategory
    })
    .select()
    .single();

  if (error) {
    showToast(error.message);
    return;
  }

  state.holidays.push(parseHolidayRow(data));
  state.holidays.sort((a, b) => a.holiday_date.localeCompare(b.holiday_date));
  $("holiday-title-input").value = "";
  closeModal("modal-holiday");
  renderHolidays();
  showToast(t("savedToast"));
}

async function handleLoadStateHolidays() {
  const stateCode = $("holiday-state-select").value;
  if (!stateCode) {
    showToast(t("selectStateFirstToast"));
    return;
  }

  const year = parseInt($("holiday-year-select").value, 10) || new Date().getFullYear();
  let presetItems = [];

  if (stateCode === "ALL_STATES") {
    Object.values(STATE_HOLIDAYS).forEach((info) => {
      info.items.forEach((it) => {
        presetItems.push({ md: it.md, title: `${it.title} (${info.label})` });
      });
    });
  } else if (STATE_HOLIDAYS[stateCode]) {
    presetItems = STATE_HOLIDAYS[stateCode].items;
  }

  const existingKeys = new Set(
    state.holidays
      .filter((h) => h.uiCategory === "national_state")
      .map((h) => `${h.holiday_date}_${h.displayTitle.toLowerCase()}`)
  );

  const seenNew = new Set();
  const toInsert = [];
  presetItems.forEach((item) => {
    const dateStr = `${year}-${item.md}`;
    const k = `${dateStr}_${item.title.toLowerCase()}`;
    if (!existingKeys.has(k) && !seenNew.has(k)) {
      seenNew.add(k);
      toInsert.push({
        teacher_id: state.user.id,
        class_id: null,
        title: item.title,
        holiday_date: dateStr,
        category: "national_state"
      });
    }
  });

  if (!toInsert.length) {
    showToast(t("holidaysAlreadyLoadedToast"));
    return;
  }

  const { data, error } = await supabase.from("holidays").insert(toInsert).select();
  if (error) {
    showToast(error.message);
    return;
  }

  (data || []).forEach((r) => state.holidays.push(parseHolidayRow(r)));
  state.holidays.sort((a, b) => a.holiday_date.localeCompare(b.holiday_date));
  renderHolidays();
  showToast(t("holidaysLoadedToast"));
}

async function handleDeleteHoliday(holidayId) {
  if (!confirm(t("confirmDeleteHoliday"))) return;
  const { error } = await supabase.from("holidays").delete().eq("id", holidayId);
  if (error) {
    showToast(error.message);
    return;
  }
  state.holidays = state.holidays.filter((h) => h.id !== holidayId);
  renderHolidays();
  showToast(t("deletedToast"));
}

/* ==========================================================================
   DIRECT PDF DOWNLOAD & NATIVE SHARE (FIXED FULL-PAGE RENDER — NO CLIPPING)
   ========================================================================== */
function showPdfShareToast(pdfBlob, filename) {
  const el = $("toast");
  clearTimeout(showToast._timer);

  let canNativeShare = false;
  let pdfFile = null;
  try {
    pdfFile = new File([pdfBlob], filename, { type: "application/pdf" });
    canNativeShare = !!(navigator.canShare && navigator.canShare({ files: [pdfFile] }));
  } catch {}

  if (canNativeShare && pdfFile) {
    el.innerHTML = `<span>${escapeHtml(t("pdfReadyToast"))}</span>
      <button id="btn-toast-share-pdf" type="button" style="margin-left:10px;padding:4px 12px;border-radius:999px;border:none;background:#6378F0;color:#fff;font-weight:700;font-size:0.8rem;cursor:pointer;">
        ${state.lang === "bn" ? "শেয়ার করুন" : "Share PDF"}
      </button>`;
    el.classList.remove("hidden");

    const shareBtn = $("btn-toast-share-pdf");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        try {
          await navigator.share({
            files: [pdfFile],
            title: filename.replace(/\.pdf$/i, ""),
            text: `${t("appName")} — ${filename}`
          });
        } catch (err) {
          if (err && err.name !== "AbortError") {
            showToast("Share cancelled or unsupported on this browser.");
          }
        }
      });
    }
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 9000);
  } else {
    showToast(t("pdfReadyToast"));
  }
}

async function generateDirectPdf(reportHtml, filename) {
  if (typeof window.html2pdf === "undefined") {
    showToast("PDF engine still loading, please try again in 2 seconds.");
    return;
  }

  showToast(t("generatingPdf"));

  // Save current scroll and reset to top-left so html2canvas NEVER clips on mobile
  const prevScrollX = window.scrollX;
  const prevScrollY = window.scrollY;
  window.scrollTo(0, 0);

  const sheet = document.createElement("div");
  sheet.style.cssText = [
    "position:absolute",
    "top:0",
    "left:0",
    "width:1040px",
    "background:#ffffff",
    "color:#0f172a",
    "padding:24px 28px",
    "z-index:99999",
    "box-sizing:border-box",
    "font-family:'Inter','Noto Sans Bengali',sans-serif",
    "line-height:1.45"
  ].join(";");
  sheet.innerHTML = reportHtml;
  document.body.appendChild(sheet);

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 120)));

    const contentHeight = Math.ceil(sheet.scrollHeight) + 24;

    const pdfBlob = await window.html2pdf()
      .set({
        margin: [8, 8, 8, 8],
        filename,
        image: { type: "jpeg", quality: 0.96 },
        pagebreak: { mode: ["css", "legacy"], avoid: ["tr"] },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          scrollX: 0,
          scrollY: 0,
          x: 0,
          y: 0,
          width: 1040,
          height: contentHeight,
          windowWidth: 1040,
          windowHeight: contentHeight
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "landscape" }
      })
      .from(sheet)
      .outputPdf("blob");

    // Trigger direct PDF download
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);

    // Show interactive Share PDF option on mobile devices
    showPdfShareToast(pdfBlob, filename);
  } catch (err) {
    console.error(err);
    showToast("Could not generate PDF.");
  } finally {
    document.body.removeChild(sheet);
    window.scrollTo(prevScrollX, prevScrollY);
  }
}

function groupStudentsByArea(list) {
  const groups = {};
  list.forEach((s) => {
    const key = s.area || t("unassignedArea");
    if (!groups[key]) groups[key] = [];
    groups[key].push(s);
  });
  return groups;
}

function downloadAttendancePdf() {
  const activeClass = state.classes.find((c) => c.id === state.activeClassId);
  const teacherName = state.profile?.full_name || state.user?.email || "Teacher";
  const monthName = TRANSLATIONS[state.lang].monthsFull[state.attMonth - 1];
  const list = getFilteredStudents();

  if (!list.length) {
    showToast(t("noStudents"));
    return;
  }

  const grouped = groupStudentsByArea(list);
  const areaLine = state.activeArea === "ALL"
    ? (state.profile?.area_covered || "")
    : (state.activeArea === "__NONE__" ? t("unassignedArea") : state.activeArea);

  const dateHeaders = state.customDates
    .map((d) => `<th style="border:1px solid #cbd5e1;padding:6px 4px;background:#f1f5f9;color:#0f172a;">${d}</th>`)
    .join("");

  let sectionsHtml = "";
  Object.entries(grouped).forEach(([areaName, students]) => {
    let rows = "";
    students.forEach((s, idx) => {
      let present = 0;
      let absent = 0;
      const cells = state.customDates.map((d) => {
        const st = state.attendanceMap[`${s.id}_${d}`] || "";
        if (st === "present") present++;
        if (st === "absent") absent++;
        const bg = st === "present" ? "#dcfce7" : st === "absent" ? "#fee2e2" : "#ffffff";
        const col = st === "present" ? "#15803d" : st === "absent" ? "#b91c1c" : "#94a3b8";
        const txt = st === "present" ? "P" : st === "absent" ? "A" : "–";
        return `<td style="border:1px solid #cbd5e1;padding:6px 4px;text-align:center;background:${bg};color:${col};font-weight:700;">${txt}</td>`;
      }).join("");

      rows += `<tr>
        <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;color:#334155;">${idx + 1}</td>
        <td style="border:1px solid #cbd5e1;padding:6px 8px;font-weight:600;color:#0f172a;">${escapeHtml(s.displayName)}</td>
        ${cells}
        <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:700;color:#15803d;">${present}</td>
        <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:700;color:#b91c1c;">${absent}</td>
      </tr>`;
    });

    sectionsHtml += `
      <div style="margin-top:16px;">
        <div style="font-size:13px;font-weight:700;color:#1e293b;background:#e2e8f0;padding:6px 10px;border-radius:4px;margin-bottom:6px;">
          ${t("areaCovered")}: ${escapeHtml(areaName)} (${students.length})
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead>
            <tr>
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#0f172a;width:32px;">#</th>
              <th style="border:1px solid #cbd5e1;padding:6px 8px;background:#f1f5f9;color:#0f172a;text-align:left;">${t("studentName")}</th>
              ${dateHeaders}
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#15803d;">P</th>
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#b91c1c;">A</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  });

  const html = `
    <div style="border-bottom:2px solid #4f63d8;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <div style="font-size:22px;font-weight:700;color:#0f172a;">${escapeHtml(teacherName)}</div>
        <div style="font-size:13px;color:#475569;margin-top:2px;">
          ${escapeHtml(activeClass?.label || "")} ${areaLine ? " · " + escapeHtml(areaLine) : ""}
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:16px;font-weight:700;color:#4f63d8;">${t("tabAttendance")} — ${monthName} ${state.attYear}</div>
        <div style="font-size:12px;color:#64748b;">Total Days Tracked: ${state.customDates.length} · ${t("studentsCount")}: ${list.length}</div>
      </div>
    </div>
    ${sectionsHtml}
  `;

  const safeClass = (activeClass?.label || "Class").replace(/\s+/g, "_");
  generateDirectPdf(html, `Attendance_${safeClass}_${monthName}_${state.attYear}.pdf`);
}

function downloadFeesPdf() {
  const activeClass = state.classes.find((c) => c.id === state.activeClassId);
  const teacherName = state.profile?.full_name || state.user?.email || "Teacher";
  const monthsShort = TRANSLATIONS[state.lang].monthsShort;
  const currentMonthName = TRANSLATIONS[state.lang].monthsFull[new Date().getMonth()];
  const list = getFilteredStudents();

  if (!list.length) {
    showToast(t("noStudents"));
    return;
  }

  const grouped = groupStudentsByArea(list);
  const areaLine = state.activeArea === "ALL"
    ? (state.profile?.area_covered || "")
    : (state.activeArea === "__NONE__" ? t("unassignedArea") : state.activeArea);

  const monthHeaders = monthsShort
    .map((m) => `<th style="border:1px solid #cbd5e1;padding:6px 3px;background:#f1f5f9;color:#0f172a;">${m}</th>`)
    .join("");

  let grandCollected = 0;
  let grandDue = 0;
  const grandMonthCollected = new Array(12).fill(0);
  let sectionsHtml = "";

  Object.entries(grouped).forEach(([areaName, students]) => {
    let areaCollected = 0;
    let areaDue = 0;
    const areaMonthCollected = new Array(12).fill(0);
    let rows = "";

    students.forEach((s, idx) => {
      const rate = Number(s.monthly_fee) || 0;
      let sPaid = 0;
      let sDue = 0;

      const cells = monthsShort.map((_, i) => {
        const st = state.feeMap[`${s.id}_${i + 1}`] || "";
        if (st === "paid") {
          sPaid += rate;
          areaMonthCollected[i] += rate;
          grandMonthCollected[i] += rate;
        }
        if (st === "due") sDue += rate;
        const bg = st === "paid" ? "#dcfce7" : st === "due" ? "#fee2e2" : "#ffffff";
        const col = st === "paid" ? "#15803d" : st === "due" ? "#b91c1c" : "#94a3b8";
        const txt = st === "paid" ? "✓" : st === "due" ? "Due" : "–";
        return `<td style="border:1px solid #cbd5e1;padding:6px 3px;text-align:center;background:${bg};color:${col};font-weight:700;">${txt}</td>`;
      }).join("");

      areaCollected += sPaid;
      areaDue += sDue;
      grandCollected += sPaid;
      grandDue += sDue;

      rows += `<tr>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;color:#334155;">${idx + 1}</td>
        <td style="border:1px solid #cbd5e1;padding:6px 8px;font-weight:600;color:#0f172a;">${escapeHtml(s.displayName)}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;color:#334155;">₹${rate}</td>
        ${cells}
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;font-weight:700;color:#15803d;">₹${sPaid}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;font-weight:700;color:#b91c1c;">₹${sDue}</td>
      </tr>`;
    });

    const areaMonthTotalsCells = areaMonthCollected
      .map((amt) => `<td style="border:1px solid #cbd5e1;padding:5px 2px;text-align:center;font-weight:700;color:#15803d;background:#f8fafc;">₹${amt}</td>`)
      .join("");

    rows += `<tr>
      <td colspan="3" style="border:1px solid #cbd5e1;padding:6px 8px;font-weight:700;background:#f8fafc;color:#0f172a;">${t("monthCollected")}</td>
      ${areaMonthTotalsCells}
      <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;font-weight:700;color:#15803d;background:#f8fafc;">₹${areaCollected}</td>
      <td style="border:1px solid #cbd5e1;padding:6px;text-align:right;font-weight:700;color:#b91c1c;background:#f8fafc;">₹${areaDue}</td>
    </tr>`;

    sectionsHtml += `
      <div style="margin-top:16px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#1e293b;background:#e2e8f0;padding:6px 10px;border-radius:4px;margin-bottom:6px;">
          <span>${t("areaCovered")}: ${escapeHtml(areaName)} (${students.length})</span>
          <span>Collected: ₹${areaCollected} · Due: ₹${areaDue}</span>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:11.5px;">
          <thead>
            <tr>
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#0f172a;width:28px;">#</th>
              <th style="border:1px solid #cbd5e1;padding:6px 8px;background:#f1f5f9;color:#0f172a;text-align:left;">${t("studentName")}</th>
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#0f172a;">Fee</th>
              ${monthHeaders}
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#15803d;">Paid</th>
              <th style="border:1px solid #cbd5e1;padding:6px;background:#f1f5f9;color:#b91c1c;">Due</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  });

  const html = `
    <div style="border-bottom:2px solid #4f63d8;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <div style="font-size:22px;font-weight:700;color:#0f172a;">${escapeHtml(teacherName)}</div>
        <div style="font-size:13px;color:#475569;margin-top:2px;">
          ${escapeHtml(activeClass?.label || "")} ${areaLine ? " · " + escapeHtml(areaLine) : ""}
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:16px;font-weight:700;color:#4f63d8;">${t("tabFees")} — ${currentMonthName} ${state.feeYear}</div>
        <div style="font-size:13px;font-weight:700;color:#15803d;">Total Collected: ₹${grandCollected} <span style="color:#b91c1c;margin-left:10px;">Total Due: ₹${grandDue}</span></div>
      </div>
    </div>
    ${sectionsHtml}
  `;

  const safeClass = (activeClass?.label || "Class").replace(/\s+/g, "_");
  generateDirectPdf(html, `Monthly_Fees_${safeClass}_${currentMonthName}_${state.feeYear}.pdf`);
}

/* ==========================================================================
   CONTEXTUAL BILINGUAL APP GUIDE
   ========================================================================== */
function openGuide(sectionKey) {
  const defaultKey = !state.user ? "auth" : (state.activeClassId ? state.activeTab : "dashboard");
  const key = sectionKey || defaultKey;
  renderGuideContent(key);
  openModal("modal-guide");
}

function renderGuideContent(activeKey) {
  const tabs = TRANSLATIONS[state.lang].guideTabs;
  const guide = TRANSLATIONS[state.lang].guides[activeKey];

  $("guide-title").textContent = guide.title;
  $("guide-tabs").innerHTML = Object.entries(tabs)
    .map(
      ([k, label]) => `
      <button class="guide-tab-btn ${k === activeKey ? "active" : ""}" data-guide-key="${k}">
        ${label}
      </button>`
    )
    .join("");

  $("guide-steps").innerHTML = guide.steps.map((step) => `<li>${step}</li>`).join("");
}

/* ==========================================================================
   UTILITIES & EVENTS
   ========================================================================== */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function formatDate(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString(state.lang === "bn" ? "bn-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function wireEvents() {
  $("btn-lang").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "bn" : "en";
    applyLanguage();
    if (state.user) {
      supabase.from("profiles").update({ preferred_lang: state.lang }).eq("id", state.user.id);
    }
  });

  $("btn-theme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
  });

  $("btn-install").addEventListener("click", async () => {
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
    } else {
      showToast(t("installHint"));
    }
  });

  $("btn-guide").addEventListener("click", () => openGuide());
  $("guide-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-guide-key]");
    if (btn) renderGuideContent(btn.dataset.guideKey);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  // Auth
  $("auth-toggle-mode").addEventListener("click", () => {
    state.authMode = state.authMode === "login" ? "signup" : "login";
    $("auth-error").classList.add("hidden");
    updateAuthModeUI();
  });
  $("auth-form").addEventListener("submit", handleAuthSubmit);
  $("btn-signout").addEventListener("click", async () => {
    await supabase.auth.signOut();
  });

  // Profile Modal
  const openProfileModal = () => {
    $("profile-name-input").value = state.profile?.full_name || "";
    $("profile-area-input").value = state.profile?.area_covered || "";
    $("profile-photo-input").value = "";
    openModal("modal-profile");
  };
  $("btn-edit-profile").addEventListener("click", openProfileModal);
  $("avatar-trigger").addEventListener("click", openProfileModal);
  $("form-profile").addEventListener("submit", handleSaveProfile);

  // Classes
  $("btn-add-class").addEventListener("click", () => openModal("modal-class"));
  $("btn-empty-add-class").addEventListener("click", () => openModal("modal-class"));
  $("form-class").addEventListener("submit", handleAddClass);
  $("btn-remove-class").addEventListener("click", handleRemoveClass);

  $("classes-list").addEventListener("click", async (e) => {
    const pill = e.target.closest("[data-class-id]");
    if (!pill || pill.dataset.classId === state.activeClassId) return;
    state.activeClassId = pill.dataset.classId;
    renderClasses();
    await loadClassData();
  });

  // Area Filter
  $("area-filter-pills").addEventListener("click", (e) => {
    const pill = e.target.closest("[data-area]");
    if (!pill) return;
    state.activeArea = pill.dataset.area;
    renderAreaFilterBar();
    renderActiveModule();
  });

  // Module Dock Tabs
  document.querySelectorAll(".dock-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      renderActiveModule();
    });
  });

  // Attendance Controls & Custom Dates (Future months/dates blocked)
  $("att-month").addEventListener("change", async (e) => {
    const nextMonth = parseInt(e.target.value, 10);
    if (isFutureMonth(state.attYear, nextMonth)) {
      showToast(t("futureDateBlocked"));
      populateDateSelects();
      return;
    }
    state.attMonth = nextMonth;
    await loadAttendance();
    renderAttendanceTable();
  });

  $("att-year").addEventListener("change", async (e) => {
    state.attYear = parseInt(e.target.value, 10);
    clampAttendanceToPresent();
    populateDateSelects();
    await loadAttendance();
    renderAttendanceTable();
  });

  $("btn-att-add-date").addEventListener("click", openCustomDateModal);
  $("month-days-grid").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-pick-day]");
    if (chip && !chip.disabled) chip.classList.toggle("selected");
  });
  $("form-dates").addEventListener("submit", handleSaveCustomDates);

  $("btn-att-add-student").addEventListener("click", () => openModal("modal-student"));
  $("btn-fee-add-student").addEventListener("click", () => openModal("modal-student"));
  $("form-student").addEventListener("submit", handleAddStudent);

  $("attendance-table").addEventListener("click", (e) => {
    const cellBtn = e.target.closest("[data-att-student]");
    if (cellBtn) {
      toggleAttendance(cellBtn.dataset.attStudent, parseInt(cellBtn.dataset.attDay, 10), cellBtn);
      return;
    }
    const delDateBtn = e.target.closest("[data-del-date]");
    if (delDateBtn) {
      handleRemoveDateColumn(parseInt(delDateBtn.dataset.delDate, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-student]");
    if (delBtn) handleDeleteStudent(delBtn.dataset.delStudent);
  });

  // Fee Controls
  $("fee-year").addEventListener("change", async (e) => {
    state.feeYear = parseInt(e.target.value, 10);
    await loadFees();
    renderFeesTable();
  });

  $("fees-table").addEventListener("click", (e) => {
    const cellBtn = e.target.closest("[data-fee-student]");
    if (cellBtn) {
      toggleFee(cellBtn.dataset.feeStudent, parseInt(cellBtn.dataset.feeMonth, 10), cellBtn);
      return;
    }
    const delBtn = e.target.closest("[data-del-student]");
    if (delBtn) handleDeleteStudent(delBtn.dataset.delStudent);
  });

  // Direct PDF Downloads
  $("btn-att-pdf").addEventListener("click", downloadAttendancePdf);
  $("btn-fee-pdf").addEventListener("click", downloadFeesPdf);

  // Holidays & Student Leave (Instant Show All + State Selector)
  $("btn-add-holiday").addEventListener("click", () => {
    $("holiday-date-input").value = new Date().toISOString().split("T")[0];
    const sel = $("holiday-student-select");
    sel.innerHTML = state.students.length
      ? state.students.map((s) => `<option value="${escapeHtml(s.displayName)}">${escapeHtml(s.displayName)}</option>`).join("")
      : `<option value="Student">Student</option>`;
    $("holiday-student-field").classList.toggle("hidden", $("holiday-cat-input").value !== "student_leave");
    openModal("modal-holiday");
  });

  $("holiday-cat-input").addEventListener("change", (e) => {
    $("holiday-student-field").classList.toggle("hidden", e.target.value !== "student_leave");
  });

  $("holiday-state-select").addEventListener("change", (e) => {
    state.selectedHolidayState = e.target.value;
    renderHolidays();
  });

  $("btn-show-all-holidays").addEventListener("click", () => {
    state.selectedHolidayState = "ALL_STATES";
    $("holiday-state-select").value = "ALL_STATES";
    renderHolidays();
  });

  $("holiday-year-select").addEventListener("change", (e) => {
    state.holidayYear = parseInt(e.target.value, 10);
    renderHolidays();
  });

  $("form-holiday").addEventListener("submit", handleAddHoliday);
  $("btn-load-state-holidays").addEventListener("click", handleLoadStateHolidays);

  $("panel-holidays").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del-holiday]");
    if (delBtn) handleDeleteHoliday(delBtn.dataset.delHoliday);
  });
}

async function init() {
  checkStandalonePWA();
  applyTheme();
  applyLanguage();
  wireEvents();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  const syncSession = async (session) => {
    state.user = session?.user || null;
    $("loading-screen").classList.add("hidden");
    $("auth-view").classList.toggle("hidden", !!state.user);
    $("app-view").classList.toggle("hidden", !state.user);

    if (state.user) {
      await loadUserWorkspace();
    }
  };

  const { data: { session } } = await supabase.auth.getSession();
  await syncSession(session);

  supabase.auth.onAuthStateChange((_event, newSession) => {
    syncSession(newSession);
  });
}

init();
