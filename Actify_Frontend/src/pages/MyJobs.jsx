import { useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function MyJobs({ applications }) {
  const [filter, setFilter] = useState('All');
  const filtered = useMemo(() => filter === 'All' ? applications : applications.filter((job) => job.status === filter), [applications, filter]);
  const options = ['All', ...new Set(applications.map((job) => job.status))];
  return <>
    <PageHeading eyebrow="CAREER TRACKER" title="My jobs" description="Follow the progress of jobs you have applied for." action={<span className="application-count"><strong>{applications.length}</strong> total applications</span>} />
    <div className="job-filter-row"><div className="filter-tabs">{options.map((option) => <button key={option} className={filter === option ? 'active' : ''} onClick={() => setFilter(option)}>{option}</button>)}</div><span className="filter-results">{filtered.length} result{filtered.length === 1 ? '' : 's'}</span></div>
    <div className="job-card-list">{filtered.map((job) => <article className="content-card job-application-card" key={job.id}><div className="company-mark large-mark">{job.company.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div><div className="job-card-main"><div className="job-card-title"><h2>{job.role}</h2><StatusBadge value={job.status}/></div><p>{job.company}</p><div className="job-meta"><span><Icon name="map" size={14}/>{job.location}</span><span><Icon name="calendar" size={14}/>Applied {job.applied}</span><span>Ref: {job.id}</span></div></div><button className="icon-button job-more" title="Application details" onClick={() => window.alert(`${job.role}\n${job.company}\nCurrent status: ${job.status}`)}><Icon name="arrowUpRight"/></button></article>)}</div>
    {filtered.length === 0 && <div className="content-card empty-state"><Icon name="briefcase" size={30}/><h3>No applications in this category</h3><p>Choose another status filter to see your applications.</p></div>}
    <p className="demo-note">Job details and application statuses are sample records for demonstration only.</p>
  </>;
}

export default MyJobs;
