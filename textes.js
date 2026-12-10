/* ==========================================================
   TEXTES DU SITE — modifie seulement ce qui est entre guillemets
   fr = français · en = anglais
   Ne touche pas aux balises comme <span ...>, <b>, <br>
   ========================================================== */
const TEXTES = {

  page_titre: { fr: "Lina Abid", en: "Lina Abid" },

  // ===== MOTS QUI DÉFILENT DANS LE GRAND TITRE =====
  mots_defilants: {
    fr: ["des sites vitrines", "des boutiques e-commerce", "des applications mobiles", "des automatisations"],
    en: ["showcase websites", "online stores", "mobile apps", "smart automation"]
  },

  // ===== MENU =====
  menu_1: {
    fr: "Services",
    en: "Services"
  },
  menu_2: {
    fr: "Projets",
    en: "Projects"
  },
  menu_3: {
    fr: "Méthode",
    en: "Process"
  },
  menu_4: {
    fr: "À propos",
    en: "About"
  },
  menu_5: {
    fr: "Discutons",
    en: "Let's talk"
  },

  // ===== ACCUEIL (haut de page) =====
  // {mots} = emplacement des mots qui défilent · <br> = retour à la ligne
  accueil_titre: {
    fr: "Donnez vie à vos idées avec {mots}<br>pour faire grandir votre business",
    en: "Bring your ideas to life with {mots}<br>to grow your business"
  },
  accueil_1: {
    fr: "Des boutiques e-commerce, des applications mobiles, des automatisations intelligentes.",
    en: "Online stores, mobile apps and smart automation."
  },
  accueil_2: {
    fr: "Parlons de votre projet →",
    en: "Let's talk about your project →"
  },
  accueil_3: {
    fr: "Voir les projets",
    en: "See projects"
  },
  accueil_4: {
    fr: "<span class=\"dot\"></span>Disponible pour de nouveaux projets",
    en: "<span class=\"dot\"></span>Available for new projects"
  },
  accueil_5: {
    fr: "Réponse sous <b>24 h</b>",
    en: "Reply within <b>24 h</b>"
  },
  accueil_6: {
    fr: "Français · العربية · English",
    en: "French · Arabic · English"
  },

  // ===== BANDEAU QUI DÉFILE =====
  bandeau_1: {
    fr: "Sites vitrines",
    en: "Showcase websites"
  },
  bandeau_2: {
    fr: "Boutiques e-commerce",
    en: "Online stores"
  },
  bandeau_3: {
    fr: "Applications iOS",
    en: "iOS apps"
  },
  bandeau_4: {
    fr: "Automatisation",
    en: "Automation"
  },

  // ===== SERVICES =====
  services_1: {
    fr: "Nos services",
    en: "Our services"
  },
  services_2: {
    fr: "Des solutions digitales <span class=\"grad\">pour faire grandir votre business</span>",
    en: "Digital solutions <span class=\"grad\">to grow your business</span>"
  },
  services_3: {
    fr: "De la conception web à l'automatisation, nous mettons notre expertise et notre créativité au service de vos ambitions pour transformer vos idées en solutions performantes et innovantes.",
    en: "From web design to automation, we put our expertise and creativity at the service of your ambitions, turning your ideas into high-performing, innovative solutions."
  },
  services_4: {
    fr: "Sites &amp; boutiques",
    en: "Websites &amp; stores"
  },
  services_5: {
    fr: "Sites vitrines et e-commerce multilingues, adaptés au mobile, avec paiement en ligne et WhatsApp.",
    en: "Multilingual showcase and e-commerce sites, mobile-friendly, with online payment and WhatsApp."
  },
  services_6: {
    fr: "Applications",
    en: "Applications"
  },
  services_7: {
    fr: "Applications web et applications mobiles iOS.",
    en: "Web applications and iOS mobile apps."
  },
  services_8: {
    fr: "Outils internes",
    en: "Internal tools"
  },
  services_9: {
    fr: "Plateformes de suivi et automatisation des tâches répétitives.",
    en: "Tracking platforms and automation of repetitive tasks."
  },

  // ===== PROJETS =====
  projets_1: {
    fr: "Nos projets",
    en: "Our projects"
  },
  projets_2: {
    fr: "Réalisations",
    en: "Work"
  },
  projets_3: {
    fr: "Une sélection de projets personnels et de démonstrations, chacun avec son besoin, sa solution et ses technologies.",
    en: "A selection of personal and demo projects, each with its need, its solution and its stack."
  },
  projets_voir: {
    fr: "Voir la démo →",
    en: "View demo →"
  },
  projets_vitrine_tag: {
    fr: "Site vitrine · Démo",
    en: "Showcase site · Demo"
  },
  projets_vitrine_titre: {
    fr: "Restaurant Dar Zitoun",
    en: "Dar Zitoun restaurant"
  },
  projets_vitrine_texte: {
    fr: "Site vitrine pour un restaurant : menu, histoire, horaires et formulaire de réservation, adapté au mobile.",
    en: "Showcase website for a restaurant: menu, story, opening hours and booking form, mobile-friendly."
  },
  projets_boutique_tag: {
    fr: "E-commerce · Démo",
    en: "E-commerce · Demo"
  },
  projets_boutique_titre: {
    fr: "Boutique multilingue",
    en: "Multilingual store"
  },
  projets_boutique_texte: {
    fr: "Boutique en ligne en français, arabe et anglais, avec catalogue, filtres, panier, paiement en ligne simulé et bouton WhatsApp.",
    en: "Online store in French, Arabic and English, with catalogue, filters, cart, simulated online payment and WhatsApp button."
  },
  projets_multilingue: {
    fr: "Multilingue",
    en: "Multilingual"
  },
  projets_app_tag: {
    fr: "Application mobile · Démo",
    en: "Mobile app · Demo"
  },
  projets_app_titre: {
    fr: "Masrouf, suivi de budget",
    en: "Masrouf, budget tracker"
  },
  projets_app_texte: {
    fr: "Application mobile pour suivre ses revenus et dépenses, avec graphique par catégorie et ajout rapide d'opérations.",
    en: "Mobile app to track income and expenses, with a spending chart by category and quick entry."
  },
  projets_stockage: {
    fr: "Stockage local",
    en: "Local storage"
  },
  projets_audit_tag: {
    fr: "Outil interne · Projet personnel",
    en: "Internal tool · Personal project"
  },
  projets_audit_titre: {
    fr: "Gestion de missions d'audit",
    en: "Audit engagement manager"
  },
  projets_audit_texte: {
    fr: "Application web pour planifier des missions, suivre les constats et les recommandations, déployée en réseau local.",
    en: "Web app to plan engagements and track findings and recommendations, deployed on a local network."
  },

  // ===== MÉTHODE =====
  methode_1: {
    fr: "NOTRE APPROCHE",
    en: "OUR APPROACH"
  },
  methode_2: {
    fr: "De la vision à la réalisation, nous donnons vie à <span class=\"grad\">vos ambitions.</span>",
    en: "From vision to delivery, we bring <span class=\"grad\">your ambitions to life.</span>"
  },
  methode_3: {
    fr: "Échange gratuit",
    en: "Free call"
  },
  methode_4: {
    fr: "30 minutes pour comprendre votre besoin et vos contraintes.",
    en: "30 minutes to understand your needs and constraints."
  },
  methode_5: {
    fr: "Devis clair",
    en: "Clear quote"
  },
  methode_6: {
    fr: "Un périmètre écrit, un prix fixe et un délai engagé.",
    en: "A written scope, a fixed price and a committed deadline."
  },
  methode_7: {
    fr: "Maquette",
    en: "Mock-up"
  },
  methode_8: {
    fr: "Vous validez le design avant le développement.",
    en: "You approve the design before development starts."
  },
  methode_9: {
    fr: "Livraison &amp; suivi",
    en: "Delivery &amp; support"
  },
  methode_10: {
    fr: "Mise en ligne, prise en main et 1 mois de corrections.",
    en: "Launch, hand-over and 1 month of fixes."
  },

  // ===== À PROPOS =====
  apropos_1: {
    fr: "Bonjour, je suis <span class=\"grad\">Lina</span>.",
    en: "Hi, I'm <span class=\"grad\">Lina</span>."
  },
  apropos_2: {
    fr: "Développeuse spécialisée dans la création de solutions digitales modernes et sur mesure. J'accompagne les entrepreneurs et les entreprises dans la réalisation de leurs projets, de la conception de sites vitrines et boutiques e-commerce au développement d'applications mobiles et à l'automatisation des processus. Curieuse, créative et constamment à la recherche de nouvelles technologies, je mets mes compétences au service de projets innovants, avec une attention particulière portée à la qualité, à la performance et à l'expérience utilisateur.",
    en: "A developer specialised in modern, custom digital solutions. I help entrepreneurs and businesses bring their projects to life, from showcase websites and online stores to mobile apps and process automation. Curious, creative and always exploring new technologies, I put my skills to work on innovative projects, with a strong focus on quality, performance and user experience."
  },
  apropos_3: {
    fr: "Compétences",
    en: "Skills"
  },
  apropos_4: {
    fr: "Gestion de projet",
    en: "Project management"
  },

  // ===== CONTACT =====
  contact_1: {
    fr: "On en parle ?",
    en: "Shall we talk?"
  },
  contact_2: {
    fr: "Décrivez-moi votre projet : je vous réponds sous 24h avec une première proposition.",
    en: "Tell me about your project: I'll reply within 24 hours with a first proposal."
  },
  contact_3: {
    fr: "WhatsApp",
    en: "WhatsApp"
  },
  contact_4: {
    fr: "E-mail",
    en: "Email"
  },

  // ===== PIED DE PAGE =====
  pied_1: {
    fr: "© 2026 Lina Abid · <a href=\"#\">Retour en haut</a>",
    en: "© 2026 Lina Abid · <a href=\"#\">Back to top</a>"
  }
};
