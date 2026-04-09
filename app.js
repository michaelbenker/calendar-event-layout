// ── Sample Events ──────────────────────────────────────────────
// Dates are relative to "this week" so the prototype always looks current.

const today = new Date();
const monday = new Date(today);
monday.setDate(today.getDate() - ((today.getDay() + 6) % 7)); // current week's Monday

function day(offset) {
  const d = new Date(monday);
  d.setDate(monday.getDate() + offset);
  return d;
}

const sampleEvents = [
  // Single-day, timed events
  { title: 'Standup', start: setTime(day(0), 9, 0), end: setTime(day(0), 9, 30), color: 'green' },
  { title: 'Design Review', start: setTime(day(1), 14, 0), end: setTime(day(1), 15, 30), color: 'blue' },
  { title: 'Lunch mit Team', start: setTime(day(2), 12, 0), end: setTime(day(2), 13, 0), color: 'orange' },
  { title: '1:1 mit Chef', start: setTime(day(3), 10, 0), end: setTime(day(3), 10, 45), color: 'red' },
  { title: 'Retro', start: setTime(day(4), 16, 0), end: setTime(day(4), 17, 0), color: 'purple' },

  // Overlapping events (to test stacking)
  { title: 'Workshop A', start: setTime(day(2), 10, 0), end: setTime(day(2), 12, 0), color: 'blue' },
  { title: 'Workshop B', start: setTime(day(2), 10, 30), end: setTime(day(2), 11, 30), color: 'purple' },

  // Multi-day / all-day events
  { title: 'Konferenz Berlin', start: day(1), end: day(3), allDay: true, color: 'blue' },
  { title: 'Sprint 12', start: day(0), end: day(4), allDay: true, color: 'green' },
  { title: 'Feiertag', start: day(5), end: day(5), allDay: true, color: 'red' },
];

function setTime(date, h, m) {
  const d = new Date(date);
  d.setHours(h, m, 0, 0);
  return d;
}

// ── Utilities ──────────────────────────────────────────────────

const DAYS_DE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const DAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const MONTHS_DE = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

function formatDate(d) {
  return `${d.getDate()}. ${MONTHS_DE[d.getMonth()]}`;
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() &&
         a.getMonth() === b.getMonth() &&
         a.getDate() === b.getDate();
}

function dayIndex(date) {
  // Returns 0-6 index within the current week (0 = Monday)
  const diff = Math.round((date - monday) / (1000 * 60 * 60 * 24));
  return diff;
}

// ── Week View ──────────────────────────────────────────────────

function renderWeekView() {
  const container = document.getElementById('calendar-container');
  container.innerHTML = '';

  const grid = document.createElement('div');
  grid.className = 'week-view';

  // Header row
  const header = document.createElement('div');
  header.className = 'week-header';
  header.innerHTML = '<div class="cell"></div>';
  for (let i = 0; i < 7; i++) {
    const d = day(i);
    const isToday = sameDay(d, today);
    header.innerHTML += `<div class="cell" style="${isToday ? 'color:#1a73e8' : ''}">${DAYS_DE[i]} ${formatDate(d)}</div>`;
  }
  grid.appendChild(header);

  // All-day row
  const allDayRow = document.createElement('div');
  allDayRow.className = 'allday-row';
  allDayRow.innerHTML = '<div class="cell label">Ganztägig</div>';

  const allDayEvents = sampleEvents.filter(e => e.allDay);

  for (let i = 0; i < 7; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';

    allDayEvents.forEach((evt, evtIdx) => {
      const startIdx = Math.max(0, dayIndex(evt.start));
      const endIdx = Math.min(6, dayIndex(evt.end));

      if (i >= startIdx && i <= endIdx) {
        const span = document.createElement('div');
        span.className = `event event-multi event-color-${evt.color}`;
        span.style.top = `${evtIdx * 24 + 2}px`;

        if (startIdx === endIdx) {
          span.classList.add('single-span');
        } else if (i === startIdx) {
          span.classList.add('start');
          span.textContent = evt.title;
        } else if (i === endIdx) {
          span.classList.add('end');
        } else {
          span.classList.add('middle');
        }

        cell.appendChild(span);
      }
    });

    cell.style.minHeight = `${Math.max(40, allDayEvents.length * 26 + 4)}px`;
    allDayRow.appendChild(cell);
  }
  grid.appendChild(allDayRow);

  // Time slots (8:00 – 18:00)
  for (let hour = 8; hour <= 18; hour++) {
    const row = document.createElement('div');
    row.className = 'time-slot';
    row.innerHTML = `<div class="cell time-label">${hour}:00</div>`;

    for (let d = 0; d < 7; d++) {
      const cell = document.createElement('div');
      cell.className = 'cell';

      // Find timed events for this day/hour
      const timedEvents = sampleEvents.filter(e =>
        !e.allDay &&
        dayIndex(e.start) === d &&
        e.start.getHours() === hour
      );

      timedEvents.forEach((evt, idx) => {
        const durationHours = (evt.end - evt.start) / (1000 * 60 * 60);
        const el = document.createElement('div');
        el.className = `event event-single event-color-${evt.color}`;
        el.textContent = `${evt.title} (${evt.start.getHours()}:${String(evt.start.getMinutes()).padStart(2, '0')})`;
        el.style.height = `${durationHours * 48 - 4}px`;
        el.style.top = `${(evt.start.getMinutes() / 60) * 48}px`;

        // Offset overlapping events
        if (idx > 0) {
          el.style.left = `${idx * 30 + 2}px`;
          el.style.right = '2px';
          el.style.opacity = '0.9';
        }

        cell.appendChild(el);
      });

      row.appendChild(cell);
    }

    grid.appendChild(row);
  }

  container.appendChild(grid);
}

// ── Month View ─────────────────────────────────────────────────

function renderMonthView() {
  const container = document.getElementById('calendar-container');
  container.innerHTML = '';

  const grid = document.createElement('div');
  grid.className = 'month-view';

  // Header
  DAYS_DE.forEach(d => {
    const cell = document.createElement('div');
    cell.className = 'month-header-cell';
    cell.textContent = d;
    grid.appendChild(cell);
  });

  // Find first Monday of the month grid
  const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7; // days since Monday
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(gridStart.getDate() - startOffset);

  // Render 6 weeks
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(gridStart);
    cellDate.setDate(gridStart.getDate() + i);

    const cell = document.createElement('div');
    cell.className = 'month-day';
    if (cellDate.getMonth() !== today.getMonth()) cell.classList.add('outside');

    const numEl = document.createElement('div');
    numEl.className = 'day-number';
    if (sameDay(cellDate, today)) numEl.classList.add('today');
    numEl.textContent = cellDate.getDate();
    cell.appendChild(numEl);

    // Events for this day
    sampleEvents.forEach(evt => {
      const evtStart = evt.allDay ? evt.start : new Date(evt.start.getFullYear(), evt.start.getMonth(), evt.start.getDate());
      const evtEnd = evt.allDay ? evt.end : new Date(evt.end.getFullYear(), evt.end.getMonth(), evt.end.getDate());

      if (cellDate >= evtStart && cellDate <= evtEnd) {
        const el = document.createElement('div');

        if (evt.allDay) {
          el.className = `event event-multi event-color-${evt.color}`;
          const startIdx = dayIndex(evt.start);
          const endIdx = dayIndex(evt.end);
          const currentIdx = Math.round((cellDate - monday) / (1000 * 60 * 60 * 24));

          if (sameDay(evtStart, evtEnd)) {
            el.classList.add('single-span');
            el.textContent = evt.title;
          } else if (sameDay(cellDate, evtStart) || i % 7 === 0) {
            el.classList.add('start');
            el.textContent = evt.title;
          } else if (sameDay(cellDate, evtEnd)) {
            el.classList.add('end');
          } else {
            el.classList.add('middle');
          }
        } else {
          el.className = `event event-single event-color-${evt.color}`;
          const timeStr = `${evt.start.getHours()}:${String(evt.start.getMinutes()).padStart(2, '0')}`;
          el.textContent = `${timeStr} ${evt.title}`;
        }

        cell.appendChild(el);
      }
    });

    grid.appendChild(cell);
  }

  container.appendChild(grid);
}

// ── View Switching ─────────────────────────────────────────────

document.getElementById('btn-week').addEventListener('click', () => {
  document.getElementById('btn-week').classList.add('active');
  document.getElementById('btn-month').classList.remove('active');
  renderWeekView();
});

document.getElementById('btn-month').addEventListener('click', () => {
  document.getElementById('btn-month').classList.add('active');
  document.getElementById('btn-week').classList.remove('active');
  renderMonthView();
});

// Initial render
renderWeekView();
