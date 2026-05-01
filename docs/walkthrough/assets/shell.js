/* =============================================================================
   Shell injector — Angular-faithful topbar, sidenav, and .page-container wrap.
   Usage: <body data-active="dashboard">
   ============================================================================= */

const NAV = [
  { title: 'Overview', items: [
    { id: 'dashboard',       icon: '▦', label: 'My Dashboard',     url: 'dashboard.html' },
    { id: 'executive',       icon: '◐', label: 'Executive Summary',url: 'executive.html' },
    { id: 'health',          icon: '♥', label: 'Tenant Health',    url: 'tenant-health.html' },
  ]},
  { title: 'Understand', items: [
    { id: 'cost-explorer',   icon: '≣', label: 'Cost Explorer',    url: 'cost-explorer.html' },
    { id: 'allocations',     icon: '⊟', label: 'Allocations',      url: 'allocations.html' },
    { id: 'reports',         icon: '▤', label: 'Reports',          url: 'reports.html' },
    { id: 'anomalies',       icon: '⚠', label: 'Anomalies',        url: 'anomalies.html', badge: 7 },
    { id: 'ingestion',       icon: '⇅', label: 'Ingestion Status', url: 'ingestion-status.html' },
  ]},
  { title: 'Quantify', items: [
    { id: 'forecasts',       icon: '⤴', label: 'Forecasts',        url: 'forecasts.html' },
    { id: 'budgets',         icon: '◰', label: 'Budgets',          url: 'budgets.html' },
    { id: 'benchmarks',      icon: '◎', label: 'Benchmarking',     url: 'benchmarking.html' },
    { id: 'unit-economics',  icon: '⊘', label: 'Unit Economics',   url: 'unit-economics.html' },
  ]},
  { title: 'Optimize', items: [
    { id: 'rec-queue',       icon: '✦', label: 'Recommendations',  url: 'recommendations.html', badge: 12 },
    { id: 'workload',        icon: '◇', label: 'Workload',         url: 'workload-optimizer.html' },
    { id: 'rate',            icon: '%', label: 'Rate Optimization',url: 'rate-optimizer.html' },
    { id: 'architecture',    icon: '⌘', label: 'Architecture',     url: 'architecture-advisor.html' },
    { id: 'sustainability',  icon: '♻', label: 'Sustainability',   url: 'sustainability.html' },
    { id: 'licenses',        icon: '⎙', label: 'License & SaaS',   url: 'license-saas.html' },
    { id: 'gpu',             icon: '▣', label: 'GPU Optimizer',    url: 'gpu-optimizer.html' },
    { id: 'containers',      icon: '▢', label: 'Containers',       url: 'container-optimizer.html' },
    { id: 'network',         icon: '⟷', label: 'Network',          url: 'network-optimizer.html' },
    { id: 'storage',         icon: '⊞', label: 'Storage',          url: 'storage-optimizer.html' },
  ]},
  { title: 'Manage', items: [
    { id: 'gov-policies',    icon: '⚖', label: 'Governance',       url: 'governance-policies.html' },
    { id: 'violations',      icon: '⦻', label: 'Policy Violations',url: 'policy-violations.html', badge: 3 },
    { id: 'tagging',         icon: '#', label: 'Tagging Hygiene',  url: 'tagging-hygiene.html' },
    { id: 'chargeback',      icon: '◈', label: 'Chargeback',       url: 'chargeback.html' },
    { id: 'assessment',      icon: '✓', label: 'Assessment',       url: 'assessment.html' },
    { id: 'education',       icon: '❋', label: 'Education',        url: 'education.html' },
  ]},
  { title: 'Coordinate', items: [
    { id: 'approvals',       icon: '⎘', label: 'Approvals',        url: 'approvals.html', badge: 5 },
    { id: 'agents',          icon: '◉', label: 'Agent Activity',   url: 'agent-activity.html' },
    { id: 'conflicts',       icon: '⟲', label: 'Conflicts',        url: 'conflicts.html' },
    { id: 'explanations',    icon: '✎', label: 'Explanations',     url: 'explanations.html' },
  ]},
  { title: 'Administration', items: [
    { id: 'org',             icon: '⌂', label: 'Organization',     url: 'organization.html' },
    { id: 'users',           icon: '◕', label: 'Users & Roles',    url: 'users-roles.html' },
    { id: 'integrations',    icon: '⇆', label: 'Integrations',     url: 'integrations.html' },
    { id: 'features',        icon: '◌', label: 'Feature Flags',    url: 'feature-flags.html' },
    { id: 'notifications',   icon: '▲', label: 'Notifications',    url: 'notifications.html' },
    { id: 'billing',         icon: '⟡', label: 'Billing',          url: 'billing.html' },
    { id: 'support',         icon: '?', label: 'Support Center',   url: 'support-center.html' },
  ]},
  { title: 'Platform (Admin)', items: [
    { id: 'p-tenants',       icon: '⊡', label: 'Tenant Management',url: 'tenant-list.html' },
    { id: 'p-users',         icon: '◕', label: 'Platform Users',   url: 'platform-users.html' },
    { id: 'p-agents',        icon: '◉', label: 'Agent Config',     url: 'agent-config.html' },
    { id: 'p-metering',      icon: '◴', label: 'Metering Engine',  url: 'metering-engine.html' },
    { id: 'p-pricing',       icon: '₳', label: 'Pricing & Rates',  url: 'pricing-rate-cards.html' },
    { id: 'p-settings',      icon: '⚙', label: 'Platform Settings',url: 'platform-settings.html' },
    { id: 'p-health',        icon: '♥', label: 'Platform Health',  url: 'platform-health.html' },
  ]},
  { title: 'Compliance & Audit', items: [
    { id: 'audit',           icon: '⌕', label: 'Audit Console',    url: 'audit-console.html' },
    { id: 'retention',       icon: '⏳', label: 'Data Retention',   url: 'retention-policies.html' },
    { id: 'legal-holds',     icon: '⛨', label: 'Legal Holds',      url: 'legal-holds.html' },
    { id: 'dsr',             icon: '⇄', label: 'DSR Requests',     url: 'dsr-requests.html' },
    { id: 'compliance',      icon: '◊', label: 'Compliance Reports',url:'compliance-reports.html' },
  ]},
];

const CURRENT_USER = {
  name: 'Noora Al Marri',
  initials: 'NM',
  role: 'Tenant Admin',
  tenant: 'Emarat Logistics',
};

function renderShell() {
  const body = document.body;
  const activeId = body.getAttribute('data-active') || '';
  if (body.hasAttribute('data-no-shell')) return;

  const banner = document.createElement('div');
  banner.className = 'demo-banner';
  banner.innerHTML = `◉ DEMO WALKTHROUGH — Pre-operational preview with seeded data. <a href="index.html">Back to walkthrough index →</a>`;
  body.prepend(banner);

  const shell = document.createElement('div');
  shell.className = 'app-shell';

  const topbar = document.createElement('header');
  topbar.className = 'topbar';
  topbar.innerHTML = `
    <a href="dashboard.html" class="topbar-brand" style="text-decoration:none;">
      <div class="logo">F</div>
      <span>FinOps&nbsp;Platform</span>
    </a>
    <div class="tenant-switcher" title="Switch tenant">
      <span class="label">Tenant:</span>
      <strong>${CURRENT_USER.tenant}</strong>
      <span style="opacity:0.5">▾</span>
    </div>
    <div class="topbar-spacer"></div>
    <div class="topbar-actions">
      <button class="icon-btn" title="Search">⌕</button>
      <button class="icon-btn" title="Notifications">▲<span class="dot"></span></button>
      <div class="user-chip">
        <div class="avatar">${CURRENT_USER.initials}</div>
        <span>${CURRENT_USER.name}</span>
      </div>
    </div>
  `;

  const sidenav = document.createElement('aside');
  sidenav.className = 'sidenav';
  sidenav.innerHTML = NAV.map(section => `
    <div class="nav-section">
      <div class="nav-section-title">${section.title}</div>
      ${section.items.map(item => `
        <a href="${item.url}" class="nav-item ${item.id === activeId ? 'active' : ''}">
          <span class="icon">${item.icon}</span>
          <span class="label">${item.label}</span>
          ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `).join('');

  // Move existing <main> content into .content > .page-container
  const existingMain = body.querySelector('main');
  const content = document.createElement('main');
  content.className = 'content';
  const pageContainer = document.createElement('div');
  pageContainer.className = 'page-container';
  if (existingMain) {
    pageContainer.innerHTML = existingMain.innerHTML;
    existingMain.remove();
  }
  content.appendChild(pageContainer);

  shell.appendChild(topbar);
  shell.appendChild(sidenav);
  shell.appendChild(content);
  body.appendChild(shell);

  injectWalkthroughNav(pageContainer);
}

const WALKTHROUGH_ORDER = [
  'login.html','mfa.html','forgot-password.html','onboarding-wizard.html','index.html',
  'dashboard.html','executive.html','tenant-health.html',
  'cost-explorer.html','allocations.html','reports.html','anomalies.html','ingestion-status.html',
  'forecasts.html','budgets.html','benchmarking.html','unit-economics.html',
  'recommendations.html','workload-optimizer.html','rate-optimizer.html','architecture-advisor.html',
  'sustainability.html','license-saas.html','gpu-optimizer.html','container-optimizer.html',
  'network-optimizer.html','storage-optimizer.html',
  'governance-policies.html','policy-violations.html','tagging-hygiene.html','chargeback.html',
  'assessment.html','education.html',
  'approvals.html','agent-activity.html','conflicts.html','explanations.html',
  'organization.html','users-roles.html','integrations.html','feature-flags.html',
  'notifications.html','billing.html','support-center.html',
  'tenant-list.html','platform-users.html','agent-config.html','metering-engine.html',
  'pricing-rate-cards.html','platform-settings.html','platform-health.html',
  'audit-console.html','retention-policies.html','legal-holds.html','dsr-requests.html',
  'compliance-reports.html',
];

function injectWalkthroughNav(container) {
  const currentFile = window.location.pathname.split('/').pop();
  const idx = WALKTHROUGH_ORDER.indexOf(currentFile);
  if (idx === -1) return;
  const prev = WALKTHROUGH_ORDER[idx - 1];
  const next = WALKTHROUGH_ORDER[idx + 1];
  const nav = document.createElement('div');
  nav.className = 'walkthrough-nav';
  nav.innerHTML = `
    <a href="${prev || '#'}" class="nav-link ${prev ? '' : 'disabled'}">← Previous</a>
    <div class="hint">Screen ${idx + 1} of ${WALKTHROUGH_ORDER.length}</div>
    <a href="${next || 'index.html'}" class="nav-link">${next ? 'Next →' : 'Back to index'}</a>
  `;
  container.appendChild(nav);
}

document.addEventListener('DOMContentLoaded', renderShell);
