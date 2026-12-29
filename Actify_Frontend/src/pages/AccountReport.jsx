import PageHeading from '../components/PageHeading.jsx';
import StatCard from '../components/StatCard.jsx';
import { monthlyStats } from '../data/workspace.js';

function AccountReport({ accounts }) {
  const active = accounts.filter((item) => item.status === 'Active').length;
  const pending = accounts.filter((item) => item.status === 'Pending').length;
  const inactive = accounts.filter((item) => item.status === 'Inactive').length;
  const maxValue = Math.max(...monthlyStats.map((item) => item.value));
  return <>
    <PageHeading eyebrow="INSIGHTS & ANALYTICS" title="Account report" description="A quick overview of account distribution and growth trends." action={<span className="report-period"><span className="report-period-dot" /> 2026 overview</span>} />
    <section className="stats-grid"><StatCard label="Total accounts" value={accounts.length} note="Current sample dataset" icon="users" tone="blue" /><StatCard label="Active" value={active} note="Active account records" icon="check" tone="green" /><StatCard label="Pending review" value={pending} note="Awaiting attention" icon="calendar" tone="orange" /><StatCard label="Inactive" value={inactive} note="Not currently active" icon="file" tone="violet" /></section>
    <div className="report-grid">
      <section className="content-card chart-card"><div className="card-heading"><div><h2>Monthly account activity</h2><p>Illustrative activity index for the year</p></div><span className="pill-label"><i /> Sample data</span></div><div className="chart-area report-chart"><div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="bar-chart">{monthlyStats.map((item) => <div className="bar-column" key={item.month}><div className="bar-track"><div className="bar-fill" style={{ height: `${(item.value / maxValue) * 100}%` }} /></div><span>{item.month}</span></div>)}</div></div></section>
      <section className="content-card breakdown-card"><div className="card-heading"><div><h2>Account status</h2><p>Current distribution</p></div></div><div className="donut-wrap"><div className="donut-chart" style={{ '--active': `${accounts.length ? active / accounts.length * 100 : 0}%`, '--pending': `${accounts.length ? pending / accounts.length * 100 : 0}%` }}><div><strong>{accounts.length}</strong><span>Accounts</span></div></div></div><div className="legend-list"><div><i className="legend-dot legend-green"/><span>Active</span><strong>{active}</strong></div><div><i className="legend-dot legend-orange"/><span>Pending</span><strong>{pending}</strong></div><div><i className="legend-dot legend-gray"/><span>Inactive</span><strong>{inactive}</strong></div></div></section>
    </div>
    <p className="demo-note">Charts use illustrative frontend sample values, not live business analytics.</p>
  </>;
}

export default AccountReport;
