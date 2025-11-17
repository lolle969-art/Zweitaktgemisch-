# 🚀 QUICK START - GitHub & Netlify in 5 Minuten

Diese Anleitung ist **kinderleicht** - folge einfach den Schritten!

---

## 📝 SCHRITT 1: GitHub Account erstellen (2 Minuten)

1. Gehe zu **https://github.com/signup**
2. Gib ein:
   - **Email:** Deine E-Mail-Adresse
   - **Password:** Ein sicheres Passwort
   - **Username:** Dein GitHub-Name (z.B. `dein-name`)
3. Klicke **"Create account"**
4. Bestätige deine E-Mail

✅ **Fertig! Du hast einen GitHub Account.**

---

## 📤 SCHRITT 2: Code zu GitHub hochladen (2 Minuten)

### 2.1 GitHub Repository erstellen

1. Gehe zu **https://github.com/new**
2. Fülle aus:
   - **Repository name:** `zweitaktgemisch`
   - **Description:** `2-Takt Mischungsrechner für Mofas`
   - Wähle **"Public"**
3. Klicke **"Create repository"**

### 2.2 Code hochladen

Öffne dein Terminal/Kommandozeile im Projekt-Ordner und kopiere diese Befehle:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/zweitaktgemisch.git
git push -u origin main
```

**Wichtig:** Ersetze `DEIN-USERNAME` mit deinem GitHub-Benutzernamen!

✅ **Fertig! Dein Code ist auf GitHub.**

---

## 🌐 SCHRITT 3: Auf Netlify deployen (1 Minute)

### 3.1 Netlify Account erstellen

1. Gehe zu **https://netlify.com**
2. Klicke **"Sign up"**
3. Wähle **"GitHub"**
4. Autorisiere Netlify

### 3.2 Site deployen

1. Nach Login klickst du **"Add new site"**
2. Wähle **"Import an existing project"**
3. Wähle **"GitHub"**
4. Wähle dein **`zweitaktgemisch`** Repository
5. Bei den Build-Settings:
   - **Build command:** `pnpm build`
   - **Publish directory:** `dist`
6. Klicke **"Deploy site"**

✅ **Fertig! Deine App ist live!**

Deine URL sieht so aus: `https://zweitaktgemisch-xyz.netlify.app`

---

## 🔄 SCHRITT 4: Änderungen hochladen (Zukunft)

Wenn du Änderungen machst:

```bash
git add .
git commit -m "Beschreibung der Änderung"
git push
```

**Das war's!** Netlify deployed automatisch die neue Version.

---

## ❓ Häufige Fragen

### "Wo finde ich meine GitHub-Daten?"
- Gehe zu **https://github.com/settings/profile**

### "Wie heißt mein Repository?"
- Gehe zu **https://github.com/dein-username**
- Dort siehst du `zweitaktgemisch`

### "Warum funktioniert es nicht?"
1. Überprüfe, dass du `DEIN-USERNAME` ersetzt hast
2. Überprüfe die Netlify Build-Logs (Dashboard → Deploys)
3. Warte 2-3 Minuten nach dem Push

### "Kann ich die Domain ändern?"
Ja! In Netlify:
1. Dashboard → Domain settings
2. "Add custom domain"
3. Gib deine Domain ein (z.B. `zweitaktgemisch.de`)

---

## 📚 Weitere Hilfe

- [GitHub Hilfe](https://docs.github.com)
- [Netlify Hilfe](https://docs.netlify.com)
- [Git Befehle](https://git-scm.com/book/de/v2)

---

**Du schaffst das! 💪**
