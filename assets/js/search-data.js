// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
// Entries with a `lang` are shown only on pages in that language.
const entries = [{
    id: "nav-home",
    title: "Home",
    lang: "en",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },
  {
    id: "nav-",
    title: "",
    lang: "fr",
    section: "Navigation",
    handler: () => {
      window.location.href = "/fr/";
    },
  },{id: "nav-publications",
          title: "Publications",
          lang: "en",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-talks",
          title: "Talks",
          lang: "en",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

// Keep the entries of the page's language and translate the shared ones.
const pageLang = document.documentElement.lang;
const labels = pageLang === "fr" ? {"sections":{"Navigation":"Navigation","Socials":"Profils","Theme":"Thème"},"light-theme":{"title":"Passer au thème clair","description":"Afficher le site avec le thème clair"},"dark-theme":{"title":"Passer au thème sombre","description":"Afficher le site avec le thème sombre"},"system-theme":{"title":"Utiliser le thème du système","description":"Afficher le site avec le thème du système"},"social-email":{"title":"Courriel"},"footer":{"select":"sélectionner","navigate":"naviguer","close":"fermer"}} : null;
ninja.data = entries
  .filter((entry) => !entry.lang || entry.lang === pageLang)
  .map((entry) => (labels ? Object.assign(entry, labels[entry.id], { section: labels.sections[entry.section] || entry.section }) : entry));
