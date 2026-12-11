import { Trophy } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><div><Trophy size={20}/><span><b>Cricket Player Registry</b><small>Register. Train. Represent.</small></span></div><p>© {new Date().getFullYear()} Cricket Player Registration System</p></footer>;
}
