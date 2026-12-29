import { useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import DataTable from '../components/DataTable.jsx';

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error('The CSV file must contain a header row and at least one data row.');
  const headers = lines[0].split(',').map((value) => value.trim().toLowerCase());
  const nameIndex = headers.indexOf('name');
  const emailIndex = headers.indexOf('email');
  if (nameIndex < 0 || emailIndex < 0) throw new Error('CSV headers must include name and email. Optional headers: company, city, status.');
  return lines.slice(1).map((line, index) => {
    const cells = line.split(',').map((value) => value.trim());
    return {
      id: `upload-${index + 1}`,
      name: cells[nameIndex] || '', email: cells[emailIndex] || '',
      company: headers.includes('company') ? cells[headers.indexOf('company')] || 'Independent' : 'Independent',
      city: headers.includes('city') ? cells[headers.indexOf('city')] || '—' : '—',
      status: headers.includes('status') ? cells[headers.indexOf('status')] || 'Active' : 'Active'
    };
  }).filter((item) => item.name && item.email);
}

function AccountUploads({ onImport, onToast }) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [preview, setPreview] = useState([]);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  async function readFile(file) {
    setError(''); setPreview([]); setFileName(file?.name || '');
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.csv')) { setError('Please choose a .csv file.'); return; }
    try { const parsed = parseCsv(await file.text()); if (!parsed.length) throw new Error('No usable rows were found. Check that name and email values are filled in.'); setPreview(parsed); }
    catch (exception) { setError(exception.message || 'Unable to read this file.'); }
  }
  function downloadTemplate() {
    const csv = 'name,email,company,city,status\nAarav Patil,aarav.patil@example.com,Sahyadri Technologies,Pune,Active\nSayali Jadhav,sayali.jadhav@example.com,Morya Solutions,Solapur,Pending';
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'actify-account-template.csv'; anchor.click(); URL.revokeObjectURL(url);
  }
  function importRows() { onImport(preview); onToast(`${preview.length} account record${preview.length === 1 ? '' : 's'} imported into this session.`); setPreview([]); setFileName(''); if (inputRef.current) inputRef.current.value = ''; }
  const columns = [{ key: 'name', label: 'ACCOUNT NAME' }, { key: 'email', label: 'EMAIL ADDRESS' }, { key: 'company', label: 'COMPANY' }, { key: 'city', label: 'CITY' }, { key: 'status', label: 'STATUS' }];
  return <>
    <PageHeading eyebrow="DATA MANAGEMENT" title="Account upload" description="Import a list of sample accounts from a CSV file." action={<button className="button button-secondary" onClick={downloadTemplate}><Icon name="download" size={16} /> Download template</button>} />
    <section className="content-card upload-card">
      <div className={`drop-zone ${isDragging ? 'dragging' : ''}`} onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)} onDrop={(event) => { event.preventDefault(); setIsDragging(false); readFile(event.dataTransfer.files[0]); }}>
        <div className="upload-icon"><Icon name="upload" size={25} /></div><h2>Choose a CSV file to upload</h2><p>Drag and drop your file here, or browse from your computer.</p><button className="button button-primary" onClick={() => inputRef.current?.click()}>Browse files</button><span className="upload-support">CSV format · Maximum file size depends on your browser</span><input ref={inputRef} type="file" accept=".csv,text/csv" hidden onChange={(event) => readFile(event.target.files[0])} />
      </div>
      <div className="upload-guidelines"><div><strong>Required columns</strong><p><code>name</code> and <code>email</code> must be present in the first row.</p></div><div><strong>Optional columns</strong><p><code>company</code>, <code>city</code> and <code>status</code> can also be included.</p></div><div><strong>Local preview</strong><p>Rows are checked in your browser before they are added to the account list.</p></div></div>
    </section>
    {error && <div className="inline-alert error-alert"><Icon name="close" size={17} />{error}</div>}
    {preview.length > 0 && <section className="content-card table-card upload-preview"><div className="table-toolbar"><div><h2>Import preview <span className="count-badge">{preview.length}</span></h2><p>{fileName} · Review the records before importing.</p></div><button className="button button-primary" onClick={importRows}><Icon name="check" size={16} /> Import {preview.length} records</button></div><DataTable columns={columns} rows={preview.slice(0, 8)} /><p className="preview-footnote">Showing up to 8 preview rows. All valid rows will be imported.</p></section>}
    <p className="demo-note">Import only changes the React app's current session. Refreshing the page restores the original dummy dataset.</p>
  </>;
}

export default AccountUploads;
