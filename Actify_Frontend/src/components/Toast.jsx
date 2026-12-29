import Icon from './Icon.jsx';
function Toast({ message }) { return message ? <div className="toast-message" role="status"><span className="toast-check"><Icon name="check" size={16} /></span>{message}</div> : null; }

export default Toast;
