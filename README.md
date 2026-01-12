
### Wichtig:
- **Alle Inhalte** befinden sich im Onepager `index.html`
- **CSS gehört ausschließlich in `css/`**
- **JavaScript ausschließlich in `js/`**
- **Schriften ausschließlich in `fonts/`**
- **Bilder ausschließlich in `images/`**

---

## Styling & Bootstrap

Das Layout basiert auf **Bootstrap** (Grid, Utilities, grundlegende Komponenten).  
Das eigene Styling liegt in `css/styles.css` und überschreibt bzw. ergänzt Bootstrap gezielt.

Bootstrap-Dokumentation:
- https://getbootstrap.com/
- https://getbootstrap.com/docs/

Wenn du Anpassungen vornehmen willst (Farben, Abstände, Typografie), geschieht das **primär über `styles.css`**.

---

## Fonts

Eigene Schriftarten können lokal eingebunden werden:

- Schriften liegen im Ordner `fonts/`
- Einbindung erfolgt per `@font-face` **oben in der CSS-Datei**
- Es werden **keine externen Font-CDNs benötigt**

So bleibt das Projekt offlinefähig und datenschutzfreundlich.

---

## JavaScript & Reveal-Effekt

Alle Skripte liegen im Ordner `js/`.

### reveal.js
`reveal.js` steuert den **Fade-in / Scroll-Reveal-Effekt**:

- Über die CSS-Klasse `.reveal`
- Die Klasse kann **beliebig auf Elemente angewendet** werden
- Das Script fügt beim Scrollen automatisch `.is-visible` hinzu

👉 Der Effekt ist optional und kann leicht entfernt oder erweitert werden.

---

## Meta-Dateien

Zusätzlich enthalten:

- `humans.txt` – Infos über das Projekt / die Ersteller:innen
- `robots.txt` – Steuerung für Suchmaschinen
- `sitemap.xml` – Sitemap für SEO
- `impressum.html` – rechtliche Seite (separat vom Onepager)

Alle diese Dateien können **frei angepasst oder ersetzt** werden.

---

## Benutzung & Bearbeitung

Um mit diesem Projekt zu arbeiten, brauchst du **keine Spezialsoftware**:

✅ Empfohlen:
- VS Code
- WebStorm
- Sublime Text
- Notepad++

❌ Nicht geeignet:
- Word
- LibreOffice
- Google Docs  
  (diese verändern HTML/CSS-Struktur!)

---

## Deployment / Hosting

Für den Betrieb reicht:

- **eine einfache Domain**
- **statisches Hosting** (z. B. GitHub Pages, Netlify, All-Inkl, Strato, IONOS, etc.)

Es wird **keine Datenbank**, **kein PHP** und **kein Server-Framework** benötigt.

---

## Ziel dieses Templates

- leicht verständlich
- anonym & neutral
- erweiterbar
- wartbar

Ideal als Ausgangspunkt für eine eigene Autor:innen-Website oder als Lernprojekt für HTML/CSS/Bootstrap.

---

Viel Spaß beim Anpassen
