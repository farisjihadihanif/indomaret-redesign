import Link from 'next/link';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-bar">
        <div className="footer-left">
          <Link href="/" className="brand-logo-link" aria-label="Indomaret">
            <img src="/logo.png" alt="Indomaret" className="brand-logo-img brand-logo-footer" />
          </Link>
        </div>

        <p className="footer-center">
          Mudah &amp; Hemat. PT Indomarco Prismatama — Selalu Ada, Selalu Dekat.
        </p>

        <p className="footer-right">
          Created By Faris Jihadi Hanif Lubis &copy; All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
