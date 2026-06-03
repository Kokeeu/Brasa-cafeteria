import { Link } from 'react-router-dom';
import './GhostPillButton.css';

function GhostPillButton({ to, label }) {
  return (
    <Link to={to} className='ghost-pill'>
      {label}
    </Link>
  );
}

export default GhostPillButton;
