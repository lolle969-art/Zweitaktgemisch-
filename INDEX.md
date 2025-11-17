# 📚 Zweitaktgemisch - Dokumentation & Übersicht

Willkommen! Hier findest du alle wichtigen Informationen zur Web-App.

---

## 🚀 Schneller Start

**Neue Nutzer?** Starte hier:

### 1️⃣ **[QUICK-START.md](./QUICK-START.md)** ⭐ START HIER!
   - 5 Minuten Anleitung
   - Kinderleicht
   - GitHub + Netlify in wenigen Klicks

### 2️⃣ **[GITHUB-NETLIFY-ANLEITUNG.md](./GITHUB-NETLIFY-ANLEITUNG.md)**
   - Detaillierte Schritt-für-Schritt Anleitung
   - Mit Screenshots und Erklärungen
   - Fehlerbehandlung

### 3️⃣ **[VIDEO-TUTORIALS.md](./VIDEO-TUTORIALS.md)**
   - Links zu YouTube Videos
   - Für visuelle Lerner

---

## 💻 Lokale Entwicklung

### Schnell starten:

**Windows:**
```bash
START.bat
```

**Mac/Linux:**
```bash
./START.sh
```

### Oder manuell:

```bash
pnpm install
pnpm dev
```

Die App läuft dann unter: **http://localhost:5173**

---

## 📖 Dokumentation

| Datei | Inhalt |
|-------|--------|
| **README.md** | Überblick über die App, Features, Technologie |
| **QUICK-START.md** | 5-Minuten Anleitung für GitHub + Netlify |
| **GITHUB-NETLIFY-ANLEITUNG.md** | Ausführliche Schritt-für-Schritt Anleitung |
| **DEPLOYMENT.md** | Technische Deployment-Details |
| **VIDEO-TUTORIALS.md** | Links zu YouTube Tutorials |
| **netlify.toml** | Netlify-Konfiguration (automatisch) |
| **.gitignore** | Git-Konfiguration (automatisch) |

---

## 🎯 Häufige Aufgaben

### "Ich möchte die App online stellen"
→ Lese **QUICK-START.md** oder **GITHUB-NETLIFY-ANLEITUNG.md**

### "Ich möchte lokal entwickeln"
→ Führe `./START.sh` oder `START.bat` aus

### "Ich möchte die App ändern"
→ Bearbeite die Dateien in `client/src/` und pushe zu GitHub

### "Ich möchte eine Custom Domain"
→ Siehe Abschnitt "Custom Domain" in **GITHUB-NETLIFY-ANLEITUNG.md**

### "Ich habe einen Fehler"
→ Siehe "Häufige Fehler & Lösungen" in **GITHUB-NETLIFY-ANLEITUNG.md**

---

## 📁 Projektstruktur

```
zweitaktgemisch/
├── client/                    # Frontend-Code
│   ├── src/
│   │   ├── pages/            # Seiten (Home, Collection, MofaDetail)
│   │   ├── components/       # Komponenten (Layout, PrintButton, etc.)
│   │   ├── data/             # Mofas und Mischungsdaten
│   │   └── App.tsx           # Routing
│   └── public/               # Statische Dateien (Bilder, etc.)
├── package.json              # Dependencies
├── vite.config.ts            # Vite-Konfiguration
├── tailwind.config.ts        # Tailwind-Konfiguration
├── netlify.toml              # Netlify-Konfiguration
├── README.md                 # Projekt-Übersicht
├── QUICK-START.md            # 5-Minuten Anleitung ⭐
├── GITHUB-NETLIFY-ANLEITUNG.md  # Ausführliche Anleitung
├── DEPLOYMENT.md             # Technische Details
├── VIDEO-TUTORIALS.md        # YouTube Links
├── START.sh                  # Start-Script (Mac/Linux)
├── START.bat                 # Start-Script (Windows)
└── INDEX.md                  # Diese Datei
```

---

## 🛠️ Technologie

- **Frontend:** React 19 + TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **Build:** Vite
- **Routing:** Wouter
- **Icons:** Lucide React
- **Deployment:** Netlify
- **Versionskontrolle:** Git + GitHub

---

## 📱 Features

✅ Schneller 2-Takt-Mischungsrechner
✅ Datenbank mit 10+ klassischen Mofas
✅ Historische Mischungsverhältnisse
✅ Druckfunktion
✅ iOS-Design mit Blau-Akzent
✅ Responsive (Mobile, Tablet, Desktop)
✅ Schnell & Offline-ready

---

## 🔗 Wichtige Links

- **GitHub:** https://github.com/
- **Netlify:** https://netlify.com
- **Vite:** https://vitejs.dev
- **React:** https://react.dev
- **Tailwind:** https://tailwindcss.com

---

## ❓ Häufig gestellte Fragen

**F: Kostet GitHub etwas?**
A: Nein, GitHub ist kostenlos für öffentliche Repositories.

**F: Kostet Netlify etwas?**
A: Nein, Netlify hat einen kostenlosen Plan mit unbegrenztem Deployment.

**F: Kann ich die App ändern?**
A: Ja! Bearbeite die Dateien und pushe zu GitHub. Netlify deployed automatisch.

**F: Kann ich eine Custom Domain verwenden?**
A: Ja! Siehe **GITHUB-NETLIFY-ANLEITUNG.md** → "Custom Domain"

**F: Wie lange dauert das Deployment?**
A: Normalerweise 2-3 Minuten nach dem Push.

---

## 🎓 Lernressourcen

- **Git Basics:** https://git-scm.com/book/de/v2
- **GitHub Docs:** https://docs.github.com
- **Netlify Docs:** https://docs.netlify.com
- **React Docs:** https://react.dev
- **Tailwind Docs:** https://tailwindcss.com/docs

---

## 💡 Tipps

1. **Vor dem ersten Push:** Überprüfe, dass `pnpm build` lokal funktioniert
2. **Commit-Nachrichten:** Schreibe aussagekräftige Nachrichten (z.B. "Add print button")
3. **Regelmäßig pushen:** Pushe deine Änderungen regelmäßig zu GitHub
4. **Netlify Logs:** Überprüfe die Netlify Logs, wenn der Build fehlschlägt

---

## 🚀 Nächste Schritte

1. Lese **QUICK-START.md** oder **GITHUB-NETLIFY-ANLEITUNG.md**
2. Erstelle einen GitHub Account
3. Erstelle ein Repository
4. Pushe deinen Code
5. Verbinde mit Netlify
6. Deine App ist online! 🎉

---

**Viel Erfolg! Bei Fragen schau in die entsprechende Dokumentation oder schau dir die Video-Tutorials an.** 🚀
