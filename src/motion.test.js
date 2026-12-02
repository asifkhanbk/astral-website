import { describe, expect, it, vi } from 'vitest';
import { observeReveals } from './motion';

describe('scroll reveals', () => {
  it('reveals each target once and disconnects on cleanup', () => {
    const target = document.createElement('h2');
    document.body.append(target);
    let notify;
    const observer = { observe: vi.fn(), unobserve: vi.fn(), disconnect: vi.fn() };
    const cleanup = observeReveals([target], callback => { notify = callback; return observer; });
    expect(observer.observe).toHaveBeenCalledWith(target);
    notify([{ target, isIntersecting: true }]);
    expect(target.classList.contains('motion-revealed')).toBe(true);
    expect(observer.unobserve).toHaveBeenCalledWith(target);
    cleanup();
    expect(observer.disconnect).toHaveBeenCalled();
    target.remove();
  });
  it('leaves content visible if an observer cannot be created', () => {
    const target = document.createElement('h2');
    expect(() => observeReveals([target], () => { throw Error('unavailable'); })).not.toThrow();
    expect(target.classList.contains('motion-revealed')).toBe(false);
  });
});
