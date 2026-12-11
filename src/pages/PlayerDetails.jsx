import { useEffect, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { playerService } from '../services/playerService';

export default function PlayerDetails(){
 const {id}=useParams(); const navigate=useNavigate(); const [player,setPlayer]=useState(null);
 useEffect(()=>{playerService.list().then(players=>setPlayer(players.find(player=>player.id===id)||null)).catch(()=>setPlayer(null))},[id]);
 if(!player)return <main className="page"><div className="content-shell">Loading player…</div></main>;
 const name=player.fullName || [player.firstName,player.surname].filter(Boolean).join(' ');
 const groups=[
  ['Player',{ 'First Name':player.firstName,'Surname':player.surname,'Jersey Name':player.jerseyName,'Jersey Number':player.jerseyNumber}],
  ['Cricket',{ 'Player Role':player.role,'Batting Style':player.battingStyle,'Bowling Preference':player.bowlingPreference,'T-shirt Size':player.tShirtSize}],
  ['Contact',{ 'Contact Number':player.contactNumber||player.mobile,'WhatsApp Number':player.whatsappNumber}],
  ['Additional',{ 'Additional Field 1':player.additionalField1,'Additional Field 2':player.additionalField2,'Confirmed':player.confirmation,'Status':player.status,'Payment Screenshot':player.paymentScreenshotUrl,'Player Photograph':player.playerPhotoUrl}]
 ];
 return <main className="page detail-page"><div className="detail-actions"><button className="btn outline" onClick={()=>navigate(-1)}><ArrowLeft size={17}/>Back</button><button className="btn primary" onClick={()=>window.print()}><Printer size={17}/>Print Details</button></div><div className="profile-card"><div className="profile-head"><div className="avatar">{name.split(' ').map(part=>part[0]).join('').slice(0,2)}</div><div><span>RPL SEASON 3 PLAYER</span><h1>{name}</h1><b>{player.id}</b></div><span className={`status ${player.status?.toLowerCase()}`}>{player.status}</span></div>{groups.map(([title,data])=><section key={title}><h3>{title} Information</h3><div className="detail-grid">{Object.entries(data).map(([key,value])=><div key={key}><small>{key}</small><strong>{value||'—'}</strong></div>)}</div></section>)}</div></main>;
}
