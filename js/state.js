/* ============================================================================
   Application State
============================================================================ */

let appData = loadData();
let currentLang = 'uz';
let currentTheme = 'lime';
let currentRoute = '/';
let projectFilter = 'All';
let blogFilter = 'All';
let toolFilter = 'All';
let adminTab = 'overview';
let isAdminAuth = sessionStorage.getItem('abbosov_admin_auth') === '1';
let sidebarCollapsed = false;
