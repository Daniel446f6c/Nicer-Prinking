# 🥂 Nicer Prinking

[![Vite deploy to Pages](https://github.com/Daniel446f6c/Nicer-Prinking/actions/workflows/vite-deploy.yml/badge.svg)](https://github.com/Daniel446f6c/Nicer-Prinking/actions/workflows/vite-deploy.yml)

**Nicer Prinking** ist ein knalliges, modernes Party- und Trinkspiel für Erwachsene (18+) – optimiert für Smartphone, Tablet und Desktop direkt im Browser und als installierbare PWA.

🌐 **Live auf GitHub Pages:** [daniel446f6c.github.io/Nicer-Prinking](https://daniel446f6c.github.io/Nicer-Prinking/)

---

## ✨ Geplante & enthaltene Features

- **🔥 Knalliger Party-Look**: Dunkles Neon-Design mit Glas-Effekten, Animationen und hoher Lesbarkeit auch im Club- oder Wohnzimmer-Licht.
- **📱 Mobile-First & PWA**: Offline-fähig über `vite-plugin-pwa`, zum Startbildschirm hinzufügbar und reaktionsschnell.
- **🍻 Runden & Kategorien**: Spieler hinzufügen, Partymodus wählen und direkt loslegen.
- **🔞 Nur für Erwachsene (18+)**: Bitte trinkt verantwortungsbewusst – Wasser und alkoholfreie Alternativen zählen natürlich genauso.

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **PWA**: [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- **Deployment**: GitHub Actions → GitHub Pages (`/Nicer-Prinking/`)

## 🚀 Lokal starten

### Voraussetzungen

- [Node.js](https://nodejs.org/) (v20 oder höher empfohlen)
- [npm](https://www.npmjs.com/)

### Installation & Entwicklung

1. Repository klonen:
   ```bash
   git clone https://github.com/Daniel446f6c/Nicer-Prinking.git
   cd Nicer-Prinking
   ```

2. Abhängigkeiten installieren:
   ```bash
   npm install
   ```

3. Entwicklungsserver starten:
   ```bash
   npm run dev
   ```

4. Für Produktion bauen & testen:
   ```bash
   npm run build
   npm run preview
   ```

## 📂 Projektstruktur

- `public/`: App-Icons, `logo.svg`, Favicons und Open-Graph-Vorschaubild (`og-image.jpg`).
- `src/`: React-Komponenten, Styles (`index.css`) und App-Logik.
- `.github/workflows/vite-deploy.yml`: Automatischer Build und Deploy auf GitHub Pages bei Push auf `master`.

---

*Prost & viel Spaß beim Spielen! 🥂*
