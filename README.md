# Zweitaktgemisch - Web App

Eine moderne Web-App zum Berechnen von 2-Takt-Mischungsverhältnissen für klassische Mofas und Roller. Mit iOS-Styling, Druckfunktion und einer umfangreichen Sammlung historischer Mischungsdaten.

## Features

- 🧮 **Schneller Mischungsrechner** - Berechne sofort die richtige Ölmenge
- 📚 **Mofa-Datenbank** - 10+ klassische Mofas mit historischen Daten
- 🎨 **iOS-Design** - Modernes, benutzerfreundliches Interface
- 🖨️ **Druckfunktion** - Berechnung ausdrucken oder als PDF speichern
- 📱 **Responsive** - Funktioniert auf Desktop, Tablet und Mobile
- ⚡ **Schnell** - Vite-basierte Performance

## Technologie-Stack

- **Frontend:** React 19 + TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Build:** Vite
- **Routing:** Wouter
- **Icons:** Lucide React

## Installation & Lokale Entwicklung

### Voraussetzungen
- Node.js 18+ und npm/pnpm

### Setup

```bash
# Repository klonen
git clone https://github.com/dein-username/zweitaktgemisch.git
cd zweitaktgemisch

# Dependencies installieren
pnpm install

# Entwicklungsserver starten
pnpm dev
```

Die App läuft dann unter `http://localhost:5173`

## Deployment auf Netlify

### Schritt 1: GitHub Repository erstellen

1. Gehe zu [github.com/new](https://github.com/new)
2. Repository-Name: `zweitaktgemisch`
3. Beschreibung: `Eine Web-App zum Berechnen von 2-Takt-Mischungsverhältnissen`
4. Wähle "Public"
5. Klicke "Create repository"

### Schritt 2: Code zu GitHub hochladen

```bash
# Im Projekt-Verzeichnis
git init
git add .
git commit -m "Initial commit: Zweitaktgemisch Web App"
git branch -M main
git remote add origin https://github.com/dein-username/zweitaktgemisch.git
git push -u origin main
```

### Schritt 3: Netlify Deployment

1. Gehe zu [netlify.com](https://netlify.com)
2. Melde dich an oder registriere dich
3. Klicke "Add new site" → "Import an existing project"
4. Wähle "GitHub" als Provider
5. Wähle dein `zweitaktgemisch` Repository
6. Konfiguriere die Build-Settings:
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`
7. Klicke "Deploy site"

Fertig! Deine App ist jetzt live auf einer Netlify-URL wie `zweitaktgemisch-xyz.netlify.app`

### Schritt 4: Custom Domain (Optional)

1. In Netlify-Dashboard: "Domain settings"
2. Klicke "Add custom domain"
3. Gib deine Domain ein (z.B. `zweitaktgemisch.de`)
4. Folge den DNS-Anweisungen

## Projektstruktur

```
zweitaktgemisch/
├── client/
│   ├── src/
│   │   ├── pages/          # Seiten-Komponenten
│   │   ├── components/     # Wiederverwendbare Komponenten
│   │   ├── data/           # Mofas und Mischungsdaten
│   │   ├── App.tsx         # Routing
│   │   └── index.css       # Globale Styles
│   ├── public/             # Statische Assets
│   └── index.html
├── package.json
└── README.md
```

## Verfügbare Scripts

```bash
# Entwicklungsserver
pnpm dev

# Production Build
pnpm build

# Vorschau des Production Builds
pnpm preview

# Linting
pnpm lint
```

## Mofas in der Sammlung

- Puch Maxi N, S, MV
- Zündapp CS 50
- Kreidler Florett
- Simson S50
- Vespa 50
- Piaggio Ciao
- Hercules Prima
- Mobylette AV88

## Mischungsverhältnisse

Die App unterstützt verschiedene Mischungsverhältnisse:

- **1:50** (20 ml Öl pro Liter) - Standard für moderne Mofas
- **1:33** (30 ml Öl pro Liter) - Für sportliche Fahrweise
- **1:25** (40 ml Öl pro Liter) - Historisches Verhältnis
- **1:100** (10 ml Öl pro Liter) - Mit synthetischem Öl

## Lizenz

MIT - Siehe LICENSE Datei

## Autor

LeoLu

## Support

Für Fragen oder Probleme öffne ein Issue auf GitHub.

---

**Hinweis:** Diese App dient nur zu Informationszwecken. Beachte immer die Herstellerangaben für dein spezifisches Mofa-Modell.
