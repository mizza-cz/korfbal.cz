function initProgramCalendars() {
  const months = [
    "LEDEN",
    "ÚNOR",
    "BŘEZEN",
    "DUBEN",
    "KVĚTEN",
    "ČERVEN",
    "ČERVENEC",
    "SRPEN",
    "ZÁŘÍ",
    "ŘÍJEN",
    "LISTOPAD",
    "PROSINEC",
  ];

  const weekdays = [
    "NEDĚLE",
    "PONDĚLÍ",
    "ÚTERÝ",
    "STŘEDA",
    "ČTVRTEK",
    "PÁTEK",
    "SOBOTA",
  ];

  function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day, 12);

    return formatDate(date) === value ? date : null;
  }

  function createDateUrl(date) {
    const url = new URL(window.location.href);

    url.searchParams.set("date", formatDate(date));
    url.hash = "";

    return url.href;
  }

  document.querySelectorAll(".js-program-calendar").forEach((calendar) => {
    if (calendar.dataset.initialized === "true") return;

    const toggle = calendar.querySelector(".js-calendar-toggle");
    const panel = calendar.querySelector(".js-calendar-panel");
    const monthTitle = calendar.querySelector(".js-calendar-month");
    const daysContainer = calendar.querySelector(".js-calendar-days");

    if (!toggle || !panel || !monthTitle || !daysContainer) return;

    calendar.dataset.initialized = "true";

    const today = new Date();
    today.setHours(12, 0, 0, 0);

    const queryDate = new URL(window.location.href).searchParams.get("date");

    const selectedDate = parseDate(queryDate) || today;

    const selectedKey = formatDate(selectedDate);
    const todayKey = formatDate(today);

    const matchDates = new Set(
      (calendar.dataset.matchDates || "")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean)
    );

    let displayedMonth = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      1,
      12
    );

    calendar.querySelector(".js-calendar-weekday").textContent =
      weekdays[selectedDate.getDay()];

    calendar.querySelector(
      ".js-calendar-date"
    ).textContent = `${selectedDate.getDate()}. ${
      selectedDate.getMonth() + 1
    }. ${selectedDate.getFullYear()}`;

    calendar.querySelectorAll(".js-calendar-today").forEach((link) => {
      link.href = createDateUrl(today);
    });

    const previousDay = new Date(selectedDate);
    previousDay.setDate(previousDay.getDate() - 1);

    const nextDay = new Date(selectedDate);
    nextDay.setDate(nextDay.getDate() + 1);

    calendar.querySelector(".js-calendar-previous-day").href =
      createDateUrl(previousDay);

    calendar.querySelector(".js-calendar-next-day").href =
      createDateUrl(nextDay);

    function renderMonth() {
      const year = displayedMonth.getFullYear();
      const month = displayedMonth.getMonth();

      monthTitle.textContent = `${months[month]} ${year}`;

      const firstDay = new Date(year, month, 1, 12);
      const offset = (firstDay.getDay() + 6) % 7;
      const fragment = document.createDocumentFragment();

      for (let index = 0; index < 42; index += 1) {
        const date = new Date(year, month, index - offset + 1, 12);
        const key = formatDate(date);
        const link = document.createElement("a");
        const labels = [
          date.toLocaleDateString("cs-CZ", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        ];

        link.className = "programCalendar__day";
        link.href = createDateUrl(date);
        link.textContent = date.getDate();

        if (date.getMonth() !== month) {
          link.classList.add("programCalendar__day--outside");
        }

        if (matchDates.has(key)) {
          link.classList.add("programCalendar__day--match");
          labels.push("Zápasy");
        }

        if (key === selectedKey) {
          link.classList.add("programCalendar__day--selected");
          labels.push("Vybraný den");
        }

        if (key === todayKey) {
          link.setAttribute("aria-current", "date");
          labels.push("Dnes");
        }

        link.setAttribute("aria-label", labels.join(". "));
        fragment.appendChild(link);
      }

      daysContainer.replaceChildren(fragment);
    }

    function closeCalendar(restoreFocus = false) {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Otevřít kalendář");

      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener("click", () => {
      if (!panel.hidden) {
        closeCalendar();
        return;
      }

      displayedMonth = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        1,
        12
      );

      renderMonth();

      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Zavřít kalendář");
    });

    calendar
      .querySelector(".js-calendar-previous-month")
      .addEventListener("click", () => {
        displayedMonth.setMonth(displayedMonth.getMonth() - 1);
        renderMonth();
      });

    calendar
      .querySelector(".js-calendar-next-month")
      .addEventListener("click", () => {
        displayedMonth.setMonth(displayedMonth.getMonth() + 1);
        renderMonth();
      });

    document.addEventListener("click", (event) => {
      if (!panel.hidden && !calendar.contains(event.target)) {
        closeCalendar();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) {
        closeCalendar(true);
      }
    });

    calendar.addEventListener("focusout", (event) => {
      if (!calendar.contains(event.relatedTarget)) {
        closeCalendar();
      }
    });

    renderMonth();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProgramCalendars);
} else {
  initProgramCalendars();
}
