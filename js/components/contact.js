import { h } from '../utils/dom.js';
import { profile } from '../data/profile.js';
import { t } from '../modules/lang.js';
import { outlineTitle } from './section.js';

function Field(label, control) {
  return h('div', { class: 'field' },
    h('label', { class: 'mono', for: control.id }, label),
    control);
}

// Contact fidèle au modèle (grand titre centré, e-mail géant) avec, en bas,
// le formulaire classique des vrais portfolios : nom, e-mail, sujet, message.
// Site statique (GitHub Pages) : l’envoi ouvre le client mail du visiteur
// avec le message pré-rempli, rien n’est stocké ni envoyé à un tiers.
export function Contact() {
  const s = t().contact;
  const name = h('input', { id: 'cf-name', name: 'name', type: 'text', autocomplete: 'name', required: true, placeholder: s.nameLabel });
  const email = h('input', { id: 'cf-email', name: 'email', type: 'email', autocomplete: 'email', required: true, placeholder: 'name@example.com' });
  const subject = h('select', { id: 'cf-subject', name: 'subject' },
    s.subjects.map((label) => h('option', { value: label }, label)));
  const message = h('textarea', { id: 'cf-message', name: 'message', rows: '5', required: true, placeholder: s.messagePh });
  const status = h('p', { class: 'form-status', role: 'status', 'aria-live': 'polite' });

  const form = h('form', {
    class: 'contact-form', method: 'get', action: 'mailto:' + profile.email,
    onsubmit: (e) => {
      e.preventDefault();
      const subjectLine = `[Portfolio] ${subject.value} : ${name.value.trim()}`;
      const body = `${s.messageLabel} :\n${message.value.trim()}\n\n${name.value.trim()} (${email.value.trim()})`;
      window.location.href = 'mailto:' + profile.email
        + '?subject=' + encodeURIComponent(subjectLine)
        + '&body=' + encodeURIComponent(body);
      status.textContent = s.sent;
    }
  },
    Field(s.nameLabel, name),
    Field(s.emailLabel, email),
    Field(s.subjectLabel, subject),
    Field(s.messageLabel, message),
    h('button', { class: 'form-send mono', type: 'submit' }, s.send),
    h('p', { class: 'form-note' }, s.note),
    status);

  return h('section', { id: 'contact', class: 'section contact' },
    h('p', { class: 'eyebrow' }, '06 / ' + s.eyebrow),
    h('div', { class: 'contact-center' },
      h('small', {}, s.direct),
      h('h2', { class: 'h-display contact-title rv' }, outlineTitle(s.title)),
      h('a', { class: 'email', href: 'mailto:' + profile.email }, profile.email + ' ↗')),
    form,
    h('div', { class: 'contact-foot' },
      h('span', {}, s.intro),
      h('span', {}, 'Antananarivo : Madagascar'),
      h('span', {},
        h('a', { href: profile.github, target: '_blank', rel: 'noopener' }, s.github + ' ↗'),
        ' : ',
        h('a', { href: 'tel:' + profile.phone.replace(/\s/g, '') }, s.phone + ' : ' + profile.phone))));
}

export function Footer() {
  const s = t();
  return h('footer', { class: 'mono' },
    h('span', {}, '© ' + new Date().getFullYear() + ' ' + profile.name),
    h('span', {}, s.footer.tagline),
    h('a', { href: '#top' }, s.footer.backTop));
}
