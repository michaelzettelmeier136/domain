# Prompt für Claude Code

Kopiere den folgenden Block und gib ihn Claude Code als ersten Auftrag in deinem Projektordner (dort, wo `index.html` und `portrait.jpg` liegen).

---

Ich habe eine Freelancer-Homepage für mich als SEA- und Web-Analytics-Berater als einzelne `index.html`-Datei (inline CSS und JS) gebaut. Sie soll jetzt zu einem echten, deploybaren Projekt werden und ich möchte sie unter der Domain `michael-zettelmeier.de` live schalten.

## Ausgangslage

Die Datei `index.html` enthält bereits das fertige Design und die finalen Texte. Bitte nichts inhaltlich umschreiben, nur technisch sauber weiterentwickeln.

**Design-System (bitte beibehalten):**
- Farben: Navy `#16324f` (Primär), Navy Deep `#0e2238`, Steel `#3d5a75`, Accent-Blau `#2e6da4`, Paper `#ffffff`, Paper Alt `#f4f6f8`, Line `#dde3e8`, Text Soft `#5b6b7c`
- Typografie: Headlines in "Source Serif 4" (Serif), Fließtext in "Inter" (Sans)
- Stil: klassisch-seriös, Business/Consulting-Anmutung, keine verspielten Elemente, kein Schlagschatten-Look
- Layout: One-Page mit Sections Hero, Leistungen, Über mich, Ablauf, Kontakt

**Kontaktdaten:**
- E-Mail: michael.zettelmeier@gmail.com
- LinkedIn: https://www.linkedin.com/in/michael-zettelmeier/
- Zieldomain: michael-zettelmeier.de (noch zu registrieren)

## Was ich von dir brauche

1. **Projektstruktur aufsetzen**: Aus der einzelnen HTML-Datei ein sauberes, wartbares Setup machen (z. B. einfaches statisches Projekt mit getrennter CSS-Datei, oder falls sinnvoll ein leichtgewichtiges Framework wie Astro. Bitte kurz Vor- und Nachteile nennen und meine Präferenz erfragen, bevor du dich festlegst. Ich brauche keine Overengineering-Lösung für eine One-Page-Seite).

2. **Kontaktformular funktionsfähig machen**: Aktuell nutzt das Formular einen `mailto:`-Fallback. Das soll ein echtes Formular werden, das Nachrichten zuverlässig zustellt (z. B. über einen Formular-Service wie Formspree, oder eine kleine Serverless-Function, wenn ich auf Vercel/Netlify deploye). Bitte Optionen mit Aufwand/Kosten kurz gegenüberstellen.

3. **Rechtliches ergänzen**: Impressum- und Datenschutz-Seiten fehlen noch komplett (nur Platzhalter-Links vorhanden). Bitte je eine einfache Unterseite mit sauberer Struktur anlegen, ich fülle die Inhalte danach selbst (Pflichtangaben nach TMG/DSGVO, da ich als Freelancer in Deutschland tätig bin).

4. **SEO- und Meta-Basics**: Title/Description/OG-Tags, Favicon, sitemap.xml, robots.txt.

5. **Performance und Barrierefreiheit prüfen**: Lighthouse-Check, insbesondere Ladezeit der Google Fonts, Kontrastwerte, Tastaturbedienbarkeit (Fokus-States sind im CSS schon vorbereitet).

6. **Deployment vorbereiten**: Ich möchte die Domain `michael-zettelmeier.de` kaufen und produktiv nutzen. Schlage mir ein einfaches, günstiges Hosting-Setup vor (z. B. Vercel oder Netlify mit eigener Domain per DNS) und leite mich Schritt für Schritt durch Domain-Anbindung und ersten Deploy.

## Wichtige Stilregel für alle Texte, die du (Claude Code) generierst oder änderst

**Verwende niemals das Gedankenstrich-Zeichen „—" (Em-Dash).** Nutze stattdessen Punkt, Komma, Doppelpunkt oder Bindestrich „-", je nachdem was grammatikalisch passt. Das gilt für Fließtext, Kommentare in Commits und jede UI-Kopie.

---

Bitte fang mit Punkt 1 an (Projektstruktur) und frage kurz nach, bevor du dich für ein Framework entscheidest.
