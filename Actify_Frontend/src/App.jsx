import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import Toast from './components/Toast.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Accounts from './pages/Accounts.jsx';
import AccountReport from './pages/AccountReport.jsx';
import AccountUploads from './pages/AccountUploads.jsx';
import { ContactDirectory, LeadDirectory, DealDirectory, FeedbackDirectory } from './pages/DirectoryPage.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import Profile from './pages/Profile.jsx';
import Inbox from './pages/Inbox.jsx';
import MyJobs from './pages/MyJobs.jsx';
import TestResults from './pages/TestResults.jsx';
import { initialAccounts } from './data/accounts.js';
import { contacts, leads, deals, feedback } from './data/workspace.js';
import { initialProfile, applications, messages, testResults } from './data/user.js';

const validPages = new Set(['admin-dashboard', 'accounts', 'account-report', 'account-uploads', 'contacts', 'leads', 'deals', 'feedback', 'user-dashboard', 'profile', 'inbox', 'my-jobs', 'test-results']);
const pageTitles = {
  'admin-dashboard': 'Dashboard', accounts: 'Accounts', 'account-report': 'Account Report', 'account-uploads': 'Account Upload',
  contacts: 'Contacts', leads: 'Leads', deals: 'Deals', feedback: 'Feedback',
  'user-dashboard': 'Dashboard', profile: 'Profile', inbox: 'Inbox', 'my-jobs': 'My Jobs', 'test-results': 'Test Results'
};

function readRoute() {
  const [requestedPortal, requestedPage] = window.location.hash.replace(/^#\/?/, '').split('/');
  if (requestedPortal === 'user' && validPages.has(requestedPage) && requestedPage.startsWith('user-') || requestedPortal === 'user' && ['profile', 'inbox', 'my-jobs', 'test-results'].includes(requestedPage)) {
    return { portal: 'user', page: requestedPage };
  }
  if (requestedPortal === 'admin' && validPages.has(requestedPage) && !requestedPage.startsWith('user-')) {
    return { portal: 'admin', page: requestedPage };
  }
  return { portal: 'admin', page: 'admin-dashboard' };
}

function App() {
  const initialRoute = useMemo(readRoute, []);
  const [portal, setPortal] = useState(initialRoute.portal);
  const [page, setPage] = useState(initialRoute.page);
  const [accounts, setAccounts] = useState(initialAccounts);
  const [profile, setProfile] = useState(initialProfile);
  const [toastMessage, setToastMessage] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    function syncFromHash() {
      const route = readRoute();
      setPortal(route.portal);
      setPage(route.page);
    }
    window.addEventListener('hashchange', syncFromHash);
    if (!window.location.hash) window.location.hash = '#admin/admin-dashboard';
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  function navigate(nextPage) {
    const nextPortal = nextPage.startsWith('user-') || ['profile', 'inbox', 'my-jobs', 'test-results'].includes(nextPage) ? 'user' : 'admin';
    setPortal(nextPortal);
    setPage(nextPage);
    window.location.hash = `#${nextPortal}/${nextPage}`;
  }

  function changePortal(nextPortal) {
    const nextPage = nextPortal === 'admin' ? 'admin-dashboard' : 'user-dashboard';
    setPortal(nextPortal);
    setPage(nextPage);
    window.location.hash = `#${nextPortal}/${nextPage}`;
  }

  function importAccounts(rows) {
    const existingEmails = new Set(accounts.map((account) => account.email.toLowerCase()));
    const validRows = rows.filter((row) => !existingEmails.has(row.email.toLowerCase()));
    if (!validRows.length) {
      setToastMessage('No new accounts imported. These email addresses may already exist.');
      return;
    }
    const startId = Math.max(0, ...accounts.map((item) => item.id)) + 1;
    const prepared = validRows.map((row, index) => ({ ...row, id: startId + index, joined: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) }));
    setAccounts((current) => [...prepared, ...current]);
  }

  let content;
  switch (page) {
    case 'accounts': content = <Accounts accounts={accounts} setAccounts={setAccounts} onToast={setToastMessage} />; break;
    case 'account-report': content = <AccountReport accounts={accounts} />; break;
    case 'account-uploads': content = <AccountUploads onImport={importAccounts} onToast={setToastMessage} />; break;
    case 'contacts': content = <ContactDirectory records={contacts} />; break;
    case 'leads': content = <LeadDirectory records={leads} />; break;
    case 'deals': content = <DealDirectory records={deals} />; break;
    case 'feedback': content = <FeedbackDirectory records={feedback} />; break;
    case 'user-dashboard': content = <UserDashboard profile={profile} applications={applications} testResults={testResults} onNavigate={navigate} />; break;
    case 'profile': content = <Profile profile={profile} setProfile={setProfile} onToast={setToastMessage} />; break;
    case 'inbox': content = <Inbox messages={messages} />; break;
    case 'my-jobs': content = <MyJobs applications={applications} />; break;
    case 'test-results': content = <TestResults results={testResults} />; break;
    case 'admin-dashboard':
    default: content = <AdminDashboard accounts={accounts} onNavigate={navigate} />;
  }

  const title = pageTitles[page] || 'Dashboard';
  return (
    <div className={`app-shell theme-${portal} ${sidebarOpen ? 'menu-is-open' : ''}`}>
      <Sidebar portal={portal} page={page} onNavigate={navigate} onPortalChange={changePortal} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-content">
        <Topbar portal={portal} title={title} onMenu={() => setSidebarOpen(true)} onNavigate={navigate} />
        <div className="page-container">{content}<footer className="page-footer"><span>© 2026 Actify. All rights reserved.</span><span>Frontend demonstration · Fictional sample records</span></footer></div>
      </main>
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
