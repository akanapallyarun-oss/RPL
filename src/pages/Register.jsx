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
  <div className="page-header registration-heading">
   <NavLink to="/" className="back-link"><ArrowLeft size={17}/> Back to Home</NavLink>
   <div><span>🏏 RPL SEASON 3 • OFFICIAL REGISTRATION</span><h1>Register now. <em>Play with pride.</em></h1><p>Enter your details carefully to complete your player registration.</p></div>
  </div>
  <div className="content-shell">{error&&<div className="error-banner">Unable to connect to the registration service: {error}</div>}<PlayerForm onSubmit={async d=>{const result=await create(d);return result}} existingPlayers={players}/></div>
 </main>;
}
