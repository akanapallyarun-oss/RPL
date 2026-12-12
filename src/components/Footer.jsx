
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <span className="footer-rpl-mark">RPL</span>

        <div className="footer-brand-text">
          <b>Rallapeta Premier League</b>
          <small>Official Player Registry</small>
        </div>
      </div>

      <p>
        © {new Date().getFullYear()} Rallapeta Premier League
      </p>
    </footer>
  );
}
