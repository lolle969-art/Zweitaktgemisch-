# Deployment-Anleitung: GitHub + Netlify

Diese Anleitung zeigt dir, wie du die Zweitaktgemisch Web-App auf GitHub hochlädst und auf Netlify deployest.

## 📋 Voraussetzungen

- GitHub-Account (kostenlos auf [github.com](https://github.com))
- Netlify-Account (kostenlos auf [netlify.com](https://netlify.com))
- Git installiert auf deinem Computer
- Node.js 18+ installiert

## 🚀 Schritt 1: GitHub Repository erstellen

### 1.1 Neues Repository erstellen

1. Gehe zu [github.com/new](https://github.com/new)
2. Fülle folgende Felder aus:
   - **Repository name:** `zweitaktgemisch`
   - **Description:** `Eine Web-App zum Berechnen von 2-Takt-Mischungsverhältnissen für Mofas`
   - **Public/Private:** Wähle "Public" (damit Netlify zugreifen kann)
3. Klicke "Create repository"

### 1.2 Dein lokales Projekt zu GitHub hochladen

Öffne ein Terminal/Kommandozeile im Projekt-Verzeichnis und führe folgende Befehle aus:

```bash
# Git initialisieren (falls noch nicht geschehen)
git init

# Alle Dateien hinzufügen
git add .

# Ersten Commit erstellen
git commit -m "Initial commit: Zweitaktgemisch Web App"

# Branch zu 'main' umbenennen
git branch -M main

# Remote Repository hinzufügen
# WICHTIG: Ersetze 'dein-username' mit deinem GitHub-Benutzernamen!
git remote add origin https://github.com/dein-username/zweitaktgemisch.git

# Zu GitHub hochladen
git push -u origin main
```

**Fertig!** Dein Code ist jetzt auf GitHub. Überprüfe es unter `https://github.com/dein-username/zweitaktgemisch`

---

## 🌐 Schritt 2: Auf Netlify deployen

### 2.1 Netlify-Account verbinden

1. Gehe zu [netlify.com](https://netlify.com)
2. Klicke "Sign up" und wähle "GitHub"
3. Autorisiere Netlify, auf deine GitHub-Repositories zuzugreifen
4. Wähle "Only select repositories" und wähle `zweitaktgemisch`

### 2.2 Site erstellen und deployen

1. Nach der Autorisierung klickst du "Add new site"
2. Wähle "Import an existing project"
3. Wähle "GitHub" als Provider
4. Wähle dein `zweitaktgemisch` Repository
5. Konfiguriere die Build-Settings:
   - **Base directory:** (leer lassen)
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`
6. Klicke "Deploy site"

**Das war's!** Netlify baut und deployed deine App automatisch. Die URL sieht etwa so aus:
```
https://zweitaktgemisch-xyz.netlify.app
```

---

## 🔄 Automatische Updates

Sobald du Änderungen zu GitHub hochlädst, deployed Netlify automatisch die neue Version:

```bash
# Änderungen machen, dann:
git add .
git commit -m "Beschreibung der Änderung"
git push
```

Netlify erkennt den Push automatisch und startet einen neuen Build.

---

## 🎯 Optional: Custom Domain

Wenn du eine eigene Domain hast (z.B. `zweitaktgemisch.de`):

1. In Netlify-Dashboard: "Domain settings"
2. Klicke "Add custom domain"
3. Gib deine Domain ein
4. Folge den DNS-Anweisungen deines Domain-Providers

---

## 🐛 Troubleshooting

### Build schlägt fehl?

1. Überprüfe, dass `pnpm build` lokal funktioniert:
   ```bash
   pnpm install
   pnpm build
   ```

2. Überprüfe die Netlify Build-Logs im Dashboard

### App zeigt alte Version?

1. Erzwinge einen neuen Build in Netlify:
   - Dashboard → "Deploys" → "Trigger deploy" → "Deploy site"

2. Oder leere deinen Browser-Cache (Ctrl+Shift+Delete)

---

## 📚 Weitere Ressourcen

- [GitHub Dokumentation](https://docs.github.com)
- [Netlify Dokumentation](https://docs.netlify.com)
- [Git Cheat Sheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)

---

**Viel Erfolg beim Deployment! 🎉**
