import Icon from './Icon.jsx';

function Topbar({ portal, title, onMenu, onNavigate }) {
  const today = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Icon name="menu" /></button>
        <div className="breadcrumb"><span>{portal === 'admin' ? 'Workspace' : 'Candidate space'}</span><span className="breadcrumb-slash">/</span><strong>{title}</strong></div>
      </div>
      <div className="topbar-right">
        <span className="topbar-date"><Icon name="calendar" size={15} />{today}</span>
        <button className="icon-button notification-button" onClick={() => onNavigate(portal === 'admin' ? 'feedback' : 'inbox')} aria-label="Open notifications"><Icon name="bell" /><i /></button>
        <div className="topbar-user"><div className="topbar-avatar">{portal === 'admin' ? 'AA' : 'SP'}</div><div><strong>{portal === 'admin' ? 'Admin User' : 'Sanket Patil'}</strong><span>{portal === 'admin' ? 'Administrator' : 'Candidate'}</span></div><Icon name="chevronDown" size={15} /></div>
      </div>
    </header>
  );
}

export default Topbar;
