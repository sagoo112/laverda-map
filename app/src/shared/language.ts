export type Language = "en" | "de";
type Values = Record<string, string | number>;
export type Translate = (message: string, values?: Values, fallback?: string) => string;

const german: Readonly<Record<string, string>> = {
  Explore: "Entdecken",
  Resources: "Ressourcen",
  Club: "Club",
  Settings: "Einstellungen",
  Language: "Sprache",
  "Laverda logo": "Laverda-Logo",
  "Welcome to Laverda": "Willkommen bei Laverda",
  "Sign in with your club account.": "Melde dich mit deinem Clubkonto an.",
  "Checking access": "Zugang wird geprüft",
  "Verify access": "Zugang prüfen",
  "Sign out": "Abmelden",
  "An API address must be configured before signing in.":
    "Für die Anmeldung muss eine API-Adresse eingerichtet sein.",
  Username: "Benutzername",
  Password: "Passwort",
  "Signing in…": "Anmeldung läuft…",
  "Sign in": "Anmelden",
  "Access is checked by the server. An internet connection is required.":
    "Der Server prüft den Zugang. Dafür brauchst du eine Internetverbindung.",
  "Saved sign-in could not be removed. Please check device storage.":
    "Die gespeicherte Anmeldung konnte nicht entfernt werden. Prüfe den Gerätespeicher.",
  "Connect to the API to verify your access, then try again.":
    "Verbinde dich mit der API und versuche die Zugangsprüfung erneut.",
  "Saved sign-in could not be read. Please sign in again.":
    "Die gespeicherte Anmeldung konnte nicht gelesen werden. Melde dich erneut an.",
  "Incorrect username or password.": "Benutzername oder Passwort ist falsch.",
  "Too many attempts. Please try again in 15 minutes.":
    "Zu viele Versuche. Probiere es in 15 Minuten erneut.",
  "Sign-in failed. Check the API connection and try again.":
    "Die Anmeldung ist fehlgeschlagen. Prüfe die API-Verbindung und versuche es erneut.",
  "For the love of Laverda.": "Aus Liebe zu Laverda.",
  "People, places and knowledge that keep our motorcycles on the road.":
    "Menschen, Orte und Wissen, die unsere Motorräder auf der Strasse halten.",
  "directory entries": "Verzeichniseinträge",
  countries: "Länder",
  "Contact & suggestions": "Kontakt und Vorschläge",
  "Know a workshop, club or collection? Help fellow riders find it. Share its website and accurate location with the club.":
    "Kennst du eine Werkstatt, einen Club oder eine Sammlung? Teile die Website und den genauen Standort mit dem Club, damit andere sie finden.",
  " · placeholder; recipient not configured yet": " · Platzhalter, Empfänger noch offen",
  "Email drafts open without a recipient until the club address is configured. Add the real recipient before sending.":
    "E-Mail-Entwürfe öffnen ohne Empfänger, bis die Clubadresse eingerichtet ist. Ergänze die Adresse vor dem Senden.",
  "Contact the club": "Club kontaktieren",
  "Laverda app enquiry": "Anfrage zur Laverda-App",
  "Hello Laverda team,\n\n": "Hallo Laverda-Team,\n\n",
  "Could not open email": "E-Mail konnte nicht geöffnet werden",
  "Please set up an email app.": "Bitte richte eine E-Mail-App ein.",
  "Suggest a new entry": "Neuen Eintrag vorschlagen",
  "Use online API": "Online-API verwenden",
  "Requires internet access": "Benötigt Internetzugang",
  "Using local places.json": "Verwendet die lokale places.json",
  "Offline & privacy": "Offline und Datenschutz",
  "The local directory is included in the app. Online results are kept in memory. Your bookmarks and data source preference are saved on this device.":
    "Das lokale Verzeichnis ist in der App enthalten. Online-Ergebnisse bleiben im Arbeitsspeicher. Deine Favoriten und die gewählte Datenquelle werden auf diesem Gerät gespeichert.",
  "Location is optional. When you choose Near me, the app uses your position to sort places on your device. The app does not save your position or send it to the club API.":
    "Der Standort ist freiwillig. Wenn du «In meiner Nähe» wählst, sortiert die App die Orte auf deinem Gerät nach Entfernung. Dein Standort wird weder gespeichert noch an die Club-API gesendet.",
  "Always confirm opening hours and visiting arrangements before travelling.":
    "Kläre Öffnungszeiten und Besuchsmöglichkeiten vor der Anfahrt ab.",
  "Privacy policy": "Datenschutzerklärung",
  "No saved matches": "Keine passenden Favoriten",
  "No places found": "Keine Orte gefunden",
  "Bookmark a place to keep it here. Your search and filters also apply to saved places.":
    "Speichere einen Ort als Favorit, um ihn hier zu finden. Suche und Filter gelten auch für deine Favoriten.",
  "Try a different name, country or category.":
    "Versuche es mit einem anderen Namen, Land oder einer anderen Kategorie.",
  "Clear filters": "Filter zurücksetzen",
  "Map view": "Kartenansicht",
  "List view": "Listenansicht",
  "Search places": "Orte suchen",
  "Search places or countries": "Orte oder Länder suchen",
  "Saved places": "Gespeicherte Orte",
  Saved: "Favoriten",
  "Clear distance": "Entfernung zurücksetzen",
  "Near me": "In meiner Nähe",
  "View entries without map locations": "Einträge ohne Kartenposition anzeigen",
  "Show results on map": "Ergebnisse auf der Karte anzeigen",
  "Nearest first · straight-line distances, not riding routes.":
    "Nächste Orte zuerst · Entfernungen als Luftlinie.",
  "{count} place": "{count} Ort",
  "{count} places": "{count} Orte",
  " · {count} on map": " · {count} auf der Karte",
  "{count} more entry in List": "{count} weiterer Eintrag in der Liste",
  "{count} more entries in List": "{count} weitere Einträge in der Liste",
  "Knowledge from the Laverda community.": "Wissen aus der Laverda-Gemeinschaft.",
  "Search resources": "Ressourcen suchen",
  "Search blogs, forums and registries": "Blogs, Foren und Register suchen",
  "No resources found": "Keine Ressourcen gefunden",
  "Try another keyword or category.":
    "Versuche einen anderen Suchbegriff oder eine andere Kategorie.",
  "{count} independent website": "{count} unabhängige Website",
  "{count} independent websites": "{count} unabhängige Websites",
  All: "Alle",
  Clubs: "Clubs",
  Workshops: "Werkstätten",
  Museums: "Museen",
  Collections: "Sammlungen",
  Blogs: "Blogs",
  Forums: "Foren",
  Registries: "Register",
  Shops: "Händler",
  Events: "Veranstaltungen",
  Other: "Sonstige",
  "The directory is ready.": "Das Verzeichnis ist bereit.",
  "The map is not configured in this build. All places are available in the list.":
    "Die Karte ist in dieser App-Version nicht eingerichtet. Alle Orte stehen in der Liste bereit.",
  "Browse places": "Orte ansehen",
  "Explore the directory": "Verzeichnis entdecken",
  "Choose List to browse places here. The interactive map is available in the Android and iOS app.":
    "Wähle die Listenansicht. Die interaktive Karte gibt es in der Android- und iOS-App.",
  "Laverda club": "Laverda-Club",
  "{count} places here": "{count} Orte an diesem Standort",
  "Close places at this location": "Orte an diesem Standort schliessen",
  "View {name}": "{name} ansehen",
  "Save {name}": "{name} speichern",
  "Unsave {name}": "{name} aus den Favoriten entfernen",
  "About {distance} km away · straight line": "Rund {distance} km Luftlinie",
  "Remove from saved": "Aus den Favoriten entfernen",
  "Save place": "Ort speichern",
  "Collapse details": "Details einklappen",
  "Expand details": "Details ausklappen",
  "Close place details": "Ortsdetails schliessen",
  "Approximate location. Confirm the address before travelling.":
    "Ungefährer Standort. Prüfe die Adresse vor der Anfahrt.",
  Navigate: "Route öffnen",
  "Visit website": "Website besuchen",
  "Last checked {date}": "Zuletzt geprüft am {date}",
  "Location not specified": "Standort nicht angegeben",
  "Online resource": "Online-Ressource",
  "Country only · ": "Nur Land · ",
  "Approximate location": "Ungefährer Standort",
  "Clear search": "Suche leeren",
  "Local directory": "Lokales Verzeichnis",
  "Online directory": "Online-Verzeichnis",
  "Loading online directory…": "Online-Verzeichnis wird geladen…",
  "Refresh places": "Orte aktualisieren",
  Refresh: "Aktualisieren",
  "Connect to the internet or switch to local places in Club settings.":
    "Verbinde dich mit dem Internet oder wechsle in den Club-Einstellungen zum lokalen Verzeichnis.",
  "The online directory is unavailable. Switch to local places in Club settings.":
    "Das Online-Verzeichnis ist nicht erreichbar. Wechsle in den Club-Einstellungen zum lokalen Verzeichnis.",
  "Saved places could not be loaded. Try reopening the app.":
    "Favoriten konnten nicht geladen werden. Öffne die App erneut.",
  "Could not restore the data source. Using the online directory.":
    "Die Datenquelle konnte nicht wiederhergestellt werden. Das Online-Verzeichnis wird verwendet.",
  "Old directory data could not be removed. Please clear app storage.":
    "Alte Verzeichnisdaten konnten nicht entfernt werden. Leere den App-Speicher.",
  "Device storage is unavailable. Changes may not survive a restart.":
    "Der Gerätespeicher ist nicht verfügbar. Änderungen können beim Neustart verloren gehen.",
  "Could not save the data source on this device.":
    "Die Datenquelle konnte nicht auf dem Gerät gespeichert werden.",
  "Could not save favourites on this device.":
    "Favoriten konnten nicht auf dem Gerät gespeichert werden.",
  "Online request failed.": "Die Online-Abfrage ist fehlgeschlagen.",
  "Location is optional": "Der Standort ist freiwillig",
  "You can still search every place. Enable location in your device settings to sort nearby destinations.":
    "Du kannst weiterhin alle Orte suchen. Aktiviere den Standort in deinen Geräteeinstellungen, um die Orte nach Entfernung zu sortieren.",
  "Location unavailable": "Standort nicht verfügbar",
  "Check your device location settings and try again. You can still browse the directory.":
    "Prüfe die Standorteinstellungen deines Geräts und versuche es erneut. Das Verzeichnis bleibt erreichbar.",
  "Website unavailable": "Website nicht verfügbar",
  "No valid website address is available.": "Es ist keine gültige Webadresse verfügbar.",
  "Could not open website": "Website konnte nicht geöffnet werden",
  "Please check your connection and try again.": "Prüfe deine Verbindung und versuche es erneut.",
  "Could not open directions": "Route konnte nicht geöffnet werden",
  "Please check that a maps app or browser is available.":
    "Prüfe, ob eine Karten-App oder ein Browser verfügbar ist.",
  "Your name *": "Dein Name *",
  "Your email *": "Deine E-Mail-Adresse *",
  "Place name *": "Name des Orts *",
  "Country code *": "Ländercode *",
  Website: "Website",
  Description: "Beschreibung",
  Address: "Adresse",
  "Category description": "Kategoriebeschreibung",
  Tags: "Schlagwörter",
  "Comma-separated; up to 20 tags": "Mit Kommas trennen, bis zu 20 Schlagwörter",
  Latitude: "Breitengrad",
  Longitude: "Längengrad",
  "For example 46.948": "Zum Beispiel 46.948",
  "For example 7.447": "Zum Beispiel 7.447",
  "Location label": "Standortbezeichnung",
  "Coordinate source": "Quelle der Koordinaten",
  "Navigation URL": "Navigationslink",
  "Optional https:// link": "Optionaler https://-Link",
  "Link type": "Linktyp",
  Priority: "Priorität",
  "Last checked": "Zuletzt geprüft",
  "YYYY-MM-DD; leave empty if unknown": "JJJJ-MM-TT, bei Unklarheit leer lassen",
  "Check the required fields, country code, links, date and coordinate ranges.":
    "Prüfe die Pflichtfelder, den Ländercode, die Links, das Datum und die Koordinaten.",
  "Add a website or address so the club can verify the place.":
    "Gib eine Website oder Adresse an, damit der Club den Ort prüfen kann.",
  "Use complete http:// or https:// links without embedded passwords.":
    "Verwende vollständige http://- oder https://-Links ohne eingebettete Passwörter.",
  "Choose exact/approximate and enter both coordinates, or leave both empty with no map location.":
    "Wähle «Genau» oder «Ungefähr» und gib beide Koordinaten ein. Wähle «Ohne Koordinaten», wenn beide Felder leer bleiben.",
  "Laverda entry proposal: ": "Laverda-Eintragsvorschlag: ",
  "Please review this entry before publication.\nFrom: ":
    "Bitte prüft diesen Eintrag vor der Veröffentlichung.\nVon: ",
  "A places.json-compatible JSON file is attached. The entry is hidden, pending and unverified until approved.\n\n":
    "Eine mit places.json kompatible JSON-Datei ist angehängt. Der Eintrag bleibt bis zur Freigabe verborgen und ungeprüft.\n\n",
  "Email draft opened": "E-Mail-Entwurf geöffnet",
  "Review the recipient and attachment in your email app, then send it there. Delivery is not confirmed by this app.":
    "Prüfe Empfänger und Anhang in deiner E-Mail-App und sende die Nachricht dort. Die Laverda-App kann die Zustellung nicht bestätigen.",
  "The email draft could not be opened.": "Der E-Mail-Entwurf konnte nicht geöffnet werden.",
  "No email app is available. Set up an email account first. Your form remains available.":
    "Es ist keine E-Mail-App verfügbar. Richte zuerst ein E-Mail-Konto ein. Deine Formulareingaben bleiben erhalten.",
  "RECIPIENT NOT CONFIGURED: please add the club email address before sending.\n\n":
    "EMPFÄNGER FEHLT: Ergänze die Clubadresse vor dem Senden.\n\n",
  "Fill in what you know. Required fields have *. Nothing is published automatically. Your contact details appear in the email only, outside the directory JSON.":
    "Gib an, was du weisst. Pflichtfelder sind mit * markiert. Der Club entscheidet über die Veröffentlichung. Deine Kontaktdaten stehen nur in der E-Mail.",
  "Entry type": "Eintragsart",
  "Map location": "Kartenstandort",
  "No coordinates": "Ohne Koordinaten",
  Exact: "Genau",
  Approximate: "Ungefähr",
  "Include a website or address so the club can verify the entry.":
    "Gib eine Website oder Adresse an, damit der Club den Eintrag prüfen kann.",
  "Fewer details": "Weniger Angaben",
  "More details (optional)": "Weitere Angaben (optional)",
  "Prepare proposal email": "E-Mail-Vorschlag vorbereiten",
  "Review JSON · select text to copy if no mail app is available":
    "JSON prüfen · bei Bedarf Text zum Kopieren markieren",
  "Close proposal": "Vorschlag schliessen",
  Austria: "Österreich",
  Australia: "Australien",
  Canada: "Kanada",
  Switzerland: "Schweiz",
  Germany: "Deutschland",
  Denmark: "Dänemark",
  Spain: "Spanien",
  Finland: "Finnland",
  France: "Frankreich",
  "United Kingdom": "Vereinigtes Königreich",
  Italy: "Italien",
  Netherlands: "Niederlande",
  Sweden: "Schweden",
  "Could not save the language preference.":
    "Die Spracheinstellung konnte nicht gespeichert werden.",
};

export function translate(language: Language, message: string, values?: Values, fallback?: string) {
  const localized =
    language === "de"
      ? Object.prototype.hasOwnProperty.call(german, message)
        ? german[message]
        : (fallback && german[fallback]) || message
      : message;
  return values
    ? localized.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match))
    : localized;
}
