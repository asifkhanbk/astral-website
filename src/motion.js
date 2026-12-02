export function observeReveals(targets, createObserver) {
  let observer;
  try {
    observer = createObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('motion-revealed');
        observer.unobserve(entry.target);
      }
    });
    targets.forEach(target => observer.observe(target));
  } catch {
    observer?.disconnect();
    return () => {};
  }
  return () => observer.disconnect();
}
