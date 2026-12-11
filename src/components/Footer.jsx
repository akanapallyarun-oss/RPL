import { Trophy } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><div><span className="footer-rpl-mark">RPL</span><span><b>Rallapeta Premier League</b><small>Official Player Registry</small></span></div><p>© {new Date().getFullYear()} Rallapeta Premier League</p></footer>;
}
