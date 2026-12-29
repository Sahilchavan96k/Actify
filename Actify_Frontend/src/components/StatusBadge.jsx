function StatusBadge({ value }) {
  const normalized = String(value || '').toLowerCase().replaceAll(' ', '-');
  return <span className={`status-badge status-${normalized}`}>{value}</span>;
}

export default StatusBadge;
