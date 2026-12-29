import Icon from './Icon.jsx';

const adminGroups = [
  { label: 'WORKSPACE', links: [
    { id: 'admin-dashboard', label: 'Dashboard', icon: 'grid' },
    { id: 'accounts', label: 'Accounts', icon: 'users' },
    { id: 'account-report', label: 'Account Report', icon: 'chart' },
  ] },
  { label: 'RELATIONSHIPS', links: [
    { id: 'contacts', label: 'Contacts', icon: 'contact' },
    { id: 'leads', label: 'Leads', icon: 'target' },
    { id: 'deals', label: 'Deals', icon: 'briefcase' },
    { id: 'feedback', label: 'Feedback', icon: 'message' }
  ] }
];

const userGroups = [
  { label: 'MY SPACE', links: [
    { id: 'user-dashboard', label: 'Dashboard', icon: 'grid' },
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: '2' },
    { id: 'my-jobs', label: 'My Jobs', icon: 'briefcase' },
    { id: 'test-results', label: 'Test Results', icon: 'award' }
  ] }
];

function Sidebar({ portal, page, onNavigate, onPortalChange, isOpen, onClose }) {
  const groups = portal === 'admin' ? adminGroups : userGroups;
  const title = portal === 'admin' ? 'Workspace admin' : 'Candidate profile';
  const name = portal === 'admin' ? 'Actify Admin' : 'Sanket Patil';
  const initials = portal === 'admin' ? 'AA' : 'SP';

  return (
    <>
      {isOpen && <button className="sidebar-scrim" onClick={onClose} aria-label="Close menu" />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate(portal === 'admin' ? 'admin-dashboard' : 'user-dashboard'); }}>
            <span className="brand-mark">a</span><span className="brand-name">actify<span>.</span></span>
          </a>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close sidebar"><Icon name="close" /></button>
        </div>

        <div className="portal-picker">
          <span className="portal-picker-label">VIEW WORKSPACE AS</span>
          <div className="portal-switch">
            <button className={portal === 'admin' ? 'selected' : ''} onClick={() => onPortalChange('admin')}>Admin</button>
            <button className={portal === 'user' ? 'selected' : ''} onClick={() => onPortalChange('user')}>User</button>
          </div>
        </div>

        <nav className="side-navigation" aria-label={`${portal} navigation`}>
          {groups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p className="nav-label">{group.label}</p>
              {group.links.map((link) => (
                <button key={link.id} className={`nav-link ${page === link.id ? 'active' : ''}`} onClick={() => { onNavigate(link.id); onClose(); }}>
                  <Icon name={link.icon} size={18} />
                  <span>{link.label}</span>
                  {link.badge && <span className="nav-badge">{link.badge}</span>}
                  {page === link.id && <span className="active-indicator" />}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="profile-avatar">{initials}</div>
            <div className="profile-copy"><strong>{name}</strong><span>{title}</span></div>
            <span className="profile-status" />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
