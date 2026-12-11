const GH = 'https://github.com/Kiadynewgate99/';

// url: null = dépôt privé · stack: clés de js/data/icons.js
// case: étude de cas affichée au dépliage de chaque projet.
export const projects = [
  {
    title: 'IDent',
    desc: 'Desktop identity and access-control app: real-time facial recognition, image search, enriched profiles, access groups and a detection audit trail, with an admin-only workflow.',
    url: GH + 'iDent',
    stack: ['python', 'opencv', 'mysql'],
    case: {
      problem: 'Verifying an identity by eye is slow and unreliable. Operators needed a way to compare a face — live from a camera or from an imported image — against a database of authorized people, and to keep a trace of every detection.',
      approach: 'Split the product into two roles from the start: operators launch identifications and search images, while only administrators can enroll and manage profiles, groups and permissions. Matching returns a ranked top-five with confidence and quality indicators, leaving the final decision to a human. The project was built as a submission to the Neural Spring Hackathon.',
      engineering: 'Detection and recognition are separate concerns: OpenCV Haar/LBP cascades detect faces in the feed or image, and matches are resolved against identities stored in MySQL. Every detection is logged — timestamp, camera source, confidence score, snapshot — so the audit trail is built into the data model, not bolted on. Configuration (camera index, output folders) lives in a config file.',
      implementation: 'A Python desktop application: live camera identification with stable top-five matching, image search over PNG/JPG/BMP/WEBP/TIF imports, enriched profiles with documents and history, access groups, and an administrator-only dashboard for settings and alerts.',
      limitations: 'Haar/LBP detection degrades with poor lighting and off-axis faces. The deployment is local (single camera, local MySQL) and biometric data demands production hardening the prototype does not yet have: liveness detection, encryption at rest, consent and retention policies, and systematic human review of uncertain matches.'
    }
  },
  {
    title: 'Aro',
    desc: 'Mobile app to order customizable snack boxes. Box rules are set from the backend, with client and admin spaces, order receipts, and Airtel Money, Mvola, Orange Money or cash payments.',
    url: GH + 'Aro',
    stack: ['dart', 'flutter', 'php', 'mysql'],
    case: {
      problem: 'A snack-box shop needs flexible offers — the number of choices per category changes from one box to another — and local payment methods (Airtel Money, Mvola, Orange Money, cash). Hardcoding products and rules in the mobile app would force a new release for every menu change.',
      approach: 'Make the backend the source of truth: administrators define boxes, categories and products in a back office, and the rules are pushed to the app through the API. Orders are then validated by an admin before preparation, with a receipt generated for each order.',
      engineering: 'Flutter client for mobile/tablet, REST API in PHP (PDO) over MySQL. The box-building flow consumes the server-side rules instead of embedded constants, quantities are chosen per product, and payment method is a validated choice on the order rather than a hard-coded list.',
      implementation: 'Client and admin authentication, a complete admin space (products, categories, boxes, orders, statistics), customizable quantities, order receipts with admin validation, and a responsive interface with glass navigation on the client side.',
      limitations: 'Payments are declared and validated manually — there is no automated gateway callback or reconciliation yet. The app has no offline mode, and the API still needs rate limiting and an automated test suite before a public launch.'
    }
  },
  {
    title: 'Smart Traffic Optimizer',
    desc: 'Intelligent traffic-light optimization using algorithms and graph theory.',
    url: null,
    stack: ['python', 'graph'],
    case: {
      problem: 'Fixed-time traffic lights waste green time on empty approaches while saturated ones queue. Signal plans that ignore actual demand create congestion even when the junction is far from capacity.',
      approach: 'Model the junction as a graph of approaches with measured demand, then search for signal timings that minimize total waiting instead of applying a fixed cycle to every situation.',
      engineering: 'Greedy and graph-based allocation of green splits across conflicting flows, evaluated in simulation against a fixed-time baseline so improvements are measured rather than asserted.',
      implementation: 'A Python prototype that takes junction demand as input, computes an optimized timing plan, and compares average waiting time against the baseline plan.',
      limitations: 'Simulation only: no live sensor feeds, no pedestrian phases or safety constraints, and demand is assumed known. Real deployment would need detector data, fallback modes, and validation with traffic authorities.'
    }
  },
  {
    title: 'Sleipnir Urban Transport',
    desc: 'Desktop analytics for Antananarivo’s taxi-be network: schedule and delay analysis, anomaly detection and a KPI dashboard over a 31-stop graph.',
    url: GH + 'YUI',
    stack: ['python', 'mysql', 'graph'],
    case: {
      problem: 'How do you analyze and optimize an urban transport network like Antananarivo’s taxi-be system? Schedules, delays and saturation are scattered across sources, so problems stay invisible until they become complaints.',
      approach: 'Model the network as a graph — 31 stops, 39 segments — explore it with BFS, DFS and Dijkstra shortest paths, then analyze operations with Pandas/Matplotlib and compare four predictive models with Scikit-learn.',
      engineering: 'Desktop application in Python (PyQt6) with MySQL and an MVC architecture. Anomaly detection is explainable — the app says why a delay is flagged — and disruption simulation is non-destructive: scenarios are tested without altering the real schedule data. 68 automated tests (Pytest) cover the logic.',
      implementation: 'Built in three progressive versions: schedule and delay analysis, an explainable anomaly-detection module, a KPI dashboard, and a disruption simulator to rehearse network perturbations before applying them.',
      limitations: 'Assumed limit: the predictive results rest on synthetic data — they demonstrate the method, not field performance. Validation on real operator data is the next step.'
    }
  },
  {
    title: 'Dijkstra',
    desc: 'Shortest routes between 30 key locations in Antananarivo, computed with the Moore-Dijkstra algorithm.',
    url: GH + 'Dijkstra',
    stack: ['c', 'graph'],
    case: {
      problem: 'Getting across Antananarivo means choosing among many possible routes. The question — what is the shortest way from A to B? — is a classic graph problem that deserves an optimal answer rather than habit.',
      approach: 'Model the road network as an undirected weighted graph: 30 key locations as nodes, connecting roads as edges weighted by distance in kilometres. Dijkstra\'s algorithm (Moore\'s variant) then yields the optimal route.',
      engineering: 'Implemented in C for clarity of the algorithm itself. Predecessors are tracked to reconstruct the full path — not just the distance — and traversal stops early as soon as the destination is extracted from the unvisited set.',
      implementation: 'A command-line program: a pre-loaded graph of 30 Antananarivo locations (Analakely, Anosy, Ivato airport, …), source/destination selection, and a step-by-step itinerary with the total estimated distance.',
      limitations: 'Distances are static: traffic, roadworks and travel time are ignored, so "shortest" means shortest in kilometres, not fastest. Only 30 locations are mapped, and rerouting is manual.'
    }
  },
  {
    title: 'Orbit',
    desc: 'Centralized web app that simplifies student life and extracurricular activities: clubs, events and schedules.',
    url: GH + 'Orbit1',
    stack: ['html5', 'javascript', 'php', 'mysql'],
    case: {
      problem: 'Student association life is scattered across announcements, posters and group chats: students cannot discover clubs, managers juggle registrations by hand, and nobody sees schedule conflicts coming.',
      approach: 'Centralize it in one multi-role platform — Student, Manager, Admin — with a back office: discover associations, register for events, manage schedules, and track engagement points, all from the same data.',
      engineering: 'Full-stack separation: multipage front-end (HTML5, CSS3, vanilla JavaScript, custom design system) and a PHP/PDO JSON API on Apache with MySQL/MariaDB (10 main tables, CSV import/export). Recommendations use cosine similarity, schedule conflicts are detected automatically, and security relies on bcrypt passwords, opaque tokens, HttpOnly cookies, role permissions and an audit log.',
      implementation: 'A functional local prototype (XAMPP): club/event discovery, registration, personal schedules with conflict detection, engagement points, and manager/admin spaces.',
      limitations: 'Some interfaces still use static data, and tests, configuration and deployment remain to be done — it is a local prototype, not yet a hosted service.'
    }
  },
  {
    title: 'TaskFlow',
    desc: 'Task management app built for a Human-Computer Interaction course (L2 Computer Science).',
    url: null,
    stack: ['react', 'vite'],
    case: {
      problem: 'Most task tools overwhelm students with features. For an HCI course, the question was narrower: what does an interface need to feel obvious for the everyday job of planning and following tasks?',
      approach: 'Design around Human-Computer Interaction principles — visible state, immediate feedback, few concepts to learn — and iterate on the interface itself rather than on features.',
      engineering: 'React components with local state for task lists, built with Vite. The component split (list, item, controls) mirrors the interaction model so each piece can be tested and adjusted independently.',
      implementation: 'A task management interface for creating and organizing tasks, built as coursework for the L2 HCI class.',
      limitations: 'Course scope: no backend, so data lives only in the session. Usability was assessed at classroom scale; larger-scale user testing, persistence/sync and accessibility refinements are still open.'
    }
  }
];
