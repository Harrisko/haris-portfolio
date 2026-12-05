export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__phrase">Designed with purpose. Built with passion.</p>
        <p className="site-footer__copyright">
          © {new Date().getFullYear()} Haris Vila. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
