const DEFAULT_FOCUS_SECONDS = 25 * 60;
const TEST_FOCUS_SECONDS = null; // 예: 10으로 바꾸면 10초 집중 테스트가 가능합니다.
const STORED_TEST_SECONDS = Number(localStorage.getItem("wakpoo:testFocusSeconds"));
const FOCUS_DURATION_SECONDS =
  TEST_FOCUS_SECONDS ?? (Number.isFinite(STORED_TEST_SECONDS) && STORED_TEST_SECONDS > 0 ? STORED_TEST_SECONDS : DEFAULT_FOCUS_SECONDS);
const STORAGE_KEY = "wakpoo:history-state:v1";
const TODAY_TARGET_COUNT = 7;
const BASE_TODAY_CRUSHED = 2;

const currentTodo = {
  title: "UNIKER 2주차 과제 정리",
  category: "학업",
  deadline: "마감 3시간 전 격파!",
  wakpooName: "집중 스페셜 왁뿌",
};

const mockLogs = {
  period: [
    {
      date: "7월 13일 (월)",
      dateFull: "2026년 7월 13일",
      title: "전공 책 3챕터 요약 정리하기",
      completedAt: "20:30",
      deadline: "마감 3시간 전 격파!",
      tone: "urgent",
      focus: "90분 집중",
      focusMinutes: 90,
      category: "학업",
      wakpooName: "융합 스페셜 왁뿌",
    },
    {
      date: "",
      dateFull: "2026년 7월 13일",
      title: "교양 수업 과제 제출",
      completedAt: "15:30",
      deadline: "D-2 조기 격파",
      tone: "early",
      focus: "50분 집중",
      focusMinutes: 50,
      category: "학업",
      wakpooName: "기본 왁뿌",
    },
    {
      date: "07월 11일 (토)",
      dateFull: "2026년 7월 11일",
      title: "학생회비 영수증 증빙 업로드",
      completedAt: "11:00",
      deadline: "D-1 조기 격파",
      tone: "early",
      focus: "25분 집중",
      focusMinutes: 25,
      category: "일상",
      wakpooName: "스낵 왁뿌",
    },
    {
      date: "07월 10일 (금)",
      dateFull: "2026년 7월 10일",
      title: "UX 프로젝트 타겟 리서치 마감",
      completedAt: "18:00",
      deadline: "팀플 개인 Todo 완료",
      tone: "team",
      focus: "75분 집중",
      focusMinutes: 75,
      category: "팀플",
      wakpooName: "공동 왁뿌 데미지",
    },
    {
      date: "07월 09일 (목)",
      dateFull: "2026년 7월 9일",
      title: "영어 회화 5분 스피킹 녹음본 제출",
      completedAt: "23:45",
      deadline: "마감 30분 전 격파!",
      tone: "urgent",
      focus: "25분 집중",
      focusMinutes: 25,
      category: "학업",
      wakpooName: "기본 왁뿌",
    },
  ],
  repeat: [
    {
      date: "7월 14일 (화)",
      dateFull: "2026년 7월 14일",
      title: "아침 스트레칭 루틴",
      completedAt: "08:20",
      deadline: "4일 연속 반복 격파",
      tone: "success",
      focus: "15분 집중",
      focusMinutes: 15,
      category: "건강",
      wakpooName: "루틴 왁뿌",
    },
    {
      date: "7월 13일 (월)",
      dateFull: "2026년 7월 13일",
      title: "전공 용어 20개 복습",
      completedAt: "21:10",
      deadline: "반복 Todo 3회차 완료",
      tone: "success",
      focus: "25분 집중",
      focusMinutes: 25,
      category: "학업",
      wakpooName: "반복 왁뿌",
    },
    {
      date: "07월 12일 (일)",
      dateFull: "2026년 7월 12일",
      title: "물 1.5L 마시기 체크",
      completedAt: "22:00",
      deadline: "D-day 루틴 격파",
      tone: "early",
      focus: "10분 집중",
      focusMinutes: 10,
      category: "건강",
      wakpooName: "스낵 왁뿌",
    },
  ],
  focus: [
    {
      date: "7월 13일 (월)",
      dateFull: "2026년 7월 13일",
      title: "기말고사 오답 노트 정리",
      completedAt: "19:10",
      deadline: "90분 집중 성공",
      tone: "success",
      focus: "90분 집중",
      focusMinutes: 90,
      category: "학업",
      wakpooName: "집중 스페셜 왁뿌",
    },
    {
      date: "07월 11일 (토)",
      dateFull: "2026년 7월 11일",
      title: "팀플 발표 대본 다듬기",
      completedAt: "16:40",
      deadline: "50분 집중 성공",
      tone: "success",
      focus: "50분 집중",
      focusMinutes: 50,
      category: "팀플",
      wakpooName: "공동 왁뿌 데미지",
    },
    {
      date: "07월 10일 (금)",
      dateFull: "2026년 7월 10일",
      title: "교양 강의 다시 보기",
      completedAt: "14:05",
      deadline: "25분 집중 성공",
      tone: "success",
      focus: "25분 집중",
      focusMinutes: 25,
      category: "학업",
      wakpooName: "기본 왁뿌",
    },
  ],
};

const wakpooPositions = [
  { x: -40, y: 0 },
  { x: 158, y: 56 },
  { x: 278, y: 76 },
  { x: 22, y: 110 },
  { x: 120, y: 168 },
  { x: 241, y: 195 },
  { x: 43, y: 251 },
  { x: 158, y: 280 },
  { x: 289, y: 307 },
  { x: 64, y: 363 },
  { x: 207, y: 392 },
  { x: 317, y: 426 },
  { x: 8, y: 465 },
  { x: 120, y: 465 },
];

const screens = {
  history: document.querySelector('[data-screen="history"]'),
  pomodoro: document.querySelector('[data-screen="pomodoro"]'),
  archive: document.querySelector('[data-screen="archive"]'),
};

const carousel = document.querySelector("#stats-carousel");
const dots = document.querySelector("#carousel-dots");
const timelineList = document.querySelector("#timeline-list");
const archiveTrigger = document.querySelector(".archive-trigger");
const archiveClose = document.querySelector(".close-button");
const wakpooField = document.querySelector("#wakpoo-field");
const archiveDim = document.querySelector("#archive-dim");
const wakpooDetail = document.querySelector("#wakpoo-detail");
const detailBack = document.querySelector(".detail-back");
const todayCrushed = document.querySelector("#today-crushed");
const archiveTotal = document.querySelector("#archive-total");
const carouselPrev = document.querySelector(".carousel-control.prev");
const carouselNext = document.querySelector(".carousel-control.next");
const navButtons = [...document.querySelectorAll("[data-nav]")];
const focusTime = document.querySelector("#focus-time");
const focusStatus = document.querySelector("#focus-status");
const focusProgress = document.querySelector(".focus-progress");
const focusWakpoo = document.querySelector(".focus-wakpoo");
const focusClose = document.querySelector(".focus-close");
const focusExitDim = document.querySelector("#focus-exit-dim");
const focusExitModal = document.querySelector("#focus-exit-modal");
const focusButtons = {
  start: document.querySelector('[data-focus-action="start"]'),
  pause: document.querySelector('[data-focus-action="pause"]'),
  resume: document.querySelector('[data-focus-action="resume"]'),
  stop: document.querySelector('[data-focus-action="stop"]'),
};

let appState = loadState();
let statCards = [];
let archiveRecords = [];
let activeCardIndex = 0;
let scrollFrame = 0;
let dragState = null;
let focusTimer = null;
let focusState = {
  status: "idle",
  duration: FOCUS_DURATION_SECONDS,
  remaining: FOCUS_DURATION_SECONDS,
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.sessions)) {
      return { sessions: saved.sessions };
    }
  } catch (error) {
    console.warn("WAKPOO 기록을 불러오지 못했어요.", error);
  }
  return { sessions: [] };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.warn("WAKPOO 기록을 저장하지 못했어요.", error);
  }
}

function minutesTotal(logs) {
  return logs.reduce((sum, log) => sum + (log.focusMinutes || 0), 0);
}

function metricFocus(minutes) {
  if (minutes >= 60) {
    const hours = Math.round((minutes / 60) * 10) / 10;
    return `${hours}시간 집중`;
  }
  return `${minutes}분 집중`;
}

function buildStatCards() {
  const saved = appState.sessions;
  const periodLogs = [...saved, ...mockLogs.period];
  const repeatLogs = [...mockLogs.repeat];
  const focusLogs = [...saved, ...mockLogs.focus];

  return [
    {
      id: "period",
      title: "기간별 통계",
      tags: ["기간", "전체"],
      label: "융합 스페셜 왁뿌",
      metric: `총 ${periodLogs.length}회 격파 · ${metricFocus(minutesTotal(periodLogs))}`,
      logs: periodLogs,
    },
    {
      id: "repeat",
      title: "반복 Todo 통계",
      tags: ["반복", "루틴"],
      label: "반복 왁뿌",
      metric: `반복 Todo ${repeatLogs.length}회 · ${metricFocus(minutesTotal(repeatLogs))}`,
      logs: repeatLogs,
    },
    {
      id: "focus",
      title: "집중 통계",
      tags: ["집중", "성공"],
      label: "집중 스페셜 왁뿌",
      metric: `집중 성공 ${focusLogs.length}회 · ${metricFocus(minutesTotal(focusLogs))}`,
      logs: focusLogs,
    },
  ];
}

function buildArchiveRecords() {
  const combined = [...appState.sessions, ...mockLogs.period, ...mockLogs.repeat, ...mockLogs.focus];
  const seen = new Set();
  return combined.filter((record) => {
    const key = `${record.title}-${record.completedAt}-${record.dateFull}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function renderStats() {
  statCards = buildStatCards();
  carousel.innerHTML = statCards
    .map(
      (card, index) => `
        <article class="stat-card stat-${card.id}" data-card-index="${index}" aria-label="${card.title}">
          <div class="stat-tags">
            ${card.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <h2>${card.label}</h2>
          <strong>${card.metric}</strong>
        </article>
      `,
    )
    .join("");

  dots.innerHTML = statCards.map(() => "<span></span>").join("");
  setActiveCard(Math.min(activeCardIndex, statCards.length - 1), { scroll: true, render: true });
}

function renderTimeline(logs = statCards[activeCardIndex]?.logs || []) {
  if (!logs.length) {
    timelineList.innerHTML = '<li class="timeline-empty">아직 완료된 집중 기록이 없어요.</li>';
    return;
  }

  timelineList.innerHTML = logs
    .map(
      (log) => `
        <li class="timeline-item">
          ${log.date ? `<p class="log-date">${log.date}</p>` : ""}
          <div class="log-row">
            <p class="log-title">${log.title}</p>
            <span class="log-time">${log.completedAt}</span>
          </div>
          ${log.deadline ? `<p class="log-deadline ${log.tone || ""}">${log.deadline}</p>` : ""}
        </li>
      `,
    )
    .join("");
}

function renderArchive() {
  archiveRecords = buildArchiveRecords();
  archiveTotal.textContent = String(58 + appState.sessions.length);

  wakpooField.innerHTML = wakpooPositions
    .map((position, index) => {
      const recordIndex = index % archiveRecords.length;
      return `
        <button
          class="wakpoo-orb wakpoo-orb-${index % 5}"
          type="button"
          style="left: ${position.x}px; top: ${position.y}px;"
          data-record-index="${recordIndex}"
          aria-label="획득한 왁뿌 ${index + 1} 상세 보기"
        ></button>
      `;
    })
    .join("");
}

function renderTodayCount() {
  const todayCount = appState.sessions.filter((record) => record.dateFull === formatFullDate(new Date())).length;
  todayCrushed.textContent = `${Math.min(BASE_TODAY_CRUSHED + todayCount, TODAY_TARGET_COUNT)}개`;
}

function setActiveCard(index, options = {}) {
  const nextIndex = Math.max(0, Math.min(index, statCards.length - 1));
  activeCardIndex = nextIndex;

  [...carousel.querySelectorAll(".stat-card")].forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === activeCardIndex);
  });

  [...dots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeCardIndex);
  });

  carouselPrev.disabled = activeCardIndex === 0;
  carouselNext.disabled = activeCardIndex === statCards.length - 1;

  if (options.render !== false) {
    renderTimeline(statCards[activeCardIndex]?.logs || []);
  }

  if (options.scroll) {
    scrollToCard(activeCardIndex, options.instant);
  }
}

function scrollToCard(index, instant = false) {
  const card = carousel.querySelector(`[data-card-index="${index}"]`);
  if (!card) return;
  const left = card.offsetLeft - (carousel.clientWidth - card.offsetWidth) / 2;
  carousel.scrollTo({ left, behavior: instant ? "auto" : "smooth" });
}

function syncActiveCardFromScroll() {
  const cards = [...carousel.querySelectorAll(".stat-card")];
  const center = carousel.scrollLeft + carousel.clientWidth / 2;
  let nextIndex = activeCardIndex;
  let nearest = Infinity;

  cards.forEach((card, index) => {
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    const distance = Math.abs(center - cardCenter);
    if (distance < nearest) {
      nearest = distance;
      nextIndex = index;
    }
  });

  if (nextIndex !== activeCardIndex) {
    setActiveCard(nextIndex, { scroll: false });
  }
}

function showScreen(screenName) {
  Object.entries(screens).forEach(([name, screen]) => {
    screen.hidden = name !== screenName;
  });

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.nav === screenName);
  });
}

function showHistory() {
  closeDetail();
  closeExitModal();
  showScreen("history");
  window.requestAnimationFrame(() => setActiveCard(activeCardIndex, { scroll: true, render: false, instant: true }));
}

function showArchive() {
  showScreen("archive");
  closeDetail();
}

function showPomodoro() {
  showScreen("pomodoro");
  updateFocusUi();
}

function showDetail(recordIndex) {
  const record = archiveRecords[recordIndex];
  if (!record) return;

  document.querySelector("#detail-date").textContent = record.dateFull;
  document.querySelector("#detail-title").textContent = record.title;
  document.querySelector("#detail-focus").textContent = record.focus;
  document.querySelector("#detail-category").textContent = record.category;
  document.querySelector(".detail-orb").style.setProperty("--orb-index", recordIndex % 5);
  archiveDim.hidden = false;
  wakpooDetail.hidden = false;
}

function closeDetail() {
  archiveDim.hidden = true;
  wakpooDetail.hidden = true;
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatDurationLabel(seconds) {
  if (seconds < 60) return `${seconds}초 집중`;
  return `${Math.round(seconds / 60)}분 집중`;
}

function formatShortDate(date) {
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${weekdays[date.getDay()]})`;
}

function formatFullDate(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

function formatClock(date) {
  return new Intl.DateTimeFormat("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function startFocus() {
  if (focusState.status === "success" || focusState.remaining <= 0) {
    focusState.remaining = focusState.duration;
  }

  focusState.status = "running";
  focusTimer = window.setInterval(tickFocus, 1000);
  updateFocusUi();
}

function tickFocus() {
  if (focusState.status !== "running") return;

  if (focusState.remaining <= 0) {
    completeFocus();
    return;
  }

  focusState.remaining -= 1;
  if (focusState.remaining <= 0) {
    focusState.remaining = 0;
    completeFocus();
  }

  updateFocusUi();
}

function pauseFocus() {
  if (focusState.status !== "running") return;
  clearFocusTimer();
  focusState.status = "paused";
  updateFocusUi();
}

function resumeFocus() {
  if (focusState.status !== "paused") return;
  focusState.status = "running";
  clearFocusTimer();
  focusTimer = window.setInterval(tickFocus, 1000);
  updateFocusUi();
}

function requestFocusExit() {
  if (focusState.status === "running" || focusState.status === "paused") {
    clearFocusTimer();
    focusState.status = "paused";
    updateFocusUi();
    showExitModal();
    return;
  }

  if (focusState.status === "success") {
    resetFocus();
  }
  showHistory();
}

function failFocusAndLeave() {
  clearFocusTimer();
  focusState.status = "idle";
  focusState.remaining = focusState.duration;
  closeExitModal();
  updateFocusUi("fail");
  showHistory();
}

function completeFocus() {
  clearFocusTimer();
  if (focusState.status === "success") return;

  focusState.status = "success";
  focusState.remaining = 0;
  const record = createFocusRecord();
  appState.sessions = [record, ...appState.sessions].slice(0, 12);
  saveState();
  activeCardIndex = 0;
  renderAll();
  updateFocusUi("success");
}

function createFocusRecord() {
  const now = new Date();
  const focusLabel = formatDurationLabel(focusState.duration);
  const focusMinutes = Math.max(1, Math.round(focusState.duration / 60));

  return {
    id: `focus-${now.getTime()}`,
    date: formatShortDate(now),
    dateFull: formatFullDate(now),
    title: currentTodo.title,
    completedAt: formatClock(now),
    deadline: `집중 성공 · ${currentTodo.deadline}`,
    tone: "success",
    focus: focusLabel,
    focusMinutes,
    category: currentTodo.category,
    wakpooName: currentTodo.wakpooName,
  };
}

function resetFocus() {
  clearFocusTimer();
  focusState.status = "idle";
  focusState.remaining = focusState.duration;
  updateFocusUi();
}

function clearFocusTimer() {
  if (focusTimer) {
    window.clearInterval(focusTimer);
    focusTimer = null;
  }
}

function showExitModal() {
  focusExitDim.hidden = false;
  focusExitModal.hidden = false;
}

function closeExitModal() {
  focusExitDim.hidden = true;
  focusExitModal.hidden = true;
}

function updateFocusUi(result) {
  focusTime.textContent = formatTime(focusState.remaining);
  focusTime.setAttribute("datetime", `PT${focusState.remaining}S`);

  const progress = 1 - focusState.remaining / focusState.duration;
  focusProgress.style.setProperty("--progress", `${Math.max(0, Math.min(progress, 1)) * 100}%`);
  focusWakpoo.classList.toggle("complete", focusState.status === "success");

  focusButtons.start.disabled = focusState.status === "running" || focusState.status === "paused";
  focusButtons.pause.disabled = focusState.status !== "running";
  focusButtons.resume.disabled = focusState.status !== "paused";
  focusButtons.stop.disabled = focusState.status === "idle";

  if (focusState.status === "idle") {
    focusButtons.start.textContent = "시작";
    focusStatus.innerHTML = "<span aria-hidden=\"true\">●</span> 왁뿌가 집중 시간을 기다리고 있어요.";
  } else if (focusState.status === "running") {
    focusButtons.start.textContent = "시작";
    focusStatus.innerHTML = "<span aria-hidden=\"true\">▶</span> 집중 중이에요. 미완성 왁뿌가 완성되고 있어요.";
  } else if (focusState.status === "paused") {
    focusButtons.start.textContent = "시작";
    focusStatus.innerHTML = "<span aria-hidden=\"true\">Ⅱ</span> 잠시 멈췄어요. 이어서 하면 기록이 유지돼요.";
  } else if (focusState.status === "success") {
    focusButtons.start.textContent = "다시 시작";
    focusButtons.stop.disabled = false;
    focusStatus.innerHTML = "<span aria-hidden=\"true\">✓</span> 집중 성공! 완료 왁뿌와 기록이 반영됐어요.";
  }

  focusStatus.classList.toggle("success", focusState.status === "success" || result === "success");
  focusStatus.classList.toggle("fail", result === "fail");
}

function renderAll() {
  renderStats();
  renderArchive();
  renderTodayCount();
}

renderAll();
updateFocusUi();

carousel.addEventListener("scroll", () => {
  window.cancelAnimationFrame(scrollFrame);
  scrollFrame = window.requestAnimationFrame(syncActiveCardFromScroll);
});

carousel.addEventListener("pointerdown", (event) => {
  dragState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    scrollLeft: carousel.scrollLeft,
  };
  carousel.setPointerCapture(event.pointerId);
  carousel.classList.add("dragging");
});

carousel.addEventListener("pointermove", (event) => {
  if (!dragState) return;
  carousel.scrollLeft = dragState.scrollLeft - (event.clientX - dragState.startX);
});

carousel.addEventListener("pointerup", () => {
  if (!dragState) return;
  dragState = null;
  carousel.classList.remove("dragging");
  window.setTimeout(() => setActiveCard(activeCardIndex, { scroll: true }), 80);
});

carouselPrev.addEventListener("click", () => setActiveCard(activeCardIndex - 1, { scroll: true }));
carouselNext.addEventListener("click", () => setActiveCard(activeCardIndex + 1, { scroll: true }));

archiveTrigger.addEventListener("click", showArchive);
archiveClose.addEventListener("click", showHistory);
detailBack.addEventListener("click", closeDetail);
archiveDim.addEventListener("click", closeDetail);
focusClose.addEventListener("click", requestFocusExit);

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.nav === "pomodoro") {
      showPomodoro();
    } else {
      showHistory();
    }
  });
});

Object.entries(focusButtons).forEach(([action, button]) => {
  button.addEventListener("click", () => {
    if (action === "start") startFocus();
    if (action === "pause") pauseFocus();
    if (action === "resume") resumeFocus();
    if (action === "stop") requestFocusExit();
  });
});

focusExitModal.addEventListener("click", (event) => {
  const action = event.target.closest("[data-exit-action]")?.dataset.exitAction;
  if (action === "continue") {
    closeExitModal();
    resumeFocus();
  }
  if (action === "leave") {
    failFocusAndLeave();
  }
});

wakpooField.addEventListener("click", (event) => {
  const target = event.target.closest(".wakpoo-orb");
  if (!target) return;
  showDetail(Number(target.dataset.recordIndex));
});
