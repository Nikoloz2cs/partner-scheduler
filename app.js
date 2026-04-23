function assignPartners(inputNames) {
    let names = [...inputNames];
    if (names.length % 2 === 1) names.push('Placeholder');
    const n = names.length;
    const schedule = [];
  
    for (let day = 0; day < n - 1; day++) {
      const pairs = [];
      for (let i = 0; i < n / 2; i++) {
        pairs.push([names[i], names[n - 1 - i]]);
      }
      names = [names[0], names[n - 1], ...names.slice(1, n - 1)];
      schedule.push(pairs);
    }
    return { schedule };
  }
  
  function parseNames(raw) {
    return raw.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
  }
  
  document.getElementById('generate-btn').addEventListener('click', () => {
    const raw = document.getElementById('name-input').value;
    const errEl = document.getElementById('error');
    const resultsEl = document.getElementById('results');
    errEl.textContent = '';
    resultsEl.innerHTML = '';
  
    const names = parseNames(raw);
    if (names.length < 2) { errEl.textContent = 'Need at least 2 names.'; return; }
  
    const unique = new Set(names.map(n => n.toLowerCase()));
    if (unique.size !== names.length) { errEl.textContent = 'Duplicate names found.'; return; }
  
    const { schedule } = assignPartners(names);
  
    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = `${names.length} people · ${schedule.length} days · ${Math.floor(names.length / 2)} pairs/day`;
    resultsEl.appendChild(meta);
  
    schedule.forEach((pairs, dayIdx) => {
      const card = document.createElement('div');
      card.className = 'day-card';
      card.innerHTML = `<div class="day-label">Day ${dayIdx + 1}</div>`;
  
      const grid = document.createElement('div');
      grid.className = 'pairs-grid';
  
      pairs.forEach(([p1, p2]) => {
        const pill = document.createElement('div');
        pill.className = 'pair-pill';
        pill.innerHTML = `<span>${p1}</span><span class="pair-vs">×</span><span>${p2}</span>`;
        grid.appendChild(pill);
      });
  
      card.appendChild(grid);
      resultsEl.appendChild(card);
    });
  });