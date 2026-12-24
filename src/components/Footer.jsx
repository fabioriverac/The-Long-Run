import { Link } from "react-router-dom";
import EditableText from "../edit/EditableText.jsx";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Link to="/" className="footer__brand">
            <img src="/the-long-run-logo.svg" alt="The Long Run" />
          </Link>
          <EditableText path="site.tagline" as="p" className="footer__tagline" />
        </div>
        <p className="footer__meta">
          © {year} The Long Run. <EditableText path="site.footerNote" />
        </p>
      </div>
    </footer>
  );
}

export default Footer;
