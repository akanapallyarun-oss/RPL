import { useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';
import { validatePlayer } from '../utils/validation';

const initial = {
  firstName:'', surname:'', jerseyName:'', jerseyNumber:'', battingStyle:'', role:'',
  tShirtSize:'', contactNumber:'', whatsappNumber:'', paymentScreenshot:null,
  playerPhoto:null, additionalField1:'', additionalField2:'', confirmation:false
};

export default function PlayerForm({onSubmit,existingPlayers=[]}) {
  const [form,setForm]=useState(initial);
  const [errors,setErrors]=useState({});
  const [success,setSuccess]=useState('');

  const update=(event)=>{
    const {name,value,type,files,checked}=event.target;
    setForm((current)=>({...current,[name]:type==='file'?(files?.[0]||null):type==='checkbox'?checked:value}));
    setErrors((current)=>({...current,[name]:''}));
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
    {success&&<div className="success-banner"><CheckCircle2/><div><b>Registration Submitted</b><span>{success}</span></div><button type="button" onClick={()=>setSuccess('')}>×</button></div>}
    {errors.form&&<div className="error-banner">{errors.form}</div>}

    <section className="form-section">
      <div className="section-title"><span>01</span><div><h3>Player Information</h3><p>Enter the player's basic details</p></div></div>
      <div className="form-grid">
        {field('firstName','First Name *')}
        {field('surname','Surname *')}
        {field('jerseyName','Jersey Name *')}
        {field('jerseyNumber','Jersey Number *','number')}
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>02</span><div><h3>Cricket Details</h3><p>Select playing preferences</p></div></div>
      <div className="form-grid">
        {field('battingStyle','Batting Style *','',['Right Handed','Left Handed','Both'])}
        {field('role','Player Role *','',['Batsman','Bowler','All-Rounder','Wicket Keeper'])}
        {field('tShirtSize','T-shirt Size *','',['XS','S','M','L','XL','XXL','XXXL'])}
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>03</span><div><h3>Contact Information</h3><p>Provide reachable numbers</p></div></div>
      <div className="form-grid">
        {field('contactNumber','Contact Number *','tel')}
        {field('whatsappNumber','WhatsApp Number *','tel')}
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>04</span><div><h3>Upload Documents</h3><p>Attach payment and player photograph</p></div></div>
      <div className="form-grid">
        <div className="field"><label>Payment Screenshot</label><label className="upload-box compact" htmlFor="paymentScreenshot"><Upload/><span>{form.paymentScreenshot?.name||'Choose JPG, PNG or PDF'}</span></label><input className="file-input" id="paymentScreenshot" name="paymentScreenshot" type="file" accept=".pdf,image/*" onChange={update}/><small className="error">{errors.paymentScreenshot}</small></div>
        <div className="field"><label>Player Photograph</label><label className="upload-box compact" htmlFor="playerPhoto"><Upload/><span>{form.playerPhoto?.name||'Choose JPG, PNG or WEBP'}</span></label><input className="file-input" id="playerPhoto" name="playerPhoto" type="file" accept="image/jpeg,image/png,image/webp" onChange={update}/><small className="error">{errors.playerPhoto}</small></div>
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>05</span><div><h3>Additional Information</h3><p>Optional comments or details</p></div></div>
      <div className="form-grid">
        {field('additionalField1','Additional Field 1')}
        {field('additionalField2','Additional Field 2')}
      </div>
    </section>

    <label className="confirm-row"><input type="checkbox" name="confirmation" checked={form.confirmation} onChange={update}/><span>I confirm that the information provided is correct.</span></label>
    <small className="error confirm-error">{errors.confirmation}</small>

    <div className="form-actions"><button type="reset" className="btn outline" onClick={()=>{setForm(initial);setErrors({});setSuccess('');}}>Clear Form</button><button type="submit" className="btn primary">SUBMIT REGISTRATION →</button></div>
  </form>;
}
