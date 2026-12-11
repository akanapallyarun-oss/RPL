export const calculateAge = (dob) => {
  if (!dob) return '';
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const month = today.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) age--;
  return age;
};

export function validatePlayer(form, existingPlayers = []) {
  const errors = {};
  const required = ['firstName','surname','jerseyName','jerseyNumber','role','tShirtSize','contactNumber','email','paymentScreenshot','playerPhoto','confirmation'];

  required.forEach((field) => {
    if (field === 'confirmation') {
      if (!form.confirmation) errors.confirmation = 'You must confirm that the information is correct';
    } else if (!String(form[field] || '').trim()) {
      errors[field] = 'This field is required';
    }
  });

  const validateMobile = (value) => /^\d{10}$/.test(String(value).replace(/\D/g,''));
  if (form.contactNumber && !validateMobile(form.contactNumber)) {
    errors.contactNumber = 'Enter a valid 10-digit contact number';
  }
  if (form.jerseyNumber && (Number(form.jerseyNumber) < 1 || Number(form.jerseyNumber) > 99)) {
    errors.jerseyNumber = 'Jersey number must be from 1 to 99';
  }

  if (form.contactNumber && existingPlayers.some((player) =>
    String(player.contactNumber || player.mobile || '').replace(/\D/g,'').slice(-10) === String(form.contactNumber).replace(/\D/g,'').slice(-10) && player.id !== form.id
  )) errors.contactNumber = 'A player with this contact number is already registered';

  if (form.jerseyNumber && existingPlayers.some((player) =>
    String(player.jerseyNumber) === String(form.jerseyNumber) && player.id !== form.id
  )) errors.jerseyNumber = 'This jersey number is already registered';

  if (form.paymentScreenshot && form.paymentScreenshot instanceof File) {
    if (!['image/jpeg','image/png','image/webp','application/pdf'].includes(form.paymentScreenshot.type)) {
      errors.paymentScreenshot = 'Payment screenshot must be JPG, PNG, WEBP or PDF';
    }
    if (form.paymentScreenshot.size > 5 * 1024 * 1024) {
      errors.paymentScreenshot = 'Payment screenshot must be smaller than 5 MB';
    }
  }

  if (form.playerPhoto && form.playerPhoto instanceof File) {
    if (!['image/jpeg','image/png','image/webp'].includes(form.playerPhoto.type)) {
      errors.playerPhoto = 'Photo must be JPG, PNG or WEBP';
    }
    if (form.playerPhoto.size > 5 * 1024 * 1024) {
      errors.playerPhoto = 'Photo must be smaller than 5 MB';
    }
  }
  if(['Batsman','All-Rounder','Wicket Keeper'].includes(form.role) && !form.battingStyle){
    errors.battingStyle='Select a batting style';
  }
  if(['Bowler','All-Rounder'].includes(form.role) && !form.bowlingPreference){
    errors.bowlingPreference='Select a bowling preference';
  }
  if (form.email && !/^\S+@\S+\.\S+$/.test(String(form.email).trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (form.email && existingPlayers.some((player) =>
    String(player.email || '').trim().toLowerCase() === String(form.email).trim().toLowerCase() && player.id !== form.id
  )) errors.email = 'A player with this email address is already registered';

  return errors;
}
