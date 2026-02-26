
  /* ═══════════════════════════════════════
     DATA
  ═══════════════════════════════════════ */
  const barData = [
    { label:'01', cur:38, prev:55 },{ label:'02', cur:62, prev:44 },
    { label:'03', cur:45, prev:68 },{ label:'04', cur:80, prev:52 },
    { label:'05', cur:55, prev:38 },{ label:'06', cur:72, prev:60 },
    { label:'07', cur:90, prev:70 },{ label:'08', cur:48, prev:82 },
    { label:'09', cur:65, prev:55 },{ label:'10', cur:78, prev:45 },
    { label:'11', cur:55, prev:72 },{ label:'12', cur:95, prev:60 },
  ];

  const ordersData = [
    { id:'#ORD-001', customer:'Saige Fuentes', item:'Chicken Noodles', total:'USD 75.000', time:'08:15', status:'completed' },
    { id:'#ORD-002', customer:'Bowen Higgins', item:'Fresh Salad Bowl', total:'USD 45.000', time:'09:32', status:'pending' },
    { id:'#ORD-003', customer:'Leighton Kramer', item:'Hot Chicken Wings', total:'USD 90.000', time:'10:05', status:'completed' },
    { id:'#ORD-004', customer:'Kylan Gentry', item:'Smoothie Fruits', total:'USD 45.000', time:'11:18', status:'pending' },
    { id:'#ORD-005', customer:'Amelie Griffith', item:'Chicken Noodles', total:'USD 75.000', time:'12:00', status:'cancelled' },
    { id:'#ORD-006', customer:'Franklin Sierra', item:'Fresh Salad Bowl', total:'USD 45.000', time:'13:22', status:'completed' },
    { id:'#ORD-007', customer:'Marceline Avila', item:'Hot Chicken Wings', total:'USD 45.000', time:'14:10', status:'completed' },
    { id:'#ORD-008', customer:'Jaylen Blackwell ', item:'Smoothie Fruits', total:'USD 45.000', time:'15:47', status:'pending' },
  ];

  const topItems = [
    { name:'Chicken Noodles', pct:82, color:'#4361ee' },
    { name:'Hot Chicken Wings', pct:68, color:'#8b5cf6' },
    { name:'Fresh Salad Bowl', pct:55, color:'#10b981' },
    { name:'Smoothie Fruits', pct:40, color:'#f59e0b' },
  ];

  /* ═══════════════════════════════════════
     BUILD BAR CHART
  ═══════════════════════════════════════ */
  function buildBarChart() {
    const chart = document.getElementById('barChart');
    const labels = document.getElementById('barLabels');
    const maxVal = Math.max(...barData.map(d => Math.max(d.cur, d.prev)));

    barData.forEach(d => {
      const g = document.createElement('div');
      g.className = 'bar-group';

      const bCur = document.createElement('div');
      bCur.className = 'bar current';
      bCur.style.height = (d.cur / maxVal * 78) + 'px';
      bCur.title = `Current: ${d.cur}`;

      const bPrev = document.createElement('div');
      bPrev.className = 'bar prev';
      bPrev.style.height = (d.prev / maxVal * 78) + 'px';
      bPrev.title = `Previous: ${d.prev}`;

      g.appendChild(bCur);
      g.appendChild(bPrev);
      chart.appendChild(g);

      const lbl = document.createElement('div');
      lbl.className = 'chart-label';
      lbl.textContent = d.label;
      labels.appendChild(lbl);
    });
  }

  /* ═══════════════════════════════════════
     BUILD ORDER TABLE
  ═══════════════════════════════════════ */
  function buildTable(data) {
    const tbody = document.getElementById('orderTableBody');
    tbody.innerHTML = '';
    data.forEach(o => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span style="font-weight:700;color:var(--blue)">${o.id}</span></td>
        <td style="font-weight:600">${o.customer}</td>
        <td style="color:var(--text-2)">${o.item}</td>
        <td style="font-weight:700">${o.total}</td>
        <td style="color:var(--text-2)">${o.time}</td>
        <td><span class="status-badge ${o.status}">● ${o.status.charAt(0).toUpperCase()+o.status.slice(1)}</span></td>
        <td><button class="action-btn" onclick="showModal('report')">Details</button></td>
      `;
      tbody.appendChild(tr);
    });
  }

  /* ═══════════════════════════════════════
     BUILD REPORT ITEMS
  ═══════════════════════════════════════ */
  function buildReport() {
    const wrap = document.getElementById('reportItems');
    wrap.innerHTML = '';
    topItems.forEach(item => {
      wrap.innerHTML += `
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:12px;font-weight:600;width:140px;flex-shrink:0;">${item.name}</span>
          <div style="flex:1;height:7px;background:#e8eaf0;border-radius:99px;overflow:hidden;">
            <div style="height:100%;width:${item.pct}%;background:${item.color};border-radius:99px;"></div>
          </div>
          <span style="font-size:11px;font-weight:700;color:var(--text-2);width:30px;text-align:right;">${item.pct}%</span>
        </div>`;
    });
  }

  /* ═══════════════════════════════════════
     VIEW SWITCHING
  ═══════════════════════════════════════ */
  function switchView(view) {
    const dashView = document.getElementById('dashView');
    const tableView = document.getElementById('tableView');
    if (view === 'table') {
      dashView.style.display = 'none';
      tableView.classList.add('visible');
    } else {
      dashView.style.display = '';
      tableView.classList.remove('visible');
    }
  }

  /* ═══════════════════════════════════════
     MODALS
  ═══════════════════════════════════════ */
  const modalIds = { addMenu:'modalAddMenu', addOrder:'modalAddOrder', report:'modalReport', filter:'modalFilter' };

  function showModal(key) {
    const el = document.getElementById(modalIds[key]);
    if (!el) return;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeAllDropdowns();
  }

  function closeModal(key) {
    const el = document.getElementById(modalIds[key]);
    if (!el) return;
    el.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => {
        m.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  });

  /* ═══════════════════════════════════════
     FORM HANDLERS
  ═══════════════════════════════════════ */
  function handleAddMenu() {
    closeModal('addMenu');
    // Flash success feedback
    const fab = document.querySelector('.fab');
    fab.textContent = '✓';
    fab.style.background = 'var(--green)';
    setTimeout(() => { fab.textContent = '+'; fab.style.background = 'var(--blue)'; }, 2000);
  }

  function handleAddOrder() {
    // Add to table
    const newOrder = {
      id: '#ORD-00' + (ordersData.length + 1),
      customer: 'New Customer',
      item: 'Fresh Salad Bowl',
      total: 'USD 45.000',
      time: new Date().toTimeString().slice(0,5),
      status: 'pending'
    };
    ordersData.unshift(newOrder);
    buildTable(ordersData);
    closeModal('addOrder');
    switchView('table');
  }

  /* ═══════════════════════════════════════
     DROPDOWN
  ═══════════════════════════════════════ */
  function closeAllDropdowns() {
    document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.remove('open'));
  }

  document.getElementById('userPill').addEventListener('click', e => {
    e.stopPropagation();
    const dd = document.getElementById('userDropdown');
    dd.classList.toggle('open');
  });

  document.addEventListener('click', closeAllDropdowns);

  /* ═══════════════════════════════════════
     SIDEBAR (mobile)
  ═══════════════════════════════════════ */
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    sidebar.classList.add('open');
    overlay.classList.add('open');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });

  /* ═══════════════════════════════════════
     NAV ITEMS
  ═══════════════════════════════════════ */
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      // Close sidebar on mobile
      sidebar.classList.remove('open');
      overlay.classList.remove('open');

      const page = item.dataset.page;
      if (page === 'dashboard') switchView('dashboard');
      else if (page === 'food-order') switchView('table');
      else if (page === 'manage-menu') showModal('addMenu');
    });
  });

  /* ═══════════════════════════════════════
     SEARCH FILTER
  ═══════════════════════════════════════ */
  document.getElementById('searchInput').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    const filtered = ordersData.filter(o =>
      o.customer.toLowerCase().includes(q) ||
      o.item.toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q)
    );
    buildTable(filtered);
    if (q.length > 0) switchView('table');
  });

  /* ═══════════════════════════════════════
     NOTIFICATION BUTTON
  ═══════════════════════════════════════ */
  document.getElementById('notifBtn').addEventListener('click', () => {
    document.querySelector('.notif-dot').style.display = 'none';
  });

  /* ═══════════════════════════════════════
     INIT
  ═══════════════════════════════════════ */
  buildBarChart();
  buildTable(ordersData);
  buildReport();