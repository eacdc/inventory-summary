(function () {
  'use strict';

  // file:// (double-click / start index.html) has an empty hostname — treat as local.
  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.protocol === 'file:' ||
      !window.location.hostname ||
      /localhost|127\.0\.0\.1|^::1$/i.test(window.location.hostname));
  const API_BASE = isLocalHost ? 'http://localhost:3001/api' : 'https://cdcapi.onrender.com/api';

  const els = {
    tabItemwise: document.getElementById('tab-itemwise'),
    tabClientwise: document.getElementById('tab-clientwise'),
    tabClientSupplied: document.getElementById('tab-client-supplied'),
    clientSuppliedPanel: document.getElementById('client-supplied-panel'),
    clientSuppliedTableBody: document.getElementById('client-supplied-table-body'),
    filterClientSuppliedLabel: document.getElementById('filter-cs-label'),
    tabClientMonthly: document.getElementById('tab-client-monthly'),
    clientMonthlyPanel: document.getElementById('client-monthly-panel'),
    cmStockType: document.getElementById('cm-stock-type'),
    cmFromMonth: document.getElementById('cm-from-month'),
    cmToMonth: document.getElementById('cm-to-month'),
    cmSalesPerson: document.getElementById('cm-sales-person'),
    cmSearch: document.getElementById('cm-search'),
    cmHead: document.getElementById('cm-head'),
    cmBody: document.getElementById('cm-body'),
    cmFoot: document.getElementById('cm-foot'),
    tabPonoNoClient: document.getElementById('tab-pono-noclient'),
    tabAllSummary: document.getElementById('tab-all-summary'),
    tabStockBuffer: document.getElementById('tab-stock-buffer'),
    tabCategorywise: document.getElementById('tab-categorywise'),
    tabJobwise: document.getElementById('tab-jobwise'),
    tabDailyClosing: document.getElementById('tab-daily-closing'),
    dailyClosingPanel: document.getElementById('daily-closing-panel'),
    dailyClosingHead: document.getElementById('daily-closing-head'),
    dailyClosingBody: document.getElementById('daily-closing-body'),
    itemwisePanel: document.getElementById('itemwise-panel'),
    clientwisePanel: document.getElementById('clientwise-panel'),
    poPanel: document.getElementById('po-noclient-panel'),
    allSummaryPanel: document.getElementById('all-summary-panel'),
    stockBufferPanel: document.getElementById('stock-buffer-panel'),
    categorywisePanel: document.getElementById('categorywise-panel'),
    categorywiseCards: document.getElementById('categorywise-cards'),
    categorywiseHead: document.getElementById('categorywise-head'),
    categorywiseBody: document.getElementById('categorywise-body'),
    jobwisePanel: document.getElementById('jobwise-panel'),
    jobwiseBody: document.getElementById('jobwise-body'),
    jobwiseGroupBar: document.querySelector('.jobwise-group-bar'),
    stockBufferDeckle: document.getElementById('stock-buffer-deckle'),
    stockBufferGsm: document.getElementById('stock-buffer-gsm'),
    stockBufferQuality: document.getElementById('stock-buffer-quality'),
    stockBufferSizeL: document.getElementById('stock-buffer-sizel'),
    stockBufferBody: document.getElementById('stock-buffer-body'),
    stockBufferSearchForm: document.getElementById('stock-buffer-search-form'),
    btnStockBufferSearch: document.getElementById('btn-stock-buffer-search'),
    database: document.getElementById('database'),
    fromDate: document.getElementById('from-date'),
    toDate: document.getElementById('to-date'),
    btnLoad: document.getElementById('btn-load'),
    btnExportCurrent: document.getElementById('btn-export-current'),
    btnAllSummaryPreset: document.getElementById('btn-all-summary-preset'),
    btnExportAllSummary: document.getElementById('btn-export-all-summary'),
    status: document.getElementById('status'),
    tableBody: document.getElementById('table-body'),
    clientTableBody: document.getElementById('client-table-body'),
    poTableBody: document.getElementById('po-table-body'),
    allSummaryHead: document.getElementById('all-summary-head'),
    allSummaryBody: document.getElementById('all-summary-body'),
    filterItemwise: {
      label: document.getElementById('filter-itemwise-label'),
      opening: document.getElementById('filter-itemwise-opening'),
      in: document.getElementById('filter-itemwise-in'),
      out: document.getElementById('filter-itemwise-out'),
      closing: document.getElementById('filter-itemwise-closing'),
      incoming: document.getElementById('filter-itemwise-incoming')
    },
    itemwiseGroupFilterBtn: document.getElementById('itemwise-group-filter-btn'),
    itemwiseGroupFilterPanel: document.getElementById('itemwise-group-filter-panel'),
    itemwiseGroupFilterList: document.getElementById('itemwise-group-filter-list'),
    itemwiseGroupSelectAll: document.getElementById('itemwise-group-select-all'),
    itemwiseGroupClear: document.getElementById('itemwise-group-clear'),
    itemwiseTotalOpening: document.getElementById('itemwise-total-opening'),
    itemwiseTotalIn: document.getElementById('itemwise-total-in'),
    itemwiseTotalOut: document.getElementById('itemwise-total-out'),
    itemwiseTotalClosing: document.getElementById('itemwise-total-closing'),
    itemwiseTotalIncoming: document.getElementById('itemwise-total-incoming'),
    clientwiseTotalOpening: document.getElementById('clientwise-total-opening'),
    clientwiseTotalReceipt: document.getElementById('clientwise-total-receipt'),
    clientwiseTotalIssue: document.getElementById('clientwise-total-issue'),
    clientwiseTotalClosing: document.getElementById('clientwise-total-closing'),
    clientwiseTotalIncoming: document.getElementById('clientwise-total-incoming'),
    filterClient: {
      label: document.getElementById('filter-client-label'),
      opening: document.getElementById('filter-client-opening'),
      receipt: document.getElementById('filter-client-receipt'),
      issue: document.getElementById('filter-client-issue'),
      closing: document.getElementById('filter-client-closing'),
      incoming: document.getElementById('filter-client-incoming')
    },
    filterPo: {
      pono: document.getElementById('filter-po-pono'),
      poDate: document.getElementById('filter-po-date'),
      client: document.getElementById('filter-po-client'),
      itemId: document.getElementById('filter-po-itemid'),
      itemName: document.getElementById('filter-po-itemname'),
      itemCode: document.getElementById('filter-po-itemcode'),
      stockKg: document.getElementById('filter-po-stockkg')
    },
    filterJobwise: {
      date: document.getElementById('filter-jw-date'),
      item: document.getElementById('filter-jw-item'),
      itemGroup: document.getElementById('filter-jw-itemgroup'),
      jobNum: document.getElementById('filter-jw-jobnum'),
      jobName: document.getElementById('filter-jw-jobname'),
      component: document.getElementById('filter-jw-component'),
      client: document.getElementById('filter-jw-client'),
      required: document.getElementById('filter-jw-required'),
      issued: document.getElementById('filter-jw-issued'),
      opening: document.getElementById('filter-jw-opening'),
      cumulative: document.getElementById('filter-jw-cumulative'),
      unit: document.getElementById('filter-jw-unit'),
      excess: document.getElementById('filter-jw-excess'),
      varPct: document.getElementById('filter-jw-varpct'),
      issuedCost: document.getElementById('filter-jw-issuedcost'),
      cumulativeCost: document.getElementById('filter-jw-cumulativecost')
    }
  };

  let activeTab = 'itemwise';
  let dailyClosingData = { dates: [], records: [] };
  const dailyClosingFilters = { itemId: '', itemCode: '', itemName: '' };
  let currentRows = [];
  let currentClientRows = [];
  let currentPoRows = [];
  let currentAllSummaryRows = [];
  let currentStockBufferRows = [];
  let currentCategorywiseDetail = [];
  let currentCategorywiseSummary = [];
  let categorywiseMonths = [];
  let categorywiseTree = [];
  let categorywiseHeadMonthsKey = '';
  let categorywiseFilterState = { label: '', months: {}, totalKg: '' };
  let currentJobwiseRows = [];
  let jobwiseGroupMode = 'all';
  const expandedJobwiseGroups = new Set();
  let stockBufferSearchInFlight = false;
  let allSummaryColumns = [];
  let allSummaryColumnWidths = {};
  const expandedGroups = new Set();
  const expandedClientGroups = new Set();
  const expandedCategoryNodes = new Set();
  /** Checked item groups in the multi-select; empty after Clear shows no groups. */
  const itemwiseSelectedGroups = new Set();
  let itemwiseAvailableGroups = [];
  /** All Tab Summary: numeric filter for the Aging column (days). */
  let allSummaryAgingFilter = { op: '', value: '' };
  let agingFilterPopoverEl = null;
  let agingFilterPopoverAnchor = null;
  let agingFilterDocMousedown = null;

  /** All Tab Summary: preset filter Aging ≥ 30 days and PhysicalStockInPU ≥ 1000 (frontend only). */
  let allSummaryPresetAge30Pu1000 = false;

  function setDefaultDates() {
    const to = new Date();
    const from = new Date();
    from.setDate(to.getDate() - 30);
    els.fromDate.value = toDateInput(from);
    els.toDate.value = toDateInput(to);
  }

  function toDateInput(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function setStatus(text, isError) {
    els.status.textContent = text || '';
    els.status.classList.toggle('error', Boolean(isError));
  }

  const STOCK_BUFFER_ROW_KEYS = [
    'itemCode',
    'itemName',
    'sizeW',
    'sizeL',
    'quality',
    'gsm',
    'manufacturer',
    'certification',
    'stockUnit',
    'stock',
    'freeStock',
    'warehouse',
    'clientName',
    'stockType'
  ];

  function setTab(which) {
    const isItemwise = which === 'itemwise';
    const isClientwise = which === 'clientwise';
    const isClientSupplied = which === 'client-supplied';
    const isClientMonthly = which === 'client-monthly';
    const isPo = which === 'po-noclient';
    const isAllSummary = which === 'all-summary';
    const isStockBuffer = which === 'stock-buffer';
    const isCategorywise = which === 'categorywise';
    const isJobwise = which === 'jobwise';
    const isDailyClosing = which === 'daily-closing';

    if (isItemwise) activeTab = 'itemwise';
    else if (isClientwise) activeTab = 'clientwise';
    else if (isClientSupplied) activeTab = 'client-supplied';
    else if (isClientMonthly) activeTab = 'client-monthly';
    else if (isPo) activeTab = 'po-noclient';
    else if (isAllSummary) activeTab = 'all-summary';
    else if (isStockBuffer) activeTab = 'stock-buffer';
    else if (isCategorywise) activeTab = 'categorywise';
    else if (isJobwise) activeTab = 'jobwise';
    else if (isDailyClosing) activeTab = 'daily-closing';
    else activeTab = 'itemwise';

    if (els.tabItemwise) els.tabItemwise.classList.toggle('active', isItemwise);
    if (els.tabClientwise) els.tabClientwise.classList.toggle('active', isClientwise);
    if (els.tabClientSupplied) els.tabClientSupplied.classList.toggle('active', isClientSupplied);
    if (els.tabClientMonthly) els.tabClientMonthly.classList.toggle('active', isClientMonthly);
    if (els.tabPonoNoClient) els.tabPonoNoClient.classList.toggle('active', isPo);
    if (els.tabAllSummary) els.tabAllSummary.classList.toggle('active', isAllSummary);
    if (els.tabStockBuffer) els.tabStockBuffer.classList.toggle('active', isStockBuffer);
    if (els.tabCategorywise) els.tabCategorywise.classList.toggle('active', isCategorywise);
    if (els.tabJobwise) els.tabJobwise.classList.toggle('active', isJobwise);
    if (els.tabDailyClosing) els.tabDailyClosing.classList.toggle('active', isDailyClosing);

    if (els.itemwisePanel) els.itemwisePanel.classList.toggle('hidden', !isItemwise);
    if (els.clientwisePanel) els.clientwisePanel.classList.toggle('hidden', !isClientwise);
    if (els.clientSuppliedPanel) els.clientSuppliedPanel.classList.toggle('hidden', !isClientSupplied);
    if (els.clientMonthlyPanel) els.clientMonthlyPanel.classList.toggle('hidden', !isClientMonthly);
    if (els.poPanel) els.poPanel.classList.toggle('hidden', !isPo);
    if (els.allSummaryPanel) els.allSummaryPanel.classList.toggle('hidden', !isAllSummary);
    if (els.stockBufferPanel) els.stockBufferPanel.classList.toggle('hidden', !isStockBuffer);
    if (els.categorywisePanel) els.categorywisePanel.classList.toggle('hidden', !isCategorywise);
    if (els.jobwisePanel) els.jobwisePanel.classList.toggle('hidden', !isJobwise);
    if (els.dailyClosingPanel) els.dailyClosingPanel.classList.toggle('hidden', !isDailyClosing);

    if (els.btnLoad) els.btnLoad.classList.toggle('hidden', isStockBuffer);

    toggleDateFilters(isItemwise || isClientwise || isClientSupplied || isPo || isCategorywise || isJobwise || isDailyClosing);
    updateAllSummaryPresetToolbar();

    // On a phone the tabs are one sideways strip: keep the chosen tab in view.
    const activeTabEl = document.querySelector('.tabs .tab.active');
    if (activeTabEl && activeTabEl.parentElement.scrollWidth > activeTabEl.parentElement.clientWidth) {
      activeTabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function updateAllSummaryPresetToolbar() {
    const btn = els.btnAllSummaryPreset;
    if (!btn) return;
    const hasRows = Array.isArray(currentAllSummaryRows) && currentAllSummaryRows.length > 0;
    btn.disabled = !hasRows;
    btn.classList.toggle('is-active', Boolean(allSummaryPresetAge30Pu1000 && hasRows));
    btn.setAttribute('aria-pressed', allSummaryPresetAge30Pu1000 && hasRows ? 'true' : 'false');
  }

  function getAllSummaryRowFieldCI(row, canonicalName) {
    if (!row || typeof row !== 'object') return undefined;
    const want = String(canonicalName || '').toLowerCase();
    const keys = Object.keys(row);
    const k = keys.find((x) => String(x).toLowerCase() === want);
    return k !== undefined ? row[k] : undefined;
  }

  function allSummaryPresetAge30Pu1000Pass(row) {
    const agingRaw = getAllSummaryRowFieldCI(row, 'Aging');
    const ageDays = parseAgingCellNumeric(agingRaw);
    if (!Number.isFinite(ageDays) || ageDays < 30) return false;
    const puRaw = getAllSummaryRowFieldCI(row, 'PhysicalStockInPU');
    const pu = Number(puRaw);
    if (!Number.isFinite(pu) || pu < 1000) return false;
    return true;
  }

  function getAllSummaryRowsAfterPreset(rows) {
    if (!allSummaryPresetAge30Pu1000) return rows;
    return rows.filter((r) => allSummaryPresetAge30Pu1000Pass(r));
  }

  function toggleDateFilters(showDateFilters) {
    const fromLabel = els.fromDate?.closest('label');
    const toLabel = els.toDate?.closest('label');
    if (fromLabel) fromLabel.style.display = showDateFilters ? '' : 'none';
    if (toLabel) toLabel.style.display = showDateFilters ? '' : 'none';
  }

  function num(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }

  function fmt(v) {
    return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(Math.round(num(v)));
  }

  /** Rupee value, short: ₹2.17 Cr / ₹4.56 L / ₹12,345. */
  function fmtVal(v) {
    const n = num(v);
    const a = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (a >= 1e7) return `${sign}₹${(a / 1e7).toFixed(2)} Cr`;
    if (a >= 1e5) return `${sign}₹${(a / 1e5).toFixed(2)} L`;
    return `${sign}₹${fmt(a)}`;
  }

  /** Itemwise / Clientwise cell: KG with the value in brackets beside it. */
  function kgVal(kg, val) {
    return `${fmt(kg)} <span class="kg-val">(${fmtVal(val)})</span>`;
  }

  /** Number column filter: empty = no filter; otherwise value must be >= entered minimum (integers). */
  function numMinPass(value, filterRaw) {
    const t = String(filterRaw ?? '').trim();
    if (t === '') return true;
    return Math.round(num(value)) >= Math.round(num(t));
  }

  function isAgingColumnName(col) {
    return String(col || '').trim().toLowerCase() === 'aging';
  }

  function parseAgingCellNumeric(raw) {
    if (raw == null || raw === '') return NaN;
    const n = Number(raw);
    if (Number.isFinite(n)) return n;
    const m = String(raw).match(/-?\d+/);
    return m ? Number(m[0]) : NaN;
  }

  function agingFilterIsActive() {
    const op = String(allSummaryAgingFilter.op || '').trim();
    const valStr = String(allSummaryAgingFilter.value ?? '').trim();
    if (!op || !valStr) return false;
    return Number.isFinite(Number(valStr));
  }

  function agingNumericPass(rawCell) {
    const op = String(allSummaryAgingFilter.op || '').trim();
    const valStr = String(allSummaryAgingFilter.value ?? '').trim();
    if (!op || valStr === '') return true;
    const threshold = Number(valStr);
    if (!Number.isFinite(threshold)) return true;
    const actual = parseAgingCellNumeric(rawCell);
    if (!Number.isFinite(actual)) return false;
    const a = Math.round(actual);
    const t = Math.round(threshold);
    switch (op) {
      case 'lt': return a < t;
      case 'lte': return a <= t;
      case 'gt': return a > t;
      case 'gte': return a >= t;
      case 'eq': return a === t;
      case 'neq': return a !== t;
      default: return true;
    }
  }

  function getAgingFilterSummaryLabel() {
    if (!agingFilterIsActive()) return '—';
    const op = String(allSummaryAgingFilter.op || '').trim();
    const v = String(allSummaryAgingFilter.value ?? '').trim();
    const sym = { lt: '<', lte: '≤', gt: '>', gte: '≥', eq: '=', neq: '≠' }[op] || op;
    return `${sym} ${v} days`;
  }

  function closeAgingFilterPopover() {
    if (agingFilterPopoverEl) {
      agingFilterPopoverEl.classList.add('hidden');
    }
    if (agingFilterPopoverAnchor) {
      agingFilterPopoverAnchor.setAttribute('aria-expanded', 'false');
      agingFilterPopoverAnchor = null;
    }
    if (agingFilterDocMousedown) {
      document.removeEventListener('mousedown', agingFilterDocMousedown, true);
      agingFilterDocMousedown = null;
    }
  }

  function positionAgingFilterPopover(anchor) {
    if (!agingFilterPopoverEl || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const pad = 6;
    const pop = agingFilterPopoverEl;
    pop.style.position = 'fixed';
    let left = rect.left;
    let top = rect.bottom + pad;
    const w = pop.offsetWidth || 240;
    const h = pop.offsetHeight || 180;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    if (left < 8) left = 8;
    if (top + h > window.innerHeight - 8) top = Math.max(8, rect.top - h - pad);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  function syncAgingFilterPopoverFields() {
    if (!agingFilterPopoverEl) return;
    const opSel = agingFilterPopoverEl.querySelector('.aging-filter-op');
    const valInp = agingFilterPopoverEl.querySelector('.aging-filter-value');
    if (opSel) opSel.value = String(allSummaryAgingFilter.op || '');
    if (valInp) valInp.value = String(allSummaryAgingFilter.value ?? '');
  }

  function ensureAgingFilterPopover() {
    if (agingFilterPopoverEl) return agingFilterPopoverEl;
    const wrap = document.createElement('div');
    wrap.id = 'all-summary-aging-filter-popover';
    wrap.className = 'aging-filter-popover hidden';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', 'Aging filter');
    wrap.innerHTML = `
      <div class="aging-filter-popover-title">Aging (days)</div>
      <label class="aging-filter-field">
        <span>Condition</span>
        <select class="aging-filter-op filter-input">
          <option value="">Any</option>
          <option value="lt">Less than</option>
          <option value="lte">Less than or equal to</option>
          <option value="gt">Greater than</option>
          <option value="gte">Greater than or equal to</option>
          <option value="eq">Equal to</option>
          <option value="neq">Not equal to</option>
        </select>
      </label>
      <label class="aging-filter-field">
        <span>Value (days)</span>
        <input type="number" class="aging-filter-value filter-input filter-num" step="1" placeholder="e.g. 30" inputmode="numeric">
      </label>
      <div class="aging-filter-popover-actions">
        <button type="button" class="aging-filter-apply">Apply</button>
        <button type="button" class="aging-filter-clear secondary">Clear</button>
      </div>
    `;
    document.body.appendChild(wrap);
    agingFilterPopoverEl = wrap;

    wrap.querySelector('.aging-filter-apply')?.addEventListener('click', () => {
      const opSel = wrap.querySelector('.aging-filter-op');
      const valInp = wrap.querySelector('.aging-filter-value');
      allSummaryAgingFilter = {
        op: String(opSel?.value || '').trim(),
        value: String(valInp?.value || '').trim()
      };
      closeAgingFilterPopover();
      updateAgingFilterHeaderUi();
      applyAllSummaryFilters();
    });
    wrap.querySelector('.aging-filter-clear')?.addEventListener('click', () => {
      allSummaryAgingFilter = { op: '', value: '' };
      syncAgingFilterPopoverFields();
      closeAgingFilterPopover();
      updateAgingFilterHeaderUi();
      applyAllSummaryFilters();
    });
    return wrap;
  }

  function openAgingFilterPopover(anchorBtn) {
    const pop = ensureAgingFilterPopover();
    syncAgingFilterPopoverFields();
    closeAgingFilterPopover();
    agingFilterPopoverAnchor = anchorBtn;
    anchorBtn.setAttribute('aria-expanded', 'true');
    pop.classList.remove('hidden');
    positionAgingFilterPopover(anchorBtn);
    requestAnimationFrame(() => positionAgingFilterPopover(anchorBtn));

    agingFilterDocMousedown = (ev) => {
      const t = ev.target;
      if (pop.contains(t)) return;
      if (anchorBtn.contains(t)) return;
      closeAgingFilterPopover();
    };
    document.addEventListener('mousedown', agingFilterDocMousedown, true);
  }

  function toggleAgingFilterPopover(anchorBtn) {
    const pop = ensureAgingFilterPopover();
    const wasOpen = pop && !pop.classList.contains('hidden') && agingFilterPopoverAnchor === anchorBtn;
    if (wasOpen) {
      closeAgingFilterPopover();
      return;
    }
    openAgingFilterPopover(anchorBtn);
  }

  function updateAgingFilterHeaderUi() {
    const active = agingFilterIsActive();
    document.querySelectorAll('.aging-filter-trigger').forEach((btn) => {
      btn.classList.toggle('is-active', active);
    });
    document.querySelectorAll('.aging-filter-summary-text').forEach((el) => {
      el.textContent = getAgingFilterSummaryLabel();
      el.classList.toggle('has-filter', agingFilterIsActive());
    });
  }

  function allSummaryRowMatchesFilters(row, filters) {
    return allSummaryColumns.every((col) => {
      if (isAgingColumnName(col)) {
        return agingNumericPass(row[col]);
      }
      const needle = filters[col];
      if (!needle) return true;
      return String(row[col] == null ? '' : row[col]).toLowerCase().includes(needle);
    });
  }

  function sumItemwiseItems(items) {
    return items.reduce(
      (acc, r) => ({
        opening: acc.opening + num(r.openingKg),
        inn: acc.inn + num(r.stockInKg),
        out: acc.out + num(r.stockOutKg),
        closing: acc.closing + num(r.closingKg),
        incoming: acc.incoming + num(r.incomingKg),
        openingV: acc.openingV + num(r.openingValue),
        innV: acc.innV + num(r.stockInValue),
        outV: acc.outV + num(r.stockOutValue),
        closingV: acc.closingV + num(r.closingValue),
        incomingV: acc.incomingV + num(r.incomingValue)
      }),
      { opening: 0, inn: 0, out: 0, closing: 0, incoming: 0, openingV: 0, innV: 0, outV: 0, closingV: 0, incomingV: 0 }
    );
  }

  function sumClientItems(items) {
    return items.reduce(
      (acc, r) => ({
        opening: acc.opening + num(r.openingStockKg),
        receipt: acc.receipt + num(r.receiptKg),
        issue: acc.issue + num(r.issueKg),
        closing: acc.closing + num(r.closingStockKg),
        incoming: acc.incoming + num(r.incomingStockKg),
        openingV: acc.openingV + num(r.openingValue),
        receiptV: acc.receiptV + num(r.receiptValue),
        issueV: acc.issueV + num(r.issueValue),
        closingV: acc.closingV + num(r.closingValue),
        incomingV: acc.incomingV + num(r.incomingValue)
      }),
      { opening: 0, receipt: 0, issue: 0, closing: 0, incoming: 0, openingV: 0, receiptV: 0, issueV: 0, closingV: 0, incomingV: 0 }
    );
  }

  function getItemwiseFilterState() {
    const fi = els.filterItemwise;
    return {
      label: String(fi.label?.value || '').trim().toLowerCase(),
      opening: fi.opening?.value ?? '',
      in: fi.in?.value ?? '',
      out: fi.out?.value ?? '',
      closing: fi.closing?.value ?? '',
      incoming: fi.incoming?.value ?? '',
      groups: itemwiseSelectedGroups
    };
  }

  function itemwiseGroupAllowed(groupKey, f) {
    const selected = f?.groups;
    // Before first load: no available groups yet → allow through
    if (!itemwiseAvailableGroups.length) return true;
    if (!selected || selected.size === 0) return false;
    return selected.has(String(groupKey || ''));
  }

  function updateItemwiseGroupFilterButtonLabel() {
    const btn = els.itemwiseGroupFilterBtn;
    if (!btn) return;
    const total = itemwiseAvailableGroups.length;
    const selected = itemwiseSelectedGroups.size;
    if (!total) {
      btn.textContent = 'All groups';
      return;
    }
    if (selected === 0) {
      btn.textContent = 'No groups';
      return;
    }
    if (selected === total) {
      btn.textContent = 'All groups';
      return;
    }
    if (selected === 1) {
      btn.textContent = [...itemwiseSelectedGroups][0];
      return;
    }
    btn.textContent = `${selected} groups selected`;
  }

  function setItemwiseGroupFilterOpen(open) {
    const panel = els.itemwiseGroupFilterPanel;
    const btn = els.itemwiseGroupFilterBtn;
    if (!panel || !btn) return;
    panel.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function populateItemwiseGroupFilter(rows) {
    const groups = Array.from(
      new Set((rows || []).map((r) => String(r.itemGroup || 'Unknown').trim() || 'Unknown'))
    ).sort((a, b) => a.localeCompare(b));
    itemwiseAvailableGroups = groups;

    const prev = new Set(itemwiseSelectedGroups);
    itemwiseSelectedGroups.clear();
    if (groups.length) {
      const keep = groups.filter((g) => prev.has(g));
      // Fresh load or previous selection gone → select all; else keep intersection
      (keep.length ? keep : groups).forEach((g) => itemwiseSelectedGroups.add(g));
    }

    const list = els.itemwiseGroupFilterList;
    if (!list) return;
    if (!groups.length) {
      list.innerHTML = '<div class="ms-empty">No item groups loaded.</div>';
      updateItemwiseGroupFilterButtonLabel();
      return;
    }

    list.innerHTML = groups
      .map((g) => {
        const checked = itemwiseSelectedGroups.has(g);
        return `<label class="ms-option">
          <input type="checkbox" data-itemwise-group="${escapeHtml(g)}" ${checked ? 'checked' : ''}>
          <span>${escapeHtml(g)}</span>
        </label>`;
      })
      .join('');

    updateItemwiseGroupFilterButtonLabel();
  }

  function syncItemwiseGroupSelectionFromDom() {
    const list = els.itemwiseGroupFilterList;
    if (!list) return;
    itemwiseSelectedGroups.clear();
    list.querySelectorAll('input[type="checkbox"][data-itemwise-group]').forEach((b) => {
      if (b.checked) itemwiseSelectedGroups.add(String(b.getAttribute('data-itemwise-group') || ''));
    });
    updateItemwiseGroupFilterButtonLabel();
  }

  function setItemwiseGroupChecks(selectAll) {
    const boxes = els.itemwiseGroupFilterList?.querySelectorAll('input[type="checkbox"][data-itemwise-group]');
    itemwiseSelectedGroups.clear();
    boxes?.forEach((b) => {
      b.checked = !!selectAll;
      if (selectAll) itemwiseSelectedGroups.add(String(b.getAttribute('data-itemwise-group') || ''));
    });
    updateItemwiseGroupFilterButtonLabel();
  }

  function setItemwiseTotals(totals) {
    const t = totals || { opening: 0, inn: 0, out: 0, closing: 0, incoming: 0 };
    if (els.itemwiseTotalOpening) els.itemwiseTotalOpening.innerHTML = kgVal(t.opening, t.openingV);
    if (els.itemwiseTotalIn) els.itemwiseTotalIn.innerHTML = kgVal(t.inn, t.innV);
    if (els.itemwiseTotalOut) els.itemwiseTotalOut.innerHTML = kgVal(t.out, t.outV);
    if (els.itemwiseTotalClosing) els.itemwiseTotalClosing.innerHTML = kgVal(t.closing, t.closingV);
    if (els.itemwiseTotalIncoming) els.itemwiseTotalIncoming.innerHTML = kgVal(t.incoming, t.incomingV);
  }

  function setClientwiseTotals(totals) {
    const t = totals || { opening: 0, receipt: 0, issue: 0, closing: 0, incoming: 0 };
    if (els.clientwiseTotalOpening) els.clientwiseTotalOpening.innerHTML = kgVal(t.opening, t.openingV);
    if (els.clientwiseTotalReceipt) els.clientwiseTotalReceipt.innerHTML = kgVal(t.receipt, t.receiptV);
    if (els.clientwiseTotalIssue) els.clientwiseTotalIssue.innerHTML = kgVal(t.issue, t.issueV);
    if (els.clientwiseTotalClosing) els.clientwiseTotalClosing.innerHTML = kgVal(t.closing, t.closingV);
    if (els.clientwiseTotalIncoming) els.clientwiseTotalIncoming.innerHTML = kgVal(t.incoming, t.incomingV);
  }

  function getClientFilterState() {
    const fi = els.filterClient;
    return {
      label: String(fi.label?.value || '').trim().toLowerCase(),
      opening: fi.opening?.value ?? '',
      receipt: fi.receipt?.value ?? '',
      issue: fi.issue?.value ?? '',
      closing: fi.closing?.value ?? '',
      incoming: fi.incoming?.value ?? ''
    };
  }

  function itemwiseItemMatches(r, g, f) {
    const q = f.label;
    if (q && !g.key.toLowerCase().includes(q) && !String(r.itemName || '').toLowerCase().includes(q)) {
      return false;
    }
    return (
      numMinPass(r.openingKg, f.opening) &&
      numMinPass(r.stockInKg, f.in) &&
      numMinPass(r.stockOutKg, f.out) &&
      numMinPass(r.closingKg, f.closing) &&
      numMinPass(r.incomingKg, f.incoming)
    );
  }

  function itemwiseTotalsPass(totals, f) {
    return (
      numMinPass(totals.opening, f.opening) &&
      numMinPass(totals.inn, f.in) &&
      numMinPass(totals.out, f.out) &&
      numMinPass(totals.closing, f.closing) &&
      numMinPass(totals.incoming, f.incoming)
    );
  }

  function clientItemMatches(r, g, f) {
    const q = f.label;
    if (q && !g.key.toLowerCase().includes(q) && !String(r.itemName || '').toLowerCase().includes(q)) {
      return false;
    }
    return (
      numMinPass(r.openingStockKg, f.opening) &&
      numMinPass(r.receiptKg, f.receipt) &&
      numMinPass(r.issueKg, f.issue) &&
      numMinPass(r.closingStockKg, f.closing) &&
      numMinPass(r.incomingStockKg, f.incoming)
    );
  }

  function clientTotalsPass(totals, f) {
    return (
      numMinPass(totals.opening, f.opening) &&
      numMinPass(totals.receipt, f.receipt) &&
      numMinPass(totals.issue, f.issue) &&
      numMinPass(totals.closing, f.closing) &&
      numMinPass(totals.incoming, f.incoming)
    );
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function groupRows(rows) {
    const map = new Map();
    rows.forEach((r) => {
      const key = String(r.itemGroup || 'Unknown');
      if (!map.has(key)) {
        map.set(key, { key, items: [], opening: 0, in: 0, out: 0, closing: 0, incoming: 0 });
      }
      const g = map.get(key);
      g.items.push(r);
      g.opening += num(r.openingKg);
      g.in += num(r.stockInKg);
      g.out += num(r.stockOutKg);
      g.closing += num(r.closingKg);
      g.incoming += num(r.incomingKg);
    });
    const grouped = Array.from(map.values()).sort((a, b) => a.key.localeCompare(b.key));
    grouped.forEach((g) => {
      g.items.sort((a, b) => num(b.closingKg) - num(a.closingKg));
    });
    return grouped;
  }

  function renderTable(rows) {
    if (!rows.length) {
      els.tableBody.innerHTML = '<tr><td colspan="7" class="empty">No records found.</td></tr>';
      setItemwiseTotals({ opening: 0, inn: 0, out: 0, closing: 0, incoming: 0 });
      return;
    }

    const f = getItemwiseFilterState();
    const grouped = groupRows(rows);
    let html = '';
    let anyRow = false;
    const grand = sumItemwiseItems([]);
    grouped.forEach((g) => {
      if (!itemwiseGroupAllowed(g.key, f)) return;
      const visibleItems = g.items.filter((r) => itemwiseItemMatches(r, g, f));
      if (visibleItems.length === 0) return;
      const totals = sumItemwiseItems(visibleItems);
      if (!itemwiseTotalsPass(totals, f)) return;
      anyRow = true;
      Object.keys(grand).forEach((k) => { grand[k] += totals[k]; });
      const expanded = expandedGroups.has(g.key);
      html += `
        <tr class="group-row">
          <td><button type="button" class="toggle-btn" data-group="${escapeHtml(g.key)}">${expanded ? '−' : '+'}</button></td>
          <td>${escapeHtml(g.key)}</td>
          <td class="numeric">${kgVal(totals.opening, totals.openingV)}</td>
          <td class="numeric">${kgVal(totals.inn, totals.innV)}</td>
          <td class="numeric">${kgVal(totals.out, totals.outV)}</td>
          <td class="numeric">${kgVal(totals.closing, totals.closingV)}</td>
          <td class="numeric">${kgVal(totals.incoming, totals.incomingV)}</td>
        </tr>
      `;
      if (expanded) {
        visibleItems.forEach((r) => {
          html += `
            <tr>
              <td></td>
              <td>${escapeHtml(r.itemName || '')}</td>
              <td class="numeric">${kgVal(r.openingKg, r.openingValue)}</td>
              <td class="numeric">${kgVal(r.stockInKg, r.stockInValue)}</td>
              <td class="numeric">${kgVal(r.stockOutKg, r.stockOutValue)}</td>
              <td class="numeric">${kgVal(r.closingKg, r.closingValue)}</td>
              <td class="numeric">${kgVal(r.incomingKg, r.incomingValue)}</td>
            </tr>
          `;
        });
      }
    });
    if (!anyRow) {
      els.tableBody.innerHTML = '<tr><td colspan="7" class="empty">No rows match filters.</td></tr>';
      setItemwiseTotals({ opening: 0, inn: 0, out: 0, closing: 0, incoming: 0 });
      return;
    }
    els.tableBody.innerHTML = html;
    setItemwiseTotals(grand);

    els.tableBody.querySelectorAll('.toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = String(btn.dataset.group || '');
        if (!key) return;
        if (expandedGroups.has(key)) expandedGroups.delete(key);
        else expandedGroups.add(key);
        renderTable(currentRows);
      });
    });
  }

  function renderClientTable(rows) {
    if (!rows.length) {
      els.clientTableBody.innerHTML = '<tr><td colspan="7" class="empty">No records found.</td></tr>';
      setClientwiseTotals({ opening: 0, receipt: 0, issue: 0, closing: 0, incoming: 0 });
      return;
    }
    const f = getClientFilterState();
    const grouped = groupClientRows(rows);
    let html = '';
    let anyRow = false;
    const grand = sumClientItems([]);
    grouped.forEach((g) => {
      const visibleItems = g.items.filter((r) => clientItemMatches(r, g, f));
      if (visibleItems.length === 0) return;
      const totals = sumClientItems(visibleItems);
      if (!clientTotalsPass(totals, f)) return;
      anyRow = true;
      Object.keys(grand).forEach((k) => { grand[k] += totals[k]; });
      const expanded = expandedClientGroups.has(g.key);
      html += `
        <tr class="group-row">
          <td><button type="button" class="toggle-btn-client" data-client="${escapeHtml(g.key)}">${expanded ? '−' : '+'}</button></td>
          <td>${escapeHtml(g.key)}</td>
          <td class="numeric">${kgVal(totals.opening, totals.openingV)}</td>
          <td class="numeric">${kgVal(totals.receipt, totals.receiptV)}</td>
          <td class="numeric">${kgVal(totals.issue, totals.issueV)}</td>
          <td class="numeric">${kgVal(totals.closing, totals.closingV)}</td>
          <td class="numeric">${kgVal(totals.incoming, totals.incomingV)}</td>
        </tr>
      `;
      if (expanded) {
        visibleItems.forEach((r) => {
          html += `
            <tr>
              <td></td>
              <td>${escapeHtml(r.itemName || '')}</td>
              <td class="numeric">${kgVal(r.openingStockKg, r.openingValue)}</td>
              <td class="numeric">${kgVal(r.receiptKg, r.receiptValue)}</td>
              <td class="numeric">${kgVal(r.issueKg, r.issueValue)}</td>
              <td class="numeric">${kgVal(r.closingStockKg, r.closingValue)}</td>
              <td class="numeric">${kgVal(r.incomingStockKg, r.incomingValue)}</td>
            </tr>
          `;
        });
      }
    });
    if (!anyRow) {
      els.clientTableBody.innerHTML = '<tr><td colspan="7" class="empty">No rows match filters.</td></tr>';
      setClientwiseTotals({ opening: 0, receipt: 0, issue: 0, closing: 0, incoming: 0 });
      return;
    }
    els.clientTableBody.innerHTML = html;
    setClientwiseTotals(grand);

    els.clientTableBody.querySelectorAll('.toggle-btn-client').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = String(btn.dataset.client || '');
        if (!key) return;
        if (expandedClientGroups.has(key)) expandedClientGroups.delete(key);
        else expandedClientGroups.add(key);
        renderClientTable(currentClientRows);
      });
    });
  }

  function getPoFilterState() {
    const f = els.filterPo;
    return {
      pono: String(f.pono?.value || '').trim().toLowerCase(),
      poDate: String(f.poDate?.value || '').trim().toLowerCase(),
      client: String(f.client?.value || '').trim().toLowerCase(),
      itemId: String(f.itemId?.value || '').trim().toLowerCase(),
      itemName: String(f.itemName?.value || '').trim().toLowerCase(),
      itemCode: String(f.itemCode?.value || '').trim().toLowerCase(),
      stockKg: f.stockKg?.value ?? ''
    };
  }

  function poRowMatches(r, f) {
    const ponoOk = !f.pono || String(r.pono || '').toLowerCase().includes(f.pono);
    const dateOk = !f.poDate || String(normalizeDateString(r.poDate || '')).toLowerCase().includes(f.poDate);
    const clientOk = !f.client || String(r.clientName || '').toLowerCase().includes(f.client);
    const itemIdOk = !f.itemId || String(r.itemId ?? '').toLowerCase().includes(f.itemId);
    const itemNameOk = !f.itemName || String(r.itemName || '').toLowerCase().includes(f.itemName);
    const itemCodeOk = !f.itemCode || String(r.itemCode || '').toLowerCase().includes(f.itemCode);
    const stockOk = numMinPass(r.stockKg, f.stockKg);
    return ponoOk && dateOk && clientOk && itemIdOk && itemNameOk && itemCodeOk && stockOk;
  }

  function normalizeDateString(value) {
    const s = String(value == null ? '' : value).trim();
    if (!s) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    // If SQL returns datetime-like string, strip to date portion
    if (s.includes('T')) return s.split('T')[0];
    if (s.includes(' ')) return s.split(' ')[0];
    const dt = new Date(s);
    if (!Number.isNaN(dt.getTime())) return dt.toISOString().slice(0, 10);
    return s;
  }

  function renderPoTable(rows) {
    if (!rows.length) {
      els.poTableBody.innerHTML = '<tr><td colspan="7" class="empty">No records found.</td></tr>';
      return;
    }

    const f = getPoFilterState();
    const visible = rows.filter((r) => poRowMatches(r, f));

    if (!visible.length) {
      els.poTableBody.innerHTML = '<tr><td colspan="7" class="empty">No rows match filters.</td></tr>';
      return;
    }

    els.poTableBody.innerHTML = visible.map((r) => {
      const displayClientRaw = r.currentClientName ?? r.CurrentClientName ?? r.clientName;
      const displayClient = (displayClientRaw && String(displayClientRaw).trim()) ? displayClientRaw : 'No Client';
      const sourceTypeVal = String(r.sourceType ?? r.SourceType ?? '').trim();
      const sourceTxnIdVal = String(r.sourceTransactionId ?? r.SourceTransactionID ?? '').trim();
      const poTxnIdVal = String(r.poTransactionId ?? r.POTransactionID ?? '').trim();
      const itemIdVal = String(r.itemId ?? r.ItemID ?? '').trim();
      return `
      <tr>
        <td>${escapeHtml(r.pono ?? r.PONumber ?? '')}</td>
        <td>${escapeHtml(normalizeDateString(r.poDate ?? r.PODate ?? ''))}</td>
        <td
          class="po-client-cell"
          data-po-transaction-id="${escapeHtml(poTxnIdVal)}"
          data-source-type="${escapeHtml(sourceTypeVal)}"
          data-source-transaction-id="${escapeHtml(sourceTxnIdVal)}"
          data-item-id="${escapeHtml(itemIdVal)}"
        >${escapeHtml(displayClient)}</td>
        <td>${escapeHtml(r.itemId ?? r.ItemID ?? '')}</td>
        <td>${escapeHtml(r.itemName ?? r.ItemName ?? '')}</td>
        <td>${escapeHtml(r.itemCode ?? r.ItemCode ?? '')}</td>
        <td class="numeric">${fmt(r.stockKg ?? r.StockKG)}</td>
      </tr>
      `;
    }).join('');
  }

  /**
   * Column order aligned with `GET /inventory-summary/all-tab-summary` SELECT in backend.
   * Ensures new fields (e.g. TopSalesExecutive) appear in a predictable place even if
   * the driver returns object keys in a different order.
   */
  const ALL_TAB_SUMMARY_COLUMN_ORDER = [
    'ItemID',
    'ItemCode',
    'ItemGroup',
    'SubGroup',
    'ItemName',
    'PhysicalStockInPU',
    'PurchaseUnit',
    'PhysicalStockSU',
    'StockUnit',
    'Warehouse',
    'GSM',
    'ClientRef',
    'TopSalesExecutive',
    'IncomingStock',
    'allocatedstock',
    'FreeStock',
    'Manufecturer',
    'SizeL',
    'SizeW',
    'Quality',
    'CertificationType',
    'LastPONO',
    'LastPODate',
    'StockStatus',
    'LastGRNNO',
    'LastGRNDate',
    'Aging'
  ];

  function resolveAllSummaryColumnKey(rows, preferredName) {
    const want = String(preferredName || '').toLowerCase();
    if (!want) return null;
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      if (!row || typeof row !== 'object') continue;
      const found = Object.keys(row).find((k) => String(k).toLowerCase() === want);
      if (found) return found;
    }
    return null;
  }

  function getAllSummaryColumns(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return [];
    const cols = [];
    const seen = new Set();
    ALL_TAB_SUMMARY_COLUMN_ORDER.forEach((pref) => {
      const key = resolveAllSummaryColumnKey(rows, pref);
      if (key && !seen.has(key)) {
        seen.add(key);
        cols.push(key);
      }
    });
    rows.forEach((row) => {
      if (!row || typeof row !== 'object') return;
      Object.keys(row).forEach((key) => {
        if (!seen.has(key)) {
          seen.add(key);
          cols.push(key);
        }
      });
    });
    return cols;
  }

  function renderAllSummaryTable(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
      allSummaryPresetAge30Pu1000 = false;
      allSummaryAgingFilter = { op: '', value: '' };
      closeAgingFilterPopover();
      if (els.allSummaryHead) {
        els.allSummaryHead.innerHTML = '<tr><th class="sticky-header">No data</th></tr>';
      }
      if (els.allSummaryBody) {
        els.allSummaryBody.innerHTML = '<tr><td class="empty">No records found.</td></tr>';
      }
      updateAllSummaryPresetToolbar();
      return;
    }

    const columns = getAllSummaryColumns(rows);
    allSummaryColumns = columns;
    allSummaryPresetAge30Pu1000 = false;
    allSummaryAgingFilter = { op: '', value: '' };
    closeAgingFilterPopover();
    allSummaryColumnWidths = calculateAllSummaryColumnWidths(rows, columns);
    if (!columns.length) {
      allSummaryAgingFilter = { op: '', value: '' };
      closeAgingFilterPopover();
      if (els.allSummaryHead) {
        els.allSummaryHead.innerHTML = '<tr><th class="sticky-header">No columns</th></tr>';
      }
      if (els.allSummaryBody) {
        els.allSummaryBody.innerHTML = '<tr><td class="empty">No records found.</td></tr>';
      }
      updateAllSummaryPresetToolbar();
      return;
    }

    if (els.allSummaryHead) {
      const filterIconSvg = `
        <svg class="aging-filter-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>`;
      els.allSummaryHead.innerHTML = `
        <tr>${columns.map((col) => {
          if (isAgingColumnName(col)) {
            return `
            <th class="sticky-header th-aging-header">
              <div class="aging-header-inner">
                <span class="aging-header-label">${escapeHtml(col)}</span>
                <button type="button" class="aging-filter-trigger" title="Number filter for Aging" aria-label="Filter Aging column" aria-expanded="false">
                  ${filterIconSvg}
                </button>
              </div>
            </th>`;
          }
          return `<th class="sticky-header">${escapeHtml(col)}</th>`;
        }).join('')}</tr>
        <tr class="filter-row">
          ${columns.map((col) => {
          if (isAgingColumnName(col)) {
            return `<th class="sticky-filter aging-filter-summary-cell"><span class="aging-filter-summary-text">—</span></th>`;
          }
          return `
            <th class="sticky-filter">
              <input
                type="search"
                class="filter-input filter-text all-summary-filter-input"
                data-col="${escapeHtml(col)}"
                placeholder="Filter..."
                autocomplete="off"
              >
            </th>`;
        }).join('')}
        </tr>
      `;
    }

    renderAllSummaryBody(rows, columns);
    applyAllSummaryColumnWidths(columns);
    bindAllSummaryFilterInputs();
    updateAgingFilterHeaderUi();
    updateAllSummaryPresetToolbar();
  }

  function renderAllSummaryBody(rows, columns) {
    if (!els.allSummaryBody) return;
    if (!Array.isArray(rows) || rows.length === 0) {
      els.allSummaryBody.innerHTML = `<tr><td colspan="${Math.max(columns.length, 1)}" class="empty">No rows match filters.</td></tr>`;
      return;
    }
    els.allSummaryBody.innerHTML = rows.map((row) => {
      return `<tr>${columns.map((col) => {
        const cell = escapeHtml(row[col] == null ? '' : String(row[col]));
        const tdClass = isAgingColumnName(col) ? ' class="col-aging"' : '';
        return `<td${tdClass}>${cell}</td>`;
      }).join('')}</tr>`;
    }).join('');
    applyAllSummaryColumnWidths(columns);
  }

  const ALL_SUMMARY_CELL_FONT = '11px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const ALL_SUMMARY_HEADER_FONT = 'bold 11px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const ALL_SUMMARY_CELL_PADDING_X = 12;
  const ALL_SUMMARY_FILTER_MIN_WIDTH = 80;
  const ALL_SUMMARY_WIDTH_BUFFER = 6;

  let allSummaryMeasureCtx = null;
  function getMeasureCtx() {
    if (allSummaryMeasureCtx) return allSummaryMeasureCtx;
    try {
      const canvas = document.createElement('canvas');
      allSummaryMeasureCtx = canvas.getContext('2d');
    } catch (e) {
      allSummaryMeasureCtx = null;
    }
    return allSummaryMeasureCtx;
  }

  function measureTextPx(text, font) {
    const ctx = getMeasureCtx();
    if (!ctx) {
      return String(text || '').length * 7;
    }
    ctx.font = font;
    return ctx.measureText(String(text == null ? '' : text)).width;
  }

  function calculateAllSummaryColumnWidths(rows, columns) {
    const widths = {};
    columns.forEach((col) => {
      const headerPx = measureTextPx(col, ALL_SUMMARY_HEADER_FONT);
      let maxBodyPx = 0;
      rows.forEach((row) => {
        const cell = row?.[col];
        const px = measureTextPx(cell, ALL_SUMMARY_CELL_FONT);
        if (px > maxBodyPx) maxBodyPx = px;
      });
      const contentPx = Math.max(headerPx, maxBodyPx);
      const totalPx = Math.ceil(contentPx) + ALL_SUMMARY_CELL_PADDING_X + ALL_SUMMARY_WIDTH_BUFFER;
      widths[col] = Math.max(totalPx, ALL_SUMMARY_FILTER_MIN_WIDTH);
    });
    return widths;
  }

  function applyAllSummaryColumnWidths(columns) {
    if (!Array.isArray(columns) || !columns.length) return;
    if (!els.allSummaryHead || !els.allSummaryBody) return;
    const setCellWidth = (cell, width) => {
      const w = `${width}px`;
      cell.style.width = w;
      cell.style.minWidth = w;
      cell.style.maxWidth = w;
    };
    const headerRows = els.allSummaryHead.querySelectorAll('tr');
    headerRows.forEach((row) => {
      const cells = row.children;
      for (let i = 0; i < cells.length; i += 1) {
        const col = columns[i];
        const width = allSummaryColumnWidths[col];
        if (width) setCellWidth(cells[i], width);
      }
    });
    const bodyRows = els.allSummaryBody.querySelectorAll('tr');
    bodyRows.forEach((row) => {
      const cells = row.children;
      for (let i = 0; i < cells.length; i += 1) {
        const col = columns[i];
        const width = allSummaryColumnWidths[col];
        if (width) setCellWidth(cells[i], width);
      }
    });
  }

  function getAllSummaryFilterState() {
    const state = {};
    const inputs = document.querySelectorAll('.all-summary-filter-input');
    inputs.forEach((input) => {
      const col = String(input.getAttribute('data-col') || '').trim();
      if (!col) return;
      state[col] = String(input.value || '').trim().toLowerCase();
    });
    return state;
  }

  function applyAllSummaryFilters() {
    const filters = getAllSummaryFilterState();
    const base = getAllSummaryRowsAfterPreset(currentAllSummaryRows);
    const visible = base.filter((row) => allSummaryRowMatchesFilters(row, filters));
    updateAgingFilterHeaderUi();
    renderAllSummaryBody(visible, allSummaryColumns);
  }

  function bindAllSummaryFilterInputs() {
    const inputs = document.querySelectorAll('.all-summary-filter-input');
    inputs.forEach((input) => {
      input.addEventListener('input', applyAllSummaryFilters);
    });
  }

  function toCsvCell(value) {
    const text = String(value == null ? '' : value);
    const escaped = text.replace(/"/g, '""');
    return `"${escaped}"`;
  }

  function downloadCsvFile(filename, csvBody) {
    const blob = new Blob(['\ufeff' + csvBody], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Grouped rows for the Itemwise / Clientwise Excel export, using the screen's filters.
   * Every group row is followed by all its (filtered) item rows; item rows of groups that are
   * closed on screen are marked hidden so Excel opens them collapsed under a +.
   * Each row's cells: [label, kg1, val1, kg2, val2, ... kg5, val5]
   */
  function buildGroupedExportRows(grouped, cfg) {
    const out = [];
    const grand = cfg.sum([]);
    const r2 = (v) => Math.round(num(v) * 100) / 100;
    const cells = (label, nums) => [label, ...nums.map(r2)];
    grouped.forEach((g) => {
      if (cfg.groupAllowed && !cfg.groupAllowed(g.key)) return;
      const visibleItems = g.items.filter((r) => cfg.itemMatches(r, g));
      if (visibleItems.length === 0) return;
      const t = cfg.sum(visibleItems);
      if (!cfg.totalsPass(t)) return;
      Object.keys(grand).forEach((k) => { grand[k] += t[k]; });
      out.push({ type: 'group', cells: cells(g.key, cfg.totalNums(t)) });
      const open = cfg.expanded.has(g.key);
      visibleItems.forEach((r) => {
        out.push({ type: 'item', hidden: !open, cells: cells(r.itemName || '', cfg.itemNums(r)) });
      });
    });
    if (!out.length) return null;
    out.push({ type: 'total', cells: cells('Total', cfg.totalNums(grand)) });
    return out;
  }

  function getItemwiseScreenRows(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return null;
    const f = getItemwiseFilterState();
    return buildGroupedExportRows(groupRows(rows), {
      groupAllowed: (key) => itemwiseGroupAllowed(key, f),
      itemMatches: (r, g) => itemwiseItemMatches(r, g, f),
      totalsPass: (t) => itemwiseTotalsPass(t, f),
      sum: sumItemwiseItems,
      expanded: expandedGroups,
      totalNums: (t) => [t.opening, t.openingV, t.inn, t.innV, t.out, t.outV, t.closing, t.closingV, t.incoming, t.incomingV],
      itemNums: (r) => [r.openingKg, r.openingValue, r.stockInKg, r.stockInValue, r.stockOutKg, r.stockOutValue,
        r.closingKg, r.closingValue, r.incomingKg, r.incomingValue]
    });
  }

  function getClientwiseScreenRows(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return null;
    const f = getClientFilterState();
    return buildGroupedExportRows(groupClientRows(rows), {
      itemMatches: (r, g) => clientItemMatches(r, g, f),
      totalsPass: (t) => clientTotalsPass(t, f),
      sum: sumClientItems,
      expanded: expandedClientGroups,
      totalNums: (t) => [t.opening, t.openingV, t.receipt, t.receiptV, t.issue, t.issueV, t.closing, t.closingV, t.incoming, t.incomingV],
      itemNums: (r) => [r.openingStockKg, r.openingValue, r.receiptKg, r.receiptValue, r.issueKg, r.issueValue,
        r.closingStockKg, r.closingValue, r.incomingStockKg, r.incomingValue]
    });
  }

  const ITEMWISE_EXPORT_HEADER = ['Item Group / Item', 'Opening', 'In', 'Out', 'Closing', 'Incoming'];
  const CLIENTWISE_EXPORT_HEADER = ['Client / Item', 'Opening', 'Receipt', 'Issue', 'Closing', 'Incoming'];

  /** [label, kg1, val1, kg2, val2, ...] -> [label, '2,705 (₹3.74 L)', ...], the same text as the screen. */
  function toScreenCells(cells) {
    const out = [cells[0]];
    for (let i = 1; i < cells.length; i += 2) out.push(`${fmt(cells[i])} (${fmtVal(cells[i + 1])})`);
    return out;
  }

  const JSZIP_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
  let jsZipPromise = null;
  function loadJsZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    if (!jsZipPromise) {
      jsZipPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = JSZIP_URL;
        script.onload = () => (window.JSZip ? resolve(window.JSZip) : reject(new Error('JSZip missing')));
        script.onerror = () => reject(new Error('Could not load JSZip'));
        document.head.appendChild(script);
      }).catch((err) => {
        jsZipPromise = null;
        throw err;
      });
    }
    return jsZipPromise;
  }

  /**
   * Excel shows + (closed) or − (open) from a 'collapsed' flag on the group row itself.
   * ExcelJS can't set that flag, so it is written straight into the sheet XML here.
   */
  async function markCollapsedGroups(buffer, groupRowNos) {
    const JSZip = await loadJsZip();
    const zip = await JSZip.loadAsync(buffer);
    const path = 'xl/worksheets/sheet1.xml';
    const xml = await zip.file(path).async('string');
    const fixed = xml.replace(/<row r="(\d+)"([^>]*?)(\/?)>/g, (m, n, attrs, selfClose) => {
      let a = attrs.replace(/\s*collapsed="(1|true)"/g, '');
      if (groupRowNos.has(Number(n))) a += ' collapsed="1"';
      return `<row r="${n}"${a}${selfClose}>`;
    });
    zip.file(path, fixed);
    return zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' });
  }

  /** Writes grouped rows to .xlsx with Excel's own +/− grouping (items sit under their group row). */
  async function exportGroupedXlsx({ rows, header, sheetName, fileBase, groupWord }) {
    if (!rows) {
      setStatus('No rows to export.', true);
      return;
    }
    const groupCount = rows.filter((r) => r.type === 'group').length;
    const itemCount = rows.filter((r) => r.type === 'item').length;
    const doneMsg = `Exported ${groupCount} ${groupWord}(s) with ${itemCount} item(s). In Excel, click + / − beside each ${groupWord} to open or close it.`;
    setStatus('Preparing Excel...');
    let ExcelJS;
    try {
      ExcelJS = await loadExcelJs();
    } catch (err) {
      // Plain CSV fallback (no +/− grouping) if the Excel library can't load
      const lines = [header.map(toCsvCell).join(',')];
      rows.forEach((r) => {
        const cells = toScreenCells(r.cells);
        if (r.type === 'item') cells[0] = `    ${cells[0]}`;
        lines.push(cells.map(toCsvCell).join(','));
      });
      downloadCsvFile(`${fileBase}.csv`, lines.join('\r\n'));
      setStatus(`Exported as CSV without +/− grouping (Excel library could not load).`, true);
      return;
    }

    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(sheetName, {
      views: [{ state: 'frozen', xSplit: 1, ySplit: 1 }],
      // put the +/− button on the group row (above its items), not below
      properties: { outlineLevelRow: 1, outlineProperties: { summaryBelow: false, summaryRight: false } }
    });
    ws.columns = [{ width: 48 }, ...header.slice(1).map(() => ({ width: 24 }))];
    const headRow = ws.addRow(header);
    headRow.font = { bold: true };
    headRow.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    headRow.eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9E1F2' } };
    });

    const collapsedGroupRows = new Set();
    let prevGroupRowNo = 0;
    rows.forEach((r) => {
      const row = ws.addRow(toScreenCells(r.cells));
      for (let c = 2; c <= header.length; c += 1) {
        row.getCell(c).alignment = { horizontal: 'right' };
      }
      if (r.type === 'group') {
        row.font = { bold: true };
        row.eachCell((cell) => {
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
        });
        prevGroupRowNo = row.number;
      } else if (r.type === 'item') {
        row.outlineLevel = 1;
        row.hidden = Boolean(r.hidden);
        row.getCell(1).alignment = { indent: 2 };
        if (r.hidden && prevGroupRowNo) collapsedGroupRows.add(prevGroupRowNo);
      } else {
        row.font = { bold: true };
        row.eachCell((cell) => {
          cell.border = { top: { style: 'thin' }, bottom: { style: 'double' } };
        });
      }
    });

    let buffer = await wb.xlsx.writeBuffer();
    try {
      buffer = await markCollapsedGroups(buffer, collapsedGroupRows);
    } catch (err) {
      // file still opens with items hidden; only the +/− sign may start as −
      console.warn('Could not mark collapsed groups:', err);
    }
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileBase}.xlsx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus(doneMsg);
  }

  function exportCurrentTabToExcel() {
    const db = String(els.database?.value || 'KOL').trim().toUpperCase();
    const dateStr = new Date().toISOString().slice(0, 10);

    if (activeTab === 'itemwise') {
      exportGroupedXlsx({
        rows: getItemwiseScreenRows(currentRows),
        header: ITEMWISE_EXPORT_HEADER,
        sheetName: 'Itemwise',
        fileBase: `inventory-itemwise-${db}-${dateStr}`,
        groupWord: 'item group'
      }).catch((err) => {
        console.error('Itemwise export error:', err);
        setStatus(`Export failed: ${err?.message || err}`, true);
      });
      return;
    }

    if (activeTab === 'clientwise') {
      exportGroupedXlsx({
        rows: getClientwiseScreenRows(currentClientRows),
        header: CLIENTWISE_EXPORT_HEADER,
        sheetName: 'Clientwise',
        fileBase: `inventory-clientwise-${db}-${dateStr}`,
        groupWord: 'client'
      }).catch((err) => {
        console.error('Clientwise export error:', err);
        setStatus(`Export failed: ${err?.message || err}`, true);
      });
      return;
    }

    if (activeTab === 'client-supplied') {
      exportClientSuppliedToCsv(db, dateStr);
      return;
    }

    if (activeTab === 'client-monthly') {
      exportClientMonthlyToCsv(db);
      return;
    }

    if (activeTab === 'po-noclient') {
      const f = getPoFilterState();
      const visible = (currentPoRows || []).filter((r) => poRowMatches(r, f));
      if (!visible.length) {
        setStatus('No rows to export.', true);
        return;
      }
      const header = ['PONO', 'PO Date', 'Client Name', 'ItemID', 'ItemName', 'ItemCode', 'StockKG'];
      const lines = [header.map(toCsvCell).join(',')];
      visible.forEach((r) => {
        const displayClientRaw = r.currentClientName ?? r.CurrentClientName ?? r.clientName;
        const displayClient =
          displayClientRaw && String(displayClientRaw).trim() ? displayClientRaw : 'No Client';
        lines.push(
          [
            r.pono ?? r.PONumber ?? '',
            normalizeDateString(r.poDate ?? r.PODate ?? ''),
            displayClient,
            r.itemId ?? r.ItemID ?? '',
            r.itemName ?? r.ItemName ?? '',
            r.itemCode ?? r.ItemCode ?? '',
            r.stockKg ?? r.StockKG ?? ''
          ]
            .map(toCsvCell)
            .join(',')
        );
      });
      downloadCsvFile(`inventory-po-no-client-${db}-${dateStr}.csv`, lines.join('\r\n'));
      setStatus(`Exported ${visible.length} row(s) (PO no client).`);
      return;
    }

    if (activeTab === 'all-summary') {
      exportAllSummaryToExcel();
      return;
    }

    if (activeTab === 'stock-buffer') {
      const rows = currentStockBufferRows || [];
      if (!rows.length) {
        setStatus('No rows to export.', true);
        return;
      }
      const header = [
        'Item Code',
        'Item Name',
        'Size W',
        'Size L',
        'Quality',
        'GSM',
        'Manufacturer',
        'Certification',
        'Stock unit',
        'Stock',
        'Free stock',
        'Warehouse',
        'Client name',
        'Stock type'
      ];
      const lines = [header.map(toCsvCell).join(',')];
      rows.forEach((r) => {
        lines.push(STOCK_BUFFER_ROW_KEYS.map((k) => toCsvCell(r[k] == null ? '' : String(r[k]))).join(','));
      });
      downloadCsvFile(`inventory-stock-buffer-${db}-${dateStr}.csv`, lines.join('\r\n'));
      setStatus(`Exported ${rows.length} row(s) (stock search).`);
      return;
    }

    if (activeTab === 'categorywise') {
      const { months, rows } = getCategorywiseExportLeafRows();
      if (!rows.length) {
        setStatus('No rows to export.', true);
        return;
      }
      const header = [
        'Business Category',
        'Sales Person',
        'Client',
        'Job',
        'Item Name',
        ...months.flatMap((m) => {
          const label = formatMonthKeyLabel(m);
          return [`${label} KG`, `${label} Value`];
        }),
        'Total (KG)',
        'Total Value'
      ];
      const lines = [header.map(toCsvCell).join(',')];
      rows.forEach((r) => {
        lines.push(
          [
            r.category,
            r.salesPerson,
            r.client,
            r.job,
            r.item,
            ...months.flatMap((m) => {
              const cell = r.months[m] || { kg: 0, value: 0 };
              return [cell.kg ?? 0, cell.value ?? 0];
            }),
            r.totalKg,
            r.totalValue
          ]
            .map(toCsvCell)
            .join(',')
        );
      });
      downloadCsvFile(`inventory-categorywise-issued-${db}-${dateStr}.csv`, lines.join('\r\n'));
      setStatus(`Exported ${rows.length} leaf row(s) (categorywise issued).`);
      return;
    }

    if (activeTab === 'daily-closing') {
      const { dates } = dailyClosingData;
      const records = getFilteredDailyClosingRecords();
      if (!records.length) {
        setStatus('No rows to export.', true);
        return;
      }
      exportDailyClosingXlsx(db, dates, records).catch((err) => {
        console.error('Daily closing export error:', err);
        setStatus(`Export failed: ${err?.message || err}`, true);
      });
      return;
    }

    if (activeTab === 'jobwise') {
      const rows = getFilteredJobwiseRows();
      if (!rows.length) {
        setStatus('No rows to export.', true);
        return;
      }
      const header = [
        'Date',
        'Issued Items',
        'Item Group',
        'JobNum',
        'Job Name',
        'Component',
        'Client',
        'Required as per Job',
        'Issued Qty (In same unit as required)',
        'Opening Issued',
        'Cumulative Issued',
        'Unit',
        'Excess/(Short)',
        'Var %',
        'Issued Cost',
        'Cumulative Cost',
        'Job Required',
        'Job Cumulative Issued'
      ];
      const lines = [header.map(toCsvCell).join(',')];
      rows.forEach((r) => {
        lines.push(
          [
            normalizeDateString(r.issueDate),
            r.issuedItems,
            r.itemGroup,
            r.jobNum,
            r.jobName,
            jobwiseComponentLabel(r),
            r.clientName,
            r.requiredQty,
            r.issuedQty,
            r.openingIssued,
            r.cumulativeIssued,
            r.unit,
            r.excessShort,
            r.varPct,
            r.issuedCost,
            r.cumulativeCost,
            jobwiseJobFigure(r, 'jobRequiredQty', 'requiredQty'),
            jobwiseJobFigure(r, 'jobCumulativeIssued', 'cumulativeIssued')
          ]
            .map(toCsvCell)
            .join(',')
        );
      });
      downloadCsvFile(`inventory-jobwise-issued-${db}-${dateStr}.csv`, lines.join('\r\n'));
      setStatus(`Exported ${rows.length} row(s) (jobwise issued).`);
    }
  }

  function exportAllSummaryToExcel() {
    if (!Array.isArray(currentAllSummaryRows) || currentAllSummaryRows.length === 0 || !allSummaryColumns.length) {
      setStatus('No rows to export.', true);
      return;
    }

    const filters = getAllSummaryFilterState();
    const base = getAllSummaryRowsAfterPreset(currentAllSummaryRows);
    const rowsToExport = base.filter((row) => allSummaryRowMatchesFilters(row, filters));

    const headerLine = allSummaryColumns.map((col) => toCsvCell(col)).join(',');
    const bodyLines = rowsToExport.map((row) => allSummaryColumns.map((col) => toCsvCell(row[col])).join(','));
    const csv = [headerLine, ...bodyLines].join('\r\n');
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadCsvFile(`all-tab-summary-${dateStr}.csv`, csv);
    setStatus(`Exported ${rowsToExport.length} row(s).`);
  }

  let clientOptionsCache = null;
  let clientOptionsCacheDb = null;

  async function loadClientOptionsForDatabase(databaseValue) {
    const db = String(databaseValue || '').trim().toUpperCase();
    if (!db) return [];
    if (clientOptionsCache && clientOptionsCacheDb === db) return clientOptionsCache;

    const url = new URL(`${API_BASE}/inventory-summary/client-names`);
    url.searchParams.set('database', db);
    const res = await fetch(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.status !== true) {
      throw new Error(data.error || `Failed to fetch client names (${res.status})`);
    }
    clientOptionsCache = Array.isArray(data.clients) ? data.clients : [];
    clientOptionsCacheDb = db;
    return clientOptionsCache;
  }

  async function updatePoClientId(payload) {
    const url = new URL(`${API_BASE}/inventory-summary/po-noclient-update-client`);
    console.log('payload', payload);
    const res = await fetch(url.toString(), {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.status !== true) {
      throw new Error(data.error || `Update failed (${res.status})`);
    }
    return data;
  }

  async function startPoClientEdit(td) {
    if (!td || !td.dataset) return;
    if (td.querySelector('select.po-client-edit-select')) return;

    const oldText = td.textContent;
    const db = els.database.value || 'KOL';

    const clientOptions = await loadClientOptionsForDatabase(db);
    if (!clientOptions.length) throw new Error('No clients found for dropdown.');

    console.log('clientOptions', JSON.stringify(td.dataset, null, 2));

    const poTransactionId = td.dataset.poTransactionId || '';
    console.log('td.dataset', JSON.stringify(td.dataset, null, 2));
    const sourceTransactionId = td.dataset.sourceTransactionId || '';
    const sourceType = String(td.dataset.sourceType || '').trim();
    const itemId = td.dataset.itemId || '';

    const select = document.createElement('select');
    select.className = 'po-client-edit-select';
    select.innerHTML = `<option value="">Select Client…</option>`;
    clientOptions.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = String(c.ledgerId ?? '');
      opt.textContent = String(c.ledgerName ?? '');
      select.appendChild(opt);
    });

    td.textContent = '';
    td.appendChild(select);
    select.focus();

    const revertToOldText = () => {
      td.textContent = oldText;
    };

    select.addEventListener('change', async () => {
      const newClientId = select.value;
      if (!newClientId) {
        revertToOldText();
        return;
      }

      select.disabled = true;
      setStatus('Updating PO client…');
      try {
        await updatePoClientId({
          database: db,
          poTransactionId: poTransactionId,
          itemId: itemId,
          newClientId,
          sourceType: sourceType,
          sourceTransactionId: sourceTransactionId
        });
        await loadPoNoClientTop200();
      } catch (e) {
        setStatus(String(e.message || e), true);
        revertToOldText();
      } finally {
        select.disabled = false;
      }
    });

    select.addEventListener('blur', () => {
      if (!select.value) revertToOldText();
    });
  }

  if (els.poTableBody) {
    els.poTableBody.addEventListener('click', (e) => {
      const td = e.target && e.target.closest ? e.target.closest('td.po-client-cell') : null;
      if (!td) return;
      startPoClientEdit(td).catch((err) => {
        setStatus(String(err.message || err), true);
      });
    });
  }

  /** Exclude rows where Receipt, Issue, and Closing are all zero. */
  function filterClientRowsWithMovement(rows) {
    return rows.filter((r) => {
      const receipt = num(r.receiptKg);
      const issue = num(r.issueKg);
      const closing = num(r.closingStockKg);
      return !(receipt === 0 && issue === 0 && closing === 0);
    });
  }

  function groupClientRows(rows) {
    const map = new Map();
    rows.forEach((r) => {
      const key = String(r.clientName || 'Unknown Client');
      if (!map.has(key)) {
        map.set(key, { key, items: [], opening: 0, receipt: 0, issue: 0, closing: 0, incoming: 0 });
      }
      const g = map.get(key);
      g.items.push(r);
      g.opening += num(r.openingStockKg);
      g.receipt += num(r.receiptKg);
      g.issue += num(r.issueKg);
      g.closing += num(r.closingStockKg);
      g.incoming += num(r.incomingStockKg);
    });
    const grouped = Array.from(map.values()).sort((a, b) => {
      const byClosing = num(b.closing) - num(a.closing);
      if (byClosing !== 0) return byClosing;
      return a.key.localeCompare(b.key);
    });
    grouped.forEach((g) => {
      g.items.sort((a, b) => num(b.closingStockKg) - num(a.closingStockKg));
    });
    return grouped;
  }

  /* ─────────────────────────────────────────────────────────────
     Client Stock (Client-owned) tab — paper the client sent us.
     Source: GET /inventory-summary/client-supplied (ERP ClientTransaction* tables).
     Closing = Opening + Received − Issued − Returned + Adjustment.
     One column list drives filters, totals, rows and export.
  ───────────────────────────────────────────────────────────── */
  const CLIENT_SUPPLIED_COLS = [
    { key: 'openingStockKg', id: 'opening', label: 'Opening (KG)' },
    { key: 'receivedKg', id: 'received', label: 'Received from client (KG)' },
    { key: 'issuedKg', id: 'issued', label: 'Issued to jobs (KG)' },
    { key: 'returnedKg', id: 'returned', label: 'Returned to client (KG)' },
    { key: 'adjustmentKg', id: 'adjustment', label: 'Adjustment (KG)' },
    { key: 'closingStockKg', id: 'closing', label: 'Closing (KG)' }
  ];
  let currentClientSuppliedRows = [];
  const expandedClientSuppliedGroups = new Set();

  function sumClientSupplied(items) {
    const t = {};
    CLIENT_SUPPLIED_COLS.forEach((c) => {
      t[c.key] = items.reduce((acc, r) => acc + num(r[c.key]), 0);
    });
    return t;
  }

  function getClientSuppliedFilterState() {
    const f = { label: String(els.filterClientSuppliedLabel?.value || '').trim().toLowerCase() };
    CLIENT_SUPPLIED_COLS.forEach((c) => {
      f[c.key] = document.getElementById(`filter-cs-${c.id}`)?.value ?? '';
    });
    return f;
  }

  function clientSuppliedNumsPass(values, f) {
    return CLIENT_SUPPLIED_COLS.every((c) => numMinPass(values[c.key], f[c.key]));
  }

  function clientSuppliedItemMatches(r, g, f) {
    const q = f.label;
    if (q && !g.key.toLowerCase().includes(q) && !String(r.itemName || '').toLowerCase().includes(q)) {
      return false;
    }
    return clientSuppliedNumsPass(r, f);
  }

  /** Client groups (sorted by closing desc) with the items and totals that pass the current filters. */
  function getVisibleClientSuppliedGroups(rows) {
    const f = getClientSuppliedFilterState();
    const map = new Map();
    rows.forEach((r) => {
      const key = String(r.clientName || 'Unknown Client');
      if (!map.has(key)) map.set(key, { key, items: [] });
      map.get(key).items.push(r);
    });
    const out = [];
    map.forEach((g) => {
      const items = g.items
        .filter((r) => clientSuppliedItemMatches(r, g, f))
        .sort((a, b) => num(b.closingStockKg) - num(a.closingStockKg));
      if (!items.length) return;
      const totals = sumClientSupplied(items);
      if (!clientSuppliedNumsPass(totals, f)) return;
      out.push({ key: g.key, items, totals });
    });
    out.sort((a, b) => num(b.totals.closingStockKg) - num(a.totals.closingStockKg) || a.key.localeCompare(b.key));
    return out;
  }

  function setClientSuppliedTotals(totals) {
    CLIENT_SUPPLIED_COLS.forEach((c) => {
      const el = document.getElementById(`cs-total-${c.id}`);
      if (el) el.textContent = fmt(totals ? totals[c.key] : 0);
    });
  }

  function clientSuppliedCells(values) {
    return CLIENT_SUPPLIED_COLS.map((c) => `<td class="numeric">${fmt(values[c.key])}</td>`).join('');
  }

  function renderClientSuppliedTable(rows) {
    const body = els.clientSuppliedTableBody;
    if (!body) return;
    const colspan = CLIENT_SUPPLIED_COLS.length + 2;
    if (!rows.length) {
      body.innerHTML = `<tr><td colspan="${colspan}" class="empty">No records found.</td></tr>`;
      setClientSuppliedTotals(null);
      return;
    }
    const groups = getVisibleClientSuppliedGroups(rows);
    if (!groups.length) {
      body.innerHTML = `<tr><td colspan="${colspan}" class="empty">No rows match filters.</td></tr>`;
      setClientSuppliedTotals(null);
      return;
    }
    let html = '';
    groups.forEach((g) => {
      const expanded = expandedClientSuppliedGroups.has(g.key);
      html += `
        <tr class="group-row">
          <td><button type="button" class="toggle-btn-client-supplied" data-client="${escapeHtml(g.key)}">${expanded ? '−' : '+'}</button></td>
          <td>${escapeHtml(g.key)}</td>
          ${clientSuppliedCells(g.totals)}
        </tr>
      `;
      if (expanded) {
        g.items.forEach((r) => {
          html += `
            <tr>
              <td></td>
              <td>${escapeHtml(r.itemName || '')}</td>
              ${clientSuppliedCells(r)}
            </tr>
          `;
        });
      }
    });
    body.innerHTML = html;
    setClientSuppliedTotals(sumClientSupplied(groups.flatMap((g) => g.items)));

    body.querySelectorAll('.toggle-btn-client-supplied').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = String(btn.dataset.client || '');
        if (!key) return;
        if (expandedClientSuppliedGroups.has(key)) expandedClientSuppliedGroups.delete(key);
        else expandedClientSuppliedGroups.add(key);
        renderClientSuppliedTable(currentClientSuppliedRows);
      });
    });
  }

  function exportClientSuppliedToCsv(db, dateStr) {
    const groups = getVisibleClientSuppliedGroups(currentClientSuppliedRows);
    const rows = groups.flatMap((g) => g.items.map((r) => ({ clientName: g.key, r })));
    if (!rows.length) {
      setStatus('No rows to export.', true);
      return;
    }
    const header = ['Client', 'Item Name', ...CLIENT_SUPPLIED_COLS.map((c) => c.label)];
    const lines = [header.map(toCsvCell).join(',')];
    rows.forEach(({ clientName, r }) => {
      lines.push([clientName, r.itemName || '', ...CLIENT_SUPPLIED_COLS.map((c) => r[c.key])].map(toCsvCell).join(','));
    });
    downloadCsvFile(`inventory-client-owned-${db}-${dateStr}.csv`, lines.join('\r\n'));
    setStatus(`Exported ${rows.length} row(s) (client-owned stock).`);
  }

  async function loadClientSupplied() {
    const fromDate = String(els.fromDate.value || '').trim();
    const toDate = String(els.toDate.value || '').trim();
    if (!fromDate || !toDate) {
      setStatus('Please select both from and to date.', true);
      return;
    }
    if (fromDate > toDate) {
      setStatus('From date cannot be after to date.', true);
      return;
    }

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/client-supplied`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromDate', fromDate);
      url.searchParams.set('toDate', toDate);
      url.searchParams.set('companyId', '2');

      const res = await fetch(url.toString(), { method: 'GET', headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      currentClientSuppliedRows = Array.isArray(data.records) ? data.records : [];
      renderClientSuppliedTable(currentClientSuppliedRows);
      setStatus(`Loaded ${currentClientSuppliedRows.length} client-owned item row(s).`);
    } catch (e) {
      currentClientSuppliedRows = [];
      renderClientSuppliedTable(currentClientSuppliedRows);
      setStatus(e.message || 'Failed to load client-owned stock movement.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  /* ─────────────────────────────────────────────────────────────
     Client Monthly tab — client-wise stock month by month (max 6),
     grouped Sales person → Client → Item.
     Source: GET /inventory-summary/client-monthly (long format: one row
     per month × client × item). Stock type CDC = CDC-bought tagged to
     client, CLIENT = client-owned. Sales person = latest sales order.
  ───────────────────────────────────────────────────────────── */
  const CM_MAX_MONTHS = 12;
  const CM_DEFAULT_MONTHS = 6; // initial range shown; user can widen to CM_MAX_MONTHS
  const CM_MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const CM_COLS = [
    { key: 'o', label: 'Opening' },
    { key: 'i', label: 'In' },
    { key: 'x', label: 'Out' },
    { key: 'c', label: 'Closing' }
  ];
  let currentClientMonthlyRows = [];
  let cmMonths = []; // ['2026-07', ...]
  let cmLoadedType = 'CDC';
  const collapsedCmReps = new Set();
  const expandedCmClients = new Set();

  function cmMonthLabel(key) {
    const [y, m] = String(key).split('-').map(Number);
    return `${CM_MONTH_NAMES[m - 1] || key} ${y}`;
  }

  function cmMonthIndex(key) {
    const m = /^(\d{4})-(\d{2})$/.exec(String(key || ''));
    return m ? Number(m[1]) * 12 + Number(m[2]) - 1 : NaN;
  }

  function cmMonthKey(index) {
    const y = Math.floor(index / 12);
    const m = (index % 12) + 1;
    return `${y}-${String(m).padStart(2, '0')}`;
  }

  function setDefaultClientMonthlyMonths() {
    if (!els.cmFromMonth || !els.cmToMonth) return;
    const now = new Date();
    const toIdx = now.getFullYear() * 12 + now.getMonth();
    els.cmToMonth.value = cmMonthKey(toIdx);
    els.cmFromMonth.value = cmMonthKey(toIdx - (CM_DEFAULT_MONTHS - 1));
  }

  function cmEmptyVals() {
    const v = {};
    cmMonths.forEach((m) => { v[m] = { o: 0, i: 0, x: 0, c: 0 }; });
    return v;
  }

  function cmAddVals(target, src) {
    cmMonths.forEach((m) => {
      const t = target[m];
      const s = src[m];
      if (!t || !s) return;
      t.o += s.o; t.i += s.i; t.x += s.x; t.c += s.c;
    });
  }

  /** Columns shown for a month: Opening only on the first month, Closing only on the last. */
  function cmMonthCols(m) {
    const first = m === cmMonths[0];
    const last = m === cmMonths[cmMonths.length - 1];
    return CM_COLS.filter((col) => (col.key === 'o' ? first : col.key === 'c' ? last : true));
  }

  function cmColCount() {
    return cmMonths.reduce((n, m) => n + cmMonthCols(m).length, 0);
  }

  /** CDC-bought is shown in rupees (batch purchase rate); client-owned has no rate, so KG. */
  function cmUnit() {
    return cmLoadedType === 'CLIENT' ? 'KG' : '₹';
  }

  function cmLastClosing(vals) {
    const last = cmMonths[cmMonths.length - 1];
    return last && vals[last] ? vals[last].c : 0;
  }

  /** Build Sales person → Client → Item tree from the long-format rows. */
  function buildClientMonthlyTree(rows) {
    const reps = new Map();
    rows.forEach((r) => {
      const repName = String(r.salesPerson || 'Unassigned');
      if (!reps.has(repName)) reps.set(repName, { name: repName, clients: new Map() });
      const rep = reps.get(repName);
      const clientKey = `${r.clientId ?? ''}|${r.clientName || ''}`;
      if (!rep.clients.has(clientKey)) {
        rep.clients.set(clientKey, { key: clientKey, name: String(r.clientName || 'Unknown client'), items: new Map() });
      }
      const client = rep.clients.get(clientKey);
      const itemKey = String(r.itemId ?? r.itemName ?? '');
      if (!client.items.has(itemKey)) {
        client.items.set(itemKey, { key: itemKey, name: String(r.itemName || ''), vals: cmEmptyVals() });
      }
      const v = client.items.get(itemKey).vals[r.month];
      if (!v) return;
      if (cmLoadedType === 'CLIENT') {
        v.o += num(r.openingKg);
        v.i += num(r.inKg);
        v.x += num(r.outKg);
        v.c += num(r.closingKg);
      } else {
        v.o += num(r.openingValue);
        v.i += num(r.inValue);
        v.x += num(r.outValue);
        v.c += num(r.closingValue);
      }
    });
    return reps;
  }

  /** Total In / Total Out across all selected months. */
  function cmTotals(vals) {
    let i = 0;
    let x = 0;
    cmMonths.forEach((m) => {
      if (!vals[m]) return;
      i += vals[m].i;
      x += vals[m].x;
    });
    return { i, x };
  }

  /** Min/Max header filters on Total In / Total Out (applied to each client). */
  const cmTotFilter = { inMin: '', inMax: '', outMin: '', outMax: '' };

  function cmRangePass(value, minRaw, maxRaw) {
    const v = Math.round(value);
    if (String(minRaw).trim() !== '' && v < Math.round(num(minRaw))) return false;
    if (String(maxRaw).trim() !== '' && v > Math.round(num(maxRaw))) return false;
    return true;
  }

  /** Apply sales person + text + Total In/Out filters; returns sorted reps with totals. */
  function getVisibleClientMonthly() {
    const repFilter = String(els.cmSalesPerson?.value || '');
    const q = String(els.cmSearch?.value || '').trim().toLowerCase();
    const tree = buildClientMonthlyTree(currentClientMonthlyRows);
    const out = [];
    tree.forEach((rep) => {
      if (repFilter && rep.name !== repFilter) return;
      const clients = [];
      rep.clients.forEach((c) => {
        const clientHit = !q || c.name.toLowerCase().includes(q);
        const items = Array.from(c.items.values())
          .filter((it) => clientHit || it.name.toLowerCase().includes(q))
          .sort((a, b) => cmLastClosing(b.vals) - cmLastClosing(a.vals) || a.name.localeCompare(b.name));
        if (!items.length) return;
        const vals = cmEmptyVals();
        items.forEach((it) => cmAddVals(vals, it.vals));
        const tot = cmTotals(vals);
        if (!cmRangePass(tot.i, cmTotFilter.inMin, cmTotFilter.inMax)) return;
        if (!cmRangePass(tot.x, cmTotFilter.outMin, cmTotFilter.outMax)) return;
        clients.push({ key: c.key, name: c.name, items, vals });
      });
      if (!clients.length) return;
      clients.sort((a, b) => cmLastClosing(b.vals) - cmLastClosing(a.vals) || a.name.localeCompare(b.name));
      const vals = cmEmptyVals();
      clients.forEach((c) => cmAddVals(vals, c.vals));
      out.push({ name: rep.name, clients, vals });
    });
    out.sort((a, b) => cmLastClosing(b.vals) - cmLastClosing(a.vals) || a.name.localeCompare(b.name));
    return out;
  }

  function cmCells(vals) {
    return cmMonths
      .map((m) => cmMonthCols(m).map((col, idx) => {
        const cls = idx === 0 ? 'numeric cm-month-start' : 'numeric';
        return `<td class="${cls}">${fmt(vals[m] ? vals[m][col.key] : 0)}</td>`;
      }).join(''))
      .join('') + (() => {
        const tot = cmTotals(vals);
        return `<td class="numeric cm-month-start cm-total-col">${fmt(tot.i)}</td><td class="numeric cm-total-col">${fmt(tot.x)}</td>`;
      })();
  }

  function renderClientMonthlyHead() {
    if (!els.cmHead) return;
    const top = cmMonths
      .map((m) => `<th class="sticky-header cm-month-head cm-month-start" colspan="${cmMonthCols(m).length}">${escapeHtml(cmMonthLabel(m))}</th>`)
      .join('');
    const sub = cmMonths
      .map((m) => cmMonthCols(m).map((col, idx) => `<th class="cm-sub-head${idx === 0 ? ' cm-month-start' : ''}">${col.label} (${cmUnit()})</th>`).join(''))
      .join('');
    const rangeInputs = (minKey, maxKey) => `
      <div class="cm-range-filter">
        <input type="number" step="any" class="filter-input filter-num cm-range-input" data-key="${minKey}" placeholder="Min" inputmode="decimal" value="${escapeHtml(cmTotFilter[minKey])}">
        <input type="number" step="any" class="filter-input filter-num cm-range-input" data-key="${maxKey}" placeholder="Max" inputmode="decimal" value="${escapeHtml(cmTotFilter[maxKey])}">
      </div>`;
    els.cmHead.innerHTML = `
      <tr>
        <th class="sticky-header cm-label-col" rowspan="2">Sales person / Client / Item</th>
        ${top}
        <th class="sticky-header cm-month-head cm-month-start" colspan="2">Total</th>
      </tr>
      <tr>${sub}
        <th class="cm-sub-head cm-month-start cm-total-col">Total In (${cmUnit()})${rangeInputs('inMin', 'inMax')}</th>
        <th class="cm-sub-head cm-total-col">Total Out (${cmUnit()})${rangeInputs('outMin', 'outMax')}</th>
      </tr>
    `;
  }

  function refreshClientMonthlySalesPersonOptions() {
    const sel = els.cmSalesPerson;
    if (!sel) return;
    const prev = sel.value;
    const names = Array.from(new Set(currentClientMonthlyRows.map((r) => String(r.salesPerson || 'Unassigned'))))
      .sort((a, b) => (a === 'Unassigned') - (b === 'Unassigned') || a.localeCompare(b));
    sel.innerHTML = '<option value="">All sales persons</option>' +
      names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    sel.value = names.includes(prev) ? prev : '';
  }

  function renderClientMonthly() {
    const body = els.cmBody;
    if (!body) return;
    const colspan = 1 + cmColCount() + 2;
    if (els.cmFoot) els.cmFoot.innerHTML = '';
    if (!currentClientMonthlyRows.length) {
      body.innerHTML = `<tr><td colspan="${colspan}" class="empty">No records found.</td></tr>`;
      return;
    }
    const reps = getVisibleClientMonthly();
    if (!reps.length) {
      body.innerHTML = `<tr><td colspan="${colspan}" class="empty">No rows match filters.</td></tr>`;
      return;
    }
    const forceOpen = Boolean(String(els.cmSearch?.value || '').trim());
    let html = '';
    reps.forEach((rep) => {
      const repOpen = forceOpen || !collapsedCmReps.has(rep.name);
      html += `
        <tr class="group-row cm-rep-row">
          <td class="cm-label-col"><button type="button" class="toggle-btn cm-toggle" data-level="rep" data-key="${escapeHtml(rep.name)}">${repOpen ? '−' : '+'}</button>
            ${escapeHtml(rep.name)} <span class="cm-count">(${rep.clients.length})</span></td>
          ${cmCells(rep.vals)}
        </tr>`;
      if (!repOpen) return;
      rep.clients.forEach((c) => {
        const clientKey = `${rep.name}::${c.key}`;
        const clientOpen = expandedCmClients.has(clientKey);
        html += `
          <tr class="cm-client-row">
            <td class="cm-label-col cm-indent-1"><button type="button" class="toggle-btn cm-toggle" data-level="client" data-key="${escapeHtml(clientKey)}">${clientOpen ? '−' : '+'}</button>
              ${escapeHtml(c.name)}</td>
            ${cmCells(c.vals)}
          </tr>`;
        if (!clientOpen) return;
        c.items.forEach((it) => {
          html += `
            <tr class="cm-item-row">
              <td class="cm-label-col cm-indent-2">${escapeHtml(it.name)}</td>
              ${cmCells(it.vals)}
            </tr>`;
        });
      });
    });
    body.innerHTML = html;

    const total = cmEmptyVals();
    reps.forEach((r) => cmAddVals(total, r.vals));
    if (els.cmFoot) {
      els.cmFoot.innerHTML = `<tr class="clientwise-total-row cm-total-row"><td class="cm-label-col">Total</td>${cmCells(total)}</tr>`;
    }
  }

  /** Excel/CSV: one row per client (no item break-up), same columns as the screen. */
  function exportClientMonthlyToCsv(db) {
    const reps = getVisibleClientMonthly();
    if (!reps.length) {
      setStatus('No rows to export.', true);
      return;
    }
    const valueCells = (vals) => {
      const tot = cmTotals(vals);
      return [
        ...cmMonths.flatMap((m) => cmMonthCols(m).map((col) => Math.round(vals[m] ? vals[m][col.key] : 0))),
        Math.round(tot.i),
        Math.round(tot.x)
      ];
    };
    const unit = cmLoadedType === 'CLIENT' ? 'KG' : 'Rs';
    const head1 = ['Sales Person', 'Client'];
    const head2 = ['', ''];
    cmMonths.forEach((m) => {
      cmMonthCols(m).forEach((col, idx) => {
        head1.push(idx === 0 ? cmMonthLabel(m) : '');
        head2.push(`${col.label} (${unit})`);
      });
    });
    head1.push('Total', '');
    head2.push(`Total In (${unit})`, `Total Out (${unit})`);
    const lines = [head1.map(toCsvCell).join(','), head2.map(toCsvCell).join(',')];
    const clients = reps
      .flatMap((rep) => rep.clients.map((c) => ({ rep: rep.name, c })))
      .sort((a, b) => cmLastClosing(b.c.vals) - cmLastClosing(a.c.vals) || a.c.name.localeCompare(b.c.name));
    clients.forEach(({ rep, c }) => {
      lines.push([rep, c.name, ...valueCells(c.vals)].map(toCsvCell).join(','));
    });
    const total = cmEmptyVals();
    reps.forEach((r) => cmAddVals(total, r.vals));
    lines.push(['Total', '', ...valueCells(total)].map(toCsvCell).join(','));
    const typeTag = cmLoadedType === 'CLIENT' ? 'client-owned' : 'cdc-bought';
    const range = cmMonths.length ? `${cmMonths[0]}-to-${cmMonths[cmMonths.length - 1]}` : '';
    downloadCsvFile(`inventory-client-monthly-${typeTag}-${db}-${range}.csv`, lines.join('\r\n'));
    setStatus(`Exported ${clients.length} client(s).`);
  }

  async function loadClientMonthly() {
    const fromMonth = String(els.cmFromMonth?.value || '').trim();
    const toMonth = String(els.cmToMonth?.value || '').trim();
    const fromIdx = cmMonthIndex(fromMonth);
    const toIdx = cmMonthIndex(toMonth);
    if (!Number.isFinite(fromIdx) || !Number.isFinite(toIdx)) {
      setStatus('Please pick both From month and To month.', true);
      return;
    }
    if (fromIdx > toIdx) {
      setStatus('From month cannot be after To month.', true);
      return;
    }
    if (toIdx - fromIdx + 1 > CM_MAX_MONTHS) {
      setStatus(`Maximum ${CM_MAX_MONTHS} months can be selected.`, true);
      return;
    }
    const stockType = String(els.cmStockType?.value || 'CDC');

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/client-monthly`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromMonth', fromMonth);
      url.searchParams.set('toMonth', toMonth);
      url.searchParams.set('stockType', stockType);
      url.searchParams.set('companyId', '2');

      const res = await fetch(url.toString(), { method: 'GET', headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      cmMonths = [];
      for (let k = fromIdx; k <= toIdx; k += 1) cmMonths.push(cmMonthKey(k));
      cmLoadedType = stockType;
      currentClientMonthlyRows = Array.isArray(data.records) ? data.records : [];
      renderClientMonthlyHead();
      refreshClientMonthlySalesPersonOptions();
      renderClientMonthly();
      const clients = new Set(currentClientMonthlyRows.map((r) => `${r.clientId}|${r.clientName}`)).size;
      const typeText = stockType === 'CLIENT' ? 'client-owned' : 'CDC-bought';
      setStatus(`Loaded ${typeText} stock for ${clients} client(s), ${cmMonthLabel(cmMonths[0])} to ${cmMonthLabel(cmMonths[cmMonths.length - 1])}.`);
    } catch (e) {
      currentClientMonthlyRows = [];
      renderClientMonthly();
      setStatus(e.message || 'Failed to load client monthly stock.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  const CATEGORYWISE_UNTAGGED = 'Untagged';
  const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function categorywiseLabelOrUntagged(value) {
    const s = String(value == null ? '' : value).trim();
    return s || CATEGORYWISE_UNTAGGED;
  }

  function issueDateToMonthKey(issueDate) {
    const s = normalizeDateString(issueDate);
    if (!s || s.length < 7) return null;
    return s.slice(0, 7);
  }

  function formatMonthKeyLabel(ym) {
    const parts = String(ym || '').split('-');
    if (parts.length < 2) return String(ym || '');
    const y = parts[0];
    const m = Number(parts[1]);
    if (!Number.isFinite(m) || m < 1 || m > 12) return String(ym || '');
    return `${MONTH_SHORT[m - 1]} ${y}`;
  }

  function emptyMonthMap(months) {
    const map = {};
    months.forEach((m) => {
      map[m] = { kg: 0, value: 0 };
    });
    return map;
  }

  function ensureCategorywiseChild(parentMap, key) {
    if (!parentMap.has(key)) {
      parentMap.set(key, {
        key,
        months: {},
        totalKg: 0,
        totalValue: 0,
        children: new Map()
      });
    }
    return parentMap.get(key);
  }

  function addMetricsToNode(node, monthKey, kg, value) {
    if (!monthKey) return;
    const cur = node.months[monthKey] || { kg: 0, value: 0 };
    node.months[monthKey] = {
      kg: num(cur.kg) + kg,
      value: num(cur.value) + value
    };
    node.totalKg += kg;
    node.totalValue += value;
  }

  function finalizeCategorywiseNode(node, months) {
    const monthMap = emptyMonthMap(months);
    Object.keys(node.months || {}).forEach((k) => {
      const cell = node.months[k] || {};
      monthMap[k] = { kg: num(cell.kg), value: num(cell.value) };
    });
    node.months = monthMap;
    const children = Array.from(node.children.values())
      .map((c) => finalizeCategorywiseNode(c, months))
      .sort((a, b) => b.totalValue - a.totalValue || b.totalKg - a.totalKg || a.key.localeCompare(b.key));
    node.children = children;
    return node;
  }

  function buildCategorywisePivot(detailRows) {
    const rows = Array.isArray(detailRows) ? detailRows : [];
    const monthSet = new Set();
    rows.forEach((r) => {
      const mk = issueDateToMonthKey(r.issueDate);
      if (mk) monthSet.add(mk);
    });
    const months = Array.from(monthSet).sort();

    const root = new Map();
    rows.forEach((r) => {
      const monthKey = issueDateToMonthKey(r.issueDate);
      if (!monthKey) return;
      const kg = num(r.stockOutKg);
      const value = num(r.stockOutValue);
      if (!kg && !value) return;

      const category = categorywiseLabelOrUntagged(r.businessCategory);
      const salesPerson = categorywiseLabelOrUntagged(r.salesPerson);
      const client = categorywiseLabelOrUntagged(r.clientName);
      const jobNo = String(r.jobBookingNo == null ? '' : r.jobBookingNo).trim();
      const jobName = String(r.jobName == null ? '' : r.jobName).trim();
      let jobLabel = CATEGORYWISE_UNTAGGED;
      if (jobNo && jobName) jobLabel = `${jobNo} — ${jobName}`;
      else if (jobNo) jobLabel = jobNo;
      else if (jobName) jobLabel = jobName;
      const item = categorywiseLabelOrUntagged(r.itemName);

      const catNode = ensureCategorywiseChild(root, category);
      addMetricsToNode(catNode, monthKey, kg, value);

      const spNode = ensureCategorywiseChild(catNode.children, salesPerson);
      addMetricsToNode(spNode, monthKey, kg, value);

      const clientNode = ensureCategorywiseChild(spNode.children, client);
      addMetricsToNode(clientNode, monthKey, kg, value);

      const jobNode = ensureCategorywiseChild(clientNode.children, jobLabel);
      addMetricsToNode(jobNode, monthKey, kg, value);

      const itemNode = ensureCategorywiseChild(jobNode.children, item);
      addMetricsToNode(itemNode, monthKey, kg, value);
    });

    const tree = Array.from(root.values())
      .map((n) => finalizeCategorywiseNode(n, months))
      .sort((a, b) => b.totalValue - a.totalValue || b.totalKg - a.totalKg || a.key.localeCompare(b.key));

    return { months, tree };
  }

  function sumCategorywiseTreeMonths(tree, months) {
    const totals = emptyMonthMap(months);
    let grandKg = 0;
    let grandValue = 0;
    (tree || []).forEach((node) => {
      months.forEach((m) => {
        const cell = node.months[m] || {};
        totals[m].kg += num(cell.kg);
        totals[m].value += num(cell.value);
      });
      grandKg += num(node.totalKg);
      grandValue += num(node.totalValue);
    });
    return { months: totals, totalKg: grandKg, totalValue: grandValue };
  }

  function formatIndicativeValue(v) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      minimumFractionDigits: 0
    }).format(Math.round(num(v)));
  }

  function renderCategorywiseMetricPair(kg, value) {
    return `<span class="categorywise-cell-pair" title="KG and indicative value">
      <span class="categorywise-cell-kg">${fmt(kg)} kg</span>
      <span class="categorywise-cell-val">${escapeHtml(formatIndicativeValue(value))}</span>
    </span>`;
  }

  function renderCategorywiseCards(summary) {
    if (!els.categorywiseCards) return;
    const list = Array.isArray(summary) ? summary : [];
    if (!list.length) {
      els.categorywiseCards.innerHTML = '';
      return;
    }

    els.categorywiseCards.innerHTML = list
      .map((s) => {
        const cat = String(s.businessCategory || '').trim() || CATEGORYWISE_UNTAGGED;
        const isUncat = cat.toLowerCase() === 'uncategorized';
        const tip = isUncat
          ? ' title="Issues not tagged to a job — data-quality signal, not a business segment."'
          : '';
        return `
          <div class="categorywise-card${isUncat ? ' is-uncategorized' : ''}"${tip}>
            <div class="categorywise-card-title">${escapeHtml(cat)}</div>
            <div class="categorywise-card-kg">${fmt(s.stockOutKg)} kg</div>
            <div class="categorywise-card-meta">
              <span>${fmt(s.issueLines)} lines</span>
              <span>${fmt(s.jobs)} jobs</span>
            </div>
            <div class="categorywise-card-value" title="Indicative value (latest purchase rate; ₹70/kg fallback)">
              Indicative: ${escapeHtml(formatIndicativeValue(s.stockOutValue))}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderCategorywiseMonthCells(monthMap, months) {
    return months
      .map((m) => {
        const cell = monthMap[m] || { kg: 0, value: 0 };
        return `<td class="numeric">${renderCategorywiseMetricPair(cell.kg, cell.value)}</td>`;
      })
      .join('');
  }

  function resetCategorywiseFilters(months) {
    const monthFilters = {};
    (months || []).forEach((m) => {
      monthFilters[m] = '';
    });
    categorywiseFilterState = { label: '', months: monthFilters, totalKg: '' };
    categorywiseHeadMonthsKey = '';
  }

  function syncCategorywiseMonthFilterKeys(months) {
    const next = {};
    (months || []).forEach((m) => {
      next[m] = categorywiseFilterState.months[m] || '';
    });
    categorywiseFilterState.months = next;
  }

  function readCategorywiseFiltersFromDom() {
    if (!els.categorywiseHead) return;
    const labelInp = els.categorywiseHead.querySelector('[data-cw-filter="label"]');
    if (labelInp) {
      categorywiseFilterState.label = String(labelInp.value || '').trim();
    }
    const totalInp = els.categorywiseHead.querySelector('[data-cw-filter="total"]');
    if (totalInp) {
      categorywiseFilterState.totalKg = totalInp.value ?? '';
    }
    els.categorywiseHead.querySelectorAll('[data-cw-filter-month]').forEach((inp) => {
      const m = String(inp.getAttribute('data-cw-filter-month') || '');
      if (!m) return;
      categorywiseFilterState.months[m] = inp.value ?? '';
    });
  }

  function categorywiseFiltersActive(f) {
    if (String(f.label || '').trim()) return true;
    if (String(f.totalKg ?? '').trim() !== '') return true;
    return Object.values(f.months || {}).some((v) => String(v ?? '').trim() !== '');
  }

  function categorywiseNodePassesNumeric(node, months, f) {
    if (!numMinPass(node.totalKg, f.totalKg)) return false;
    for (let i = 0; i < months.length; i += 1) {
      const m = months[i];
      const minRaw = f.months[m];
      if (String(minRaw ?? '').trim() === '') continue;
      const cell = node.months[m] || { kg: 0 };
      if (!numMinPass(cell.kg, minRaw)) return false;
    }
    return true;
  }

  function rebuildCategorywiseNodeFromChildren(key, children, months) {
    const rebuilt = {
      key,
      children,
      months: emptyMonthMap(months),
      totalKg: 0,
      totalValue: 0
    };
    children.forEach((c) => {
      months.forEach((m) => {
        const cell = c.months[m] || { kg: 0, value: 0 };
        rebuilt.months[m].kg += num(cell.kg);
        rebuilt.months[m].value += num(cell.value);
      });
      rebuilt.totalKg += num(c.totalKg);
      rebuilt.totalValue += num(c.totalValue);
    });
    return rebuilt;
  }

  function filterCategorywiseTree(nodes, months, f, pathLabels) {
    const out = [];
    (nodes || []).forEach((node) => {
      const labels = pathLabels.concat([node.key]);
      const kids = Array.isArray(node.children) ? node.children : [];
      if (kids.length) {
        const filteredKids = filterCategorywiseTree(kids, months, f, labels);
        if (!filteredKids.length) return;
        out.push(rebuildCategorywiseNodeFromChildren(node.key, filteredKids, months));
        return;
      }
      const labelNeedle = String(f.label || '').trim().toLowerCase();
      const labelOk =
        !labelNeedle || labels.some((l) => String(l).toLowerCase().includes(labelNeedle));
      if (labelOk && categorywiseNodePassesNumeric(node, months, f)) {
        out.push(node);
      }
    });
    return out;
  }

  function getFilteredCategorywiseTree() {
    const months = categorywiseMonths;
    const f = categorywiseFilterState;
    if (!categorywiseFiltersActive(f)) return categorywiseTree;
    return filterCategorywiseTree(categorywiseTree, months, f, []);
  }

  function renderCategorywiseTreeRows(nodes, months, depth, parentPath) {
    let html = '';
    (nodes || []).forEach((node) => {
      const path = parentPath ? `${parentPath}||${node.key}` : node.key;
      const hasChildren = Array.isArray(node.children) && node.children.length > 0;
      const expanded = expandedCategoryNodes.has(path);
      const toggle = hasChildren
        ? `<button type="button" class="toggle-btn toggle-btn-category" data-path="${escapeHtml(path)}">${expanded ? '−' : '+'}</button>`
        : '';
      const rowClass = depth === 0 ? 'group-row categorywise-row' : 'categorywise-row';
      html += `
        <tr class="${rowClass}" data-depth="${depth}">
          <td class="categorywise-label-cell">
            <span class="categorywise-indent depth-${depth}">${toggle}<span class="categorywise-label">${escapeHtml(node.key)}</span></span>
          </td>
          ${renderCategorywiseMonthCells(node.months, months)}
          <td class="numeric categorywise-total">${renderCategorywiseMetricPair(node.totalKg, node.totalValue)}</td>
        </tr>
      `;
      if (hasChildren && expanded) {
        html += renderCategorywiseTreeRows(node.children, months, depth + 1, path);
      }
    });
    return html;
  }

  function renderCategorywiseHead(months) {
    if (!els.categorywiseHead) return;
    const key = months.join(',');
    syncCategorywiseMonthFilterKeys(months);

    if (key === categorywiseHeadMonthsKey && els.categorywiseHead.querySelector('.filter-row')) {
      return;
    }
    categorywiseHeadMonthsKey = key;

    if (!months.length) {
      els.categorywiseHead.innerHTML =
        '<tr><th class="sticky-header">Category / Sales / Client / Job / Item</th><th class="sticky-header">Total</th></tr>';
      return;
    }

    const monthHeaders = months
      .map(
        (m) =>
          `<th class="sticky-header">${escapeHtml(formatMonthKeyLabel(m))}<div class="categorywise-subhead">KG · Value</div></th>`
      )
      .join('');
    const monthFilters = months
      .map((m) => {
        const val = escapeHtml(categorywiseFilterState.months[m] || '');
        return `<th class="sticky-filter"><input type="number" step="1" class="filter-input filter-num" data-cw-filter-month="${escapeHtml(m)}" placeholder="Min kg" inputmode="numeric" value="${val}"></th>`;
      })
      .join('');
    const labelVal = escapeHtml(categorywiseFilterState.label || '');
    const totalVal = escapeHtml(categorywiseFilterState.totalKg || '');

    els.categorywiseHead.innerHTML = `
      <tr>
        <th class="sticky-header categorywise-label-col">Category / Sales / Client / Job / Item</th>
        ${monthHeaders}
        <th class="sticky-header">Total<div class="categorywise-subhead">KG · Value</div></th>
      </tr>
      <tr class="filter-row">
        <th class="sticky-filter"><input type="search" class="filter-input filter-text" data-cw-filter="label" placeholder="Filter…" autocomplete="off" value="${labelVal}"></th>
        ${monthFilters}
        <th class="sticky-filter"><input type="number" step="1" class="filter-input filter-num" data-cw-filter="total" placeholder="Min kg" inputmode="numeric" value="${totalVal}"></th>
      </tr>
    `;
  }

  function renderCategorywiseBody(months, tree) {
    if (!els.categorywiseBody) return;
    const colCount = Math.max(2, months.length + 2);

    if (!months.length && !tree.length) {
      els.categorywiseBody.innerHTML =
        '<tr><td colspan="2" class="empty">No categorywise issued rows for this date range.</td></tr>';
      return;
    }

    if (!tree.length) {
      els.categorywiseBody.innerHTML = `<tr><td colspan="${colCount}" class="empty">No rows match filters.</td></tr>`;
      return;
    }

    const grand = sumCategorywiseTreeMonths(tree, months);
    let html = `
      <tr class="categorywise-grand-total">
        <td class="categorywise-label-cell"><strong>Grand Total</strong></td>
        ${renderCategorywiseMonthCells(grand.months, months)}
        <td class="numeric categorywise-total"><strong>${renderCategorywiseMetricPair(grand.totalKg, grand.totalValue)}</strong></td>
      </tr>
    `;
    html += renderCategorywiseTreeRows(tree, months, 0, '');
    els.categorywiseBody.innerHTML = html;

    els.categorywiseBody.querySelectorAll('.toggle-btn-category').forEach((btn) => {
      btn.addEventListener('click', () => {
        const path = String(btn.dataset.path || '');
        if (!path) return;
        if (expandedCategoryNodes.has(path)) expandedCategoryNodes.delete(path);
        else expandedCategoryNodes.add(path);
        renderCategorywiseBody(categorywiseMonths, getFilteredCategorywiseTree());
      });
    });
  }

  function renderCategorywise() {
    const months = categorywiseMonths;
    renderCategorywiseCards(currentCategorywiseSummary);

    if (!els.categorywiseHead || !els.categorywiseBody) return;

    if (!months.length && !categorywiseTree.length) {
      categorywiseHeadMonthsKey = '';
      els.categorywiseHead.innerHTML =
        '<tr><th class="sticky-header">Category / Sales / Client / Job / Item</th><th class="sticky-header">Total</th></tr>';
      els.categorywiseBody.innerHTML =
        '<tr><td colspan="2" class="empty">No categorywise issued rows for this date range.</td></tr>';
      return;
    }

    renderCategorywiseHead(months);
    renderCategorywiseBody(months, getFilteredCategorywiseTree());
  }

  function getCategorywiseExportLeafRows() {
    const months = categorywiseMonths;
    const out = [];
    const tree = getFilteredCategorywiseTree();

    function walk(nodes, ancestry) {
      (nodes || []).forEach((node) => {
        const next = ancestry.concat([node.key]);
        const hasChildren = Array.isArray(node.children) && node.children.length > 0;
        if (!hasChildren) {
          const row = {
            category: next[0] || '',
            salesPerson: next[1] || '',
            client: next[2] || '',
            job: next[3] || '',
            item: next[4] || node.key,
            months: node.months,
            totalKg: node.totalKg,
            totalValue: node.totalValue
          };
          out.push(row);
          return;
        }
        walk(node.children, next);
      });
    }

    walk(tree, []);
    return { months, rows: out };
  }

  async function loadCategorywiseIssued() {
    const fromDate = String(els.fromDate.value || '').trim();
    const toDate = String(els.toDate.value || '').trim();
    if (!fromDate || !toDate) {
      setStatus('Please select both from and to date.', true);
      return;
    }
    if (fromDate > toDate) {
      setStatus('From date cannot be after to date.', true);
      return;
    }

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/categorywise-issued`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromDate', fromDate);
      url.searchParams.set('toDate', toDate);

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      currentCategorywiseDetail = Array.isArray(data.detail) ? data.detail : [];
      currentCategorywiseSummary = Array.isArray(data.summary) ? data.summary : [];
      expandedCategoryNodes.clear();

      const pivot = buildCategorywisePivot(currentCategorywiseDetail);
      categorywiseMonths = pivot.months;
      categorywiseTree = pivot.tree;
      resetCategorywiseFilters(categorywiseMonths);
      renderCategorywise();
      setStatus(
        `Loaded ${currentCategorywiseDetail.length} issue line(s) across ${categorywiseTree.length} categor${
          categorywiseTree.length === 1 ? 'y' : 'ies'
        }.`
      );
    } catch (e) {
      currentCategorywiseDetail = [];
      currentCategorywiseSummary = [];
      categorywiseMonths = [];
      categorywiseTree = [];
      expandedCategoryNodes.clear();
      resetCategorywiseFilters([]);
      renderCategorywise();
      setStatus(e.message || 'Failed to load categorywise issued.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  const JOBWISE_COLSPAN = 16;

  function fmtDec(v, digits) {
    const d = digits == null ? 3 : digits;
    const n = num(v);
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: d,
      minimumFractionDigits: 0
    }).format(n);
  }

  function textIncludes(hay, needle) {
    if (!needle) return true;
    return String(hay == null ? '' : hay).toLowerCase().includes(needle);
  }

  function getJobwiseFilterState() {
    const f = els.filterJobwise || {};
    return {
      date: String(f.date?.value || '').trim().toLowerCase(),
      item: String(f.item?.value || '').trim().toLowerCase(),
      itemGroup: String(f.itemGroup?.value || '').trim().toLowerCase(),
      jobNum: String(f.jobNum?.value || '').trim().toLowerCase(),
      jobName: String(f.jobName?.value || '').trim().toLowerCase(),
      component: String(f.component?.value || '').trim().toLowerCase(),
      client: String(f.client?.value || '').trim().toLowerCase(),
      required: f.required?.value ?? '',
      issued: f.issued?.value ?? '',
      opening: f.opening?.value ?? '',
      cumulative: f.cumulative?.value ?? '',
      unit: String(f.unit?.value || '').trim().toLowerCase(),
      excess: f.excess?.value ?? '',
      varPct: f.varPct?.value ?? '',
      issuedCost: f.issuedCost?.value ?? '',
      cumulativeCost: f.cumulativeCost?.value ?? ''
    };
  }

  function jobwiseRowMatches(r, f) {
    const dateStr = normalizeDateString(r.issueDate);
    return (
      textIncludes(dateStr, f.date) &&
      textIncludes(r.issuedItems, f.item) &&
      textIncludes(r.itemGroup, f.itemGroup) &&
      textIncludes(r.jobNum, f.jobNum) &&
      textIncludes(r.jobName, f.jobName) &&
      textIncludes(jobwiseComponentLabel(r), f.component) &&
      textIncludes(r.clientName, f.client) &&
      numMinPass(r.requiredQty, f.required) &&
      numMinPass(r.issuedQty, f.issued) &&
      numMinPass(r.openingIssued, f.opening) &&
      numMinPass(r.cumulativeIssued, f.cumulative) &&
      textIncludes(r.unit, f.unit) &&
      numMinPass(r.excessShort, f.excess) &&
      numMinPass(r.varPct, f.varPct) &&
      numMinPass(r.issuedCost, f.issuedCost) &&
      numMinPass(r.cumulativeCost, f.cumulativeCost)
    );
  }

  function getFilteredJobwiseRows() {
    const f = getJobwiseFilterState();
    return (currentJobwiseRows || []).filter((r) => jobwiseRowMatches(r, f));
  }

  /** Rows are per component; a job's own figure is the jobXxx field (older API rows only have the plain one). */
  function jobwiseJobFigure(r, jobField, field) {
    return r[jobField] != null ? r[jobField] : r[field];
  }

  function hasJobwiseComponent(r) {
    return num(r.componentId) > 0;
  }

  function jobwiseComponentLabel(r) {
    if (!hasJobwiseComponent(r)) return 'No component';
    const name = String(r.componentName || '').trim();
    const no = String(r.componentNo || '').trim();
    if (name && no) return `${name} — ${no}`;
    return name || no || `Component ${r.componentId}`;
  }

  /**
   * level 'component': the row's own (component) Required / Opening / Cumulative.
   * Any other level (job, date): the job-level figures, as before components existed.
   */
  function sumJobwiseRows(rows, level) {
    const list = rows || [];
    const useJob = level !== 'component';
    const isOneJob = level === 'job' || level === 'component';
    let requiredQty = 0;
    let issuedQty = 0;
    let openingIssued = 0;
    let cumulativeIssued = 0;
    let issuedCost = 0;
    let cumulativeCost = 0;
    let lastDate = '';
    let hasRequired = false;
    let hasOpening = false;
    let hasCumulative = false;

    list.forEach((r) => {
      const req = num(useJob ? jobwiseJobFigure(r, 'jobRequiredQty', 'requiredQty') : r.requiredQty);
      const open = num(useJob ? jobwiseJobFigure(r, 'jobOpeningIssued', 'openingIssued') : r.openingIssued);
      const cum = num(useJob ? jobwiseJobFigure(r, 'jobCumulativeIssued', 'cumulativeIssued') : r.cumulativeIssued);
      const cumCost = num(useJob ? jobwiseJobFigure(r, 'jobCumulativeCost', 'cumulativeCost') : r.cumulativeCost);
      if (!hasRequired || req > requiredQty) {
        requiredQty = req;
        hasRequired = true;
      }
      if (!hasOpening || open > openingIssued) {
        openingIssued = open;
        hasOpening = true;
      }
      // One job or component: take its latest row. (MAX would keep the figure from before a return to store.)
      // Date groups span jobs and keep MAX.
      const date = String(r.issueDate || '');
      const takeRow = isOneJob ? date >= lastDate : cum > cumulativeIssued;
      if (!hasCumulative || takeRow) {
        cumulativeIssued = cum;
        cumulativeCost = cumCost;
        lastDate = date;
        hasCumulative = true;
      }
      issuedQty += num(r.issuedQty);
      issuedCost += num(r.issuedCost);
    });

    // A job or component is one running total, so its opening is what was drawn before the group's first row.
    // (MAX(Opening) would be the opening of its last item row.) Date groups span jobs and keep MAX.
    if (isOneJob) openingIssued = Math.round((cumulativeIssued - issuedQty) * 1000) / 1000 || 0;

    // Group Excess/(Short) = group Cumulative Issued − MAX(Required as per Job)
    const excessShort = cumulativeIssued - requiredQty;

    return { requiredQty, issuedQty, openingIssued, cumulativeIssued, excessShort, issuedCost, cumulativeCost };
  }

  /** Group Var % from group Excess: Excess / MAX(Required) × 100 */
  function weightedJobwiseVarPct(rows, level) {
    const totals = sumJobwiseRows(rows, level);
    if (!totals.requiredQty) return null;
    return (totals.excessShort / totals.requiredQty) * 100;
  }

  /**
   * Highlight by Var % (positive only):
   * 5–10 → yellow, 10–20 → orange, >20 → red
   */
  function jobwiseVarHighlightClass(varPct) {
    if (varPct == null || varPct === '') return '';
    const v = num(varPct);
    if (!Number.isFinite(v) || v < 5) return '';
    if (v > 20) return 'jw-var-red';
    if (v >= 10) return 'jw-var-orange';
    return 'jw-var-yellow';
  }

  function renderJobwiseDetailRow(r, indentDepth) {
    const depth = indentDepth || 0;
    const indentClass = depth > 0 ? ` jobwise-detail depth-${depth}` : '';
    const hl = jobwiseVarHighlightClass(r.varPct);
    const hlClass = hl ? ` ${hl}` : '';
    return `
      <tr class="jobwise-detail-row${indentClass}${hlClass}" data-depth="${depth}">
        <td class="jobwise-date-cell">${escapeHtml(normalizeDateString(r.issueDate))}</td>
        <td>${escapeHtml(r.issuedItems)}</td>
        <td>${escapeHtml(r.itemGroup)}</td>
        <td>${escapeHtml(r.jobNum)}</td>
        <td>${escapeHtml(r.jobName)}</td>
        <td>${escapeHtml(jobwiseComponentLabel(r))}</td>
        <td>${escapeHtml(r.clientName)}</td>
        <td class="numeric">${fmtDec(r.requiredQty)}</td>
        <td class="numeric">${fmtDec(r.issuedQty)}</td>
        <td class="numeric">${fmtDec(r.openingIssued)}</td>
        <td class="numeric">${fmtDec(r.cumulativeIssued)}</td>
        <td>${escapeHtml(r.unit)}</td>
        <td class="numeric">${fmtDec(r.excessShort)}</td>
        <td class="numeric">${fmtDec(r.varPct, 1)}</td>
        <td class="numeric">${fmtDec(r.issuedCost, 2)}</td>
        <td class="numeric">${fmtDec(r.cumulativeCost, 2)}</td>
      </tr>
    `;
  }

  function renderJobwiseGroupHeader(path, label, rows, depth, level) {
    const expanded = expandedJobwiseGroups.has(path);
    const totals = sumJobwiseRows(rows, level);
    const wVar = weightedJobwiseVarPct(rows, level);
    const varText = wVar == null ? '—' : fmtDec(wVar, 1);
    const hl = jobwiseVarHighlightClass(wVar);
    const hlClass = hl ? ` ${hl}` : '';
    const pad = depth > 0 ? ` style="padding-left:${12 + depth * 18}px"` : '';
    const labelCell = `
        <td class="jobwise-group-label" colspan="7"${pad}>
          <button type="button" class="toggle-btn toggle-btn-jobwise" data-path="${escapeHtml(path)}" aria-expanded="${expanded}">${expanded ? '−' : '+'}</button>
          <span class="jobwise-group-title">${escapeHtml(label)}</span>
          <span class="jobwise-group-count">${rows.length} row${rows.length === 1 ? '' : 's'}</span>
        </td>`;
    return `
      <tr class="group-row jobwise-group-row${hlClass}" data-depth="${depth}">
        ${labelCell}
        <td class="numeric">${fmtDec(totals.requiredQty)}</td>
        <td class="numeric">${fmtDec(totals.issuedQty)}</td>
        <td class="numeric">${fmtDec(totals.openingIssued)}</td>
        <td class="numeric">${fmtDec(totals.cumulativeIssued)}</td>
        <td></td>
        <td class="numeric">${fmtDec(totals.excessShort)}</td>
        <td class="numeric jobwise-var">${varText}</td>
        <td class="numeric">${fmtDec(totals.issuedCost, 2)}</td>
        <td class="numeric">${fmtDec(totals.cumulativeCost, 2)}</td>
      </tr>
    `;
  }

  function groupJobwiseByDate(rows) {
    const map = new Map();
    rows.forEach((r) => {
      const key = normalizeDateString(r.issueDate) || 'Unknown';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(r);
    });
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([key, items]) => ({ key, label: key, items }));
  }

  function groupJobwiseByJob(rows) {
    const map = new Map();
    rows.forEach((r) => {
      const jobNum = String(r.jobNum || '').trim() || 'Untagged';
      if (!map.has(jobNum)) map.set(jobNum, { jobNum, jobName: r.jobName || '', items: [] });
      const g = map.get(jobNum);
      if (!g.jobName && r.jobName) g.jobName = r.jobName;
      g.items.push(r);
    });
    return Array.from(map.values())
      .sort((a, b) => a.jobNum.localeCompare(b.jobNum))
      .map((g) => ({
        key: g.jobNum,
        label: g.jobName ? `${g.jobNum} — ${g.jobName}` : g.jobNum,
        items: g.items
      }));
  }

  /** Within one job: one group per job card content, by content no; "No component" last. */
  function groupJobwiseByComponent(rows) {
    const map = new Map();
    rows.forEach((r) => {
      const key = hasJobwiseComponent(r) ? String(r.componentId) : '0';
      if (!map.has(key)) map.set(key, { key, sortNo: String(r.componentNo || ''), label: jobwiseComponentLabel(r), items: [] });
      map.get(key).items.push(r);
    });
    return Array.from(map.values()).sort((a, b) => {
      if (a.key === '0' || b.key === '0') return a.key === '0' ? 1 : -1;
      return a.sortNo.localeCompare(b.sortNo, undefined, { numeric: true }) || a.label.localeCompare(b.label);
    });
  }

  function renderJobwiseJobGroups(rows, parentPath, depth) {
    let html = '';
    groupJobwiseByJob(rows).forEach((jobGroup) => {
      const jobPath = `${parentPath}job||${jobGroup.key}`;
      html += renderJobwiseGroupHeader(jobPath, jobGroup.label, jobGroup.items, depth, 'job');
      if (!expandedJobwiseGroups.has(jobPath)) return;
      groupJobwiseByComponent(jobGroup.items).forEach((compGroup) => {
        const compPath = `${jobPath}||comp||${compGroup.key}`;
        html += renderJobwiseGroupHeader(compPath, compGroup.label, compGroup.items, depth + 1, 'component');
        if (expandedJobwiseGroups.has(compPath)) {
          html += compGroup.items.map((r) => renderJobwiseDetailRow(r, depth + 2)).join('');
        }
      });
    });
    return html;
  }

  function setJobwiseGroupMode(mode) {
    const allowed = { all: 1, date: 1, job: 1, 'date-job': 1 };
    jobwiseGroupMode = allowed[mode] ? mode : 'all';
    if (els.jobwiseGroupBar) {
      els.jobwiseGroupBar.querySelectorAll('.jobwise-group-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-jobwise-group') === jobwiseGroupMode);
      });
    }
    expandedJobwiseGroups.clear();
    renderJobwiseTable();
  }

  function renderJobwiseTable() {
    if (!els.jobwiseBody) return;
    const rows = getFilteredJobwiseRows();
    if (!currentJobwiseRows.length) {
      els.jobwiseBody.innerHTML = `<tr><td colspan="${JOBWISE_COLSPAN}" class="empty">Load to view jobwise issued (job issue register).</td></tr>`;
      return;
    }
    if (!rows.length) {
      els.jobwiseBody.innerHTML = `<tr><td colspan="${JOBWISE_COLSPAN}" class="empty">No rows match filters.</td></tr>`;
      return;
    }

    let html = '';
    const mode = jobwiseGroupMode;

    if (mode === 'all') {
      html = rows.map((r) => renderJobwiseDetailRow(r, 0)).join('');
    } else if (mode === 'date') {
      groupJobwiseByDate(rows).forEach((g) => {
        const path = `date||${g.key}`;
        html += renderJobwiseGroupHeader(path, g.label, g.items, 0, 'date');
        if (expandedJobwiseGroups.has(path)) {
          html += g.items.map((r) => renderJobwiseDetailRow(r, 1)).join('');
        }
      });
    } else if (mode === 'job') {
      html = renderJobwiseJobGroups(rows, '', 0);
    } else if (mode === 'date-job') {
      groupJobwiseByDate(rows).forEach((dateGroup) => {
        const datePath = `date||${dateGroup.key}`;
        html += renderJobwiseGroupHeader(datePath, dateGroup.label, dateGroup.items, 0, 'date');
        if (expandedJobwiseGroups.has(datePath)) {
          html += renderJobwiseJobGroups(dateGroup.items, `${datePath}||`, 1);
        }
      });
    }

    els.jobwiseBody.innerHTML = html;
    els.jobwiseBody.querySelectorAll('.toggle-btn-jobwise').forEach((btn) => {
      btn.addEventListener('click', () => {
        const path = String(btn.dataset.path || '');
        if (!path) return;
        if (expandedJobwiseGroups.has(path)) expandedJobwiseGroups.delete(path);
        else expandedJobwiseGroups.add(path);
        renderJobwiseTable();
      });
    });
  }

  async function loadJobwiseIssued() {
    const fromDate = String(els.fromDate.value || '').trim();
    const toDate = String(els.toDate.value || '').trim();
    if (!fromDate || !toDate) {
      setStatus('Please select both from and to date.', true);
      return;
    }
    if (fromDate > toDate) {
      setStatus('From date cannot be after to date.', true);
      return;
    }

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/jobwise-issued`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromDate', fromDate);
      url.searchParams.set('toDate', toDate);

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      currentJobwiseRows = Array.isArray(data.records) ? data.records : [];
      expandedJobwiseGroups.clear();
      renderJobwiseTable();
      setStatus(`Loaded ${currentJobwiseRows.length} job issue row(s).`);
    } catch (e) {
      currentJobwiseRows = [];
      expandedJobwiseGroups.clear();
      renderJobwiseTable();
      setStatus(e.message || 'Failed to load jobwise issued.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  // "2026-10-01" -> "1st Oct (Thu)"
  function formatClosingDateHeader(ymd) {
    const date = new Date(`${ymd}T00:00:00Z`);
    const day = date.getUTCDate();
    const tens = day % 100;
    const suffix = tens >= 11 && tens <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] || 'th');
    const month = date.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
    const weekday = date.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
    return `${day}${suffix} ${month} (${weekday})`;
  }

  function getFilteredDailyClosingRecords() {
    const active = Object.keys(dailyClosingFilters)
      .map((key) => [key, dailyClosingFilters[key].trim().toLowerCase()])
      .filter(([, query]) => query);
    return dailyClosingData.records.filter((r) =>
      active.every(([key, query]) => String(r[key] ?? '').toLowerCase().includes(query))
    );
  }

  function renderDailyClosingTable() {
    const { dates } = dailyClosingData;
    const frozenHead = [
      ['Item ID', 'dc-col-id', 'itemId'],
      ['Item Code', 'dc-col-code', 'itemCode'],
      ['Item Name', 'dc-col-name', 'itemName']
    ].map(([label, cls, key]) => `<th class="sticky-header ${cls}"><span class="dc-col-label">${label}</span><input type="search" class="filter-input filter-text" data-dc-filter="${key}" value="${escapeHtml(dailyClosingFilters[key])}" placeholder="Filter…" aria-label="Filter ${label}" autocomplete="off"></th>`);
    const dateHead = dates.map((d) => `<th class="sticky-header dc-col-date">${escapeHtml(formatClosingDateHeader(d))}</th>`);
    els.dailyClosingHead.innerHTML = `<tr>${frozenHead.concat(dateHead).join('')}</tr>`;
    renderDailyClosingBody();
  }

  // 1 = up, -1 = down, 0 = same as previous date (or first date)
  function closingTrend(closing, i) {
    // Closing is rounded to 3 decimals, so smaller differences are float noise
    const diff = i > 0 ? closing[i] - closing[i - 1] : 0;
    if (diff > 0.0005) return 1;
    if (diff < -0.0005) return -1;
    return 0;
  }

  function renderDailyClosingBody() {
    const { dates } = dailyClosingData;
    const records = getFilteredDailyClosingRecords();
    if (!records.length) {
      const message = dailyClosingData.records.length ? 'No items match the filters.' : 'No items for the selected dates.';
      els.dailyClosingBody.innerHTML = `<tr><td colspan="${dates.length + 3}" class="empty">${message}</td></tr>`;
      return;
    }

    const fmt = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
    els.dailyClosingBody.innerHTML = records.map((r) => {
      const cells = r.closing.map((v, i) => {
        const trend = closingTrend(r.closing, i);
        let arrow = '';
        if (trend > 0) arrow = '<span class="dc-up" title="Increased from previous date">▲</span> ';
        else if (trend < 0) arrow = '<span class="dc-down" title="Decreased from previous date">▼</span> ';
        return `<td class="numeric dc-col-date">${arrow}${fmt.format(v)}</td>`;
      }).join('');
      const name = escapeHtml(r.itemName);
      return `<tr><td class="dc-col-id">${escapeHtml(r.itemId)}</td><td class="dc-col-code">${escapeHtml(r.itemCode)}</td><td class="dc-col-name" title="${name}">${name}</td>${cells}</tr>`;
    }).join('');
  }

  const EXCELJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js';
  let excelJsPromise = null;

  // Loaded on first export only, so the page itself stays light
  function loadExcelJs() {
    if (window.ExcelJS) return Promise.resolve(window.ExcelJS);
    if (!excelJsPromise) {
      excelJsPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = EXCELJS_URL;
        script.onload = () => (window.ExcelJS ? resolve(window.ExcelJS) : reject(new Error('ExcelJS missing')));
        script.onerror = () => reject(new Error('Could not load ExcelJS'));
        document.head.appendChild(script);
      }).catch((err) => {
        excelJsPromise = null;
        throw err;
      });
    }
    return excelJsPromise;
  }

  // Excel's Good / Bad styles; the arrow lives in the number format so cells stay numeric
  const DC_TREND_STYLE = {
    1: { fill: 'FFC6EFCE', font: 'FF006100', numFmt: '"▲ "#,##0.00' },
    '-1': { fill: 'FFFFC7CE', font: 'FF9C0006', numFmt: '"▼ "#,##0.00' }
  };

  async function exportDailyClosingXlsx(db, dates, records) {
    const fileBase = `inventory-daily-closing-${db}-${dates[0]}-to-${dates[dates.length - 1]}`;
    const header = ['Item ID', 'Item Code', 'Item Name', ...dates.map(formatClosingDateHeader)];
    setStatus('Preparing Excel...');
    let ExcelJS;
    try {
      ExcelJS = await loadExcelJs();
    } catch (err) {
      // Fall back to the plain CSV so the export still works offline
      const lines = [header.map(toCsvCell).join(',')];
      records.forEach((r) => {
        lines.push([r.itemId, r.itemCode, r.itemName, ...r.closing].map(toCsvCell).join(','));
      });
      downloadCsvFile(`${fileBase}.csv`, lines.join('\r\n'));
      setStatus(`Exported ${records.length} row(s) as CSV without colors (Excel library could not load).`, true);
      return;
    }

    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Daily Closing', { views: [{ state: 'frozen', xSplit: 3, ySplit: 1 }] });
    ws.columns = [
      { width: 10 },
      { width: 12 },
      { width: 50 },
      ...dates.map(() => ({ width: 16 }))
    ];
    const headRow = ws.addRow(header);
    headRow.font = { bold: true };
    headRow.alignment = { horizontal: 'center', vertical: 'middle' };

    records.forEach((r) => {
      const row = ws.addRow([r.itemId, r.itemCode, r.itemName, ...r.closing.map((v) => Number(v) || 0)]);
      r.closing.forEach((v, i) => {
        const cell = row.getCell(i + 4);
        const style = DC_TREND_STYLE[closingTrend(r.closing, i)];
        cell.numFmt = style ? style.numFmt : '#,##0.00';
        if (style) {
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: style.fill } };
          cell.font = { color: { argb: style.font } };
        }
      });
    });
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: header.length } };

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileBase}.xlsx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus(`Exported ${records.length} row(s) (daily closing).`);
  }

  async function loadDailyClosing() {
    const fromDate = String(els.fromDate.value || '').trim();
    const toDate = String(els.toDate.value || '').trim();
    if (!fromDate || !toDate) {
      setStatus('Please select both from and to date.', true);
      return;
    }
    if (fromDate > toDate) {
      setStatus('From date cannot be after to date.', true);
      return;
    }
    const dayCount = Math.round((Date.parse(`${toDate}T00:00:00Z`) - Date.parse(`${fromDate}T00:00:00Z`)) / 86400000) + 1;
    if (dayCount > 30) {
      setStatus(`Date range can be at most 30 days (selected ${dayCount}).`, true);
      return;
    }

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/closing-by-date`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromDate', fromDate);
      url.searchParams.set('toDate', toDate);

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      dailyClosingData = {
        dates: Array.isArray(data.dates) ? data.dates : [],
        records: Array.isArray(data.records) ? data.records : []
      };
      renderDailyClosingTable();
      setStatus(`Loaded ${dailyClosingData.records.length} item(s) across ${dailyClosingData.dates.length} day(s). Closing in KG.`);
    } catch (e) {
      dailyClosingData = { dates: [], records: [] };
      renderDailyClosingTable();
      setStatus(e.message || 'Failed to load daily closing.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  async function loadItemwise() {
    const fromDate = String(els.fromDate.value || '').trim();
    const toDate = String(els.toDate.value || '').trim();
    if (!fromDate || !toDate) {
      setStatus('Please select both from and to date.', true);
      return;
    }
    if (fromDate > toDate) {
      setStatus('From date cannot be after to date.', true);
      return;
    }

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/group`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromDate', fromDate);
      url.searchParams.set('toDate', toDate);

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      currentRows = Array.isArray(data.records) ? data.records : [];
      populateItemwiseGroupFilter(currentRows);
      renderTable(currentRows);
      setStatus(`Loaded ${currentRows.length} rows.`);
    } catch (e) {
      currentRows = [];
      populateItemwiseGroupFilter([]);
      renderTable(currentRows);
      setStatus(e.message || 'Failed to load inventory summary.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  async function loadClientwise() {
    const fromDate = String(els.fromDate.value || '').trim();
    const toDate = String(els.toDate.value || '').trim();
    if (!fromDate || !toDate) {
      setStatus('Please select both from and to date.', true);
      return;
    }
    if (fromDate > toDate) {
      setStatus('From date cannot be after to date.', true);
      return;
    }

    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/clientwise`);
      url.searchParams.set('database', els.database.value || 'KOL');
      url.searchParams.set('fromDate', fromDate);
      url.searchParams.set('toDate', toDate);
      url.searchParams.set('companyId', '2');

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      const raw = Array.isArray(data.records) ? data.records : [];
      currentClientRows = filterClientRowsWithMovement(raw);
      renderClientTable(currentClientRows);
      setStatus(`Loaded ${currentClientRows.length} row(s) after excluding zero movement.`);
    } catch (e) {
      currentClientRows = [];
      renderClientTable(currentClientRows);
      setStatus(e.message || 'Failed to load clientwise stock movement.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  async function loadPoNoClientTop200() {
    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/po-no-client-top200`);
      url.searchParams.set('database', els.database.value || 'KOL');

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      currentPoRows = Array.isArray(data.records) ? data.records : [];
      renderPoTable(currentPoRows);
      setStatus(`Loaded ${currentPoRows.length} PO row(s).`);
    } catch (e) {
      currentPoRows = [];
      renderPoTable(currentPoRows);
      setStatus(e.message || 'Failed to load top 200 PO (no client).', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  function renderStockBufferTable(rows) {
    if (!els.stockBufferBody) return;
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) {
      els.stockBufferBody.innerHTML =
        '<tr><td colspan="14" class="empty">No rows to show. Run a search from the fields above.</td></tr>';
      return;
    }
    els.stockBufferBody.innerHTML = list
      .map((row) => {
        return `<tr>${STOCK_BUFFER_ROW_KEYS.map((key) => {
          const raw = row[key];
          const text = raw == null ? '' : String(raw);
          return `<td>${escapeHtml(text)}</td>`;
        }).join('')}</tr>`;
      })
      .join('');
  }

  const STOCK_BUFFER_SEARCH_BTN_IDLE = 'Search';

  function setStockBufferSearchLoading(isLoading) {
    const btn = els.btnStockBufferSearch;
    if (!btn) return;
    if (isLoading) {
      btn.disabled = true;
      btn.classList.add('is-loading');
      btn.textContent = 'Searching…';
      btn.setAttribute('aria-busy', 'true');
    } else {
      btn.disabled = false;
      btn.classList.remove('is-loading');
      btn.textContent = STOCK_BUFFER_SEARCH_BTN_IDLE;
      btn.setAttribute('aria-busy', 'false');
    }
  }

  async function runStockBufferSearch() {
    const deckleVal = String(els.stockBufferDeckle?.value || '').trim();
    const gsmVal = String(els.stockBufferGsm?.value || '').trim();
    const qualityVal = String(els.stockBufferQuality?.value || '').trim();
    const sizeLVal = String(els.stockBufferSizeL?.value || '').trim();

    if (!deckleVal || !gsmVal || !qualityVal) {
      setStatus('Deckle, GSM, and Quality are required.', true);
      return;
    }

    if (stockBufferSearchInFlight) return;
    stockBufferSearchInFlight = true;

    setStatus('Searching...');
    setStockBufferSearchLoading(true);
    try {
      const res = await fetch(`${API_BASE}/inventory-summary/stock-search-buffer`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          database: els.database.value || 'KOL',
          deckle: parseFloat(deckleVal),
          gsm: parseInt(gsmVal, 10),
          quality: qualityVal,
          sizeL: sizeLVal === '' ? undefined : parseFloat(sizeLVal)
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      currentStockBufferRows = Array.isArray(data.records) ? data.records : [];
      renderStockBufferTable(currentStockBufferRows);
      setStatus(`Found ${currentStockBufferRows.length} row(s).`);
    } catch (e) {
      currentStockBufferRows = [];
      renderStockBufferTable(currentStockBufferRows);
      setStatus(e.message || 'Stock search failed.', true);
    } finally {
      stockBufferSearchInFlight = false;
      setStockBufferSearchLoading(false);
    }
  }

  async function loadAllTabSummary() {
    setStatus('Loading...');
    els.btnLoad.disabled = true;
    try {
      const url = new URL(`${API_BASE}/inventory-summary/all-tab-summary`);
      url.searchParams.set('database', els.database.value || 'KOL');

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== true) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      currentAllSummaryRows = Array.isArray(data.records) ? data.records : [];
      renderAllSummaryTable(currentAllSummaryRows);
      setStatus(`Loaded ${currentAllSummaryRows.length} row(s).`);
    } catch (e) {
      currentAllSummaryRows = [];
      renderAllSummaryTable(currentAllSummaryRows);
      setStatus(e.message || 'Failed to load all tab summary.', true);
    } finally {
      els.btnLoad.disabled = false;
    }
  }

  els.tabItemwise.addEventListener('click', () => {
    setTab('itemwise');
    loadItemwise();
  });
  els.tabClientwise.addEventListener('click', () => {
    setTab('clientwise');
    loadClientwise();
  });
  if (els.tabClientSupplied) {
    els.tabClientSupplied.addEventListener('click', () => {
      setTab('client-supplied');
      loadClientSupplied();
    });
  }
  if (els.clientSuppliedPanel) {
    els.clientSuppliedPanel.querySelectorAll('.filter-row input').forEach((el) => {
      el.addEventListener('input', () => {
        if (activeTab === 'client-supplied') renderClientSuppliedTable(currentClientSuppliedRows);
      });
    });
  }
  if (els.tabClientMonthly) {
    els.tabClientMonthly.addEventListener('click', () => {
      setTab('client-monthly');
      if (!currentClientMonthlyRows.length) loadClientMonthly();
    });
  }
  [els.cmSalesPerson, els.cmSearch].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (activeTab === 'client-monthly') renderClientMonthly();
    });
  });
  if (els.cmHead) {
    els.cmHead.addEventListener('input', (e) => {
      const inp = e.target.closest('.cm-range-input');
      if (!inp) return;
      cmTotFilter[inp.dataset.key] = String(inp.value || '');
      renderClientMonthly();
    });
  }
  if (els.cmStockType) {
    els.cmStockType.addEventListener('change', () => {
      if (activeTab === 'client-monthly') loadClientMonthly();
    });
  }
  if (els.cmBody) {
    els.cmBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.cm-toggle');
      if (!btn) return;
      const key = String(btn.dataset.key || '');
      const set = btn.dataset.level === 'rep' ? collapsedCmReps : expandedCmClients;
      if (set.has(key)) set.delete(key);
      else set.add(key);
      renderClientMonthly();
    });
  }
  if (els.tabPonoNoClient) {
    els.tabPonoNoClient.addEventListener('click', () => {
      setTab('po-noclient');
      loadPoNoClientTop200();
    });
  }
  if (els.tabAllSummary) {
    els.tabAllSummary.addEventListener('click', () => {
      setTab('all-summary');
      loadAllTabSummary();
    });
  }
  if (els.tabStockBuffer) {
    els.tabStockBuffer.addEventListener('click', () => {
      setTab('stock-buffer');
    });
  }
  if (els.tabCategorywise) {
    els.tabCategorywise.addEventListener('click', () => {
      setTab('categorywise');
      loadCategorywiseIssued();
    });
  }
  if (els.tabJobwise) {
    els.tabJobwise.addEventListener('click', () => {
      setTab('jobwise');
      loadJobwiseIssued();
    });
  }
  if (els.dailyClosingHead) {
    els.dailyClosingHead.addEventListener('input', (e) => {
      const key = e.target.getAttribute('data-dc-filter');
      if (!key) return;
      dailyClosingFilters[key] = e.target.value;
      renderDailyClosingBody();
      setStatus(`Showing ${getFilteredDailyClosingRecords().length} of ${dailyClosingData.records.length} item(s). Closing in KG.`);
    });
  }
  if (els.tabDailyClosing) {
    els.tabDailyClosing.addEventListener('click', () => {
      setTab('daily-closing');
    });
  }
  if (els.jobwiseGroupBar) {
    els.jobwiseGroupBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.jobwise-group-btn');
      if (!btn) return;
      const mode = btn.getAttribute('data-jobwise-group');
      if (!mode) return;
      setJobwiseGroupMode(mode);
    });
  }
  if (els.stockBufferSearchForm) {
    els.stockBufferSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runStockBufferSearch();
    });
  }
  if (els.btnExportAllSummary) {
    els.btnExportAllSummary.addEventListener('click', exportAllSummaryToExcel);
  }
  if (els.btnExportCurrent) {
    els.btnExportCurrent.addEventListener('click', exportCurrentTabToExcel);
  }
  els.btnLoad.addEventListener('click', () => {
    if (activeTab === 'clientwise') return loadClientwise();
    if (activeTab === 'client-supplied') return loadClientSupplied();
    if (activeTab === 'client-monthly') return loadClientMonthly();
    if (activeTab === 'po-noclient') return loadPoNoClientTop200();
    if (activeTab === 'all-summary') return loadAllTabSummary();
    if (activeTab === 'categorywise') return loadCategorywiseIssued();
    if (activeTab === 'jobwise') return loadJobwiseIssued();
    if (activeTab === 'daily-closing') return loadDailyClosing();
    if (activeTab === 'stock-buffer') return;
    return loadItemwise();
  });

  if (els.btnAllSummaryPreset) {
    els.btnAllSummaryPreset.addEventListener('click', () => {
      if (!currentAllSummaryRows.length) return;
      allSummaryPresetAge30Pu1000 = !allSummaryPresetAge30Pu1000;
      updateAllSummaryPresetToolbar();
      applyAllSummaryFilters();
      const filters = getAllSummaryFilterState();
      const base = getAllSummaryRowsAfterPreset(currentAllSummaryRows);
      const visibleCount = base.filter((r) => allSummaryRowMatchesFilters(r, filters)).length;
      setStatus(
        allSummaryPresetAge30Pu1000
          ? `Preset on: ${visibleCount} row(s) match Aging ≥ 30 days and PU ≥ 1000 (column filters still apply).`
          : `Preset off: showing all ${currentAllSummaryRows.length} loaded row(s) (column filters still apply).`
      );
    });
  }

  function bindFilterInputs() {
    const itemwiseInputs = Object.values(els.filterItemwise).filter(Boolean);
    const clientInputs = Object.values(els.filterClient).filter(Boolean);
    const poInputs = Object.values(els.filterPo).filter(Boolean);
    const jobwiseInputs = Object.values(els.filterJobwise || {}).filter(Boolean);
    itemwiseInputs.forEach((el) => {
      el.addEventListener('input', () => {
        if (activeTab === 'itemwise') renderTable(currentRows);
      });
    });

    if (els.itemwiseGroupFilterBtn && els.itemwiseGroupFilterPanel) {
      els.itemwiseGroupFilterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = els.itemwiseGroupFilterPanel.classList.contains('hidden');
        setItemwiseGroupFilterOpen(open);
      });
      els.itemwiseGroupFilterPanel.addEventListener('click', (e) => e.stopPropagation());
      els.itemwiseGroupFilterList?.addEventListener('change', (e) => {
        const t = e.target;
        if (!(t instanceof HTMLInputElement) || t.type !== 'checkbox') return;
        syncItemwiseGroupSelectionFromDom();
        if (activeTab === 'itemwise') renderTable(currentRows);
      });
      els.itemwiseGroupSelectAll?.addEventListener('click', () => {
        setItemwiseGroupChecks(true);
        if (activeTab === 'itemwise') renderTable(currentRows);
      });
      els.itemwiseGroupClear?.addEventListener('click', () => {
        setItemwiseGroupChecks(false);
        if (activeTab === 'itemwise') renderTable(currentRows);
      });
      document.addEventListener('click', () => setItemwiseGroupFilterOpen(false));
    }

    clientInputs.forEach((el) => {
      el.addEventListener('input', () => {
        if (activeTab === 'clientwise') renderClientTable(currentClientRows);
      });
    });
    poInputs.forEach((el) => {
      el.addEventListener('input', () => {
        if (activeTab === 'po-noclient') renderPoTable(currentPoRows);
      });
    });
    jobwiseInputs.forEach((el) => {
      el.addEventListener('input', () => {
        if (activeTab === 'jobwise') renderJobwiseTable();
      });
    });
    if (els.categorywiseHead) {
      els.categorywiseHead.addEventListener('input', (e) => {
        const t = e.target;
        if (!t || !t.classList || !t.classList.contains('filter-input')) return;
        if (activeTab !== 'categorywise') return;
        readCategorywiseFiltersFromDom();
        renderCategorywiseBody(categorywiseMonths, getFilteredCategorywiseTree());
      });
    }
  }

  setDefaultDates();
  setDefaultClientMonthlyMonths();
  bindFilterInputs();

  if (els.allSummaryPanel) {
    els.allSummaryPanel.addEventListener('click', (e) => {
      const btn = e.target.closest('.aging-filter-trigger');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      toggleAgingFilterPopover(btn);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAgingFilterPopover();
  });
  window.addEventListener('resize', () => {
    if (agingFilterPopoverEl && !agingFilterPopoverEl.classList.contains('hidden') && agingFilterPopoverAnchor) {
      positionAgingFilterPopover(agingFilterPopoverAnchor);
    }
  });

  setTab('itemwise');
  loadItemwise();
})();
