import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeading from '../components/PageHeading.jsx';

function Inbox({ messages }) {
  const [selectedId, setSelectedId] = useState(messages[0]?.id);
  const selected = messages.find((message) => message.id === selectedId) || messages[0];
  const unreadCount = messages.filter((message) => message.unread).length;
  return <>
    <PageHeading eyebrow="COMMUNICATIONS" title="Inbox" description="Messages and updates related to your profile and applications." action={<span className="inbox-count"><Icon name="mail" size={15}/>{unreadCount} unread</span>} />
    <section className="content-card inbox-card"><div className="inbox-list-panel"><div className="inbox-panel-heading"><h2>Messages</h2><span>{messages.length}</span></div>{messages.map((message) => <button key={message.id} className={`message-preview ${selectedId === message.id ? 'selected' : ''}`} onClick={() => setSelectedId(message.id)}><span className={`message-avatar msg-${message.id}`}>{message.from.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><span className="message-preview-copy"><strong>{message.from}</strong><b>{message.subject}</b><small>{message.preview}</small><em>{message.date}</em></span>{message.unread && <i className="unread-dot"/>}</button>)}</div><div className="message-reading-panel">{selected ? <><div className="message-reading-header"><div><span className="message-category">MESSAGE</span><h2>{selected.subject}</h2><p>From <strong>{selected.from}</strong> · {selected.date}</p></div><span className="message-header-icon"><Icon name="mail" size={19}/></span></div><div className="message-body">{selected.body}</div><div className="message-reading-footer"><span><Icon name="check" size={15}/> This is a sample inbox message.</span><button className="button button-secondary" onClick={() => window.alert('Reply is not connected in this frontend-only demo.')}>Reply <span>↗</span></button></div></> : <div className="empty-state"><Icon name="inbox" size={30}/><h3>Your inbox is empty</h3><p>Messages will appear here.</p></div>}</div></section>
    <p className="demo-note">The inbox contains fictional sample messages. Reply and email delivery are not connected.</p>
  </>;
}

export default Inbox;
