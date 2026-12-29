import { useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import StatCard from '../components/StatCard.jsx';
import Pagination from '../components/Pagination.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Modal from '../components/Modal.jsx';

const PAGE_SIZE = 10;
const blankAccount = { name: '', email: '', company: '', city: '', status: 'Active' };

function AccountForm({ initialValue, accounts, onSave, onCancel }) {
  const [form, setForm] = useState(initialValue || blankAccount);
  const [error, setError] = useState('');
  function update(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }
  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) { setError('Please enter both a name and an email address.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Please enter a valid email address.'); return; }
    const emailTaken = accounts.some((item) => item.email.toLowerCase() === form.email.trim().toLowerCase() && item.id !== form.id);
    if (emailTaken) { setError('This email address is already in the account list.'); return; }
    onSave({ ...form, name: form.name.trim(), email: form.email.trim().toLowerCase(), company: form.company.trim() || 'Independent', city: form.city.trim() || '—' });
  }
  return <form className="form-grid" onSubmit={submit}>
    <label className="form-field"><span>Account name <b>*</b></span><input name="name" value={form.name} onChange={update} placeholder="e.g. Aarav Patil" autoFocus /></label>
    <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" value={form.email} onChange={update} placeholder="name@example.com" /></label>
    <label className="form-field"><span>Company</span><input name="company" value={form.company} onChange={update} placeholder="Company name" /></label>
    <label className="form-field"><span>City</span><input name="city" value={form.city} onChange={update} placeholder="City" /></label>
    <label className="form-field"><span>Status</span><select name="status" value={form.status} onChange={update}><option>Active</option><option>Pending</option><option>Inactive</option></select></label>
    {error && <p className="form-error">{error}</p>}
    <div className="modal-actions"><button type="button" className="button button-secondary" onClick={onCancel}>Cancel</button><button type="submit" className="button button-primary">{form.id ? 'Save changes' : 'Create account'}</button></div>
  </form>;
}

function Accounts({ accounts, setAccounts, onToast }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [modalAccount, setModalAccount] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState('newest');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const data = accounts.filter((account) => {
      const matchQuery = !normalized || [account.name, account.email, account.company, account.city].some((value) => String(value).toLowerCase().includes(normalized));
      const matchStatus = statusFilter === 'All' || account.status === statusFilter;
      return matchQuery && matchStatus;
    });
    return [...data].sort((a, b) => sortOrder === 'name' ? a.name.localeCompare(b.name) : b.id - a.id);
  }, [accounts, query, statusFilter, sortOrder]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const active = accounts.filter((account) => account.status === 'Active').length;

  function saveAccount(account) {
    if (account.id) {
      setAccounts((current) => current.map((item) => item.id === account.id ? account : item));
      onToast(`${account.name}'s account was updated.`);
    } else {
      const nextId = Math.max(0, ...accounts.map((item) => item.id)) + 1;
      setAccounts((current) => [{ ...account, id: nextId, joined: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) }, ...current]);
      setPage(1);
      onToast(`${account.name} was added to your accounts.`);
    }
    setModalOpen(false);
  }
  function deleteAccount(account) {
    if (window.confirm(`Remove ${account.name} from the account list?`)) {
      setAccounts((current) => current.filter((item) => item.id !== account.id));
      onToast(`${account.name}'s account was removed.`);
    }
  }

  return <>
    <PageHeading eyebrow="CUSTOMER MANAGEMENT" title="Account lists" description="View, search and maintain all account records in one place." action={<button className="button button-primary" onClick={() => { setModalAccount(null); setModalOpen(true); }}><Icon name="plus" size={17} /> Create account</button>} />
    <section className="stats-grid compact-stats"><StatCard label="Total accounts" value={accounts.length} note="All account records" icon="users" tone="blue" /><StatCard label="Active accounts" value={active} note="Currently active" icon="check" tone="green" /><StatCard label="Filtered results" value={filtered.length} note="Matching this view" icon="search" tone="violet" /></section>
    <section className="content-card table-card">
      <div className="table-toolbar"><div><h2>All accounts <span className="count-badge">{filtered.length}</span></h2><p>Showing account names, email addresses and account status.</p></div><div className="table-controls"><label className="search-field"><Icon name="search" size={17} /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search accounts..." aria-label="Search accounts" />{query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={14} /></button>}</label><select className="filter-select" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} aria-label="Filter by status"><option>All</option><option>Active</option><option>Pending</option><option>Inactive</option></select><select className="filter-select sort-select" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} aria-label="Sort accounts"><option value="newest">Newest first</option><option value="name">Name A–Z</option></select></div></div>
      <div className="table-scroll"><table className="data-table account-table"><thead><tr><th>ACCOUNT NAME</th><th>EMAIL ADDRESS</th><th>COMPANY</th><th>CITY</th><th>STATUS</th><th>JOINED</th><th className="actions-column">ACTIONS</th></tr></thead><tbody>{visible.length ? visible.map((account) => <tr key={account.id}><td><div className="table-person"><span className="person-avatar">{account.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><strong>{account.name}</strong></div></td><td className="muted-cell">{account.email}</td><td>{account.company}</td><td>{account.city}</td><td><StatusBadge value={account.status} /></td><td className="muted-cell">{account.joined}</td><td><div className="row-actions"><button className="row-action" title="Edit account" onClick={() => { setModalAccount(account); setModalOpen(true); }}><Icon name="edit" size={15} /></button><button className="row-action danger" title="Delete account" onClick={() => deleteAccount(account)}><Icon name="trash" size={15} /></button></div></td></tr>) : <tr><td colSpan="7" className="empty-cell">No accounts match your search. Try another name or filter.</td></tr>}</tbody></table></div>
      <div className="table-footer"><p className="pagination-info">{filtered.length ? <>Showing <strong>{(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong> accounts</> : 'No accounts to display'}</p><div className="footer-pagination"><span className="page-size-label">10 per page</span><Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} /></div></div>
    </section>
    <p className="demo-note">Demo workspace · All account information is fictional sample data.</p>
    {modalOpen && <Modal title={modalAccount ? 'Edit account' : 'Create account'} subtitle="Account information is stored in this browser session only." onClose={() => setModalOpen(false)}><AccountForm initialValue={modalAccount || undefined} accounts={accounts} onSave={saveAccount} onCancel={() => setModalOpen(false)} /></Modal>}
  </>;
}

export default Accounts;
