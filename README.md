# Portfolio Daniel Büker

Statische Website mit [Astro](https://docs.astro.build) und normalem CSS.

| Befehl            | Wirkung                                         |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Einmalig: installiert Astro                     |
| `npm run dev`     | Vorschau unter `http://localhost:4321`          |
| `npm run build`   | Erzeugt die fertige Website im Ordner `dist/`   |
| `npm run preview` | Zeigt die fertige Website aus `dist/` an        |
| `npm run check`   | Prüft den Code auf Fehler und einheitliche Form |
| `npm run format`  | Bringt den Code in einheitliche Form            |

## Aufbau

- `src/pages/`: eine Datei pro Seite, der Dateiname ist die URL
- `src/components/`: wiederverwendete Bausteine, jeweils mit eigenem CSS
- `src/components/Case*.astro`: Bausteine, die nur die Projektseiten nutzen
- `src/components/Section.astro`: Abschnitt mit Headline, Text und Inhalt, für alle Seiten
- `src/components/TextRow.astro`: Zeile mit Überschrift, Text und Linie
- `src/projects.ts`: Name, Bild und Text der Projekte, für die Startseite und „Next project“
- `src/gradients.ts`: Verläufe hinter den Bildern auf der HEK-Seite
- `src/layouts/Layout.astro`: Rahmen aller Seiten mit Menü, Footer und Seitenübergang
- `src/scripts/`: Code, den mehrere Bausteine nutzen, zum Beispiel das sanfte Scrollen
- `src/styles/global.css`: alle Tokens (Farben, Abstände, Radien, Dauer), Textstile, `.container`, `.tile` und Hover-Effekt
- `src/assets/`: Bilder und Schriften, Bilder werden beim Build automatisch verkleinert

## Regeln

- Abstände, Farben, Radien und Dauer kommen immer aus den Tokens in `global.css`, Schriften aus den `text-`Klassen.
- Jede Seite braucht `title` und `description` im `<Layout>`.
- Den Abstand zwischen Abschnitten setzt `Layout.astro`, nicht die einzelnen Bausteine.
