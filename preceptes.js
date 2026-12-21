// HEGEMONIKON : les préceptes, à une seule adresse.
// Doctrine, principe 6 : un précepte par jour, le même sur toutes les pages.
// Textes relus dans bibliotheque-ghost/01-sources/. Pas de source, pas de citation.
// Un id ne change jamais : il relie les entrées du journal à leur précepte.
const PRECEPTES = [
  { id: "marc-aurele-pensees-ii-1", texte: "Il faut, le matin, commencer par se dire à soi-même : Je vais me rencontrer avec un indiscret, un ingrat, un insolent, un fourbe, un envieux, un homme insociable.", reference: "Marc Aurèle, Pensées, II.1 (trad. Pierron, 1843)" },
  { id: "seneque-lettres-xii", texte: "Disposons donc chacune de nos journées comme si elle fermait la marche, comme si elle achevait et complétait notre vie.", reference: "Sénèque, Lettres à Lucilius, XII (trad. Baillard, 1861)" },
  { id: "epictete-manuel-viii", texte: "Ne demande pas que ce qui arrive arrive comme tu le veux, mais veux ce qui arrive comme il arrive, et tu couleras une vie heureuse.", reference: "Épictète, Manuel, VIII (trad. Guyau, 1875)" },
  { id: "marc-aurele-pensees-iv-24", texte: "Par conséquent il faut, sur chaque chose, se faire cette question : Ceci n'est-il point chose sans nécessité ?", reference: "Marc Aurèle, Pensées, IV.24 (trad. Pierron, 1843)" },
  { id: "seneque-lettres-cxiii", texte: "L'empire sur soi-même est le plus grand de tous les empires.", reference: "Sénèque, Lettres à Lucilius, CXIII (trad. Baillard, 1861)" },
  { id: "epictete-manuel-v", texte: "Ce qui trouble les hommes, ce ne sont pas les choses, mais leurs opinions sur les choses.", reference: "Épictète, Manuel, V (trad. Guyau, 1875)" },
];

function preceptDuJour(date) {
  return PRECEPTES[date.getDate() % PRECEPTES.length];
}

// L'examen du soir porte sur la journée vécue : avant 4 h, c'est encore la veille.
function jourDuSoir(date) {
  const jour = new Date(date);
  if (jour.getHours() < 4) jour.setDate(jour.getDate() - 1);
  return jour;
}

// AAAA-MM-JJ, à l'heure locale.
function cleDuJour(date) {
  const deux = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${deux(date.getMonth() + 1)}-${deux(date.getDate())}`;
}

// Jour à afficher pour une entrée. Les entrées sans précepte, plus anciennes, gardent leur affichage.
function jourDeLEntree(e) {
  return e.precepte ? new Date(`${e.date}T12:00:00`) : new Date(e.timestamp || e.date);
}

// Page restée ouverte : au retour un autre jour, elle se recharge à la bonne date.
// Une saisie commencée est gardée : elle reste rattachée au jour où la page a été ouverte.
function rechargerSiLeJourChange(cleActuelle, saisieCommencee) {
  const ouverte = cleActuelle();
  const verifier = () => {
    if (document.visibilityState === 'visible' && cleActuelle() !== ouverte && !saisieCommencee()) location.reload();
  };
  document.addEventListener('visibilitychange', verifier);
  window.addEventListener('pageshow', verifier);
}

function champsRemplis(zone) {
  return [...document.querySelectorAll(`${zone} textarea, ${zone} input`)].some(c => c.value.trim());
}
