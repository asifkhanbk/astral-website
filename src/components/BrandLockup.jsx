import logo from '../assets/astral-logo-transparent.png';

export function BrandLockup({ compact = false }) {
  return (
    <div className={`brand-lockup${compact ? ' compact' : ''}`}>
      <img src={logo} alt="" aria-hidden="true" decoding="async" />
      <div>
        <span className="brand-arabic" lang="ar" dir="rtl">أسترال لبرك السباحة والسباكة ذ.م.م</span>
        <strong>ASTRAL</strong>
        <small>Pools and Plumbing W.L.L.</small>
      </div>
    </div>
  );
}
