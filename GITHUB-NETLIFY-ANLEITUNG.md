# 📖 Vollständige Anleitung: GitHub + Netlify Deployment

**Geschätzte Zeit: 10 Minuten**

---

## 🎯 Ziel

Deine "Zweitaktgemisch" Web-App online stellen, damit jeder sie nutzen kann.

---

## 📋 Was du brauchst

- ✅ Einen Computer mit Internet
- ✅ Diesen Projekt-Ordner
- ✅ 10 Minuten Zeit
- ✅ Keine technischen Kenntnisse nötig!

---

# 🔴 TEIL 1: GitHub (5 Minuten)

## Schritt 1.1: GitHub Account erstellen

1. Öffne **https://github.com/signup** in deinem Browser
2. Gib folgende Daten ein:
   ```
   Email:    deine-email@example.com
   Password: Ein sicheres Passwort (z.B. Mein$icheres123)
   Username: dein-name (z.B. max-mueller)
   ```
3. Klicke **"Create account"**
4. Bestätige deine E-Mail (Check dein Postfach)

**✅ Du hast einen GitHub Account!**

---

## Schritt 1.2: Neues Repository erstellen

1. Gehe zu **https://github.com/new**
2. Fülle das Formular aus:
   ```
   Repository name:  zweitaktgemisch
   Description:      2-Takt Mischungsrechner für Mofas
   Public/Private:   Wähle "Public" ⭕
   ```
3. Klicke **"Create repository"**

**✅ Dein Repository ist erstellt!**

---

## Schritt 1.3: Code hochladen (Wichtigster Schritt!)

1. Öffne ein **Terminal/Kommandozeile**
   - **Windows:** Drücke `Win + R`, gib `cmd` ein, Enter
   - **Mac:** Spotlight (Cmd + Space), gib `terminal` ein, Enter
   - **Linux:** Öffne Terminal

2. Navigiere zum Projekt-Ordner:
   ```bash
   cd /pfad/zum/zweitaktgemisch
   ```

3. Kopiere diese Befehle **einzeln** und drücke Enter nach jedem:

   ```bash
   git init
   ```
   
   ```bash
   git add .
   ```
   
   ```bash
   git commit -m "Initial commit: Zweitaktgemisch"
   ```
   
   ```bash
   git branch -M main
   ```
   
   ```bash
   git remote add origin https://github.com/DEIN-USERNAME/zweitaktgemisch.git
   ```
   
   ⚠️ **WICHTIG:** Ersetze `DEIN-USERNAME` mit deinem GitHub-Benutzernamen!
   
   Beispiel: `https://github.com/max-mueller/zweitaktgemisch.git`
   
   ```bash
   git push -u origin main
   ```

4. Gib deine GitHub-Daten ein, wenn gefragt:
   - **Username:** Dein GitHub-Benutzername
   - **Password:** Dein GitHub-Passwort (oder Token)

**✅ Dein Code ist auf GitHub!**

---

# 🔵 TEIL 2: Netlify (3 Minuten)

## Schritt 2.1: Netlify Account erstellen

1. Gehe zu **https://netlify.com**
2. Klicke oben rechts **"Sign up"**
3. Wähle **"GitHub"**
4. Klicke **"Authorize Netlify"**
5. Gib deine GitHub-Daten ein

**✅ Du hast einen Netlify Account!**

---

## Schritt 2.2: App deployen

1. Nach dem Login siehst du das Netlify Dashboard
2. Klicke **"Add new site"**
3. Wähle **"Import an existing project"**
4. Wähle **"GitHub"** als Provider
5. Suche und wähle `zweitaktgemisch` Repository
6. Überprüfe die Build-Settings:
   ```
   Base directory:      (leer lassen)
   Build command:       pnpm build
   Publish directory:   dist
   ```
7. Klicke **"Deploy site"**

**Warte 2-3 Minuten...**

**✅ Deine App ist online!**

---

## Schritt 2.3: Deine App öffnen

1. Nach dem Deployment siehst du eine URL wie:
   ```
   https://zweitaktgemisch-xyz.netlify.app
   ```

2. Klicke darauf und teste deine App! 🎉

---

# 🟢 TEIL 3: Zukünftige Updates (1 Minute)

Wenn du Änderungen machst:

1. Öffne Terminal im Projekt-Ordner
2. Führe aus:
   ```bash
   git add .
   git commit -m "Beschreibung der Änderung"
   git push
   ```

3. Netlify erkennt den Push automatisch und deployed die neue Version!

---

# ⚠️ Häufige Fehler & Lösungen

## Fehler: "fatal: not a git repository"

**Lösung:** Du bist nicht im richtigen Ordner
```bash
# Überprüfe, dass du im Projekt-Ordner bist
cd /pfad/zum/zweitaktgemisch
ls  # Sollte "package.json" zeigen
```

## Fehler: "fatal: 'origin' does not appear to be a 'git' repository"

**Lösung:** Du hast den Benutzernamen nicht ersetzt
```bash
# Überprüfe die URL
git remote -v
# Sollte dein Username enthalten, z.B. max-mueller
```

## Fehler: "Build failed on Netlify"

**Lösung:** 
1. Gehe zu Netlify Dashboard
2. Klicke "Deploys"
3. Klicke auf den fehlgeschlagenen Deploy
4. Schau dir die Logs an
5. Überprüfe, dass `pnpm build` lokal funktioniert:
   ```bash
   pnpm install
   pnpm build
   ```

## Fehler: "Permission denied (publickey)"

**Lösung:** GitHub-SSH-Keys einrichten
```bash
# Verwende HTTPS statt SSH
git remote set-url origin https://github.com/DEIN-USERNAME/zweitaktgemisch.git
git push
```

---

# 🎨 Optional: Custom Domain

Wenn du eine eigene Domain hast (z.B. `zweitaktgemisch.de`):

1. Kaufe eine Domain bei:
   - GoDaddy
   - Namecheap
   - Strato
   - Oder deinem Hoster

2. In Netlify Dashboard:
   - Gehe zu "Domain settings"
   - Klicke "Add custom domain"
   - Gib deine Domain ein
   - Folge den DNS-Anweisungen

---

# ✅ Checkliste

- [ ] GitHub Account erstellt
- [ ] Repository `zweitaktgemisch` erstellt
- [ ] Code zu GitHub hochgeladen (`git push`)
- [ ] Netlify Account erstellt
- [ ] App auf Netlify deployed
- [ ] App unter `https://zweitaktgemisch-xyz.netlify.app` erreichbar
- [ ] App getestet und funktioniert

---

# 🎉 Glückwunsch!

Deine App ist jetzt online und jeder kann sie nutzen!

**Nächste Schritte:**
- Teile die URL mit Freunden
- Mache weitere Änderungen und pushe sie
- Füge eine Custom Domain hinzu

---

# 📞 Hilfe

Wenn etwas nicht funktioniert:

1. **GitHub Hilfe:** https://docs.github.com
2. **Netlify Hilfe:** https://docs.netlify.com
3. **Git Befehle:** https://git-scm.com/book/de/v2

---

**Viel Erfolg! 🚀**
