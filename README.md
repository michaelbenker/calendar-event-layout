# Kalender Event-Layout Prototyp

Interaktiver Prototyp zur Diskussion: Wie stellen wir eintägige und mehrtägige Events in einer **Monatsansicht** optimal darstellen können.

## Starten

Einfach `index.html` im Browser öffnen – keine Build-Tools nötig.

## Was zeigt der Prototyp?

- **Monatsansicht April 2026**, fullscreen (100% Breite und Höhe)
- Alle Tageskacheln haben die gleiche Größe (CSS Grid `1fr`)
- Events in der Woche **6.–12. April**, je 2 eintägige Events pro Tag + 2 mehrtägige Events

### Event-Darstellung (eintägig)

Zweizeilig pro Event:
- **Zeile 1:** Uhrzeit von–bis, Spielort (Münchner Venue), Event-Typ
- **Zeile 2:** Künstlername (fett)

Eintägige Events sind chronologisch nach Startzeit sortiert.

### Event-Darstellung (mehrtägig)

Mehrtägige Events werden als **durchgehende Blöcke** dargestellt, die sich über die Zellgrenzen hinweg spannen (wie bei Apple/Google Kalender). Sie sitzen immer **oberhalb** der eintägigen Events.

### Farbcodierung

Die Hintergrundfarbe der Event-Kachel richtet sich nach dem Event-Typ:
- **Konzert** – Orange
- **Party** – Lila
- **Firmenfeier** – Grün
- **Festival** (mehrtägig) – Blau

## Beispiel-Daten

### Eintägige Events (6.–12.4.)
| Tag | Event 1 | Event 2 |
|-----|---------|---------|
| Mo 6. | 14:00–16:00 Muffathalle, Konzert, Moderat | 20:00–23:00 Zenith, Party, DJ Koze |
| Di 7. | 10:00–12:00 Löwenbräukeller, Firmenfeier | 19:30–22:00 Circus Krone, Konzert, Milky Chance |
| Mi 8. | 11:00–13:00 Backstage, Konzert, Giant Rooks | 21:00–02:00 Harry Klein, Party, Âme |
| Do 9. | 09:00–17:00 BMW Welt, Firmenfeier | 20:30–23:00 Strom, Konzert, Clueso |
| Fr 10. | 15:00–18:00 Olympiapark, Konzert, Wanda | 22:00–04:00 Blitz Club, Party, Helena Hauff |
| Sa 11. | 12:00–15:00 Residenz München, Firmenfeier | 19:00–22:30 Tonhalle, Konzert, AnnenMayKantereit |
| So 12. | 11:00–14:00 Gasteig HP8, Konzert, Joris | 17:00–20:00 Alte Kongresshalle, Party, Bonobo |

### Mehrtägige Events
- **Munich Music Week** – 7.4. 12:00 bis 11.4. 18:00, Messegelände Riem, Festival
- **Spring Beats Festival** – 9.4. 18:00 bis 12.4. 11:00, Kulturzentrum Trudering, Festival

## Referenz: Apple vs. Google Kalender

Beide lösen die Darstellung mehrtägiger Events gleich:

### Apple Kalender
![Apple Kalender](apple.png)

### Google Kalender
![Google Kalender](google.png)

### Gemeinsamkeiten
- Mehrtägige Events **immer oben** als durchgehende Blöcke
- Eintägige Events darunter (Google: einzeilig mit Bullet, Apple: kompakter)
- Feste vertikale Position pro mehrtägigem Event über alle Tage hinweg

### Der Zielkonflikt: Chronologische Sortierung

Ein mehrtägiger Block muss auf allen Tagen die **gleiche vertikale Position** haben, damit er visuell als zusammenhängender Balken erkennbar bleibt. Chronologische Sortierung pro Tag würde bedeuten:
- Am Starttag steht das Event z.B. an Position 3 (weil es erst um 12:00 startet)
- Am nächsten Tag an Position 1 (ganztägig = ganz oben)
- → Der Block kann nicht mehr zusammenhängend sein

**Apple und Google lösen das identisch:** mehrtägig immer oben, eintägig darunter chronologisch. Eine alternative Darstellung wäre ein bewusster Bruch mit diesem etablierten Pattern.
