const STORAGE_KEY = "flowdesk_workspace_v1";

const I18N = {
  es: {
    brand_sub: "Workspace Web",
    nav_overview: "Resumen",
    nav_kanban: "Proyectos",
    nav_clients: "Clientes",
    nav_invoices: "Facturación",
    btn_export_json: "Respaldar JSON",
    btn_import_json: "Importar JSON",
    btn_reset_demo: "Restaurar demo",
    built_by: "Desarrollado por",
    btn_quick_invoice: "+ Nueva factura",
    view_overview_title: "Resumen operativo",
    view_overview_sub: "Estado general de proyectos, clientes e ingresos",
    view_kanban_title: "Tablero de proyectos",
    view_kanban_sub: "Arrastra o actualiza el estado de cada entregable técnico",
    view_clients_title: "Directorio de clientes",
    view_clients_sub: "CRM de cuentas activas, prospectos y facturación acumulada",
    view_invoices_title: "Presupuestos y facturación",
    view_invoices_sub: "Emisión de facturas con cálculo fiscal, CSV e impresión PDF",
    kpi_paid: "Ingresos cobrados",
    kpi_pending: "Pendiente por cobrar",
    kpi_tasks: "Entregables activos",
    kpi_clients: "Clientes activos",
    chart_title: "Flujo de facturación por cliente",
    chart_sub: "Comparativa en tiempo real entre cobrado y pendiente (USD)",
    legend_paid: "Cobrado",
    legend_pending: "Pendiente",
    recent_invoices_title: "Últimas facturas",
    view_all: "Ver todas",
    priority_tasks_title: "Tareas en curso y por revisar",
    open_board: "Abrir tablero",
    btn_new_task: "+ Nueva tarea",
    btn_new_client: "+ Nuevo cliente",
    btn_export_csv: "Exportar CSV",
    btn_new_invoice: "+ Nueva factura",
    th_client: "Cliente / Empresa",
    th_contact: "Contacto",
    th_country: "País / Zona",
    th_status: "Estado",
    th_billed: "Facturado",
    th_actions: "Acciones",
    th_code: "Código",
    th_dates: "Emisión / Vence",
    th_total: "Total",
    col_todo: "Por hacer",
    col_in_progress: "En progreso",
    col_review: "En revisión",
    col_done: "Completado",
    prio_high: "Alta",
    prio_medium: "Media",
    prio_low: "Baja",
    status_active: "Activo",
    status_lead: "Prospecto",
    status_paid: "Pagada",
    status_sent: "Enviada",
    status_draft: "Borrador",
    act_edit: "Editar",
    act_delete: "Eliminar",
    act_invoice: "Facturar",
    act_mark_paid: "Cobrar",
    act_pdf: "PDF",
    preview_title: "Vista de impresión / PDF",
    btn_close: "Cerrar",
    btn_print_pdf: "Imprimir / Guardar PDF",
    btn_cancel: "Cancelar",
    btn_save: "Guardar",
    btn_save_invoice: "Guardar factura",
    btn_add_item: "+ Agregar concepto",
    lbl_task_title: "Título del entregable",
    lbl_client: "Cliente",
    lbl_column: "Estado",
    lbl_priority: "Prioridad",
    lbl_due: "Fecha límite",
    lbl_notes: "Descripción técnica",
    lbl_contact_name: "Nombre de contacto",
    lbl_company: "Empresa / Marca",
    lbl_email: "Correo electrónico",
    lbl_country: "País / Zona horaria",
    lbl_status: "Estado",
    lbl_inv_code: "Código",
    lbl_issue_date: "Fecha de emisión",
    lbl_due_date: "Fecha de vencimiento",
    lbl_concepts: "Conceptos de servicio",
    lbl_discount: "Descuento (%)",
    lbl_tax: "Impuesto / IVA (%)",
    lbl_subtotal: "Subtotal:",
    lbl_total_final: "Total neto:",
    toast_saved: "Cambios guardados correctamente",
    toast_deleted: "Registro eliminado",
    toast_reset: "Datos de demostración restaurados",
    toast_imported: "Respaldo JSON importado correctamente",
    toast_invalid_json: "El archivo JSON no tiene un formato válido",
    empty_state: "No hay registros que coincidan con el filtro."
  },
  en: {
    brand_sub: "Web Workspace",
    nav_overview: "Overview",
    nav_kanban: "Projects",
    nav_clients: "Clients",
    nav_invoices: "Billing",
    btn_export_json: "Backup JSON",
    btn_import_json: "Import JSON",
    btn_reset_demo: "Reset demo",
    built_by: "Built by",
    btn_quick_invoice: "+ New invoice",
    view_overview_title: "Operations Overview",
    view_overview_sub: "Real-time status of projects, clients, and revenue",
    view_kanban_title: "Project Board",
    view_kanban_sub: "Drag cards or update deliverable status across workflow stages",
    view_clients_title: "Client Directory",
    view_clients_sub: "CRM for active accounts, prospects, and billed revenue",
    view_invoices_title: "Quotes & Invoicing",
    view_invoices_sub: "Invoice builder with tax math, CSV export, and PDF print view",
    kpi_paid: "Collected Revenue",
    kpi_pending: "Outstanding",
    kpi_tasks: "Active Deliverables",
    kpi_clients: "Active Clients",
    chart_title: "Revenue Breakdown by Client",
    chart_sub: "Live comparison between collected and pending totals (USD)",
    legend_paid: "Collected",
    legend_pending: "Pending",
    recent_invoices_title: "Recent Invoices",
    view_all: "View all",
    priority_tasks_title: "In Progress & Review",
    open_board: "Open board",
    btn_new_task: "+ New task",
    btn_new_client: "+ New client",
    btn_export_csv: "Export CSV",
    btn_new_invoice: "+ New invoice",
    th_client: "Client / Company",
    th_contact: "Contact",
    th_country: "Country / TZ",
    th_status: "Status",
    th_billed: "Billed",
    th_actions: "Actions",
    th_code: "Code",
    th_dates: "Issued / Due",
    th_total: "Total",
    col_todo: "To Do",
    col_in_progress: "In Progress",
    col_review: "In Review",
    col_done: "Completed",
    prio_high: "High",
    prio_medium: "Medium",
    prio_low: "Low",
    status_active: "Active",
    status_lead: "Prospect",
    status_paid: "Paid",
    status_sent: "Sent",
    status_draft: "Draft",
    act_edit: "Edit",
    act_delete: "Delete",
    act_invoice: "Invoice",
    act_mark_paid: "Mark Paid",
    act_pdf: "PDF",
    preview_title: "Print Preview / PDF",
    btn_close: "Close",
    btn_print_pdf: "Print / Save PDF",
    btn_cancel: "Cancel",
    btn_save: "Save",
    btn_save_invoice: "Save invoice",
    btn_add_item: "+ Add line item",
    lbl_task_title: "Deliverable title",
    lbl_client: "Client",
    lbl_column: "Status",
    lbl_priority: "Priority",
    lbl_due: "Due date",
    lbl_notes: "Technical notes",
    lbl_contact_name: "Contact name",
    lbl_company: "Company / Brand",
    lbl_email: "Email address",
    lbl_country: "Country / Time zone",
    lbl_status: "Status",
    lbl_inv_code: "Code",
    lbl_issue_date: "Issue date",
    lbl_due_date: "Due date",
    lbl_concepts: "Line items",
    lbl_discount: "Discount (%)",
    lbl_tax: "Tax / VAT (%)",
    lbl_subtotal: "Subtotal:",
    lbl_total_final: "Net total:",
    toast_saved: "Changes saved successfully",
    toast_deleted: "Record removed",
    toast_reset: "Demo workspace restored",
    toast_imported: "JSON backup imported successfully",
    toast_invalid_json: "Invalid JSON workspace file",
    empty_state: "No records match the current filter."
  }
};

function getSeedData() {
  return {
    clients: [
      {
        id: "cli-1",
        name: "Camila Paredes",
        company: "Andes Retail Chile",
        email: "camila@andesretail.cl",
        country: "Chile (UTC-3)",
        status: "active"
      },
      {
        id: "cli-2",
        name: "Daniel Brooks",
        company: "NorthStar Logistics",
        email: "dbrooks@northstarlog.com",
        country: "USA (UTC-5)",
        status: "active"
      },
      {
        id: "cli-3",
        name: "Sofía Restrepo",
        company: "Clínica VitalMed",
        email: "s.restrepo@vitalmed.co",
        country: "Colombia (UTC-5)",
        status: "active"
      },
      {
        id: "cli-4",
        name: "Ricardo Mendoza",
        company: "Café Origen Studio",
        email: "ricardo@cafeorigen.ve",
        country: "Venezuela (UTC-4)",
        status: "lead"
      }
    ],
    tasks: [
      {
        id: "tsk-1",
        title: "Panel Laravel de pedidos y roles",
        clientId: "cli-1",
        status: "in_progress",
        priority: "high",
        due: "2026-12-22",
        notes: "Controladores CRUD, autenticación y exportación de reportes diarios en MySQL."
      },
      {
        id: "tsk-2",
        title: "Optimización SEO y caché WordPress",
        clientId: "cli-3",
        status: "review",
        priority: "medium",
        due: "2026-12-18",
        notes: "Mejora de tiempos de carga, metadatos OpenGraph y formularios de citas."
      },
      {
        id: "tsk-3",
        title: "Script Python de conciliación CSV",
        clientId: "cli-2",
        status: "todo",
        priority: "high",
        due: "2026-12-28",
        notes: "Validación automática de manifiestos de carga y generación de resumen limpio."
      },
      {
        id: "tsk-4",
        title: "Landing page corporativa en Vercel",
        clientId: "cli-4",
        status: "todo",
        priority: "low",
        due: "2027-01-05",
        notes: "Maquetación HTML5/CSS3 responsiva con catálogo interactivo."
      },
      {
        id: "tsk-5",
        title: "Módulo de autenticación PHP + MySQL",
        clientId: "cli-1",
        status: "done",
        priority: "medium",
        due: "2026-12-08",
        notes: "Login seguro con hashing de contraseñas y gestión de sesiones."
      },
      {
        id: "tsk-6",
        title: "Portal de seguimiento para clientes",
        clientId: "cli-2",
        status: "in_progress",
        priority: "medium",
        due: "2026-12-24",
        notes: "Vista de estados en tiempo real y descarga de comprobantes."
      }
    ],
    invoices: [
      {
        id: "inv-1",
        code: "FD-2026-014",
        clientId: "cli-1",
        issueDate: "2026-12-01",
        dueDate: "2026-12-15",
        status: "paid",
        discount: 0,
        tax: 0,
        items: [
          { desc: "Desarrollo módulo Laravel + MySQL (Autenticación y Roles)", qty: 1, price: 680 },
          { desc: "Despliegue y configuración de entorno staging", qty: 1, price: 120 }
        ]
      },
      {
        id: "inv-2",
        code: "FD-2026-015",
        clientId: "cli-2",
        issueDate: "2026-12-05",
        dueDate: "2026-12-20",
        status: "sent",
        discount: 5,
        tax: 0,
        items: [
          { desc: "Automatización Python ETL para manifiestos CSV", qty: 1, price: 450 },
          { desc: "Panel web de consulta operativa", qty: 1, price: 320 }
        ]
      },
      {
        id: "inv-3",
        code: "FD-2026-016",
        clientId: "cli-3",
        issueDate: "2026-11-22",
        dueDate: "2026-12-06",
        status: "paid",
        discount: 0,
        tax: 0,
        items: [
          { desc: "Rediseño WordPress + Optimización Core Web Vitals", qty: 1, price: 490 }
        ]
      },
      {
        id: "inv-4",
        code: "FD-2026-017",
        clientId: "cli-4",
        issueDate: "2026-12-12",
        dueDate: "2026-12-27",
        status: "draft",
        discount: 0,
        tax: 0,
        items: [
          { desc: "Landing page corporativa + despliegue Vercel", qty: 1, price: 280 }
        ]
      }
    ]
  };
}

let state = loadState();
let currentView = "overview";
let currentLang = localStorage.getItem("fd_lang") || "es";
let dragTaskId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getSeedData();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.clients) && Array.isArray(parsed.tasks) && Array.isArray(parsed.invoices)) {
      return parsed;
    }
  } catch {}
  return getSeedData();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatMoney(num) {
  return "$" + Number(num || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function calcInvoiceTotals(inv) {
  const subtotal = (inv.items || []).reduce(
    (sum, item) => sum + Number(item.qty || 0) * Number(item.price || 0),
    0
  );
  const disc = subtotal * (Number(inv.discount || 0) / 100);
  const taxable = Math.max(0, subtotal - disc);
  const taxAmt = taxable * (Number(inv.tax || 0) / 100);
  return {
    subtotal,
    discountAmount: disc,
    taxAmount: taxAmt,
    total: taxable + taxAmt
  };
}

function getClientName(clientId) {
  const c = state.clients.find((cl) => cl.id === clientId);
  return c ? c.company : "—";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function t(key) {
  return I18N[currentLang][key] || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("fd_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.lang === lang);
  });

  updateTopbarHeader();
  renderAll();
}

function updateTopbarHeader() {
  const map = {
    overview: ["view_overview_title", "view_overview_sub"],
    kanban: ["view_kanban_title", "view_kanban_sub"],
    clients: ["view_clients_title", "view_clients_sub"],
    invoices: ["view_invoices_title", "view_invoices_sub"]
  };
  const [titleKey, subKey] = map[currentView];
  document.getElementById("topbar-title").textContent = t(titleKey);
  document.getElementById("topbar-subtitle").textContent = t(subKey);
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === view);
  });
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.hidden = panel.id !== `view-${view}`;
  });
  updateTopbarHeader();
  closeMobileSidebar();
}

function renderBadges() {
  document.getElementById("badge-tasks").textContent = state.tasks.filter((tk) => tk.status !== "done").length;
  document.getElementById("badge-clients").textContent = state.clients.length;
  document.getElementById("badge-invoices").textContent = state.invoices.length;
}

function renderOverview() {
  let paidTotal = 0;
  let paidCount = 0;
  let pendingTotal = 0;
  let pendingCount = 0;

  state.invoices.forEach((inv) => {
    const { total } = calcInvoiceTotals(inv);
    if (inv.status === "paid") {
      paidTotal += total;
      paidCount += 1;
    } else if (inv.status === "sent") {
      pendingTotal += total;
      pendingCount += 1;
    }
  });

  const activeTasks = state.tasks.filter((tk) => tk.status !== "done").length;
  const doneTasks = state.tasks.filter((tk) => tk.status === "done").length;
  const activeClients = state.clients.filter((c) => c.status === "active").length;

  document.getElementById("kpi-paid-val").textContent = formatMoney(paidTotal);
  document.getElementById("kpi-paid-count").textContent =
    currentLang === "es" ? `${paidCount} facturas pagadas` : `${paidCount} paid invoices`;
  document.getElementById("kpi-pending-val").textContent = formatMoney(pendingTotal);
  document.getElementById("kpi-pending-count").textContent =
    currentLang === "es" ? `${pendingCount} por cobrar` : `${pendingCount} awaiting payment`;
  document.getElementById("kpi-tasks-val").textContent = activeTasks;
  document.getElementById("kpi-tasks-done").textContent =
    currentLang === "es" ? `${doneTasks} completados` : `${doneTasks} completed`;
  document.getElementById("kpi-clients-val").textContent = activeClients;
  document.getElementById("kpi-clients-total").textContent =
    currentLang === "es" ? `${state.clients.length} registrados` : `${state.clients.length} total`;

  renderRevenueChart();

  const recentEl = document.getElementById("overview-invoices-list");
  recentEl.innerHTML = state.invoices
    .slice(0, 4)
    .map((inv) => {
      const { total } = calcInvoiceTotals(inv);
      const statusLabel = t(`status_${inv.status}`);
      return `
        <div class="compact-row">
          <div>
            <strong>${escapeHtml(inv.code)} · ${escapeHtml(getClientName(inv.clientId))}</strong>
            <small>${escapeHtml(inv.dueDate)}</small>
          </div>
          <div style="text-align:right">
            <strong class="mono">${formatMoney(total)}</strong>
            <span class="status-badge badge-${inv.status}">${statusLabel}</span>
          </div>
        </div>
      `;
    })
    .join("");

  const priorityTasksEl = document.getElementById("overview-tasks-list");
  const openTasks = state.tasks.filter((tk) => tk.status === "in_progress" || tk.status === "review").slice(0, 3);
  priorityTasksEl.innerHTML = openTasks.length
    ? openTasks
        .map(
          (tk) => `
          <div class="compact-row">
            <div>
              <strong>${escapeHtml(tk.title)}</strong>
              <small>${escapeHtml(getClientName(tk.clientId))} · ${escapeHtml(tk.due)}</small>
            </div>
            <span class="priority-pill prio-${tk.priority}">${t("prio_" + tk.priority)}</span>
          </div>
        `
        )
        .join("")
    : `<p style="color:var(--text-muted);font-size:0.88rem">${t("empty_state")}</p>`;
}

function renderRevenueChart() {
  const container = document.getElementById("revenue-chart-container");
  const clientTotals = state.clients.map((c) => {
    let paid = 0;
    let pending = 0;
    state.invoices
      .filter((inv) => inv.clientId === c.id)
      .forEach((inv) => {
        const { total } = calcInvoiceTotals(inv);
        if (inv.status === "paid") paid += total;
        else pending += total;
      });
    return { label: c.company.split(" ")[0], paid, pending };
  });

  const maxVal = Math.max(100, ...clientTotals.map((d) => Math.max(d.paid, d.pending)));
  const svgW = 540;
  const svgH = 210;
  const baseLine = 172;
  const chartH = 136;
  const groupW = svgW / Math.max(1, clientTotals.length);

  const bars = clientTotals
    .map((d, i) => {
      const xCenter = groupW * i + groupW / 2;
      const hPaid = (d.paid / maxVal) * chartH;
      const hPend = (d.pending / maxVal) * chartH;
      return `
        <g>
          <rect x="${xCenter - 22}" y="${baseLine - hPaid}" width="18" height="${Math.max(2, hPaid)}" rx="4" fill="var(--green)"></rect>
          <rect x="${xCenter + 4}" y="${baseLine - hPend}" width="18" height="${Math.max(2, hPend)}" rx="4" fill="var(--amber)"></rect>
          <text x="${xCenter}" y="${baseLine + 18}" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-sans)">${escapeHtml(d.label)}</text>
          <text x="${xCenter}" y="${Math.min(baseLine - hPaid, baseLine - hPend) - 6}" text-anchor="middle" fill="var(--text)" font-size="10" font-family="var(--font-mono)">${formatMoney(d.paid + d.pending).replace(".00", "")}</text>
        </g>
      `;
    })
    .join("");

  container.innerHTML = `
    <svg viewBox="0 0 ${svgW} ${svgH}" width="100%" height="210" role="img" aria-label="${t("chart_title")}">
      <line x1="16" y1="${baseLine}" x2="${svgW - 16}" y2="${baseLine}" stroke="var(--border-strong)" stroke-width="1" />
      ${bars}
    </svg>
  `;
}

function populateClientDropdowns() {
  const filterSelect = document.getElementById("task-client-filter");
  const prevFilter = filterSelect.value || "all";
  filterSelect.innerHTML =
    `<option value="all">${currentLang === "es" ? "Todos los clientes" : "All clients"}</option>` +
    state.clients.map((c) => `<option value="${c.id}">${escapeHtml(c.company)}</option>`).join("");
  filterSelect.value = state.clients.some((c) => c.id === prevFilter) ? prevFilter : "all";

  const taskClientSelect = document.getElementById("task-client-input");
  const invClientSelect = document.getElementById("invoice-client-input");
  const opts = state.clients
    .map((c) => `<option value="${c.id}">${escapeHtml(c.company)} (${escapeHtml(c.name)})</option>`)
    .join("");
  taskClientSelect.innerHTML = opts;
  invClientSelect.innerHTML = opts;
}

function renderKanban() {
  const search = document.getElementById("task-search").value.trim().toLowerCase();
  const clientFilter = document.getElementById("task-client-filter").value;
  const prioFilter = document.getElementById("task-priority-filter").value;

  const cols = [
    { key: "todo", label: t("col_todo") },
    { key: "in_progress", label: t("col_in_progress") },
    { key: "review", label: t("col_review") },
    { key: "done", label: t("col_done") }
  ];

  const filtered = state.tasks.filter((tk) => {
    const clientName = getClientName(tk.clientId).toLowerCase();
    const matchesSearch = !search || tk.title.toLowerCase().includes(search) || clientName.includes(search);
    const matchesClient = clientFilter === "all" || tk.clientId === clientFilter;
    const matchesPrio = prioFilter === "all" || tk.priority === prioFilter;
    return matchesSearch && matchesClient && matchesPrio;
  });

  const board = document.getElementById("kanban-board");
  board.innerHTML = cols
    .map((col) => {
      const items = filtered.filter((tk) => tk.status === col.key);
      const cardsHtml = items
        .map(
          (tk) => `
          <article class="task-card" draggable="true" data-task-id="${tk.id}">
            <div class="task-top">
              <span class="priority-pill prio-${tk.priority}">${t("prio_" + tk.priority)}</span>
              <span class="mono" style="font-size:0.72rem;color:var(--text-muted)">${escapeHtml(tk.due)}</span>
            </div>
            <h3 class="task-title">${escapeHtml(tk.title)}</h3>
            <p class="task-client">${escapeHtml(getClientName(tk.clientId))}</p>
            <div class="task-footer">
              <select class="task-move-select" data-move-task="${tk.id}" aria-label="Mover estado">
                ${cols
                  .map(
                    (opt) =>
                      `<option value="${opt.key}" ${opt.key === tk.status ? "selected" : ""}>${opt.label}</option>`
                  )
                  .join("")}
              </select>
              <div class="icon-actions">
                <button type="button" class="mini-btn" data-edit-task="${tk.id}">${t("act_edit")}</button>
                <button type="button" class="mini-btn danger" data-del-task="${tk.id}">&times;</button>
              </div>
            </div>
          </article>
        `
        )
        .join("");

      return `
        <div class="kanban-col" data-col="${col.key}">
          <div class="kanban-col-head">
            <span>${col.label}</span>
            <span class="col-count">${items.length}</span>
          </div>
          ${cardsHtml}
        </div>
      `;
    })
    .join("");
}

function renderClients() {
  const search = document.getElementById("client-search").value.trim().toLowerCase();
  const statusFilter = document.getElementById("client-status-filter").value;

  const filtered = state.clients.filter((c) => {
    const matchSearch =
      !search ||
      c.name.toLowerCase().includes(search) ||
      c.company.toLowerCase().includes(search) ||
      c.email.toLowerCase().includes(search);
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const tbody = document.getElementById("clients-table-body");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">${t("empty_state")}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((c) => {
      const billed = state.invoices
        .filter((inv) => inv.clientId === c.id && inv.status !== "draft")
        .reduce((acc, inv) => acc + calcInvoiceTotals(inv).total, 0);

      return `
        <tr>
          <td><strong>${escapeHtml(c.company)}</strong></td>
          <td>
            <div>${escapeHtml(c.name)}</div>
            <small class="mono" style="color:var(--text-muted)">${escapeHtml(c.email)}</small>
          </td>
          <td>${escapeHtml(c.country)}</td>
          <td><span class="status-badge badge-${c.status}">${t("status_" + c.status)}</span></td>
          <td class="mono"><strong>${formatMoney(billed)}</strong></td>
          <td class="text-right">
            <div class="icon-actions">
              <button type="button" class="mini-btn" data-invoice-client="${c.id}">${t("act_invoice")}</button>
              <button type="button" class="mini-btn" data-edit-client="${c.id}">${t("act_edit")}</button>
              <button type="button" class="mini-btn danger" data-del-client="${c.id}">&times;</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderInvoices() {
  const search = document.getElementById("invoice-search").value.trim().toLowerCase();
  const statusFilter = document.getElementById("invoice-status-filter").value;

  const filtered = state.invoices.filter((inv) => {
    const cName = getClientName(inv.clientId).toLowerCase();
    const matchSearch = !search || inv.code.toLowerCase().includes(search) || cName.includes(search);
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const tbody = document.getElementById("invoices-table-body");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">${t("empty_state")}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((inv) => {
      const { total } = calcInvoiceTotals(inv);
      return `
        <tr>
          <td class="mono"><strong>${escapeHtml(inv.code)}</strong></td>
          <td>${escapeHtml(getClientName(inv.clientId))}</td>
          <td class="mono" style="font-size:0.8rem">${escapeHtml(inv.issueDate)} → ${escapeHtml(inv.dueDate)}</td>
          <td><span class="status-badge badge-${inv.status}">${t("status_" + inv.status)}</span></td>
          <td class="text-right mono"><strong>${formatMoney(total)}</strong></td>
          <td class="text-right">
            <div class="icon-actions">
              ${
                inv.status !== "paid"
                  ? `<button type="button" class="mini-btn" data-pay-invoice="${inv.id}">${t("act_mark_paid")}</button>`
                  : ""
              }
              <button type="button" class="mini-btn" data-preview-invoice="${inv.id}">${t("act_pdf")}</button>
              <button type="button" class="mini-btn" data-edit-invoice="${inv.id}">${t("act_edit")}</button>
              <button type="button" class="mini-btn danger" data-del-invoice="${inv.id}">&times;</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderAll() {
  populateClientDropdowns();
  renderBadges();
  renderOverview();
  renderKanban();
  renderClients();
  renderInvoices();
}

function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

function openTaskModal(taskId = null) {
  const form = document.getElementById("task-form");
  form.reset();
  if (taskId) {
    const tk = state.tasks.find((x) => x.id === taskId);
    if (!tk) return;
    document.getElementById("task-modal-title").textContent = currentLang === "es" ? "Editar tarea" : "Edit task";
    document.getElementById("task-id").value = tk.id;
    document.getElementById("task-title-input").value = tk.title;
    document.getElementById("task-client-input").value = tk.clientId;
    document.getElementById("task-status-input").value = tk.status;
    document.getElementById("task-priority-input").value = tk.priority;
    document.getElementById("task-due-input").value = tk.due;
    document.getElementById("task-notes-input").value = tk.notes || "";
  } else {
    document.getElementById("task-modal-title").textContent = t("btn_new_task").replace("+ ", "");
    document.getElementById("task-id").value = "";
    document.getElementById("task-due-input").value = new Date().toISOString().slice(0, 10);
  }
  openModal("task-modal");
}

function openClientModal(clientId = null) {
  const form = document.getElementById("client-form");
  form.reset();
  if (clientId) {
    const c = state.clients.find((x) => x.id === clientId);
    if (!c) return;
    document.getElementById("client-modal-title").textContent = currentLang === "es" ? "Editar cliente" : "Edit client";
    document.getElementById("client-id").value = c.id;
    document.getElementById("client-name-input").value = c.name;
    document.getElementById("client-company-input").value = c.company;
    document.getElementById("client-email-input").value = c.email;
    document.getElementById("client-country-input").value = c.country;
    document.getElementById("client-status-input").value = c.status;
  } else {
    document.getElementById("client-modal-title").textContent = t("btn_new_client").replace("+ ", "");
    document.getElementById("client-id").value = "";
  }
  openModal("client-modal");
}

function addInvoiceLineRow(desc = "", qty = 1, price = 100) {
  const container = document.getElementById("invoice-items-container");
  const row = document.createElement("div");
  row.className = "item-line";
  row.innerHTML = `
    <input type="text" class="line-desc" required placeholder="${currentLang === "es" ? "Servicio o entregable..." : "Service or deliverable..."}" value="${escapeHtml(desc)}" />
    <input type="number" class="line-qty" min="1" step="1" required value="${qty}" />
    <input type="number" class="line-price" min="0" step="0.01" required value="${price}" />
    <button type="button" class="mini-btn danger remove-line-btn" aria-label="Eliminar línea">&times;</button>
  `;
  container.appendChild(row);
  updateBuilderSummary();
}

function updateBuilderSummary() {
  const rows = [...document.querySelectorAll("#invoice-items-container .item-line")];
  const items = rows.map((r) => ({
    qty: Number(r.querySelector(".line-qty").value || 0),
    price: Number(r.querySelector(".line-price").value || 0)
  }));
  const discount = Number(document.getElementById("invoice-discount-input").value || 0);
  const tax = Number(document.getElementById("invoice-tax-input").value || 0);
  const { subtotal, total } = calcInvoiceTotals({ items, discount, tax });
  document.getElementById("builder-subtotal").textContent = formatMoney(subtotal);
  document.getElementById("builder-total").textContent = formatMoney(total);
}

function openInvoiceModal(invoiceId = null, preselectClientId = null) {
  const form = document.getElementById("invoice-form");
  form.reset();
  const container = document.getElementById("invoice-items-container");
  container.innerHTML = "";

  if (invoiceId) {
    const inv = state.invoices.find((x) => x.id === invoiceId);
    if (!inv) return;
    document.getElementById("invoice-modal-title").textContent = currentLang === "es" ? "Editar factura" : "Edit invoice";
    document.getElementById("invoice-id").value = inv.id;
    document.getElementById("invoice-code-input").value = inv.code;
    document.getElementById("invoice-client-input").value = inv.clientId;
    document.getElementById("invoice-status-input").value = inv.status;
    document.getElementById("invoice-issue-input").value = inv.issueDate;
    document.getElementById("invoice-due-input").value = inv.dueDate;
    document.getElementById("invoice-discount-input").value = inv.discount;
    document.getElementById("invoice-tax-input").value = inv.tax;
    inv.items.forEach((it) => addInvoiceLineRow(it.desc, it.qty, it.price));
  } else {
    document.getElementById("invoice-modal-title").textContent = t("btn_new_invoice").replace("+ ", "");
    document.getElementById("invoice-id").value = "";
    document.getElementById("invoice-code-input").value = `FD-2026-0${state.invoices.length + 18}`;
    const today = new Date().toISOString().slice(0, 10);
    const due = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    document.getElementById("invoice-issue-input").value = today;
    document.getElementById("invoice-due-input").value = due;
    if (preselectClientId) document.getElementById("invoice-client-input").value = preselectClientId;
    addInvoiceLineRow(currentLang === "es" ? "Desarrollo web / Consultoría" : "Web development / Consulting", 1, 350);
  }
  updateBuilderSummary();
  openModal("invoice-modal");
}

function openInvoicePreview(invoiceId) {
  const inv = state.invoices.find((x) => x.id === invoiceId);
  if (!inv) return;
  const client = state.clients.find((c) => c.id === inv.clientId) || {
    company: "Cliente",
    name: "",
    email: "",
    country: ""
  };
  const totals = calcInvoiceTotals(inv);

  document.getElementById("invoice-sheet").innerHTML = `
    <div class="sheet-top">
      <div>
        <h3>FLOWDESK STUDIO</h3>
        <p style="font-size:0.85rem;color:#475569">Juan Pablo Díaz Hernández · Web Development</p>
        <p style="font-size:0.82rem;color:#64748b">juanpablod3107@gmail.com · Caracas, VE</p>
      </div>
      <div style="text-align:right">
        <div class="mono" style="font-size:1.1rem;font-weight:700">${escapeHtml(inv.code)}</div>
        <div style="font-size:0.84rem;color:#475569">${t("status_" + inv.status).toUpperCase()}</div>
      </div>
    </div>
    <div class="sheet-meta">
      <div>
        <strong>${currentLang === "es" ? "Facturar a:" : "Bill To:"}</strong>
        <div>${escapeHtml(client.company)}</div>
        <div>${escapeHtml(client.name)} · ${escapeHtml(client.email)}</div>
        <div>${escapeHtml(client.country)}</div>
      </div>
      <div style="text-align:right">
        <div><strong>${t("lbl_issue_date")}:</strong> <span class="mono">${escapeHtml(inv.issueDate)}</span></div>
        <div><strong>${t("lbl_due_date")}:</strong> <span class="mono">${escapeHtml(inv.dueDate)}</span></div>
      </div>
    </div>
    <table class="sheet-table">
      <thead>
        <tr>
          <th>${currentLang === "es" ? "Descripción" : "Description"}</th>
          <th class="text-right">${currentLang === "es" ? "Cant." : "Qty"}</th>
          <th class="text-right">${currentLang === "es" ? "Precio" : "Unit Price"}</th>
          <th class="text-right">${currentLang === "es" ? "Importe" : "Amount"}</th>
        </tr>
      </thead>
      <tbody>
        ${inv.items
          .map(
            (it) => `
            <tr>
              <td>${escapeHtml(it.desc)}</td>
              <td class="text-right mono">${it.qty}</td>
              <td class="text-right mono">${formatMoney(it.price)}</td>
              <td class="text-right mono">${formatMoney(it.qty * it.price)}</td>
            </tr>
          `
          )
          .join("")}
      </tbody>
    </table>
    <div class="sheet-totals">
      <div><span>${t("lbl_subtotal")}</span><span class="mono">${formatMoney(totals.subtotal)}</span></div>
      <div><span>${t("lbl_discount").replace(" (%)", "")} (${inv.discount}%):</span><span class="mono">-${formatMoney(totals.discountAmount)}</span></div>
      <div><span>${t("lbl_tax").replace(" (%)", "")} (${inv.tax}%):</span><span class="mono">${formatMoney(totals.taxAmount)}</span></div>
      <div class="grand"><span>TOTAL (USD)</span><span class="mono">${formatMoney(totals.total)}</span></div>
    </div>
  `;
  openModal("preview-modal");
}

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("is-open");
  document.getElementById("sidebar-backdrop").hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("fd_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  applyLanguage(currentLang);
  switchView("overview");

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("fd_theme", next);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.goto));
  });

  document.getElementById("menu-toggle-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("is-open");
    document.getElementById("sidebar-backdrop").hidden = false;
  });

  document.getElementById("sidebar-close-btn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["task-modal", "client-modal", "invoice-modal", "preview-modal"].forEach(closeModal);
    }
  });

  // Filters
  ["task-search", "task-client-filter", "task-priority-filter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderKanban);
    document.getElementById(id).addEventListener("change", renderKanban);
  });
  ["client-search", "client-status-filter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderClients);
    document.getElementById(id).addEventListener("change", renderClients);
  });
  ["invoice-search", "invoice-status-filter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderInvoices);
    document.getElementById(id).addEventListener("change", renderInvoices);
  });

  // Create triggers
  document.getElementById("new-task-btn").addEventListener("click", () => openTaskModal());
  document.getElementById("new-client-btn").addEventListener("click", () => openClientModal());
  document.getElementById("new-invoice-btn").addEventListener("click", () => openInvoiceModal());
  document.getElementById("quick-new-btn").addEventListener("click", () => {
    switchView("invoices");
    openInvoiceModal();
  });

  // Kanban board interactions (drag/drop + select + edit + delete)
  const board = document.getElementById("kanban-board");
  board.addEventListener("dragstart", (e) => {
    const card = e.target.closest(".task-card");
    if (card) dragTaskId = card.dataset.taskId;
  });
  board.addEventListener("dragover", (e) => {
    const col = e.target.closest(".kanban-col");
    if (col) {
      e.preventDefault();
      col.classList.add("is-drag-over");
    }
  });
  board.addEventListener("dragleave", (e) => {
    const col = e.target.closest(".kanban-col");
    if (col) col.classList.remove("is-drag-over");
  });
  board.addEventListener("drop", (e) => {
    const col = e.target.closest(".kanban-col");
    if (col && dragTaskId) {
      col.classList.remove("is-drag-over");
      const task = state.tasks.find((x) => x.id === dragTaskId);
      if (task) {
        task.status = col.dataset.col;
        saveState();
        renderAll();
      }
      dragTaskId = null;
    }
  });
  board.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-move-task]");
    if (sel) {
      const task = state.tasks.find((x) => x.id === sel.dataset.moveTask);
      if (task) {
        task.status = sel.value;
        saveState();
        renderAll();
      }
    }
  });
  board.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-task]");
    const delBtn = e.target.closest("[data-del-task]");
    if (editBtn) openTaskModal(editBtn.dataset.editTask);
    if (delBtn) {
      state.tasks = state.tasks.filter((x) => x.id !== delBtn.dataset.delTask);
      saveState();
      renderAll();
      showToast(t("toast_deleted"));
    }
  });

  // Client table actions
  document.getElementById("clients-table-body").addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-client]");
    const delBtn = e.target.closest("[data-del-client]");
    const invBtn = e.target.closest("[data-invoice-client]");
    if (editBtn) openClientModal(editBtn.dataset.editClient);
    if (invBtn) openInvoiceModal(null, invBtn.dataset.invoiceClient);
    if (delBtn) {
      const cid = delBtn.dataset.delClient;
      state.clients = state.clients.filter((c) => c.id !== cid);
      saveState();
      renderAll();
      showToast(t("toast_deleted"));
    }
  });

  // Invoices table actions
  document.getElementById("invoices-table-body").addEventListener("click", (e) => {
    const payBtn = e.target.closest("[data-pay-invoice]");
    const prevBtn = e.target.closest("[data-preview-invoice]");
    const editBtn = e.target.closest("[data-edit-invoice]");
    const delBtn = e.target.closest("[data-del-invoice]");

    if (payBtn) {
      const inv = state.invoices.find((x) => x.id === payBtn.dataset.payInvoice);
      if (inv) {
        inv.status = "paid";
        saveState();
        renderAll();
        showToast(t("toast_saved"));
      }
    }
    if (prevBtn) openInvoicePreview(prevBtn.dataset.previewInvoice);
    if (editBtn) openInvoiceModal(editBtn.dataset.editInvoice);
    if (delBtn) {
      state.invoices = state.invoices.filter((x) => x.id !== delBtn.dataset.delInvoice);
      saveState();
      renderAll();
      showToast(t("toast_deleted"));
    }
  });

  // Forms
  document.getElementById("task-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("task-id").value;
    const payload = {
      id: id || "tsk-" + Date.now(),
      title: document.getElementById("task-title-input").value.trim(),
      clientId: document.getElementById("task-client-input").value,
      status: document.getElementById("task-status-input").value,
      priority: document.getElementById("task-priority-input").value,
      due: document.getElementById("task-due-input").value,
      notes: document.getElementById("task-notes-input").value.trim()
    };
    if (id) {
      state.tasks = state.tasks.map((tk) => (tk.id === id ? payload : tk));
    } else {
      state.tasks.unshift(payload);
    }
    saveState();
    closeModal("task-modal");
    renderAll();
    showToast(t("toast_saved"));
  });

  document.getElementById("client-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("client-id").value;
    const payload = {
      id: id || "cli-" + Date.now(),
      name: document.getElementById("client-name-input").value.trim(),
      company: document.getElementById("client-company-input").value.trim(),
      email: document.getElementById("client-email-input").value.trim(),
      country: document.getElementById("client-country-input").value.trim(),
      status: document.getElementById("client-status-input").value
    };
    if (id) {
      state.clients = state.clients.map((c) => (c.id === id ? payload : c));
    } else {
      state.clients.unshift(payload);
    }
    saveState();
    closeModal("client-modal");
    renderAll();
    showToast(t("toast_saved"));
  });

  // Invoice line items dynamic math
  document.getElementById("add-line-item-btn").addEventListener("click", () => addInvoiceLineRow());
  const itemsContainer = document.getElementById("invoice-items-container");
  itemsContainer.addEventListener("input", updateBuilderSummary);
  itemsContainer.addEventListener("click", (e) => {
    const rm = e.target.closest(".remove-line-btn");
    if (rm && itemsContainer.children.length > 1) {
      rm.closest(".item-line").remove();
      updateBuilderSummary();
    }
  });
  ["invoice-discount-input", "invoice-tax-input"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateBuilderSummary);
  });

  document.getElementById("invoice-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("invoice-id").value;
    const items = [...document.querySelectorAll("#invoice-items-container .item-line")].map((row) => ({
      desc: row.querySelector(".line-desc").value.trim(),
      qty: Number(row.querySelector(".line-qty").value || 1),
      price: Number(row.querySelector(".line-price").value || 0)
    }));

    const payload = {
      id: id || "inv-" + Date.now(),
      code: document.getElementById("invoice-code-input").value.trim(),
      clientId: document.getElementById("invoice-client-input").value,
      status: document.getElementById("invoice-status-input").value,
      issueDate: document.getElementById("invoice-issue-input").value,
      dueDate: document.getElementById("invoice-due-input").value,
      discount: Number(document.getElementById("invoice-discount-input").value || 0),
      tax: Number(document.getElementById("invoice-tax-input").value || 0),
      items
    };

    if (id) {
      state.invoices = state.invoices.map((inv) => (inv.id === id ? payload : inv));
    } else {
      state.invoices.unshift(payload);
    }
    saveState();
    closeModal("invoice-modal");
    renderAll();
    showToast(t("toast_saved"));
  });

  document.getElementById("print-invoice-btn").addEventListener("click", () => window.print());

  // Export CSV
  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const rows = [["Code", "Client", "IssueDate", "DueDate", "Status", "TotalUSD"]];
    state.invoices.forEach((inv) => {
      rows.push([
        inv.code,
        `"${getClientName(inv.clientId).replaceAll('"', '""')}"`,
        inv.issueDate,
        inv.dueDate,
        inv.status,
        calcInvoiceTotals(inv).total.toFixed(2)
      ]);
    });
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "flowdesk_invoices.csv";
    a.click();
  });

  // JSON backup / import / reset
  document.getElementById("export-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "flowdesk_backup.json";
    a.click();
  });

  document.getElementById("import-json-input").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (Array.isArray(parsed.clients) && Array.isArray(parsed.tasks) && Array.isArray(parsed.invoices)) {
        state = parsed;
        saveState();
        renderAll();
        showToast(t("toast_imported"));
      } else {
        showToast(t("toast_invalid_json"));
      }
    } catch {
      showToast(t("toast_invalid_json"));
    }
    e.target.value = "";
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    state = getSeedData();
    saveState();
    renderAll();
    showToast(t("toast_reset"));
  });
});
