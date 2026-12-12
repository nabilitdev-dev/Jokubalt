# Metallbau Jokubeit – Website pflegen

Öffnen Sie `index.html` per Doppelklick im Browser. Änderungen speichern Sie im Texteditor als UTF-8. Laden Sie die Browseransicht anschließend mit Strg + R neu.

## Wo finde ich welchen Inhalt?

| Datei oder Ordner | Inhalt |
| --- | --- |
| `index.html` | Startseite mit Projektfotos, Betriebsporträt und Kontakt |
| `referenzen.html` | Leistungen, Filter und vergrößerbare Projektfotos |
| `karriere.html` | Stelle, Aufgaben und Bewerbungsadresse |
| `impressum.html` | Firmen- und Registerangaben |
| `datenschutz.html` | Datenschutz beim Seitenaufruf, bei Anfragen und Bewerbungen |
| `bilder/` | Projektfotos nach Leistung und Fotos des Betriebs |
| `dokumente/` | PDF-Fassung der AGB |
| `assets/site.css` | Farben unter `:root`, Schriftgrößen und Layout |
| `assets/site.js` | Mobiles Menü, Bildwechsel und Galeriefilter |

## Ein Foto ergänzen

1. Speichern Sie ein neues Projektfoto als `bilder/balkone/4.jpg`. Nutzen Sie ein aussagekräftiges Foto als JPEG. Eine lange Kante von etwa 1200 bis 1600 Pixeln reicht in der Regel aus.
2. Öffnen Sie `referenzen.html`. Suchen Sie nach `bilder/balkone/3.jpg`. Kopieren Sie den zugehörigen Abschnitt von `<figure class="project" data-category="balkone">` bis einschließlich `</figure>` und fügen Sie die Kopie unmittelbar darunter ein.
3. Ändern Sie in der Kopie **beide** Dateipfade auf `bilder/balkone/4.jpg`. Das Bild in `src` ist die Vorschau, der Link in `href` öffnet die Großansicht. Beschreiben Sie das neue Motiv im `alt`-Text, in der Überschrift und im `aria-label` des Links.
4. Öffnen Sie `referenzen.html#balkone`, klicken Sie auf das neue Foto und drücken Sie Escape. Der Filter und die Navigation in der Großansicht erfassen das neue Foto automatisch.

Ein vorhandenes Foto können Sie unter demselben Namen ersetzen. Wenn sich das Motiv ändert, suchen Sie in allen HTML-Dateien nach dem Bildpfad und passen Sie die Beschreibungen an. Ergänzen Sie Projektdetails im Absatz unter der Bildüberschrift. Die Kategorien stehen in der Filterleiste in `referenzen.html`. Ihr sichtbarer Text bestimmt den E-Mail-Betreff, ihr Attribut `data-inquiry` die Beschriftung der Anfrageschaltfläche. Die mobile Auswahl übernimmt dieselben Einträge automatisch.

## Kontakt und Dokumente aktualisieren

Bei einer neuen Telefonnummer oder E-Mail-Adresse suchen Sie in allen fünf HTML-Dateien nach den bisherigen Angaben. Ändern Sie den sichtbaren Text und die Links hinter `tel:` und `mailto:`, einschließlich des Anfragelinks in der Galerie. Änderungen an Navigation oder Fußzeile übernehmen Sie in alle fünf HTML-Dateien.

Die AGB können Sie unter dem vorhandenen PDF-Dateinamen ersetzen. Datenschutzangaben ändern Sie direkt in `datenschutz.html`. Ergänzen Sie vor dem Livegang im Abschnitt „Beim Aufruf der Website“ den gewählten Hostinganbieter und anhand seiner Einstellungen, welche Zugriffsprotokolle er führt, wer sie erhält und wann er sie löscht. Prüfen Sie gegebenenfalls Übermittlungen in Drittländer und die dafür verwendeten Garantien. Diese Angaben hängen vom Tarif und von der Konfiguration ab.

## Veröffentlichen

Veröffentlichen Sie die fünf HTML-Dateien sowie `assets/`, `bilder/` und `dokumente/` mit gleicher Ordnerstruktur im Stammverzeichnis der Domain. Die Startseite ist `index.html`. Wählen Sie die passende Weiterleitungskonfiguration für den Umzug der WordPress-Seiten.

| Hosting | Konfiguration im Stammverzeichnis |
| --- | --- |
| Apache-kompatibler Webspace, z. B. ein entsprechender Hostinger-Tarif | Die mitgelieferte `.htaccess` einbeziehen. Sie nutzt `mod_rewrite`. Bei einem bestehenden Webauftritt die Regeln vor dem bisherigen WordPress-Block mit der Serverkonfiguration zusammenführen. |
| Netlify | `_redirects` und `netlify.toml` einbeziehen. Veröffentlicht wird der Projektordner. Bei einem manuellen Upload in den Projekteinstellungen „Pretty URLs“ ausschalten, damit die HTML-Adressen erhalten bleiben. |
| Vercel | `vercel.json` einbeziehen. Den Projektordner als statische Website ohne Build-Befehl verwenden. |

Die Regeln decken die alten Galerien, das Betriebsporträt, Karriere, Impressum und die verlinkten Dokumente ab. Rufen Sie nach dem Domainwechsel etwa `/rl_gallery/balkone/`, `/ueber-uns/` und `/karriere/` auf. Die Ziele sind die gefilterte Balkongalerie, das Betriebsporträt und die Karriereseite.
