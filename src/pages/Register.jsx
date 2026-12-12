import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import PlayerForm from '../components/PlayerForm';
import { playerService } from '../services/playerService';
import { ArrowLeft, IndianRupee, Smartphone } from 'lucide-react';


export default function Register(){
 const [players,setPlayers]=useState([]);
 const [error,setError]=useState('');
 useEffect(()=>{playerService.list().then(setPlayers).catch(e=>setError(e.message))},[]);
 const create=async data=>{try{const result=await playerService.create(data);setPlayers(p=>[result,...p]);return result}catch(e){setError(e.message);throw e}};
 return <main className="registration-page">
  <div className="registration-topbar"><NavLink to="/" className="back-link"><ArrowLeft size={17}/> Back to Home</NavLink></div>
<section className="payment-banner registration-payment-top" aria-label="RPL Season 3 PhonePe payment details">
  <div className="payment-brand">
    <Smartphone size={24}/>
    <div>
      <small>RPL SEASON 3 PAYMENT</small>
      <strong>PhonePe Registration Payment</strong>
    </div>
  </div>

  <div className="payment-details">
    <div>
      <small>PhonePe Number</small>
      <strong>8096279108</strong>
    </div>
    <div>
      <small>Registration Fee</small>
      <strong><IndianRupee size={15}/>200</strong>
    </div>
  </div>

  <p>
    Send ₹200 using PhonePe to <b>8096279108</b>,
    then upload the payment screenshot in the form below.
  </p>
</section>
  <div className="page-header registration-heading">
   <div className="registration-title-block">
    <div className="registration-title-copy"><span>🏏 RPL SEASON 3 • OFFICIAL REGISTRATION</span><h1>Register now. <em>Play with pride.</em></h1><p>Complete the form below and take your place in Rallapeta Premier League.</p></div>
   </div>
  </div>
  <div className="content-shell">{error&&<div className="error-banner">Unable to connect to the registration service: {error}</div>}<PlayerForm onSubmit={async d=>{const result=await create(d);return result}} existingPlayers={players}/></div>
 </main>;
}
