// Niveaux : 'beginner' | 'learning' | 'exploring' — modifie-les librement.
const B = 'beginner', L = 'learning', E = 'exploring';

export const levels = [
  { id: 'beginner', label: 'Beginner', hint: 'First knowledge and first experiments' },
  { id: 'learning', label: 'Learning', hint: 'Active study and real projects' },
  { id: 'exploring', label: 'Exploring', hint: 'An area I want to discover' }
];

export const stackGroups = [
  ['Programming Languages', [['C', L], ['C++', E], ['C#', E], ['Java', B], ['JavaScript', L], ['TypeScript', E], ['Python', L], ['PHP', E], ['Go', E], ['Rust', E]]],
  ['Frontend', [['HTML5', L], ['CSS3', L], ['React', L], ['Vue.js', E], ['Angular', E], ['Svelte', E]]],
  ['Backend', [['Node.js', E], ['Express.js', E], ['Java EE / Jakarta EE', E], ['Spring Boot', E], ['ASP.NET Core', E], ['Django', E], ['FastAPI', E], ['Laravel', E]]],
  ['Databases', [['SQL', B], ['PostgreSQL', E], ['MySQL', E], ['SQLite', E], ['MongoDB', E], ['Redis', E]]],
  ['Computer Science', [['Data Structures', L], ['Algorithms', L], ['OOP', B], ['Graph Theory', L], ['Discrete Mathematics', B]]],
  ['Systems', [['Linux', L], ['Bash', L], ['Operating Systems', B], ['Computer Architecture', E], ['Networking', E]]],
  ['DevOps & Tools', [['Git', L], ['GitHub', L], ['Docker', E], ['CI/CD', E], ['Cloud Computing', E]]],
  ['AI & Data', [['Machine Learning', E], ['Deep Learning', E], ['Data Science', E], ['Computer Vision', E], ['NLP', E]]],
  ['Security', [['Cybersecurity', E], ['Cryptography', L], ['Network Security', E], ['Post-Quantum Cryptography', E]]],
  ['Other Interests', [['Embedded Systems', E], ['Blockchain', E], ['Game Development', E], ['Distributed Systems', E]]]
];
