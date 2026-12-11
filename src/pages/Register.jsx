import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import PlayerForm from '../components/PlayerForm';
import { playerService } from '../services/playerService';

export default function Register(){
 const [players,setPlayers]=useState([]);
 const [error,setError]=useState('');
 useEffect(()=>{playerService.list().then(setPlayers).catch(e=>setError(e.message))},[]);
 const create=async data=>{try{const result=await playerService.create(data);setPlayers(p=>[result,...p]);return result}catch(e){setError(e.message);throw e}};
 return <main className="registration-page">
  <div className="registration-topbar"><NavLink to="/" className="back-link"><ArrowLeft size={17}/> Back to Home</NavLink></div>
  <figure className="registration-poster" aria-label="RPL Season 3 Cricket League poster">
   <img src="/rpl-season-3-poster.svg" alt="RPL Season 3 Cricket League official tournament poster" />
  </figure>
  <div className="page-header registration-heading">
   <div className="registration-title-block">
    <div className="registration-title-copy"><span>🏏 RPL SEASON 3 • OFFICIAL REGISTRATION</span><h1>Register now. <em>Play with pride.</em></h1><p>Complete the form below and take your place in Rallapeta Premier League.</p></div>
    <div className="registration-info-strip"><div><small>REGISTRATION FEE</small><strong>₹200</strong></div><div><small>REGISTRATION WINDOW</small><strong>12 – 17 Dec</strong></div><div><small>SEASON STATUS</small><strong>Open</strong></div></div>
   </div>
  </div>
  <div className="content-shell">{error&&<div className="error-banner">Unable to connect to the registration service: {error}</div>}<PlayerForm onSubmit={async d=>{const result=await create(d);return result}} existingPlayers={players}/></div>
 </main>;
}
