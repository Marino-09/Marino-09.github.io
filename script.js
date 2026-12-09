// ==================================================
// 1. MENU BURGER SUR MOBILE (3 LIGNES PRINCIPALES)
// ==================================================
const burgerBtn = document.getElementById("burger-btn");
const navMenu = document.getElementById("nav-menu");

// Au clic sur le bouton burger, on ajoute ou retire la classe "ouvert"
burgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("ouvert");
  burgerBtn.setAttribute("aria-expanded", navMenu.classList.contains("ouvert"));
});

// Ferme le menu mobile quand l'utilisateur clique sur un lien
navMenu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => {
    navMenu.classList.remove("ouvert");
    burgerBtn.setAttribute("aria-expanded", "false");
  });
});

// ==================================================
// 2. APPARITION DES SECTIONS AU DÉFILEMENT
// ==================================================
// On sélectionne toutes les sections qui ont la classe "anim-scroll"
const sections = document.querySelectorAll(".anim-scroll");
// On crée un observateur qui surveille quand une section entre à l'écran
const observateur = new IntersectionObserver((entrees) => {
  // On parcourt chaque élément observé
  entrees.forEach((entree) => {
    // Si l'élément est visible dans la fenêtre (même partiellement)
    if (entree.isIntersecting) {
      // On ajoute la classe "visible" pour déclencher l'apparition en CSS
      entree.target.classList.add("visible");
      // On arrête de l'observer une fois qu'il est apparu
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.1 }); // Déclenche quand 10% de la section est visible
// On demande à l'observateur de surveiller chaque section
sections.forEach((section) => observateur.observe(section));

// ==================================================
// 3. DIALOGUES DES PROJETS ET CARROUSEL D'IMAGES
// ==================================================
// Fonction 1 : ouvre le dialogue correspondant à l'id donné
function ouvrirModal(id) {
  // On récupère la balise <dialog> grâce à son attribut id
  const modal = document.getElementById(id);
  // Si elle existe, on l'affiche en mode fenêtre modale
  if (modal) modal.showModal();
}

// Fonction 2 : ferme le dialogue passé en paramètre
function fermerModal(modal) {
  // On appelle la méthode native close() de la balise <dialog>
  modal.close();
}

// Fonction 3 : fait défiler le carrousel vers la gauche (-1) ou la droite (+1)
function defilerCarrousel(bouton, direction) {
  // On cherche le conteneur des images juste à côté du bouton cliqué
  const piste = bouton.parentElement.querySelector(".carrousel-piste");
  // On fait défiler horizontalement d'une largeur de conteneur avec effet doux
  piste.scrollBy({ left: direction * piste.clientWidth, behavior: "smooth" });
}

// Clic sur une carte projet -> ouvre son dialogue
document.querySelectorAll(".project-card").forEach((carte) => {
  carte.addEventListener("click", () => ouvrirModal(carte.dataset.target));
});

// Clic sur le bouton ✕ ou sur le fond sombre -> ferme le dialogue
document.querySelectorAll(".projet-modal").forEach((modal) => {
  modal.querySelector(".modal-fermer").addEventListener("click", () => fermerModal(modal));
  modal.addEventListener("click", (e) => { if (e.target === modal) fermerModal(modal); });
});

// Clic sur ‹ ou › -> fait défiler le carrousel
document.querySelectorAll(".carrousel-prev").forEach((btn) => {
  btn.addEventListener("click", () => defilerCarrousel(btn, -1));
});
document.querySelectorAll(".carrousel-next").forEach((btn) => {
  btn.addEventListener("click", () => defilerCarrousel(btn, 1));
});

// ==================================================
// 4. GESTION DES LANGUES FR / EN
// ==================================================
const traductions = {
  fr: {
    nav_accueil: "Accueil",
    nav_apropos: "À propos",
    nav_competences: "Compétences",
    nav_projets: "Projets",
    nav_parcours: "Parcours",
    nav_contact: "Contact",
    nav_cv: "Télécharger mon CV",
    hero_badge: "Disponible pour des projets de développement web et mobile",
    hero_titre: "Étudiant en informatique, développeur web & mobile",
    hero_accroche: "Passionné de tech, j'apprends en construisant de vraies applications.",
    hero_btn_projets: "Voir mes projets",
    hero_btn_contact: "Me contacter",
    apropos_titre: "À propos",
    apropos_texte: "Étudiant en L2 à l'ISPM (Informatique de Gestion, Génie Logiciel et Intelligence Artificielle), je conçois des applications web et mobiles. J'utilise Flutter pour créer des applications comme DelphyTrack et un logiciel de gestion scolaire. J'aime les interfaces simples à utiliser. Je suis disponible pour des projets de développement web et mobile.",
    chiffre_niveau: "Niveau d'études",
    chiffre_projets: "Projets réalisés",
    chiffre_technos: "Technologies",
    services_titre: "Ce que je fais",
    service_1: "Développement mobile (Flutter)",
    service_2: "Développement web (HTML, CSS, JavaScript)",
    service_3: "Conception d'interfaces claires",
    competences_titre: "Compétences",
    niveau_intermediaire: "Intermédiaire",
    niveau_debutant: "Débutant",
    projets_titre: "Projets",
    voir_projet: "Voir le projet",
    p1_resume: "Application mobile de suivi d'habitudes avec séries, statistiques et mode clair/sombre.",
    p1_role: "Rôle : Développeur",
    p1_desc: "DelphyTrack est une application mobile de suivi d'habitudes conçue pour organiser sa journée simplement. Elle permet de suivre ses habitudes au quotidien avec un calendrier de la semaine et des filtres par moment de la journée. L'utilisateur peut aussi suivre sa régularité grâce aux séries et aux statistiques détaillées. L'application propose enfin des articles pour progresser et un affichage en mode clair ou sombre.",
    p1_f1: "Suivi quotidien avec calendrier de la semaine et filtres Matin / Midi / Soir",
    p1_f2: "Séries de jours consécutifs et statistiques par semaine, mois et année avec taux de réussite",
    p1_f3: "Challenges, rappels personnalisés et organisation par catégories",
    p1_f4: "Section d'articles « Explorer » (routines, productivité, bien-être)",
    p1_f5: "Export des données, mode clair et mode sombre",
    p2_titre: "Landing page de DelphyTrack",
    p2_resume: "Site vitrine responsive présentant l'application mobile DelphyTrack.",
    p2_role: "Rôle : Développeur",
    p2_desc: "Ce site vitrine présente l'application mobile DelphyTrack sur le web. Il regroupe une section d'accueil, une présentation des fonctionnalités, une grille de tarifs et un appel au téléchargement. Son design moderne est pensé pour s'adapter aux écrans d'ordinateur et de smartphone.",
    p2_mention: "Page de présentation : certains contenus (avis, tarifs) sont des exemples.",
    p2_f1: "Section d'accueil claire présentant l'application",
    p2_f2: "Mise en avant des principales fonctionnalités",
    p2_f3: "Section tarifs et bouton d'appel au téléchargement",
    p2_f4: "Mise en page moderne et responsive",
    p3_resume: "Logiciel de gestion scolaire pour lycée développé sous Windows avec Flutter.",
    p3_role: "Rôle : Développeur (conçu et développé seul)",
    p3_desc: "LCA Atsimoniavoko est un logiciel de gestion scolaire conçu et développé seul pour un lycée, sous forme d'application de bureau Windows. Il centralise la gestion quotidienne de l'établissement, du suivi des élèves et des enseignants jusqu'aux examens et aux finances. L'outil facilite la recherche par classe, le suivi par année scolaire ainsi que l'impression et l'export PDF de documents.",
    p3_f1: "Tableau de bord général de l'établissement",
    p3_f2: "Gestion des élèves, des enseignants, de la scolarité et des examens et résultats",
    p3_f3: "Suivi des finances (écolage, fournitures, salaires des enseignants, droits d'inscription) et comptabilité",
    p3_f4: "Recherche rapide, filtres par classe et gestion par année scolaire",
    p3_f5: "Impression et export des documents au format PDF",
    p3_tech_win: "Application Windows",
    parcours_titre: "Parcours",
    parcours_filiere: "Informatique de Gestion, Génie Logiciel et Intelligence Artificielle",
    parcours_niveau: "Niveau L2 (en cours)",
    contact_titre: "Contact",
    contact_btn_email: "Écrire un email",
    footer_haut: "Retour en haut"
  },
  en: {
    nav_accueil: "Home",
    nav_apropos: "About",
    nav_competences: "Skills",
    nav_projets: "Projects",
    nav_parcours: "Education",
    nav_contact: "Contact",
    nav_cv: "Download my CV",
    hero_badge: "Available for web and mobile development projects",
    hero_titre: "Computer science student, web & mobile developer",
    hero_accroche: "Passionate about tech, I learn by building real applications.",
    hero_btn_projets: "View my projects",
    hero_btn_contact: "Contact me",
    apropos_titre: "About",
    apropos_texte: "Second-year (L2) student at ISPM (Management Informatics, Software Engineering and Artificial Intelligence), I build web and mobile applications. I use Flutter to create apps like DelphyTrack and school management software. I enjoy easy-to-use interfaces. I am available for web and mobile development projects.",
    chiffre_niveau: "Study level",
    chiffre_projets: "Completed projects",
    chiffre_technos: "Technologies",
    services_titre: "What I do",
    service_1: "Mobile development (Flutter)",
    service_2: "Web development (HTML, CSS, JavaScript)",
    service_3: "Clean interface design",
    competences_titre: "Skills",
    niveau_intermediaire: "Intermediate",
    niveau_debutant: "Beginner",
    projets_titre: "Projects",
    voir_projet: "View project",
    p1_resume: "Mobile habit-tracking app with streaks, statistics, and light/dark mode.",
    p1_role: "Role: Developer",
    p1_desc: "DelphyTrack is a mobile habit-tracking application designed to organize your day simply. It lets you track daily habits with a weekly calendar and time-of-day filters. Users can also monitor consistency through streaks and detailed statistics. Finally, the app offers articles to improve and supports light and dark modes.",
    p1_f1: "Daily tracking with weekly calendar and Morning / Noon / Evening filters",
    p1_f2: "Consecutive day streaks and weekly, monthly, and yearly statistics with success rate",
    p1_f3: "Challenges, custom reminders, and category organization",
    p1_f4: "\"Explore\" articles section (routines, productivity, well-being)",
    p1_f5: "Data export, light mode and dark mode",
    p2_titre: "DelphyTrack landing page",
    p2_resume: "Responsive showcase website presenting the DelphyTrack mobile app.",
    p2_role: "Role: Developer",
    p2_desc: "This showcase website presents the DelphyTrack mobile application on the web. It includes a hero section, a features overview, a pricing grid, and a download call-to-action. Its modern design is built to adapt to both desktop and smartphone screens.",
    p2_mention: "Showcase page: some content (reviews, pricing) are examples.",
    p2_f1: "Clear hero section presenting the application",
    p2_f2: "Highlight of the main features",
    p2_f3: "Pricing section and download call-to-action button",
    p2_f4: "Modern and responsive layout",
    p3_resume: "High school management software built for Windows with Flutter.",
    p3_role: "Role: Developer (designed and built alone)",
    p3_desc: "LCA Atsimoniavoko is school management software designed and built alone for a high school as a Windows desktop application. It centralizes daily school operations, from student and teacher management to exams and finances. The tool simplifies searching by class, tracking by school year, and printing or exporting documents as PDF.",
    p3_f1: "General school dashboard",
    p3_f2: "Student, teacher, enrollment, and exam/results management",
    p3_f3: "Finance tracking (tuition, supplies, teacher salaries, registration fees) and accounting",
    p3_f4: "Quick search, class filters, and management by school year",
    p3_f5: "Document printing and PDF export",
    p3_tech_win: "Windows application",
    parcours_titre: "Education",
    parcours_filiere: "Management Informatics, Software Engineering and Artificial Intelligence",
    parcours_niveau: "L2 level (in progress)",
    contact_titre: "Contact",
    contact_btn_email: "Send an email",
    footer_haut: "Back to top"
  }
};

const langBtn = document.getElementById("lang-btn");
const cvBtn = document.getElementById("cv-btn");
let langueActuelle = "fr";

// Fonction qui applique la langue choisie à toute la page
function appliquerLangue(langue) {
  langueActuelle = langue;
  document.documentElement.lang = langue;

  // Remplace le texte de chaque élément portant l'attribut data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const cle = element.getAttribute("data-i18n");
    if (traductions[langue][cle]) {
      element.textContent = traductions[langue][cle];
    }
  });

  // Met à jour le lien du CV selon la langue
  cvBtn.href = langue === "fr" ? "Assets/cv-fr.pdf" : "Assets/cv-en.pdf";

  // Sauvegarde le choix dans localStorage (protégé par try/catch)
  try {
    localStorage.setItem("langue_portfolio", langue);
  } catch (erreur) {
    // Si le navigateur bloque localStorage, on ignore l'erreur
  }
}

// Au clic sur "FR | EN", on bascule entre français et anglais
langBtn.addEventListener("click", () => {
  const nouvelleLangue = langueActuelle === "fr" ? "en" : "fr";
  appliquerLangue(nouvelleLangue);
});

// Au chargement de la page, on vérifie s'il existe une langue mémorisée
try {
  const langueSauvegardee = localStorage.getItem("langue_portfolio");
  if (langueSauvegardee === "en") {
    appliquerLangue("en");
  }
} catch (erreur) {
  // Langue par défaut : français
}

// ==================================================
// 5. APPARITION EN FONDU DES IMAGES AU CHARGEMENT
// ==================================================
// On parcourt toutes les images de la page
document.querySelectorAll("img").forEach((image) => {
  // Si l'image est déjà en cache, on l'affiche directement
  if (image.complete) {
    image.classList.add("image-chargee");
  } else {
    // Sinon, on attend qu'elle finisse de charger pour lancer le fondu
    image.addEventListener("load", () => image.classList.add("image-chargee"));
  }
});
