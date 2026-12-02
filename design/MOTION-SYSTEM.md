# Motion system

Motion supports the existing editorial design and never gates content. Timings are CSS variables: `--motion-fast` 200ms, `--motion-standard` 350ms, `--motion-content` 600ms, `--motion-image` 850ms, and `--motion-stagger` 90ms. Easing is `cubic-bezier(.22, 1, .36, 1)`.

The homepage hero text and interior introductions enter with a small vertical shift and gentle opacity change; the hero photograph loads immediately. A single IntersectionObserver per page applies one-shot arrivals to major headings and selected editorial photographs on Home, About, Services, Projects and Products. The company structure, technical blocks, project photographs, and product items remain static. The contact introduction uses the shared interior treatment. Buttons, appropriate text links, arrows and the opening mobile menu have restrained transitions; the existing Escape and focus logic is unchanged.

Content starts visible in prerendered HTML and without JavaScript. Observer construction failure leaves content visible; revealed targets are unobserved and the observer disconnects on cleanup. Motion is conditioned on `prefers-reduced-motion: no-preference`; the existing reduced-motion rules suppress transitions and smooth scrolling. No animation library, continuous loop, scroll hijacking or extra layout space is introduced. The menu close remains immediate to preserve its existing keyboard and visibility behaviour.

The engineering illustration remains provisional pending qualified technical plausibility review. Manual contrast review over photography, actual 200% browser zoom and VoiceOver interpretation of the organisation chart remain outstanding from Phase 6.

## Phase 9 verification

Reduced-motion was emulated in the 42 local Chromium page/viewport checks; no horizontal overflow was detected. Previous computed-style checks confirmed automatic scrolling under reduced motion. Human inspection of motion and real-device behavior remains pending.
