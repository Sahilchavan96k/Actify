import PageHeading from '../components/PageHeading.jsx';
import StatCard from '../components/StatCard.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { monthlyStats, leads, deals } from '../data/workspace.js';

function AdminDashboard({ accounts, onNavigate }) {
  const activeAccounts = accounts.filter((account) => account.status === 'Active').length;
  const maxValue = Math.max(...monthlyStats.map((item) => item.value));
  return <>
    <PageHeading eyebrow="ADMIN OVERVIEW" title="Good morning, Admin" description="Here is what's happening across your Actify workspace." action={<button className="button button-secondary" onClick={() => onNavigate('accounts')}>View accounts <span>→</span></button>} />
    <section className="stats-grid">
      <StatCard label="Total accounts" value={accounts.length} note="Across your workspace" icon="users" tone="blue" trend="+12%" />
      <StatCard label="Active accounts" value={activeAccounts} note="Currently active" icon="check" tone="green" trend="+8%" />
      <StatCard label="Open leads" value={leads.length} note="Need follow-up" icon="target" tone="violet" trend="+5%" />
      <StatCard label="Active deals" value={deals.length} note="In the sales pipeline" icon="briefcase" tone="orange" trend="+3%" />
    </section>

    <div className="dashboard-grid dashboard-grid-main">
      <section className="content-card chart-card">
        <div className="card-heading"><div><h2>Account growth</h2><p>New account activity over the year</p></div><span className="pill-label"><i /> 2026</span></div>
        <div className="chart-area"><div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="bar-chart">{monthlyStats.map((item) => <div className="bar-column" key={item.month}><div className="bar-track"><div className="bar-fill" style={{ height: `${(item.value / maxValue) * 100}%` }} title={`${item.value} accounts`} /></div><span>{item.month}</span></div>)}</div></div>
      </section>
      <section className="content-card activity-card">
        <div className="card-heading"><div><h2>Recent activity</h2><p>Latest workspace updates</p></div><span className="soft-link">View all</span></div>
        <div className="activity-list">
          <div className="activity-item"><span className="activity-avatar av-blue">SP</span><div><strong>New account added</strong><p>Sanket Patil joined the workspace</p><small>12 minutes ago</small></div></div>
          <div className="activity-item"><span className="activity-avatar av-violet">RJ</span><div><strong>Profile details updated</strong><p>Rutuja Jadhav updated contact details</p><small>1 hour ago</small></div></div>
          <div className="activity-item"><span className="activity-avatar av-orange">OM</span><div><strong>New lead received</strong><p>Omkar Shinde submitted an enquiry</p><small>Yesterday</small></div></div>
          <div className="activity-item"><span className="activity-avatar av-green">SD</span><div><strong>Feedback received</strong><p>Sneha shared a positive review</p><small>Yesterday</small></div></div>
        </div>
      </section>
    </div>

    <section className="content-card table-card dashboard-table-card">
      <div className="card-heading"><div><h2>Recently added accounts</h2><p>The latest records added to your account list.</p></div><button className="text-button" onClick={() => onNavigate('accounts')}>See all accounts <span>→</span></button></div>
      <div className="recent-account-list">{accounts.slice(0, 5).map((account) => <div className="recent-account-row" key={account.id}><span className="person-avatar">{account.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><div className="person-main"><strong>{account.name}</strong><span>{account.email}</span></div><span className="company-cell">{account.company}</span><StatusBadge value={account.status} /></div>)}</div>
    </section>
  </>;
}

export default AdminDashboard;
