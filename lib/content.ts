export const email = 'nicolaedogotaru@gmail.com'

export const cases = [
  {
    number: '01',
    kind: 'Produit · STHO Global',
    title: 'Préparer la programmation des lieux.',
    text: 'Créneaux, calendriers, budgets : j’ai conçu des outils qui utilisent l’IA pour préparer la programmation. L’équipe garde le dernier mot.',
    detail: 'Plateforme, IA et infrastructure en production',
    visual: 'venue',
  },
  {
    number: '02',
    kind: 'Outils internes · Pulse Partners',
    title: 'Faire circuler la bonne information.',
    text: 'J’ai intégré des assistants aux outils utilisés par les équipes et automatisé des reportings récurrents à partir de leurs données.',
    detail: 'Assistants, données et reportings',
    visual: 'pulse',
  },
  {
    number: '03',
    kind: 'Projet public · alert_forensics',
    title: 'Vérifier les sources d’un agent IA.',
    text: 'Un agent peut citer des références qui n’existent pas. J’ai construit un contrôle qui les détecte, puis une passe de réparation limitée pour lui donner une seconde chance.',
    detail: 'Démo et code accessibles',
    visual: 'forensics',
    href: 'https://alert-forensics.vercel.app',
    source: 'https://github.com/ndogota/alert_forensics',
  },
] as const

export const projects = [
  {
    name: 'pod_forensics',
    summary: 'Un agent enquête sur des incidents Kubernetes capturés dans de vrais clusters. Les scénarios sont rejouables et les résultats comparables.',
    href: 'https://pod-forensics.vercel.app',
    label: 'Explorer le projet',
  },
  {
    name: 'IsoEngineTS',
    summary: 'Une scène isométrique interactive en TypeScript, avec rendu sur canvas, déplacements au clavier et boucle de jeu à cadence fixe.',
    href: 'https://github.com/ndogota/IsoEngineTS',
    label: 'Voir le code',
  },
] as const

export const experience = [
  {
    period: '2025–2026',
    role: 'Founding Engineer · IA et infrastructure',
    company: 'STHO Global',
    description: 'Plateforme pour le spectacle vivant : aide à la programmation, qualification de prospects et analyse de réputation par l’IA.',
  },
  {
    period: '2025',
    role: 'Ingénieur logiciel · IA et données',
    company: 'Pulse Partners',
    description: 'Assistants intégrés à des outils internes destinés aux clients, circulation des données et reportings automatisés.',
  },
  {
    period: '2023–2025',
    role: 'Créateur et développeur logiciel',
    company: 'EarnYourStream · projet personnel',
    description: 'Interactions en temps réel entre les spectateurs d’un live et un jeu en cours.',
  },
  {
    period: '2021–2023',
    role: 'Assistant RSSI · alternance',
    company: 'Conseil départemental de la Seine-Saint-Denis',
    description: 'Sécurisation du système d’information, audits d’applications web et outils de détection.',
  },
] as const
