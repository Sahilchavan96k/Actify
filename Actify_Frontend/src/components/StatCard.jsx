import Icon from './Icon.jsx';
function StatCard({ label, value, note, icon = 'grid', tone = 'blue', trend }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={icon} size={19} /></div><div className="stat-card-copy"><span>{label}</span><strong>{value}</strong><small>{trend && <b>{trend}</b>} {note}</small></div></article>;
}

export default StatCard;
