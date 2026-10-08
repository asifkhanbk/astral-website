import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import poster from '../assets/hero-premium-pool.webp';
import mobilePoster from '../assets/hero-video-mobile-poster.webp';

export function CinematicHero() {
  const section = useRef(null);
  const video = useRef(null);
  const syncPlayback = useRef(null);
  const manualPause = useRef(false);
  const [preferences, setPreferences] = useState({ allowed: false, mobile: false });
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 767px)');
    const connection = navigator.connection;
    const update = () => setPreferences({ allowed: !motion.matches && !connection?.saveData, mobile: mobile.matches });
    update();
    motion.addEventListener('change', update);
    mobile.addEventListener('change', update);
    connection?.addEventListener?.('change', update);
    return () => {
      motion.removeEventListener('change', update);
      mobile.removeEventListener('change', update);
      connection?.removeEventListener?.('change', update);
    };
  }, []);

  const enabled = preferences.allowed && !failed;
  const source = `/media/astral-water-${preferences.mobile ? 'mobile' : 'desktop'}.mp4`;

  useEffect(() => {
    const media = video.current;
    if (!enabled || !media) return undefined;
    let inView = false;
    let disposed = false;
    let attempt = 0;
    setPlaying(false);
    setHasPlayed(false);
    media.muted = true;
    const wantsPlayback = () => !disposed && inView && !document.hidden && !manualPause.current;
    const sync = () => {
      const currentAttempt = ++attempt;
      if (!wantsPlayback()) { media.pause(); return; }
      const result = media.play();
      result?.catch(() => {
        if (!disposed && currentAttempt === attempt) setPlaying(false);
      });
    };
    const onPlaying = () => {
      if (!wantsPlayback()) { media.pause(); return; }
      setPlaying(true);
      setHasPlayed(true);
    };
    const onPause = () => { if (!disposed) setPlaying(false); };
    media.addEventListener('playing', onPlaying);
    media.addEventListener('pause', onPause);
    syncPlayback.current = sync;
    let observer;
    let updateViewport;
    if (typeof window.IntersectionObserver === 'function') {
      observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: 0.05 });
      observer.observe(section.current);
    } else {
      updateViewport = () => {
        const rect = section.current.getBoundingClientRect();
        const nextInView = rect.bottom > 0 && rect.top < window.innerHeight;
        if (nextInView === inView) return;
        inView = nextInView;
        sync();
      };
      updateViewport();
      window.addEventListener('scroll', updateViewport, { passive: true });
      window.addEventListener('resize', updateViewport);
    }
    document.addEventListener('visibilitychange', sync);
    return () => {
      disposed = true;
      attempt++;
      observer?.disconnect();
      if (updateViewport) {
        window.removeEventListener('scroll', updateViewport);
        window.removeEventListener('resize', updateViewport);
      }
      document.removeEventListener('visibilitychange', sync);
      media.removeEventListener('playing', onPlaying);
      media.removeEventListener('pause', onPause);
      syncPlayback.current = null;
      media.pause();
      media.removeAttribute('src');
      media.load();
    };
  }, [enabled, source]);

  const togglePlayback = () => {
    manualPause.current = playing;
    syncPlayback.current?.();
  };

  return (
    <section id="home" className="cinematic-hero" ref={section} aria-label="Astral Pools and Plumbing">
      <picture><source media="(max-width: 767px)" srcSet={mobilePoster} /><img className="cinematic-hero-poster" src={poster} alt="Swimming pool with waterfall beside a modern villa"
        width="1672" height="941" fetchPriority="high" loading="eager" decoding="async" /></picture>
      {enabled && <video key={source} className={`cinematic-hero-video${hasPlayed ? ' has-played' : ''}`}
        ref={video} src={source} poster={preferences.mobile ? mobilePoster : poster} muted loop playsInline preload="metadata" aria-hidden="true"
        onError={() => setFailed(true)} />}
      <div className="cinematic-hero-shade" aria-hidden="true" />
      <div className="cinematic-hero-copy">
        <p className="cinema-eyebrow">Astral · Kingdom of Bahrain</p>
        <h1>Extraordinary spaces <br />begin with <em>water.</em></h1>
        <p className="cinematic-hero-description">Pools, water features & engineering.</p>
        <a className="cinema-link cinema-link-light" href="/projects">Explore our work <ArrowUpRight size={19} aria-hidden="true" /></a>
      </div>
      <div className="cinematic-hero-bottom">
        <a href="#projects" className="cinematic-scroll"><ArrowDown size={16} aria-hidden="true" /> Discover Astral</a>
        {enabled && <button className="cinematic-playback" onClick={togglePlayback}
          aria-label={playing ? 'Pause background video' : 'Play background video'}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}<span>{playing ? 'Pause film' : 'Play film'}</span>
        </button>}
      </div>
    </section>
  );
}
