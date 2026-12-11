export const profile = {
  name: 'RAKOTOMALALA Kiady Navalona Franky',
  handle: 'chotso',
  university: 'Esmia Innovation',
  email: 'kiadyfranky145@gmail.com',
  phone: '+261 38 22 043 03',
  github: 'https://github.com/Kiadynewgate99',
  githubLabel: 'github.com/Kiadynewgate99',
  availability: 'Open to internships',
  // PDFs générés depuis LaTeX (assets/docs/cv_en.tex · cv_fr.tex, voir assets/docs/build-cv.sh) —
  // affichés dans la section CV et téléchargeables en EN/FR. cv.pdf à la racine assets/ = copie EN.
  cv: { en: './assets/cv-en.pdf', fr: './assets/cv-fr.pdf' },
  cvPreview: { en: './assets/img/cv-en.png', fr: './assets/img/cv-fr.png' }, // PNG des PDF, affichés sur la page
  cvDownload: { en: 'Kiady-Franky-Rakotomalala-CV-EN.pdf', fr: 'Kiady-Franky-Rakotomalala-CV-FR.pdf' },
  avatar: './assets/img/image1.png',
  avatarAlt: 'Black and white portrait of chotso in a dark suit, hands open',
  nav: [['Home', '#top'], ['About', '#about'], ['CV', '#cv'], ['Stack', '#stack'], ['Projects', '#projects'], ['GitHub', '#github'], ['Contact', '#contact']],
  captionLeft: ['Understanding systems', 'before building them.'],
  captionRight: ['L2 Computer Science — Esmia Innovation', 'Antananarivo, Madagascar'],
  marquee: ['C', 'Python', 'JavaScript', 'Java', 'Algorithms', 'Linux', 'Cryptography', 'AI'],
  about: [
    'I’m a second-year Computer Science student (SIO track) at Esmia Innovation, driven by curiosity and a genuine interest in understanding how technology works.',
    'My interests span software engineering, algorithms, systems programming, artificial intelligence, and cybersecurity. I enjoy exploring different programming paradigms, understanding what’s happening beneath the abstraction, and experimenting with technologies across multiple areas of computer science.',
    'I’m currently building my foundations, expanding my technical knowledge, and developing projects that challenge me to think critically and solve problems.',
    'I believe in learning by building, questioning, and understanding rather than simply following trends.'
  ],
  education: [
    { period: '2025 – 2027 · in progress', name: 'L2 Computer Science — SIO track, Esmia Innovation', points: 'Advanced algorithms and data structures, OOP (Java), Python, JavaScript, React, Node.js, SQL, linear algebra, Linux, HCI, dynamic web.' },
    { period: 'Year 1', name: 'Licence Informatique', points: 'Semester averages 14.23/20 (S1) · 16.82/20 (S2) — among the top 4–5 of the class (estimate).' }
  ],
  languages: 'Malagasy (native) · French (advanced) · English (good reading, speaking improving)',
  interests: 'algorithms, AI, cybersecurity, chess, strategic thinking, photography, beatmaking, military technologies and history',
  terminal: { role: 'CS student', focus: ['algorithms', 'systems', 'AI', 'security'] },
  quote: ['Curiosity drives exploration.', 'Understanding drives engineering.'],
  contactTitle: 'Let’s build something meaningful.'
};
