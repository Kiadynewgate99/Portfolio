import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';

export function Marquee() {
  const items = [...profile.marquee, ...profile.marquee];
  const track = h('div', {}, items.flatMap((t) => [t, h('b', {}, '/')]));
  return h('div', { class: 'marq', 'aria-hidden': 'true' }, track);
}
