// French draft of every home-page string. Not published: no route, sitemap entry or language switch
// uses it until each string has been reviewed.
import type { Dict } from "./en";
import { en } from "./en";

export const fr: Dict = {
  lang: "fr",
  nav: {
    label: "Sections",
    home: "Retour en haut",
    items: [
      { id: "work", label: "Projets" },
      { id: "how", label: "Ma méthode" },
      { id: "skills", label: "Compétences" },
      { id: "journey", label: "Parcours" },
      { id: "about", label: "À propos" },
      { id: "contact", label: "Contact" },
    ],
    cv: "CV",
    cvLabel: "Télécharger mon CV (PDF, français)",
    top: "Retour en haut",
  },
  hero: {
    status: "Disponible pour un PFE · fév. 2027",
    tagline: "Une IA qui montre son travail.",
    role: "Élève ingénieur en IA · ENICarthage, Tunis",
    work: "Voir mes projets",
    cv: "CV (PDF)",
    cue: "Regarder à l'intérieur",
    photoAlt: "Ahmed Ltayef debout, les mains dans les poches",
  },
  how: {
    title: "Ma méthode",
    line: "La plupart des IA sont des boîtes noires. Je construis des boîtes en verre : chaque étape peut être vérifiée.",
    seen: "Voir",
    and: "et",
    rules: [
      { state: "verified", title: "Citer la source", text: "Pas de preuve, pas de chiffre.", seen: ["smarttender", "cx-pulse"] },
      { state: "uncertain", title: "Dire quand on doute", text: "La confiance est affichée, et un signal faible est présenté comme faible.", seen: ["trustwatt", "cx-pulse"] },
      { state: "human", title: "Demander avant d'agir", text: "Les changements importants attendent une personne.", seen: ["sandy-lab", "had-connect"] },
      { state: "record", title: "Garder une trace", text: "Les décisions sont journalisées, pour pouvoir être vérifiées plus tard.", seen: ["trustwatt", "sandy-lab"] },
    ],
  },
  work: {
    title: "Projets choisis",
    line: "Six problèmes. Chaque carte commence par la question à laquelle elle répond.",
    prev: "Projet précédent",
    next: "Projet suivant",
    of: "sur",
    caseStudy: "Étude de cas",
    lensHint: "Survolez pour voir l'intérieur",
    lensHintTouch: "Voir l'intérieur",
    lensClose: "Revenir à l'écran",
    more: "Autres réalisations",
    cards: [
      {
        ...en.work.cards[0],
        question: "Le réseau, le compteur ou une personne ?",
        line: "Pour chaque relevé anormal d'un compteur intelligent : la cause, le degré de certitude et qui doit agir.",
        badge: { rank: "4", text: "4e à l'IEEE TSYP14 · Best Paper Award", source: "tsyp-best-paper" },
      },
      {
        ...en.work.cards[1],
        question: "Un appariement d'appel d'offres peut-il montrer ses preuves ?",
        line: "Associe les appels d'offres publics aux profils des consultants, avec les preuves derrière chaque association.",
        badge: { rank: "1", text: "1er à l'AI Night Challenge", source: "ainight-certificate" },
      },
      {
        ...en.work.cards[2],
        question: "Comment empêcher une IA d'inventer des chiffres ?",
        line: "Attrition, réclamations et qualité réseau sur une seule carte. Les chiffres qu'aucun outil n'a renvoyés sont supprimés.",
        badge: { rank: "5", text: "5e à l'Orange AI Hackathon", source: "cxpulse-readme" },
      },
      {
        ...en.work.cards[3],
        question: "Un agent doit-il modifier votre base de données sans demander ?",
        line: "Une plateforme pour un laboratoire de recherche. Ma part : les agents, dont les modifications attendent une validation.",
        badge: { rank: "1", text: "1er au CodeItUp 6.0", source: "codeitup-prize" },
      },
      {
        ...en.work.cards[4],
        question: "Qui répond quand le premier niveau ne peut pas ?",
        line: "Un service hospitalier virtuel qui escalade de l'infirmière à l'ambulance jusqu'à ce que quelqu'un réponde.",
      },
      {
        ...en.work.cards[5],
        question: "Un seul seuil pour toutes les étiquettes ?",
        line: "Classification de récits ESG avec DeBERTa-v3 et un seuil ajusté pour chaque étiquette.",
        badge: { text: "Macro F1 0,83 → ~0,88", source: "esg-readme" },
      },
    ],
  },
  skills: {
    title: "Dans la boîte",
    line: "Quatre couches. Choisissez une compétence pour voir où je l'ai utilisée.",
    layers: ["IA et apprentissage automatique", "Back-end", "Front-end", "Plateforme"],
    usedIn: "Où j'ai utilisé",
    none: "Pas encore dans un projet présenté",
    pick: "Choisissez une compétence",
  },
  journey: {
    title: "Parcours",
    line: "Deux stages et quatre classements, en commençant par deux hackathons en deux semaines.",
    internships: "Stages",
    results: "Résultats",
    roles: [
      { org: "Inetum Tunisie", role: "Stagiaire ingénieur IA", dates: "juil.–sept. 2026", text: "J'ai fait de SmartTender AI une plateforme opérationnelle, avec 854 tests automatisés." },
      { org: "Taoufik Hospitals Group", role: "Stagiaire en cybersécurité", dates: "juil. 2025", text: "Une application web de scan réseau basée sur Nmap." },
    ],
  },
  about: {
    title: "À propos",
    lines: [
      "Élève ingénieur en dernière année d'informatique à l'ENICarthage, spécialité IA.",
      "Membre de la branche étudiante IEEE ENICarthage, qui m'a mené au TSYP et au CSTAM. Je fais du sport.",
    ],
    languages: "Langues",
    certifications: "Certifications",
    photoAlt: "Ahmed Ltayef debout, les bras croisés",
  },
  contact: {
    title: "Disponible pour un PFE, février 2027",
    line: "Sur les agents IA autonomes, l'automatisation des processus métier ou la sécurisation du cycle de vie logiciel.",
    copy: "Copier l'e-mail",
    copied: "Copié",
    stamp: "Vérifié · copié",
    cvEn: "CV en anglais",
    cvFr: "CV en français",
    photoAlt: "Ahmed Ltayef tenant un ordinateur portable",
  },
  footer: {
    sources: "Sources",
    sourcesLine: "Chaque chiffre, classement et date de ce site renvoie à l'une de ces sources.",
    rights: "© 2026 Ahmed Ltayef. Code sous licence MIT.",
  },
};
