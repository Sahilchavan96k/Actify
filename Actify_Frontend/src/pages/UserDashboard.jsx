import PageHeading from '../components/PageHeading.jsx';
import StatCard from '../components/StatCard.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function UserDashboard({ profile, applications, testResults, onNavigate }) {
  const completed = Object.values(profile.personal).filter(Boolean).length;
  const total = Object.keys(profile.personal).length;
  const percent = Math.round((completed / total) * 100);
  const firstName = profile.personal.firstName || 'there';
  return <>
    <PageHeading eyebrow="CANDIDATE OVERVIEW" title={`Welcome back, ${firstName}`} description="Your career activity and profile progress at a glance." action={<button className="button button-primary" onClick={() => onNavigate('profile')}>Edit profile <span>→</span></button>} />
    <section className="stats-grid user-stats-grid">
      <StatCard label="Profile completion" value={`${percent}%`} note="Keep your details updated" icon="user" tone="blue" />
      <StatCard label="Jobs applied" value={applications.length} note="Applications submitted" icon="briefcase" tone="violet" />
      <StatCard label="Shortlisted" value={applications.filter((item) => item.status === 'Shortlisted' || item.status === 'Interview scheduled').length} note="Moved to next stage" icon="check" tone="green" />
      <StatCard label="Tests completed" value={testResults.length} note="Assessments attempted" icon="award" tone="orange" />
    </section>
    <div className="user-dashboard-grid">
      <section className="content-card profile-progress-card"><div className="card-heading"><div><h2>Profile strength</h2><p>A complete profile helps employers understand your background.</p></div><span className="progress-percent">{percent}%</span></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><div className="progress-caption"><span>Profile details</span><strong>{completed} of {total} completed</strong></div><div className="profile-checklist"><div className="checklist-item complete"><span>✓</span><div><strong>Personal information</strong><small>Basic contact details</small></div><b>Done</b></div><div className="checklist-item complete"><span>✓</span><div><strong>Education</strong><small>Your academic background</small></div><b>Done</b></div><div className="checklist-item"><span>＋</span><div><strong>Experience and skills</strong><small>Add more details to your profile</small></div><button onClick={() => onNavigate('profile')}>Update</button></div></div></section>
      <section className="content-card quick-actions-card"><div className="card-heading"><div><h2>Quick access</h2><p>Continue where you left off.</p></div></div><button className="quick-action" onClick={() => onNavigate('profile')}><span className="quick-action-icon blue"><span>♙</span></span><span><strong>My profile</strong><small>Update your details</small></span><b>→</b></button><button className="quick-action" onClick={() => onNavigate('my-jobs')}><span className="quick-action-icon violet"><span>▣</span></span><span><strong>My applications</strong><small>Track job applications</small></span><b>→</b></button><button className="quick-action" onClick={() => onNavigate('test-results')}><span className="quick-action-icon orange"><span>★</span></span><span><strong>Test results</strong><small>Review your scores</small></span><b>→</b></button><button className="quick-action" onClick={() => onNavigate('inbox')}><span className="quick-action-icon green"><span>✉</span></span><span><strong>Inbox</strong><small>Read your messages</small></span><b>→</b></button></section>
    </div>
    <section className="content-card table-card dashboard-table-card"><div className="card-heading"><div><h2>Recent job applications</h2><p>Check the latest status of your applications.</p></div><button className="text-button" onClick={() => onNavigate('my-jobs')}>View all applications →</button></div><div className="recent-job-list">{applications.slice(0, 3).map((job) => <div className="recent-job-row" key={job.id}><div className="company-mark">{job.company.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div><div className="job-main"><strong>{job.role}</strong><span>{job.company} · {job.location}</span></div><span className="job-applied">{job.applied}</span><StatusBadge value={job.status} /></div>)}</div></section>
  </>;
}

export default UserDashboard;
