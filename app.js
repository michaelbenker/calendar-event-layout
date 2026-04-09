// ── Eintägige Events: 6.–12. April 2026, je 2 pro Tag ────────

const singleEvents = [
  { date: 6, startTime: '14:00', endTime: '16:00', venue: 'Muffathalle', type: 'Konzert', artist: 'Moderat' },
  { date: 6, startTime: '20:00', endTime: '23:00', venue: 'Zenith', type: 'Party', artist: 'DJ Koze' },

  { date: 7, startTime: '10:00', endTime: '12:00', venue: 'Löwenbräukeller', type: 'Firmenfeier', artist: 'Bavaria Corporate Band' },
  { date: 7, startTime: '19:30', endTime: '22:00', venue: 'Circus Krone', type: 'Konzert', artist: 'Milky Chance' },

  { date: 8, startTime: '11:00', endTime: '13:00', venue: 'Backstage', type: 'Konzert', artist: 'Giant Rooks' },
  { date: 8, startTime: '21:00', endTime: '02:00', venue: 'Harry Klein', type: 'Party', artist: 'Âme' },

  { date: 9, startTime: '09:00', endTime: '17:00', venue: 'BMW Welt', type: 'Firmenfeier', artist: 'Münchner Symphoniker' },
  { date: 9, startTime: '20:30', endTime: '23:00', venue: 'Strom', type: 'Konzert', artist: 'Clueso' },

  { date: 10, startTime: '15:00', endTime: '18:00', venue: 'Olympiapark', type: 'Konzert', artist: 'Wanda' },
  { date: 10, startTime: '22:00', endTime: '04:00', venue: 'Blitz Club', type: 'Party', artist: 'Helena Hauff' },

  { date: 11, startTime: '12:00', endTime: '15:00', venue: 'Residenz München', type: 'Firmenfeier', artist: 'Café del Mundo' },
  { date: 11, startTime: '19:00', endTime: '22:30', venue: 'Tonhalle', type: 'Konzert', artist: 'AnnenMayKantereit' },

  { date: 12, startTime: '11:00', endTime: '14:00', venue: 'Gasteig HP8', type: 'Konzert', artist: 'Joris' },
  { date: 12, startTime: '17:00', endTime: '20:00', venue: 'Alte Kongresshalle', type: 'Party', artist: 'Bonobo' },
];

// ── Mehrtägige Events ─────────────────────────────────────────

const multiDayEvents = [
  {
    startDate: 7, startTime: '12:00',
    endDate: 11,  endTime: '18:00',
    venue: 'Messegelände Riem', type: 'Festival', artist: 'Munich Music Week'
  },
  {
    startDate: 9,  startTime: '18:00',
    endDate: 12,   endTime: '11:00',
    venue: 'Kulturzentrum Trudering', type: 'Festival', artist: 'Spring Beats Festival'
  },
];

// ── Render ────────────────────────────────────────────────────

const DAYS_DE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

// April 2026 grid: 5 weeks, starting Monday 30. März
const GRID_START = new Date(2026, 2, 30);
const WEEKS = 5;

function dateForCell(i) {
  const d = new Date(GRID_START);
  d.setDate(GRID_START.getDate() + i);
  return d;
}

// Which week-row (0-4) and day-in-week (0-6) for a given April day number
function weekAndCol(aprilDay) {
  // 1. April = cell index 2 (Wednesday), gridStart = 30. März
  const cellIndex = aprilDay + 1; // offset: day 1 → cell 2, etc.
  return {
    week: Math.floor(cellIndex / 7),
    col: cellIndex % 7
  };
}

// Assign vertical slots to multi-day events per week-row
// Returns: Map<weekIndex, Array<{evt, slot, startCol, endCol}>>
function layoutMultiDayEvents() {
  const weekSlots = new Map(); // weekIndex → array of slot assignments

  for (let w = 0; w < WEEKS; w++) {
    weekSlots.set(w, []);
  }

  multiDayEvents.forEach(evt => {
    const start = weekAndCol(evt.startDate);
    const end = weekAndCol(evt.endDate);

    for (let w = start.week; w <= end.week; w++) {
      const startCol = (w === start.week) ? start.col : 0;
      const endCol = (w === end.week) ? end.col : 6;

      // Find first free slot in this week
      const existing = weekSlots.get(w);
      let slot = 0;
      while (existing.some(e => e.slot === slot)) {
        slot++;
      }

      existing.push({ evt, slot, startCol, endCol });
    }
  });

  return weekSlots;
}

// Max slots used in each week (for placeholder spacing)
function maxSlotsPerWeek(weekSlots) {
  const result = {};
  for (let w = 0; w < WEEKS; w++) {
    const entries = weekSlots.get(w);
    result[w] = entries.length > 0 ? Math.max(...entries.map(e => e.slot)) + 1 : 0;
  }
  return result;
}

function render() {
  const cal = document.getElementById('calendar');
  const weekSlots = layoutMultiDayEvents();
  const maxSlots = maxSlotsPerWeek(weekSlots);

  // Header
  DAYS_DE.forEach(d => {
    const cell = document.createElement('div');
    cell.className = 'header-cell';
    cell.textContent = d;
    cal.appendChild(cell);
  });

  // Render 5 week-rows
  for (let w = 0; w < WEEKS; w++) {
    const row = document.createElement('div');
    row.className = 'week-row';

    // 7 day cells
    for (let col = 0; col < 7; col++) {
      const cellIndex = w * 7 + col;
      const cellDate = dateForCell(cellIndex);
      const dayNum = cellDate.getDate();
      const month = cellDate.getMonth();

      const cell = document.createElement('div');
      cell.className = 'day-cell';
      if (month !== 3) cell.classList.add('outside');

      // Day number
      const numEl = document.createElement('div');
      numEl.className = 'day-number';
      numEl.textContent = dayNum;
      if (month === 3 && dayNum === 9) numEl.classList.add('today');
      cell.appendChild(numEl);

      // Placeholder slots for multi-day events (reserve vertical space)
      const slotsNeeded = maxSlots[w] || 0;
      for (let s = 0; s < slotsNeeded; s++) {
        const placeholder = document.createElement('div');
        placeholder.className = 'multi-slot';
        cell.appendChild(placeholder);
      }

      // Single-day events (chronologically sorted)
      const eventsContainer = document.createElement('div');
      eventsContainer.className = 'events';

      if (month === 3) {
        const dayEvents = singleEvents
          .filter(e => e.date === dayNum)
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        dayEvents.forEach(evt => {
          const el = document.createElement('div');
          el.className = `event ${evt.type.toLowerCase()}`;
          el.innerHTML = `
            <div class="line1">${evt.startTime}–${evt.endTime} ${evt.venue} · ${evt.type}</div>
            <div class="line2">${evt.artist}</div>
          `;
          eventsContainer.appendChild(el);
        });
      }

      cell.appendChild(eventsContainer);
      row.appendChild(cell);
    }

    cal.appendChild(row);

    // Render multi-day blocks (absolute, on top of the week-row)
    // We need to wait for the row to be in the DOM to measure positions
    // Instead, use CSS calc: each column is 1/7 of the row width
    const entries = weekSlots.get(w);
    entries.forEach(({ evt, slot, startCol, endCol }) => {
      const block = document.createElement('div');
      block.className = `multi-block ${evt.type.toLowerCase()}`;

      // Position: top based on slot, left/right based on columns
      // day-number ~ 24px, each slot = 19px (18px + 1px margin)
      const topOffset = 26 + slot * 19;
      const leftPct = (startCol / 7) * 100;
      const widthPct = ((endCol - startCol + 1) / 7) * 100;

      block.style.top = `${topOffset}px`;
      block.style.left = `calc(${leftPct.toFixed(4)}% + 4px)`;
      block.style.width = `calc(${widthPct.toFixed(4)}% - 8px)`;

      block.innerHTML = `<span class="multi-label">${evt.artist} · ${evt.venue} · ${evt.type}</span>`;
      row.appendChild(block);
    });
  }
}

render();
