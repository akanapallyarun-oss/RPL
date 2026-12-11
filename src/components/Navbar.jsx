import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CircleUserRound, Menu, ShieldCheck, Trophy, X } from 'lucide-react';

export default function Navbar({ authenticated, onLogout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = () => { onLogout?.(); navigate('/admin/login'); setOpen(false); };
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Trophy size={22}/></span>
          <span><b>Cricket</b><small>Player Registry</small></span>
        </NavLink>
        <button className="menu-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/register" onClick={() => setOpen(false)}>Register</NavLink>
          {authenticated ? (
            <><NavLink to="/admin/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink><button className="logout-button" onClick={logout}><ShieldCheck size={17}/>Logout</button></>
          ) : (
            <NavLink className="admin-link" to="/admin/login" onClick={() => setOpen(false)}><CircleUserRound size={17}/>Admin Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
