import { NavLink } from 'react-router-dom';
import { ArrowRight, CalendarDays, Gavel, IndianRupee, Megaphone, Shirt, ShieldCheck, Smartphone, Trophy, Users } from 'lucide-react';

export default function Home(){
  const organisers=[
    ['KANDULA RAMESH','99087 39319'],['MARTHA RAGHU','91 80744 49620'],
    ['THOTA ANIL','91 80962 79108'],['GOLLA SAGAR','91 70755 20389'],
    ['GOPU MANOJ','91 96524 47173'],['ARUN','91 95429 71627']
  ];

  return <main>
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow"><Trophy size={16}/> RPL Season 3 • Registrations Open</span>
        <h1>Built for Players.<br/><em>Ready for Glory.</em></h1>
        <p>Register for RPL Season 3 and take your place on the field. Complete your profile, submit your documents, and get ready to represent.</p>
        <div className="hero-actions">
          <NavLink className="btn primary" to="/register">Register as Player <ArrowRight size={18}/></NavLink>
          <NavLink className="btn glass" to="/admin/login"><ShieldCheck size={18}/>Admin Portal</NavLink>
        </div>
      </div>
      <div className="hero-panel"><div className="ball"><span></span></div><div className="score-card"><small>RPL SEASON</small><strong>03</strong><span>Official Registration</span></div></div>
    </section>

    <section className="season-poster">
      <div className="poster-emblem"><span>RPL</span><small>RALLAPETA PREMIER LEAGUE</small><b>SEASON 3</b></div>
      <div className="poster-heading">
        <span>Player Registrations Opening Soon!</span>
        <h2>RALLAPETA PREMIER LEAGUE</h2>
        <p><b>SEASON 3</b> <i>•</i> 2027</p>
      </div>

      <div className="poster-notice"><Megaphone size={20}/><b>Registrations Start:</b><strong>12th December 2026</strong></div>

      <div className="poster-facts">
        <article><Users/><span>Total Franchises</span><strong>6 TEAMS</strong></article>
        <article><IndianRupee/><span>Franchise Fee</span><strong>₹10,000</strong></article>
        <article><IndianRupee/><span>Player Registration</span><strong>₹200</strong></article>
        <article><CalendarDays/><span>Registration Dates</span><strong>DEC 12 – DEC 17</strong></article>
        <article><Gavel/><span>Player Auction</span><strong>20 / 12 / 2026</strong><small>AT 6:00 PM</small></article>
        <article><Trophy/><span>Tournament Starts</span><strong>07 / 01 / 2027</strong></article>
      </div>

      <div className="deadline"><span>⚠</span><div><strong>SPONSORSHIP DEADLINE: BEFORE 05/01/2027</strong><p>All sponsorships for prize money, trophies and gift hampers must be submitted by 05/01/2027. No sponsorships accepted after this date.</p></div></div>

      <div className="poster-rules">
        <div><Smartphone/><span>10 overs match • 3 overs powerplay</span></div>
        <div><Shirt/><span>Official T-shirts provided by organisers</span></div>
        <div><Trophy/><span>Prize money announced after auction</span></div>
        <div><Gavel/><span>Umpire's decision is final</span></div>
      </div>

      <div className="organisers">
        <h3>ORGANISERS &amp; CONTACTS</h3>
        <div className="organiser-grid">{organisers.map(([name,phone])=><article key={name}><span>{name}</span><b>{phone}</b></article>)}</div>
      </div>

      <NavLink className="poster-register" to="/register">Register Now <ArrowRight size={20}/></NavLink>
    </section>
  </main>;
}
