'use strict';
// LeSSDeck interface translations for the Feed widgets (feed clock, weather card, crypto top). To add or fix a language,
// copy the "fr" block below, change the code and translate the right-hand side; a missing key shows the English text.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {
    "strings": {
      "w.wx.wind": "Wind",
      "w.wx.humidity": "Humidity",
      "w.wx.rain": "Chance of rain",
      "w.crypto.top": "Top {n} by market cap"
    }
  },
  "fr": {
    "panel": {
      "AI sessions working": "Sessions IA en cours",
      "Sessions open": "Sessions ouvertes",
      "Waiting for you": "En attente de vous",
      "Assign controls in the computer’s Control Deck settings": "Attribuez des commandes dans les réglages Control Deck de l’ordinateur",
      "Assign radio streams in the computer’s Control Deck settings": "Attribuez des flux radio dans les réglages Control Deck de l’ordinateur",
      "Configure Voicemeeter bindings in desktop settings": "Configurez les liaisons Voicemeeter dans les réglages du bureau",
      "Save an audio profile in desktop settings": "Enregistrez un profil audio dans les réglages du bureau",
      "Connect this integration in desktop settings": "Connectez cette intégration dans les réglages du bureau",
      "Configure the OBS connection in desktop settings": "Configurez la connexion OBS dans les réglages du bureau",
      "Connect Plex in desktop settings": "Connectez Plex dans les réglages du bureau",
      "Connect Spotify in desktop settings": "Connectez Spotify dans les réglages du bureau"
    },
    "strings": {
      "w.wx.wind": "Vent",
      "w.wx.humidity": "Humidité",
      "w.wx.rain": "Risque de pluie",
      "w.crypto.top": "Top {n} par capitalisation",
      "Feed clock": "Horloge Feed",
      "Avatar, the time and date, and the next calendar events (Google, Outlook, iCloud, set up in Settings > General).": "Avatar, heure et date, puis les prochains événements du calendrier (Google, Outlook, iCloud, à régler dans Réglages › Général).",
      "Avatar (\"windows\" = this computer's account picture, or a web address; empty = a person icon)": "Avatar (« windows » = la photo du compte de cet ordinateur, ou une adresse web ; vide = une icône de personne)",
      "Photo cards (3 columns x 2 rows, with the headline's picture)": "Cartes photo (3 colonnes x 2 lignes, avec l'image de l'article)",
      "AI sessions working": "Sessions IA en cours",
      "Sessions open": "Sessions ouvertes",
      "Waiting for you": "En attente de vous",
      "AI sessions summary": "Résumé des sessions IA",
      "Working, open and waiting sessions at a glance.": "Sessions en cours, ouvertes et en attente, en un coup d'œil.",
      "Events shown": "Événements affichés",
      "Use this computer's location (from its internet address, via ipwho.is)": "Utiliser la position de cet ordinateur (d'après son adresse internet, via ipwho.is)",
      "Top by market cap instead of the list (0 = use the list; up to 50)": "Top par capitalisation à la place de la liste (0 = utiliser la liste ; jusqu'à 50)",
      "Rows shown at once in the top": "Lignes affichées à la fois dans le top",
      "Seconds before the next rows (0 = no rotation)": "Secondes avant les lignes suivantes (0 = pas de rotation)"
    }
  }
}));
