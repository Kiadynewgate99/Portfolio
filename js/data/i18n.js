// Textes localisés EN/FR de toute l'interface.
// Les données structurelles (liens, fichiers, stack canonique) restent dans
// profile.js / stack.js / projects.js ; ici, uniquement ce qui se lit.

export function fmt(template, vars = {}) {
  return Object.entries(vars).reduce((acc, [k, v]) => acc.replaceAll('{' + k + '}', v), template);
}

export const ui = {
  en: {
    metaTitle: 'chotso: Computer Science Portfolio',
    metaDescription: 'Portfolio of chotso, a Computer Science student in Antananarivo, Madagascar. Projects in Python, C and JavaScript: algorithms, systems, AI and security. Open to internships.',
    skip: 'Skip to content',
    navItems: [['Home', '#top'], ['About', '#about'], ['CV', '#cv'], ['Stack', '#stack'], ['Projects', '#projects'], ['GitHub', '#github'], ['Contact', '#contact']],
    menuOpen: 'Open menu', menuClose: 'Close menu',
    themeToLight: 'Switch to light theme', themeToDark: 'Switch to dark theme',
    langSwitch: 'Switch language to French',
    availability: 'Open to internships',
    heroMetaLeft: 'Computer science / Antananarivo, MG',
    heroMetaRight: 'Portfolio / 2026',
    heroNote: ['Curious by default.', 'Serious about the details.'],
    scrollHint: 'Scroll to explore',
    themeLight: 'Light', themeDark: 'Dark',
    captionsLeft: ['Understanding systems', 'before building them.'],
    captionsRight: ['L2 Computer Science: Esmia Innovation', 'Antananarivo, Madagascar'],
    marquee: ['C', 'Python', 'JavaScript', 'Java', 'Algorithms', 'Linux', 'Cryptography', 'AI'],
    avatarAlt: 'Portrait of Kiady Franky in a white double-breasted suit, wearing glasses',
    emailAria: 'Email',
    about: {
      title: 'About me',
      eyebrow: 'About the operator',
      stats: [['L2', 'Computer science'], ['07', 'Selected builds'], ['MG', 'Antananarivo']],
      paragraphs: [
        'I’m a second-year Computer Science student (SIO track) at Esmia Innovation, driven by curiosity and a genuine interest in understanding how technology works.',
        'My interests span software engineering, algorithms, systems programming, artificial intelligence, and cybersecurity. I enjoy exploring different programming paradigms, understanding what’s happening beneath the abstraction, and experimenting with technologies across multiple areas of computer science.',
        'I’m currently building my foundations, expanding my technical knowledge, and developing projects that challenge me to think critically and solve problems.',
        'I believe in learning by building, questioning, and understanding rather than simply following trends.'
      ],
      cvLink: 'View my CV: EN / FR ↓',
      eduHeading: 'Academic path',
      education: [
        { period: '2025 – 2027: in progress', name: 'L2 Computer Science: SIO track, Esmia Innovation', points: 'Advanced algorithms and data structures, OOP (Java), Python, JavaScript, React, Node.js, SQL, linear algebra, Linux, HCI, dynamic web.' },
        { period: 'Year 1', name: 'Licence Informatique', points: 'Semester averages 14.23/20 (S1): 16.82/20 (S2): among the top 4–5 of the class (estimate).' }
      ],
      eduNote: 'Experience so far: the iDent project submitted to the Neural Spring Hackathon (result to be confirmed), and peer support: helping classmates through their Year 1 coursework. No professional experience yet: I prefer to say it clearly and let the work speak.',
      languagesLabel: 'Languages', languages: 'Malagasy (native): French (advanced): English (good reading, speaking improving)',
      interestsLabel: 'Interests', interests: 'algorithms, AI, cybersecurity, chess, strategic thinking, photography, beatmaking, military technologies and history',
      terminalRole: 'CS student', terminalFocus: ['algorithms', 'systems', 'AI', 'security']
    },
    cv: {
      title: 'Curriculum Vitae',
      eyebrow: 'The long version',
      headingLines: ['WANT THE', 'FULL PICTURE!'],
      download: 'Download CV ↓',
      openPdf: 'Open PDF ↗',
      text: 'Education, projects, interests and the details between the lines.',
      groupAria: 'CV language',
      buttons: ['English', 'Français'],
      showAria: ['Show CV in English', 'Show CV in French'],
      downloads: ['Download CV: English ↓', 'Télécharger le CV: Français ↓'],
      openAria: 'Open the CV (PDF) full size',
      note: 'The CV is shown as a preview and downloadable as PDF in English or French. Click the preview to open the full-size PDF.'
    },
    stack: {
      title: 'Stack & Interests',
      all: 'All',
      groups: ['Programming Languages', 'Frontend', 'Backend', 'Databases', 'Computer Science', 'Systems', 'DevOps & Tools', 'AI & Data', 'Security', 'Other Interests'],
      levels: {
        beginner: { label: 'Beginner', hint: 'First knowledge and first experiments' },
        learning: { label: 'Learning', hint: 'Active study and real projects' },
        exploring: { label: 'Exploring', hint: 'An area I want to discover' }
      },
      names: {}
    },
    projects: {
      title: 'Selected projects',
      eyebrow: 'The hypeboard',
      kinds: ['Vision', 'Product', 'Algorithm', 'Network', 'Algorithm', 'Community', 'Product'],
      boardIntro: 'Seven builds across vision, data, algorithms and everyday tools. Open a tile to read the case study.',
      close: 'Close case study',
      foot: 'More builds, more reps.',
      read: 'Read case study', hide: 'Hide case study',
      repository: 'Repository ↗', private: 'Private',
      steps: ['The Problem', 'The Approach', 'Engineering', 'Implementation', 'Limitations'],
      stackAria: '{title} technology stack',
      texts: null // null = textes canoniques anglais de data/projects.js
    },
    github: {
      title: 'GitHub Activity',
      loading: 'Loading GitHub activity…',
      recent: 'Recent public activity',
      error: 'GitHub activity could not be loaded right now. ',
      profileLink: 'See the profile ↗',
      publicRepos: '{n} public repositories',
      follower: 'follower', followers: 'followers',
      following: 'following',
      contributions: '{total} contributions in the last year',
      less: 'Less ', more: ' More',
      wallLabel: '{total} contributions on GitHub from {from} to {to}'
    },
    philosophy: { quote: ['Curiosity drives exploration.', 'Understanding drives engineering.'], note: 'Build a foundation. Then make it impossible to ignore.' },
    contact: {
      title: 'Let’s build something meaningful.', eyebrow: 'Let’s work', email: 'Email', github: 'GitHub', phone: 'Phone',
      intro: 'Internship, collaboration or a question about a project: write me a line using the form, or email me directly.',
      nameLabel: 'Your name', emailLabel: 'Your email', subjectLabel: 'Subject',
      subjects: ['Internship', 'Collaboration', 'Question about a project', 'Other'],
      messageLabel: 'Message', messagePh: 'Tell me about your internship, collaboration or question…',
      send: 'Send the message ↑',
      note: 'Submitting opens your email app with the message pre-filled: nothing is stored on this site.',
      sent: 'Your email app should open with the message ready to send. If nothing happens, use the email address opposite.',
      direct: 'Or write directly:'
    },
    footer: { backTop: 'Back to top ↑', tagline: 'Unapologetically curious' }
  },

  fr: {
    metaTitle: 'chotso: Portfolio en informatique',
    metaDescription: 'Portfolio de chotso, étudiant en informatique à Antananarivo, Madagascar. Projets en Python, C et JavaScript: algorithmes, systèmes, IA et sécurité. Ouvert aux stages.',
    skip: 'Aller au contenu',
    navItems: [['Accueil', '#top'], ['À propos', '#about'], ['CV', '#cv'], ['Stack', '#stack'], ['Projets', '#projects'], ['GitHub', '#github'], ['Contact', '#contact']],
    menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu',
    themeToLight: 'Passer au thème clair', themeToDark: 'Passer au thème sombre',
    langSwitch: 'Passer la langue à l’anglais',
    availability: 'Ouvert aux stages',
    heroMetaLeft: 'Informatique / Antananarivo, MG',
    heroMetaRight: 'Portfolio / 2026',
    heroNote: ['Curieux par nature.', 'Sérieux dans les détails.'],
    scrollHint: 'Défiler pour explorer',
    themeLight: 'Clair', themeDark: 'Sombre',
    captionsLeft: ['Comprendre les systèmes', 'avant de les construire.'],
    captionsRight: ['L2 Informatique: Esmia Innovation', 'Antananarivo, Madagascar'],
    marquee: ['C', 'Python', 'JavaScript', 'Java', 'Algorithmes', 'Linux', 'Cryptographie', 'IA'],
    avatarAlt: 'Portrait de Kiady Franky en costume blanc croisé, avec des lunettes',
    emailAria: 'E-mail',
    about: {
      title: 'À propos',
      eyebrow: 'À propos : le profil',
      stats: [['L2', 'Informatique'], ['07', 'Projets sélectionnés'], ['MG', 'Antananarivo']],
      paragraphs: [
        'Je suis un étudiant de deuxième année en informatique (parcours SIO) à Esmia Innovation, porté par la curiosité et un intérêt sincère pour le fonctionnement des technologies.',
        'Mes intérêts couvrent le génie logiciel, les algorithmes, la programmation systèmes, l’intelligence artificielle et la cybersécurité. J’aime explorer différents paradigmes de programmation, comprendre ce qui se passe sous l’abstraction et expérimenter des technologies dans de nombreux domaines de l’informatique.',
        'Je construis actuellement mes fondations, j’élargis mes connaissances techniques et je développe des projets qui me poussent à réfléchir de manière critique et à résoudre des problèmes.',
        'Je crois en l’apprentissage par la construction, le questionnement et la compréhension, plutôt que par le simple suivi des tendances.'
      ],
      cvLink: 'Voir mon CV: EN / FR ↓',
      eduHeading: 'Parcours académique',
      education: [
        { period: '2025 – 2027: en cours', name: 'L2 Informatique: parcours SIO, Esmia Innovation', points: 'Algorithmes avancés et structures de données, POO (Java), Python, JavaScript, React, Node.js, SQL, algèbre linéaire, Linux, IHM, web dynamique.' },
        { period: 'Année 1', name: 'Licence Informatique', points: 'Moyennes semestrielles de 14,23/20 (S1): 16,82/20 (S2): parmi les 4–5 premiers de la classe (estimation).' }
      ],
      eduNote: 'Expérience à ce jour : le projet iDent soumis au Neural Spring Hackathon (résultat à confirmer), et le soutien entre pairs: aide aux camarades sur le programme de première année. Pas encore d’expérience professionnelle : je préfère le dire clairement et laisser le travail parler.',
      languagesLabel: 'Langues', languages: 'malgache (natif): français (avancé): anglais (bon niveau écrit, oral en progrès)',
      interestsLabel: 'Centres d’intérêt', interests: 'algorithmes, IA, cybersécurité, échecs, pensée stratégique, photographie, beatmaking, technologies et histoire militaires',
      terminalRole: 'Étudiant en informatique', terminalFocus: ['algorithmes', 'systèmes', 'IA', 'sécurité']
    },
    cv: {
      title: 'Curriculum Vitae',
      eyebrow: 'La version longue',
      headingLines: ['ENVIE DE', 'TOUT SAVOIR'],
      download: 'Télécharger le CV ↓',
      openPdf: 'Ouvrir le PDF ↗',
      text: 'Parcours, projets, centres d’intérêt et les détails entre les lignes.',
      groupAria: 'Langue du CV',
      buttons: ['Anglais', 'Français'],
      showAria: ['Afficher le CV en anglais', 'Afficher le CV en français'],
      downloads: ['Télécharger le CV: anglais ↓', 'Télécharger le CV: français ↓'],
      openAria: 'Ouvrir le CV (PDF) en pleine taille',
      note: 'Le CV est affiché en aperçu et téléchargeable en PDF en anglais ou en français. Cliquez sur l’aperçu pour ouvrir le PDF en pleine taille.'
    },
    stack: {
      title: 'Stack & centres d’intérêt',
      all: 'Tous',
      groups: ['Langages de programmation', 'Front-end', 'Back-end', 'Bases de données', 'Informatique', 'Systèmes', 'DevOps & outils', 'IA & données', 'Sécurité', 'Autres centres d’intérêt'],
      levels: {
        beginner: { label: 'Débutant', hint: 'Premières connaissances et premiers essais' },
        learning: { label: 'En apprentissage', hint: 'Étude active et projets réels' },
        exploring: { label: 'En exploration', hint: 'Un domaine que je veux découvrir' }
      },
      // Nom affiché -> nom canonique (clé d'icône inchangée dans stack.js).
      names: {
        'Data Structures': 'Structures de données', 'Algorithms': 'Algorithmes', 'OOP': 'POO',
        'Graph Theory': 'Théorie des graphes', 'Discrete Mathematics': 'Mathématiques discrètes',
        'Operating Systems': 'Systèmes d’exploitation', 'Computer Architecture': 'Architecture des ordinateurs',
        'Networking': 'Réseaux', 'Cloud Computing': 'Cloud',
        'Machine Learning': 'Apprentissage automatique', 'Deep Learning': 'Apprentissage profond',
        'Data Science': 'Science des données', 'Computer Vision': 'Vision par ordinateur',
        'Cybersecurity': 'Cybersécurité', 'Network Security': 'Sécurité réseau',
        'Post-Quantum Cryptography': 'Cryptographie post-quantique',
        'Embedded Systems': 'Systèmes embarqués', 'Blockchain': 'Chaîne de blocs',
        'Game Development': 'Développement de jeux', 'Distributed Systems': 'Systèmes distribués'
      }
    },
    projects: {
      title: 'Projets sélectionnés',
      eyebrow: 'Le plateau',
      kinds: ['Vision', 'Produit', 'Algorithme', 'Réseau', 'Algorithme', 'Communauté', 'Produit'],
      boardIntro: 'Sept réalisations en vision, données, algorithmes et outils du quotidien. Ouvrez une tuile pour lire l’étude de cas.',
      close: 'Fermer l’étude de cas',
      foot: 'Plus de projets, plus d’entraînement.',
      read: 'Lire l’étude de cas', hide: 'Masquer l’étude de cas',
      repository: 'Dépôt ↗', private: 'Privé',
      steps: ['Le problème', 'L’approche', 'Ingénierie', 'Implémentation', 'Limites'],
      stackAria: '{title} : stack technologique',
      texts: [
        {
          desc: 'Application bureau d’identité et de contrôle d’accès : reconnaissance faciale en temps réel, recherche d’images, profils enrichis, groupes d’accès et journal d’audit des détections, avec flux réservé aux administrateurs.',
          case: {
            problem: 'Vérifier une identité à l’œil nu est lent et peu fiable. Les opérateurs devaient pouvoir comparer un visage: capté en direct par une caméra ou importé depuis une image: à une base de personnes autorisées, en gardant une trace de chaque détection.',
            approach: 'Séparer le produit en deux rôles dès le départ : les opérateurs lancent les identifications et recherchent des images, tandis que seuls les administrateurs peuvent inscrire et gérer profils, groupes et permissions. L’appariement renvoie un top cinq classé avec indicateurs de confiance et de qualité, la décision finale restant humaine. Le projet a été construit comme soumission au Neural Spring Hackathon.',
            engineering: 'Détection et reconnaissance sont des préoccupations distinctes : des cascades OpenCV Haar/LBP détectent les visages dans le flux ou l’image, et les correspondances sont résolues dans MySQL. Chaque détection est journalisée: horodatage, source caméra, score de confiance, instantané: de sorte que la piste d’audit fait partie du modèle de données, et non d’un ajout ultérieur. La configuration (index de caméra, dossiers de sortie) vit dans un fichier de configuration.',
            implementation: 'Application bureau Python : identification par caméra en direct avec appariement stable dans le top cinq, recherche d’images sur imports PNG/JPG/BMP/WEBP/TIF, profils enrichis avec documents et historique, groupes d’accès, et tableau de bord réservé aux administrateurs pour les réglages et alertes.',
            limitations: 'La détection Haar/LBP se dégrade avec un mauvais éclairage et des visages de trois-quart. Le déploiement est local (caméra unique, MySQL local) et les données biométriques exigent un durcissement de production que le prototype n’a pas encore : détection du vivant, chiffrement au repos, politiques de consentement et de conservation, et revue humaine systématique des correspondances incertaines.'
          }
        },
        {
          desc: 'Application mobile de commande de coffrets repas personnalisables. Les règles des coffrets sont définies côté backend, avec espaces client et admin, reçus de commande et paiements Airtel Money, Mvola, Orange Money ou espèces.',
          case: {
            problem: 'Une boutique de coffrets a besoin d’offres flexibles: le nombre de choix par catégorie change selon le coffret: et de moyens de paiement locaux (Airtel Money, Mvola, Orange Money, espèces). Coder en dur produits et règles dans l’application mobile forcerait une nouvelle version à chaque changement de menu.',
            approach: 'Faire du backend la source de vérité : les administrateurs définissent coffrets, catégories et produits dans un back-office, et les règles sont poussées vers l’app via l’API. Les commandes sont ensuite validées par un admin avant préparation, avec un reçu généré pour chaque commande.',
            engineering: 'Client Flutter pour mobile/tablette, API REST en PHP (PDO) sur MySQL. Le parcours de composition du coffret consomme les règles définies côté serveur plutôt que des constantes intégrées, les quantités sont choisies par produit, et le moyen de paiement est un choix validé sur la commande plutôt qu’une liste codée en dur.',
            implementation: 'Authentification client et admin, espace admin complet (produits, catégories, coffrets, commandes, statistiques), quantités personnalisables, reçus de commande avec validation admin, et interface responsive avec navigation en verre côté client.',
            limitations: 'Les paiements sont déclarés et validés manuellement: pas encore de callback de passerelle automatisé ni de rapprochement. L’app n’a pas de mode hors-ligne, et l’API a encore besoin de limitation de débit et d’une suite de tests automatisés avant un lancement public.'
          }
        },
        {
          desc: 'Optimisation intelligente des feux de circulation par algorithmes et théorie des graphes.',
          case: {
            problem: 'Des feux à temps fixe gaspillent le vert sur des voies vides pendant que les axes saturés font la queue. Des plans de signalisation qui ignorent la demande réelle créent des embouteillages même loin de la capacité du carrefour.',
            approach: 'Modéliser le carrefour comme un graphe de voies avec demande mesurée, puis chercher des durées de signalisation qui minimisent l’attente totale au lieu d’appliquer un cycle fixe à chaque situation.',
            engineering: 'Allocation gloutonne et par graphe des temps de vert entre flux concurrents, évaluée en simulation contre une base à temps fixe afin de mesurer les améliorations plutôt que de les affirmer.',
            implementation: 'Prototype Python qui prend la demande du carrefour en entrée, calcule un plan de signalisation optimisé, et compare le temps d’attente moyen à celui du plan de référence.',
            limitations: 'Simulation uniquement : pas de capteurs en direct, pas de phases piétonnes ni de contraintes de sécurité, et demande supposée connue. Un déploiement réel exigerait des données de détecteurs, des modes de secours et une validation avec les autorités de circulation.'
          }
        },
        {
          desc: 'Analyse bureau du réseau taxi-be d’Antananarivo : horaires et retards, détection d’anomalies et tableau de bord KPI sur un graphe de 31 arrêts.',
          case: {
            problem: 'Comment analyser et optimiser un réseau de transport urbain comme le taxi-be d’Antananarivo ? Horaires, retards et saturation sont dispersés entre plusieurs sources, si bien que les problèmes restent invisibles jusqu’à devenir des plaintes.',
            approach: 'Modéliser le réseau comme un graphe: 31 arrêts, 39 segments: l’explorer par BFS, DFS et plus courts chemins de Dijkstra, puis analyser l’exploitation avec Pandas/Matplotlib et comparer quatre modèles prédictifs avec Scikit-learn.',
            engineering: 'Application bureau Python (PyQt6) avec MySQL et architecture MVC. La détection d’anomalies est explicable: l’app explique pourquoi un retard est signalé: et la simulation de perturbations est non destructive : les scénarios sont testés sans altérer les données réelles. 68 tests automatisés (Pytest) couvrent la logique.',
            implementation: 'Construite en trois versions progressives : analyse des horaires et retards, module de détection d’anomalies explicable, tableau de bord KPI, et simulateur de perturbations pour répéter les incidents réseau avant de les appliquer.',
            limitations: 'Limite assumée : les résultats prédictifs reposent sur des données synthétiques: ils démontrent la méthode, pas la performance terrain. La validation sur des données réelles d’opérateur est l’étape suivante.'
          }
        },
        {
          desc: 'Itinéraires les plus courts entre 30 lieux clés d’Antananarivo, calculés avec l’algorithme de Moore-Dijkstra.',
          case: {
            problem: 'Traverser Antananarivo, c’est choisir parmi de nombreux itinéraires. La question: quel est le chemin le plus court de A à B ?: est un problème de graphe classique qui mérite une réponse optimale plutôt qu’une habitude.',
            approach: 'Modéliser le réseau routier comme un graphe pondéré non orienté : 30 lieux clés comme nœuds, les routes comme arêtes pondérées par la distance en kilomètres. L’algorithme de Dijkstra (variante de Moore) donne alors l’itinéraire optimal.',
            engineering: 'Implémenté en C pour la clarté de l’algorithme lui-même. Les prédécesseurs sont suivis pour reconstruire le chemin complet: pas seulement la distance: et la traversée s’arrête dès que la destination est extraite de l’ensemble non visité.',
            implementation: 'Programme en ligne de commande : graphe préchargé de 30 lieux d’Antananarivo (Analakely, Anosy, aéroport d’Ivato…), sélection de l’origine et de la destination, et itinéraire étape par étape avec distance totale estimée.',
            limitations: 'Distances statiques : trafic, travaux et temps de trajet sont ignorés, donc « le plus court » signifie le plus court en kilomètres, pas le plus rapide. Seuls 30 lieux sont cartographiés, et le réacheminement est manuel.'
          }
        },
        {
          desc: 'Application web centralisée qui simplifie la vie étudiante et les activités extrascolaires : clubs, événements et emplois du temps.',
          case: {
            problem: 'La vie associative étudiante est dispersée entre annonces, affiches et groupes de discussion : les étudiants ne découvrent pas les clubs, les responsables jonglent avec les inscriptions à la main, et personne ne voit venir les conflits d’emplois du temps.',
            approach: 'Tout centraliser dans une plateforme multi-rôles: Étudiant, Responsable, Admin: avec un back-office : découvrir les associations, s’inscrire aux événements, gérer les emplois du temps et suivre les points d’engagement, depuis les mêmes données.',
            engineering: 'Séparation full-stack : front-end multipage (HTML5, CSS3, JavaScript vanilla, design system maison) et API JSON PHP/PDO sur Apache avec MySQL/MariaDB (10 tables principales, import/export CSV). Les recommandations utilisent la similarité cosinus, les conflits d’emplois du temps sont détectés automatiquement, et la sécurité repose sur mots de passe bcrypt, jetons opaques, cookies HttpOnly, permissions par rôle et journal d’audit.',
            implementation: 'Prototype local fonctionnel (XAMPP) : découverte clubs/événements, inscriptions, emplois du temps personnels avec détection de conflits, points d’engagement, et espaces responsable/admin.',
            limitations: 'Certaines interfaces utilisent encore des données statiques, et les tests, la configuration et le déploiement restent à faire: c’est un prototype local, pas encore un service hébergé.'
          }
        },
        {
          desc: 'Application de gestion de tâches conçue pour un cours d’interaction homme-machine (L2 Informatique).',
          case: {
            problem: 'La plupart des outils de tâches submergent les étudiants de fonctionnalités. Pour un cours d’IHM, la question était plus étroite : qu’est-ce qu’une interface doit avoir d’évident pour le travail quotidien de planification et de suivi des tâches ?',
            approach: 'Concevoir autour des principes d’interaction homme-machine: état visible, retour immédiat, peu de concepts à apprendre: et itérer sur l’interface elle-même plutôt que sur les fonctionnalités.',
            engineering: 'Composants React avec état local pour les listes de tâches, construits avec Vite. La division en composants (liste, élément, contrôles) reflète le modèle d’interaction afin que chaque pièce puisse être testée et ajustée indépendamment.',
            implementation: 'Interface de gestion de tâches pour créer et organiser des tâches, construite comme travail pratique pour la classe d’IHM de L2.',
            limitations: 'Périmètre de cours : pas de backend, les données ne vivent que dans la session. L’utilisabilité a été évaluée à l’échelle d’une classe ; tests utilisateurs à plus grande échelle, persistance/synchronisation et raffinements d’accessibilité restent ouverts.'
          }
        }
      ]
    },
    github: {
      title: 'Activité GitHub',
      loading: 'Chargement de l’activité GitHub…',
      recent: 'Activité publique récente',
      error: 'L’activité GitHub n’a pas pu être chargée pour le moment. ',
      profileLink: 'Voir le profil ↗',
      publicRepos: '{n} dépôts publics',
      follower: 'abonné', followers: 'abonnés',
      following: 'abonnements',
      contributions: '{total} contributions l’année dernière',
      less: 'Moins ', more: ' Plus',
      wallLabel: '{total} contributions sur GitHub du {from} au {to}'
    },
    philosophy: { quote: ['La curiosité pousse à explorer.', 'La compréhension pousse à créer.'], note: 'Construisez une base solide. Puis rendez-la impossible à ignorer.' },
    contact: {
      title: 'Construisons quelque chose qui a du sens.', eyebrow: 'Travaillons ensemble', email: 'E-mail', github: 'GitHub', phone: 'Téléphone',
      intro: 'Stage, collaboration ou question sur un projet: écrivez-moi via le formulaire, ou directement par e-mail.',
      nameLabel: 'Votre nom', emailLabel: 'Votre e-mail', subjectLabel: 'Sujet',
      subjects: ['Stage', 'Collaboration', 'Question sur un projet', 'Autre'],
      messageLabel: 'Message', messagePh: 'Parlez-moi de votre stage, collaboration ou question…',
      send: 'Envoyer le message ↑',
      note: 'L’envoi ouvre votre application e-mail avec le message pré-rempli: rien n’est stocké sur ce site.',
      sent: 'Votre application e-mail devrait s’ouvrir avec le message prêt à partir. Sinon, utilisez l’adresse en regard.',
      direct: 'Ou écrivez directement :'
    },
    footer: { backTop: 'Retour en haut ↑', tagline: 'Curieux sans relâche' }
  }
};
