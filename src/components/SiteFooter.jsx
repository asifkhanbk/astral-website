import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLockup } from './BrandLockup';
import footerPool from '../assets/footer-premium-pool.webp';
import './SiteFooter.css';

export function SiteFooter() {
  return (
    <div className="cinema-footer">
      <section id="closing-note" className="closing-note" aria-label="Closing statement">
        <div className="closing-note-inner reveal">
          <span>Our Promise</span>
          <p>Let’s shape your next exceptional space.</p>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-heading">
        <img
          className="contact-bg"
          src={footerPool}
          alt="Refined indoor-outdoor pool with architectural lighting"
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
        />
        <div className="contact-panel reveal">
          <div className="footer-brand">
            <BrandLockup />
          </div>
          <div className="contact-details" id="contact-heading">
            <div className="contact-heading">
              <span>Contact Us</span>
            </div>
            <div className="contact-lines">
              <p><MapPin size={20} aria-hidden="true" focusable="false" /> P.O. Box 82365 | C.R. 151782-1 | Flat 14 | Bldg. 446P | Road 1206 | Block 712 | Al Ramli | Kingdom of Bahrain</p>
              <a href="tel:+97377088685" aria-label="Telephone +973 7708 8685"><Phone size={20} aria-hidden="true" focusable="false" /> +973 7708 8685</a>
              <a href="tel:+97339856743" aria-label="Mobile +973 39856743 or 33664081"><Phone size={20} aria-hidden="true" focusable="false" /> +973 39856743 | 33664081</a>
              <a href="mailto:astralpoolsplumbing@gmail.com" aria-label="Email astralpoolsplumbing@gmail.com"><Mail size={20} aria-hidden="true" focusable="false" /> astralpoolsplumbing@gmail.com</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
