import { useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import DataTable from '../components/DataTable.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function DirectoryPage({ eyebrow, title, description, records, columns, searchLabel = 'Search records', actionLabel, onAction }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const value = query.toLowerCase().trim();
    if (!value) return records;
    return records.filter((record) => Object.values(record).some((item) => String(item).toLowerCase().includes(value)));
  }, [records, query]);
  return <>
    <PageHeading eyebrow={eyebrow} title={title} description={description} action={actionLabel && <button className="button button-primary" onClick={onAction}><Icon name="plus" size={17} /> {actionLabel}</button>} />
    <section className="content-card table-card">
      <div className="table-toolbar"><div><h2>{title} <span className="count-badge">{filtered.length}</span></h2><p>Sample records for the Actify demonstration workspace.</p></div><label className="search-field"><Icon name="search" size={17} /><input placeholder={searchLabel} value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
      <DataTable columns={columns} rows={filtered} emptyText="No matching records found." />
      <div className="table-footer"><p className="pagination-info">Showing <strong>{filtered.length}</strong> records</p><span className="page-size-label">Demo data</span></div>
    </section>
    <p className="demo-note">This page uses local sample data. No server or database connection is configured.</p>
  </>;
}

export function ContactDirectory({ records }) {
  const columns = [
    { key: 'name', label: 'CONTACT NAME', render: (row) => <div className="table-person"><span className="person-avatar">{row.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><strong>{row.name}</strong></div> },
    { key: 'email', label: 'EMAIL' }, { key: 'company', label: 'COMPANY' }, { key: 'phone', label: 'PHONE' },
    { key: 'type', label: 'TYPE', render: (row) => <StatusBadge value={row.type} /> }
  ];
  return <DirectoryPage eyebrow="RELATIONSHIP MANAGEMENT" title="Contacts" description="Keep customer and partner contact details organized." records={records} columns={columns} searchLabel="Search contacts..." actionLabel="Add contact" onAction={() => window.alert('This sample page is read-only. Account creation is enabled in Accounts.')} />;
}

export function LeadDirectory({ records }) {
  const columns = [
    { key: 'id', label: 'LEAD ID' }, { key: 'name', label: 'CONTACT' }, { key: 'company', label: 'COMPANY' },
    { key: 'source', label: 'SOURCE' }, { key: 'value', label: 'EST. VALUE' }, { key: 'status', label: 'STATUS', render: (row) => <StatusBadge value={row.status} /> }
  ];
  return <DirectoryPage eyebrow="SALES PIPELINE" title="Leads" description="Track incoming enquiries and follow-up opportunities." records={records} columns={columns} searchLabel="Search leads..." />;
}

export function DealDirectory({ records }) {
  const columns = [
    { key: 'id', label: 'DEAL ID' }, { key: 'name', label: 'DEAL NAME' }, { key: 'account', label: 'ACCOUNT' },
    { key: 'amount', label: 'AMOUNT' }, { key: 'stage', label: 'STAGE', render: (row) => <StatusBadge value={row.stage} /> }, { key: 'closeDate', label: 'EXPECTED CLOSE' }
  ];
  return <DirectoryPage eyebrow="SALES PIPELINE" title="Deals" description="Review opportunities and their current sales stages." records={records} columns={columns} searchLabel="Search deals..." />;
}

export function FeedbackDirectory({ records }) {
  const columns = [
    { key: 'name', label: 'SUBMITTED BY' }, { key: 'subject', label: 'FEEDBACK' },
    { key: 'rating', label: 'RATING', render: (row) => <span className="rating-stars">{'★'.repeat(row.rating)}<span>{'★'.repeat(5 - row.rating)}</span></span> },
    { key: 'date', label: 'DATE' }, { key: 'status', label: 'STATUS', render: (row) => <StatusBadge value={row.status} /> }
  ];
  return <DirectoryPage eyebrow="CUSTOMER VOICE" title="Feedback" description="Read suggestions and ratings shared by workspace users." records={records} columns={columns} searchLabel="Search feedback..." />;
}

export default DirectoryPage;
