import { useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';
import dummyProfileImage from '../assets/dummy-profile.jpg';

const tabs = [{ id: 'personal', label: 'Personal' }, { id: 'education', label: 'Education' }, { id: 'experience', label: 'Experience' }, { id: 'other', label: 'Other' }];

function Field({ label, name, value, onChange, type = 'text', placeholder = '' }) {
  return <label className="form-field"><span>{label}</span><input type={type} name={name} value={value ?? ''} onChange={onChange} placeholder={placeholder} /></label>;
}

function Profile({ profile, setProfile, onToast }) {
  const [activeTab, setActiveTab] = useState('personal');
  const [draft, setDraft] = useState(profile);
  const [saved, setSaved] = useState(false);
  const photoInputRef = useRef(null);
  function updatePersonal(event) { setDraft((current) => ({ ...current, personal: { ...current.personal, [event.target.name]: event.target.value } })); setSaved(false); }
  function updateOther(event) { setDraft((current) => ({ ...current, other: { ...current.other, [event.target.name]: event.target.value } })); setSaved(false); }
  function updatePhoto(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!acceptedTypes.includes(file.type)) {
      onToast('Choose a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      onToast('Choose an image smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        onToast('The selected image could not be loaded.');
        return;
      }
      setDraft((current) => ({ ...current, photo: reader.result }));
      setSaved(false);
    };
    reader.onerror = () => onToast('The selected image could not be read.');
    reader.readAsDataURL(file);
  }
  function updateEducation(index, field, value) { setDraft((current) => ({ ...current, education: current.education.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item) })); setSaved(false); }
  function updateExperience(index, field, value) { setDraft((current) => ({ ...current, experience: current.experience.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item) })); setSaved(false); }
  function saveProfile(event) { event.preventDefault(); setProfile(draft); setSaved(true); onToast('Profile changes saved in this browser session.'); }
  function addEducation() { setDraft((current) => ({ ...current, education: [...current.education, { id: Date.now(), course: '', institute: '', year: '', score: '' }] })); setSaved(false); }
  function addExperience() { setDraft((current) => ({ ...current, experience: [...current.experience, { id: Date.now(), role: '', company: '', duration: '', description: '' }] })); setSaved(false); }
  function removeEducation(id) { setDraft((current) => ({ ...current, education: current.education.filter((item) => item.id !== id) })); setSaved(false); }
  function removeExperience(id) { setDraft((current) => ({ ...current, experience: current.experience.filter((item) => item.id !== id) })); setSaved(false); }

  return <>
    <PageHeading eyebrow="MY ACCOUNT" title="My profile" description="Manage your personal details, education and experience." action={<span className="profile-demo-tag"><Icon name="user" size={14} /> Candidate profile</span>} />
    <div className="profile-layout">
      <aside className="profile-summary-card content-card"><div className="profile-cover" /><div className="large-profile-avatar"><img src={draft.photo || dummyProfileImage} alt={draft.photo === dummyProfileImage ? 'Default profile photo' : 'Profile portrait'} /></div><h2>{draft.personal.firstName} {draft.personal.lastName}</h2><p>{draft.other.skills.split(',').slice(0, 2).join(' · ')}</p><div className="profile-summary-divider"/><div className="profile-contact-item"><Icon name="mail" size={16}/><span>{draft.personal.email}</span></div><div className="profile-contact-item"><Icon name="map" size={16}/><span>{draft.personal.city}, {draft.personal.country}</span></div><div className="profile-summary-footer"><span className="online-dot"/> Profile preview</div></aside>
      <section className="content-card profile-editor-card"><div className="profile-tabs" role="tablist" aria-label="Profile sections">{tabs.map((tab) => <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} className={activeTab === tab.id ? 'active' : ''} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>)}</div>
        <form onSubmit={saveProfile}>
          {activeTab === 'personal' && <div className="profile-form-section"><div className="form-section-heading"><div><h2>Personal details</h2><p>Keep your basic information accurate and up to date.</p></div><span className="required-note">Fields can be edited</span></div><div className="profile-photo-editor"><div className="profile-photo-preview"><img src={draft.photo || dummyProfileImage} alt="" /></div><div className="profile-photo-copy"><strong>Profile photo</strong><p>Use a JPG, PNG, or WebP image up to 2 MB.</p><input ref={photoInputRef} className="profile-photo-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={updatePhoto} aria-hidden="true" tabIndex={-1} hidden /><div className="profile-photo-actions"><button type="button" className="button button-secondary small-button" onClick={() => photoInputRef.current?.click()}>{draft.photo === dummyProfileImage ? 'Change photo' : 'Choose photo'}</button></div></div></div><div className="form-grid profile-fields"><Field label="First name" name="firstName" value={draft.personal.firstName} onChange={updatePersonal}/><Field label="Last name" name="lastName" value={draft.personal.lastName} onChange={updatePersonal}/><Field label="Email address" name="email" type="email" value={draft.personal.email} onChange={updatePersonal}/><Field label="Phone number" name="phone" value={draft.personal.phone} onChange={updatePersonal}/><Field label="Date of birth" name="dateOfBirth" value={draft.personal.dateOfBirth} onChange={updatePersonal}/><Field label="PIN code" name="pinCode" value={draft.personal.pinCode} onChange={updatePersonal}/><Field label="City" name="city" value={draft.personal.city} onChange={updatePersonal}/><Field label="Country" name="country" value={draft.personal.country} onChange={updatePersonal}/><label className="form-field full-field"><span>Address</span><textarea name="address" rows="3" value={draft.personal.address} onChange={updatePersonal}/></label></div></div>}
          {activeTab === 'education' && <div className="profile-form-section"><div className="form-section-heading"><div><h2>Education</h2><p>Add your academic qualifications and achievements.</p></div><button type="button" className="button button-secondary small-button" onClick={addEducation}><Icon name="plus" size={15}/> Add education</button></div>{draft.education.map((item, index) => <div className="repeat-form-card" key={item.id}><div className="repeat-card-head"><strong>Qualification {index + 1}</strong><button type="button" className="row-action danger" onClick={() => removeEducation(item.id)} aria-label="Remove education"><Icon name="trash" size={15}/></button></div><div className="form-grid"><label className="form-field"><span>Course / qualification</span><input value={item.course} onChange={(e) => updateEducation(index, 'course', e.target.value)}/></label><label className="form-field"><span>Institute</span><input value={item.institute} onChange={(e) => updateEducation(index, 'institute', e.target.value)}/></label><label className="form-field"><span>Year</span><input value={item.year} onChange={(e) => updateEducation(index, 'year', e.target.value)}/></label><label className="form-field"><span>Score</span><input value={item.score} onChange={(e) => updateEducation(index, 'score', e.target.value)}/></label></div></div>)}</div>}
          {activeTab === 'experience' && <div className="profile-form-section"><div className="form-section-heading"><div><h2>Experience</h2><p>Share internships, projects and professional experience.</p></div><button type="button" className="button button-secondary small-button" onClick={addExperience}><Icon name="plus" size={15}/> Add experience</button></div>{draft.experience.map((item, index) => <div className="repeat-form-card" key={item.id}><div className="repeat-card-head"><strong>Experience {index + 1}</strong><button type="button" className="row-action danger" onClick={() => removeExperience(item.id)} aria-label="Remove experience"><Icon name="trash" size={15}/></button></div><div className="form-grid"><label className="form-field"><span>Job title / role</span><input value={item.role} onChange={(e) => updateExperience(index, 'role', e.target.value)}/></label><label className="form-field"><span>Company</span><input value={item.company} onChange={(e) => updateExperience(index, 'company', e.target.value)}/></label><label className="form-field full-field"><span>Duration</span><input value={item.duration} onChange={(e) => updateExperience(index, 'duration', e.target.value)}/></label><label className="form-field full-field"><span>Description</span><textarea rows="3" value={item.description} onChange={(e) => updateExperience(index, 'description', e.target.value)}/></label></div></div>)}</div>}
          {activeTab === 'other' && <div className="profile-form-section"><div className="form-section-heading"><div><h2>Additional information</h2><p>Highlight your strengths, skills and portfolio.</p></div></div><div className="form-grid profile-fields"><label className="form-field full-field"><span>Skills (comma separated)</span><textarea rows="3" name="skills" value={draft.other.skills} onChange={updateOther}/></label><label className="form-field"><span>Languages</span><input name="languages" value={draft.other.languages} onChange={updateOther}/></label><label className="form-field"><span>Portfolio URL</span><input name="portfolio" value={draft.other.portfolio} onChange={updateOther}/></label><label className="form-field full-field"><span>About me</span><textarea rows="4" name="about" value={draft.other.about} onChange={updateOther}/></label></div></div>}
          <div className="profile-savebar"><span>{saved ? <><Icon name="check" size={15}/> Saved for this session</> : 'Your changes are not saved until you click Save changes.'}</span><button type="submit" className="button button-primary">Save changes</button></div>
        </form>
      </section>
    </div>
    <p className="demo-note">Profile edits are held in React state during this session. No account or database is connected.</p>
  </>;
}

export default Profile;
