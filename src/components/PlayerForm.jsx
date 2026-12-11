import { useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';
import { validatePlayer } from '../utils/validation';

const initial = {
  firstName:'', surname:'', jerseyName:'', jerseyNumber:'', role:'', battingStyle:'', bowlingPreference:'',
  tShirtSize:'', contactNumber:'', whatsappNumber:'', paymentScreenshot:null,
  playerPhoto:null, confirmation:false
};

export default function PlayerForm({onSubmit,existingPlayers=[]}) {
  const [form,setForm]=useState(initial);
  const [errors,setErrors]=useState({});
  const [success,setSuccess]=useState('');

  const update=(event)=>{
    const {name,value,type,files,checked}=event.target;
    setForm((current)=>{
      const normalizedValue=['contactNumber','whatsappNumber'].includes(name)?value.replace(/\D/g,'').slice(0,10):value;
      let next={...current,[name]:type==='file'?(files?.[0]||null):type==='checkbox'?checked:normalizedValue};
      if(name==='role'){
        if(!['Batsman','All-Rounder','Wicket Keeper'].includes(value)) next.battingStyle='';
        if(!['Bowler','All-Rounder'].includes(value)) next.bowlingPreference='';
      }
      return next;
    });
    setErrors((current)=>({...current,[name]:'', ...(name==='role'?{battingStyle:'',bowlingPreference:''}:{})}));
  };

  const field=(name,label,type='text',options)=>(
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {options ? (
        <select id={name} name={name} value={form[name]} onChange={update}>
          <option value="">Select</option>{options.map((option)=><option key={option} value={option}>{option}</option>)}
        </select>
      ) : (
        <input id={name} name={name} type={type} value={form[name]} onChange={update} min={type==='number'?1:undefined} max={type==='number'?99:undefined} maxLength={type==='tel'?10:undefined}/>
      )}
      <small className="error">{errors[name]}</small>
    </div>
  );

  const handleSubmit=async(event)=>{
    event.preventDefault();
    const found=validatePlayer(form,existingPlayers);
    setErrors(found);
    if(Object.keys(found).length) return;
    try {
      const result=await onSubmit(form);
      setSuccess(result?.id?`Registration successful! Your Player ID is ${result.id}`:'Registration submitted successfully!');
      setForm(initial);
    } catch (error) {
      setSuccess('');
      setErrors({form:error.message||'Registration could not be submitted'});
    }
  };

  return <form className="registration-form" onSubmit={handleSubmit} noValidate>
    <div className="registration-progress-banner" aria-label="Registration progress"><div className="stepper-item"><span>01</span><b>Player Details</b></div><i aria-hidden="true">→</i><div className="stepper-item"><span>02</span><b>Cricket Profile</b></div><i aria-hidden="true">→</i><div className="stepper-item"><span>03</span><b>Documents</b></div><i aria-hidden="true">→</i><div className="stepper-item"><span>04</span><b>Submit</b></div></div>
    {success&&<div className="success-modal-backdrop" role="dialog" aria-modal="true"><div className="success-modal"><div className="success-icon"><CheckCircle2/></div><span className="success-kicker">REGISTRATION COMPLETE</span><h2>You are successfully registered!</h2><p>{success}</p><button type="button" className="btn primary" onClick={()=>setSuccess('')}>Done</button></div></div>}
    {errors.form&&<div className="error-banner">{errors.form}</div>}

    <section className="form-section">
      <div className="section-title"><span>01</span><div><h3>Player Information</h3><p>Enter the player's basic details</p></div></div>
      <div className="form-grid player-details-grid">
        {field('firstName','First Name *')}
        {field('surname','Surname *')}
        {field('jerseyName','Jersey Name *')}
        {field('jerseyNumber','Jersey Number *','number')}
      </div>
    </section>

    <section className="form-section cricket-details">
      <div className="section-title"><span>02</span><div><h3>Cricket Details</h3><p>Select your player role and playing preferences</p></div></div>

      <div className="option-group">
        <label className="option-group-label">Player Role *</label>
        <div className="radio-card-grid">
          {['Batsman','Bowler','All-Rounder','Wicket Keeper'].map((option)=>(
            <label className={`radio-card ${form.role===option?'selected':''}`} key={option}>
              <input type="radio" name="role" value={option} checked={form.role===option} onChange={update}/>
              <span className="radio-mark"></span><b>{option}</b>
            </label>
          ))}
        </div>
        <small className="error">{errors.role}</small>
      </div>

      {['Batsman','All-Rounder','Wicket Keeper'].includes(form.role)&&(
        <div className="option-group">
          <label className="option-group-label">Batting Style *</label>
          <div className="radio-card-grid two-columns">
            {['Right Hand Bat','Left Hand Bat'].map((option)=>(
              <label className={`radio-card ${form.battingStyle===option?'selected':''}`} key={option}>
                <input type="radio" name="battingStyle" value={option} checked={form.battingStyle===option} onChange={update}/>
                <span className="radio-mark"></span><b>{option}</b>
              </label>
            ))}
          </div>
          <small className="error">{errors.battingStyle}</small>
        </div>
      )}

      {['Bowler','All-Rounder'].includes(form.role)&&(
        <div className="option-group">
          <label className="option-group-label">Bowling Preference *</label>
          <div className="radio-card-grid two-columns">
            {['Right Arm','Left Arm'].map((option)=>(
              <label className={`radio-card ${form.bowlingPreference===option?'selected':''}`} key={option}>
                <input type="radio" name="bowlingPreference" value={option} checked={form.bowlingPreference===option} onChange={update}/>
                <span className="radio-mark"></span><b>{option}</b>
              </label>
            ))}
          </div>
          <small className="error">{errors.bowlingPreference}</small>
        </div>
      )}

      <div className="form-grid cricket-size-grid">
        {field('tShirtSize','T-shirt Size *','',['S','M','L','XL','XXL'])}
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>03</span><div><h3>Contact Information</h3><p>Provide reachable numbers</p></div></div>
      <div className="form-grid contact-details-grid">
        {field('contactNumber','Contact Number *','tel')}
        {field('whatsappNumber','WhatsApp Number *','tel')}
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>04</span><div><h3>Upload Documents</h3><p>Attach payment and player photograph</p></div></div>
      <div className="form-grid document-details-grid">
        <div className="field upload-field"><label>Payment Screenshot *</label><label className={`upload-box compact ${form.paymentScreenshot?'uploaded':''}`} htmlFor="paymentScreenshot"><Upload/><span><b>{form.paymentScreenshot?.name||'Upload Payment Screenshot'}</b><small>{form.paymentScreenshot?'File selected':'JPG, PNG or PDF • Maximum 5 MB'}</small></span></label><input className="file-input" id="paymentScreenshot" name="paymentScreenshot" type="file" accept=".pdf,image/*" onChange={update}/><small className="error">{errors.paymentScreenshot}</small></div>
        <div className="field upload-field"><label>Player Photograph *</label><label className={`upload-box compact ${form.playerPhoto?'uploaded':''}`} htmlFor="playerPhoto"><Upload/><span><b>{form.playerPhoto?.name||'Upload Player Photograph'}</b><small>{form.playerPhoto?'File selected':'JPG, PNG or WEBP • Maximum 5 MB'}</small></span></label><input className="file-input" id="playerPhoto" name="playerPhoto" type="file" accept="image/jpeg,image/png,image/webp" onChange={update}/><small className="error">{errors.playerPhoto}</small></div>
      </div>
    </section>

    <label className="confirm-row"><input type="checkbox" name="confirmation" checked={form.confirmation} onChange={update}/><span>I confirm that the information provided is correct.</span></label>
    <small className="error confirm-error">{errors.confirmation}</small>

    <div className="form-actions"><button type="reset" className="btn outline" onClick={()=>{setForm(initial);setErrors({});setSuccess('');}}>Clear Form</button><button type="submit" className="btn primary">SUBMIT REGISTRATION →</button></div>
  </form>;
}
