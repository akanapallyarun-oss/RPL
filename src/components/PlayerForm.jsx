import { useState } from 'react';
import { CheckCircle2, IndianRupee, LoaderCircle, Smartphone, Upload, XCircle } from 'lucide-react';
import { validatePlayer } from '../utils/validation';

const initial = {
  firstName:'', surname:'', jerseyName:'', jerseyNumber:'', role:'', battingStyle:'', bowlingPreference:'',
  tShirtSize:'', contactNumber:'', email:'', paymentScreenshot:null,
  playerPhoto:null, confirmation:false
};

export default function PlayerForm({onSubmit,existingPlayers=[]}) {
  const [form,setForm]=useState(initial);
  const [errors,setErrors]=useState({});
  const [success,setSuccess]=useState('');
  const [submitError,setSubmitError]=useState('');
  const [validationToast,setValidationToast]=useState('');
  const [isSubmitting,setIsSubmitting]=useState(false);

  const update=(event)=>{
    const {name,value,type,files,checked}=event.target;
    setForm((current)=>{
      const normalizedValue=['contactNumber'].includes(name)?value.replace(/\D/g,'').slice(0,10):value;
      let next={...current,[name]:type==='file'?(files?.[0]||null):type==='checkbox'?checked:normalizedValue};
      if(name==='role'){
        if(!['Batsman','All-Rounder','Wicket Keeper'].includes(value)) next.battingStyle='';
        if(!['Bowler','All-Rounder'].includes(value)) next.bowlingPreference='';
      }
      return next;
    });
    setValidationToast('');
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
    if(isSubmitting) return;
    const found=validatePlayer(form,existingPlayers);
    setErrors(found);
    setSubmitError('');
    if(Object.keys(found).length){
      setValidationToast(Object.values(found)[0] || 'Please complete all required fields');
      return;
    }
    setValidationToast('');
    setIsSubmitting(true);
    try {
      const result=await onSubmit(form);
      setSuccess(result?.id?`Registration successful! Your Player ID is ${result.id}`:'Registration submitted successfully!');
      setForm(initial);
    } catch (error) {
      setSubmitError(error.message||'Registration could not be submitted. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return <form className="registration-form" onSubmit={handleSubmit} noValidate>
    <div className="registration-progress-banner" aria-label="Registration progress"><div className="stepper-item"><span>01</span><b>Player Details</b></div><i aria-hidden="true">→</i><div className="stepper-item"><span>02</span><b>Cricket Profile</b></div><i aria-hidden="true">→</i><div className="stepper-item"><span>03</span><b>Documents</b></div><i aria-hidden="true">→</i><div className="stepper-item"><span>04</span><b>Submit</b></div></div>
    {isSubmitting&&<div className="submit-modal-backdrop" role="dialog" aria-modal="true" aria-label="Submitting registration"><div className="submit-modal loading-modal"><LoaderCircle className="loading-spinner"/><span className="success-kicker">PLEASE WAIT</span><h2>Submitting Registration</h2><p>We are securely saving your player details...</p></div></div>}
    {success&&<div className="submit-modal-backdrop" role="dialog" aria-modal="true"><div className="submit-modal success-modal"><div className="success-icon"><CheckCircle2/></div><span className="success-kicker">REGISTRATION COMPLETE</span><h2>You are successfully registered!</h2><p>{success}</p><button type="button" className="btn primary" onClick={()=>setSuccess('')}>Done</button></div></div>}
    {(submitError||errors.form)&&<div className="submit-modal-backdrop" role="dialog" aria-modal="true"><div className="submit-modal error-modal"><div className="error-icon"><XCircle/></div><span className="error-kicker">REGISTRATION FAILED</span><h2>Unable to submit</h2><p>{submitError||errors.form}</p><button type="button" className="btn outline" onClick={()=>{setSubmitError('');setErrors(current=>({...current,form:''}))}}>Try Again</button></div></div>}
    {validationToast&&<div className="validation-toast" role="alert"><div className="validation-toast-icon">!</div><div><b>Check the form</b><span>{validationToast}</span></div><button type="button" aria-label="Close" onClick={()=>setValidationToast('')}>×</button></div>}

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
        {field('email','Email ID *','email')}
      </div>
    </section>

    <section className="form-section">
      <div className="section-title"><span>04</span><div><h3>Upload Documents</h3><p>Attach payment and player photograph</p></div></div>
      <div className="payment-banner">
        <div className="payment-brand"><Smartphone size={24}/><div><small>RPL SEASON 3 PAYMENT</small><strong>PhonePe Registration Payment</strong></div></div>
        <div className="payment-details"><div><small>PhonePe Number</small><strong>9542971627</strong></div><div><small>Registration Fee</small><strong><IndianRupee size={15}/>200</strong></div></div>
        <p>Send ₹200 using PhonePe to <b>9542971627</b>, then upload the payment screenshot below.</p>
      </div>
      <div className="form-grid document-details-grid">
        <div className="field upload-field"><label>Payment Screenshot *</label><label className={`upload-box compact ${form.paymentScreenshot?'uploaded':''}`} htmlFor="paymentScreenshot"><Upload/><span><b>{form.paymentScreenshot?.name||'Upload Payment Screenshot'}</b><small>{form.paymentScreenshot?'File selected':'JPG, PNG or PDF • Maximum 5 MB'}</small></span></label><input className="file-input" id="paymentScreenshot" name="paymentScreenshot" type="file" accept=".pdf,image/*" onChange={update}/><small className="error">{errors.paymentScreenshot}</small></div>
        <div className="field upload-field"><label>Player Photograph *</label><label className={`upload-box compact ${form.playerPhoto?'uploaded':''}`} htmlFor="playerPhoto"><Upload/><span><b>{form.playerPhoto?.name||'Upload Player Photograph'}</b><small>{form.playerPhoto?'File selected':'JPG, PNG or WEBP • Maximum 5 MB'}</small></span></label><input className="file-input" id="playerPhoto" name="playerPhoto" type="file" accept="image/jpeg,image/png,image/webp" onChange={update}/><small className="error">{errors.playerPhoto}</small></div>
      </div>
    </section>

    <label className="confirm-row"><input type="checkbox" name="confirmation" checked={form.confirmation} onChange={update}/><span>I confirm that the information provided is correct.</span></label>
    <small className="error confirm-error">{errors.confirmation}</small>

    <div className="form-actions"><button type="reset" className="btn outline" disabled={isSubmitting} onClick={()=>{setForm(initial);setErrors({});setSuccess('');setSubmitError('');}}>Clear Form</button><button type="submit" className="btn primary" disabled={isSubmitting}>{isSubmitting?<><LoaderCircle className="button-spinner"/>Submitting...</>:<>SUBMIT REGISTRATION →</>}</button></div>
  </form>;
}
