/* Version und Update-Hinweise. Bei jedem Update hier oben einen Eintrag ergänzen und APP_VERSION anpassen. */
const APP_VERSION = '2.11.0';
const CHANGELOG = [
  {
    version: '2.11.0', date: '26.12.2026', title: 'Neue Benachrichtigungen',
    items: [
      'Meldung, wenn sich der Status einer deiner Aufgaben ändert',
      'Meldung, wenn eine Aufgabe überfällig wird, und noch einmal einen Tag später',
      'Beides lässt sich in den Einstellungen abschalten'
    ]
  },
  {
    version: '2.10.0', date: '26.12.2026', title: 'Texteditor für Infobeiträge',
    items: [
      'Beiträge lassen sich fett, kursiv und unterstrichen formatieren, dazu Überschriften',
      'Aufzählungen und Nummerierungen, „- “ am Zeilenanfang wird zum Aufzählungspunkt',
      'Tabellen einfügen und um Zeilen und Spalten erweitern'
    ]
  },
  {
    version: '2.9.1', date: '26.12.2026', title: 'Angemeldet bleiben und Benachrichtigungen',
    items: [
      '„Abmelden“ meldet nur noch das Gerät ab, auf dem du tippst',
      'Bei schlechtem Netz wirst du nicht mehr abgemeldet',
      'Verlorene Benachrichtigungs-Verbindungen werden beim Öffnen neu aufgebaut'
    ]
  },
  {
    version: '2.9.0', date: '20.12.2026', title: 'Chat: neueste Nachricht oben und Reaktionen',
    items: [
      'Im Aufgaben-Chat steht die neueste Nachricht jetzt oben, ältere folgen darunter',
      'Auf Nachrichten lässt sich mit Emoji reagieren, wie bei WhatsApp und Discord',
      'Unter der Nachricht steht jede Reaktion mit der Anzahl, ein Tipp darauf fügt deine Reaktion hinzu oder nimmt sie wieder weg',
      'Wer reagiert hat, steht im Hinweis beim Darüberfahren (am Handy beim langen Drücken)',
      'Voraussetzung: supabase-update-16.sql muss in Supabase ausgeführt werden'
    ]
  },
  {
    version: '2.8.0', date: '20.12.2026', title: 'Chat in den Aufgaben',
    items: [
      'Jede Aufgabe hat unten im Dialog einen Chat: Absprachen und Fragen direkt an der Aufgabe schreiben',
      'Mit @ lässt sich jemand erwähnen, wie bei Discord oder WhatsApp. Zuständige der Aufgabe stehen in der Auswahl oben',
      'Wer erwähnt wird, bekommt eine Benachrichtigung aufs Handy oder den PC. Ein Tipp darauf öffnet direkt die Aufgabe',
      'Neue Einstellung: Benachrichtigung, wenn dich jemand erwähnt (Einstellungen, Benachrichtigungen)',
      'Auf den Aufgaben-Karten steht, wie viele Nachrichten es gibt',
      'Eigene Nachrichten lassen sich löschen, der Chef kann alle löschen',
      'Voraussetzung: supabase-update-14.sql muss in Supabase ausgeführt werden'
    ]
  },
  {
    version: '2.7.0', date: '20.12.2026', title: 'Zeit-Tracking und Status „Pausiert“',
    items: [
      'Neuer Status „Pausiert“ bei den Aufgaben, im Board, in der Liste und im Dialog',
      'Die Arbeitszeit läuft erst, wenn eine Aufgabe auf „In Arbeit“ gestellt wird',
      'Bei „Pausiert“ steht die Zeit still und läuft weiter, sobald die Aufgabe wieder auf „In Arbeit“ steht',
      'Bei „Prüfung“ und „Erledigt“ endet das Tracking, die gezählte Zeit bleibt erhalten',
      'Die Arbeitszeit steht als Markierung auf der Aufgaben-Karte und im Dialog, laufende Zeiten sind grün hervorgehoben',
      'Die Statistik zeigt jetzt die echte Arbeitszeit statt der Zeit seit dem Anlegen',
      'Voraussetzung: supabase-update-13.sql muss in Supabase ausgeführt werden'
    ]
  },
  {
    version: '2.6.0', date: '06.12.2026', title: 'Statistik',
    items: [
      'Neue Seite „Statistik“ mit Reitern für Übersicht, Aktivität, Erledigt, Überzogen und Erfolge',
      'Aktivität nach Tag, Bereich, Wochentag und Uhrzeit, dazu eine Heatmap und deine Serie aktiver Tage',
      'Erledigte Aufgaben mit Pünktlichkeit, Priorität, Farm und Bearbeitungsdauer',
      'Überzogene Aufgaben: aktuell überfällig, Verspätungsquote und wie spät du fertig warst',
      'Erfolge zum Freischalten, zum Beispiel für pünktliche Serien',
      'Chef und Developer können Einzelne oder das ganze Team auswerten',
      'Voraussetzung: supabase-update-12.sql muss in Supabase ausgeführt werden'
    ]
  },
  {
    version: '2.5.0', date: '06.12.2026', title: 'Weihnachts-Update',
    items: [
      'Winterliche Bilder: verschneite Felder, Hauptfarm und Nebenfarm im Schnee',
      'Sanfter Schneefall und eine blinkende Pixel-Lichterkette unter der Menüleiste',
      'Durchgehende Schneeschicht auf den Karten und eine Weihnachtsmütze auf der Kuh im Logo',
      'Weihnachtsszene am Seitenende mit Schneemann, Geschenk und Weihnachtsbäumen',
      'Neue Begrüßung in der Übersicht, passend zur Adventszeit',
      'In den Einstellungen lässt sich die Weihnachtsdeko pro Gerät ein- und ausschalten (bis zum 6. Januar automatisch an)'
    ]
  },
  {
    version: '2.4.1', date: '30.11.2026', title: 'Zuverlässigere Benachrichtigungen',
    items: [
      'Benachrichtigungen kommen jetzt auch bei geschlossener App und im Ruhezustand des Handys',
      'Geräte werden automatisch neu verbunden, wenn die Verbindung veraltet ist',
      'Einstellungen und Status-Seite zeigen, ob die letzte Nachricht zugestellt wurde',
      'Hinweise für den Akku-Sparmodus in der Anleitung'
    ]
  },
  {
    version: '2.4.0', date: '27.11.2026', title: 'Benachrichtigungen',
    items: [
      'Push-Benachrichtigungen auf Handy und PC, einschaltbar in den Einstellungen',
      'Meldung, wenn dir eine Aufgabe zugewiesen oder abgenommen wird',
      'Erinnerung, wenn eine Aufgabe bald fällig ist (1 Stunde vorher, bei Aufgaben ohne Uhrzeit um 9 Uhr am Fälligkeitstag)',
      'Meldung, wenn es ein neues Update gibt',
      'Aufgaben können jetzt eine Uhrzeit haben'
    ]
  },
  {
    version: '2.3.0', date: '25.11.2026', title: 'Datenschutz und Datenbank-Status',
    items: [
      'Neue Datenschutzerklärung, erreichbar über die Einstellungen und die Login-Seite',
      'Neue Status-Seite für Developer und Chef: Datenbank online, Speicherplatz, Auslastung und Tabellen im Überblick',
      'Beim Löschen eines Accounts wird auch dessen Profilbild gelöscht',
      'Das Menü fasst Mitarbeiter, Protokoll und Status unter „Verwaltung“ zusammen'
    ]
  },
  {
    version: '2.2.0', date: '25.11.2026', title: 'App-Installation',
    items: [
      'Das Dashboard lässt sich wie eine App installieren (Button „App installieren“ im Menü und in den Einstellungen)',
      'Die installierte App startet ohne Adressleiste und bleibt angemeldet, bis du dich abmeldest',
      'Neue Versionen werden beim Öffnen automatisch geprüft und geladen'
    ]
  },
  {
    version: '2.1.2', date: '22.11.2026', title: 'Korrektur für den Dunkelmodus am Handy',
    items: [
      'Listenkarten im Dunkelmodus sind am Handy wieder dunkel und gut lesbar'
    ]
  },
  {
    version: '2.1.1', date: '22.11.2026', title: 'Korrekturen',
    items: [
      'Übersicht lädt wieder vollständig (Kacheln und Aufgaben blieben als Ladeanimation stehen)',
      'Protokoll im Dunkelmodus ohne weißen Rand',
      'Überfällige Aufgaben sind wieder rot markiert, in Hell und Dunkel'
    ]
  },
  {
    version: '2.1.0', date: '19.11.2026', title: 'Einstellungen, Profilbild und mehr',
    items: [
      'Neue Einstellungen-Seite: ein Klick auf deinen Namen oben in der Leiste',
      'Hell- oder Dunkelmodus für Karten, Tabellen und Dialoge',
      'Eigenes Profilbild, sichtbar in der Leiste, in den Aufgaben und in der Mitarbeiter-Liste',
      'Aufgaben können mehreren Mitarbeitern und mehreren Fahrzeugen zugewiesen werden',
      'Ladeplatzhalter statt leerer Flächen, solange Daten geladen werden',
      'Übersicht zeigt, wie viele offene Aufgaben du hast',
      'Login-Logo sitzt wieder richtig'
    ]
  },
  {
    version: '2.0.0', date: '18.11.2026', title: 'Neues Design und offizieller Start',
    items: [
      'Das Dashboard verlässt die Beta-Phase und ist jetzt offiziell veröffentlicht',
      'Komplett neues Erscheinungsbild im Abendlicht der Ranch mit Fotohintergründen',
      'Neue Menüleiste mit Symbolen, am Handy und Tablet als aufklappbares Menü',
      'Übersicht mit Willkommens-Bereich und farbigen Kacheln',
      'Farm-Auswahl mit Fotokarten für Hauptfarm und Nebenfarm',
      'Neu gestaltete Login-Seite, Seitenköpfe mit Symbolen und überarbeitete Karten und Spalten',
      'Aufgaben-Liste: Ein Tipp auf die ganze Karte öffnet die Aufgabe'
    ]
  },
  {
    version: 'Beta 1.1.1', date: '10.11.2026', title: 'Kleine Anpassungen',
    items: [
      'Login: Formular wieder an der alten Position, das Logo steht darüber',
      'Infos: Die Kacheln zeigen auch den letzten Bearbeiter',
      'Feinschliff bei Farben und Buttons rund um die Update-Logs'
    ]
  },
  {
    version: 'Beta 1.1.0', date: '10.11.2026', title: 'Logo, Infos als Kacheln und mehr',
    items: [
      'Neues Elmcreek-Ranch-Logo in der Menüleiste und auf der Login-Seite',
      'Update-Logs: Übersicht zeigt nur den neuesten Eintrag, alle früheren stehen auf einer eigenen Seite',
      'Infos werden als Kacheln angezeigt, ein Klick öffnet den ganzen Beitrag',
      'Fuhrpark: Neue Fahrzeuge lassen sich nur für die Farm anlegen, in der man gerade ist',
      'Protokoll: Der Chef kann Einträge löschen, die älter als 3 bis 7 Tage sind'
    ]
  },
  {
    version: 'Beta 1.0.2', date: '03.11.2026', title: 'Kleine Verbesserungen',
    items: [
      'Der Titel „LS25 Dashboard“ in der Menüleiste führt zur Übersicht',
      'Aufgaben merken sich die Schalter „Meine“ und „Erledigte ausblenden“'
    ]
  },
  {
    version: 'Beta 1.0.1', date: '02.11.2026', title: 'Verbesserungen für das Handy',
    items: [
      'Neues Menü mit Hamburger-Button statt breiter Menüleiste',
      'Passwort und Abmelden liegen auf dem Handy im Menü',
      'Fuhrpark: Kategorie und Sortierung als Auswahlfelder statt Reiter und Spaltenüberschriften',
      'Listen auf dem Handy ohne Spaltenüberschriften',
      'Update-Logs mit gut sichtbaren Aufzählungspunkten'
    ]
  },
  {
    version: 'Beta 1.0.0', date: '01.11.2026', title: 'Erste Testversion',
    items: [
      'Fuhrpark pro Farm mit Kategorien, Suche und Sortierung',
      'Aufgaben als Board und Liste mit Checklisten, Labels und Fahrzeug-Verknüpfung',
      'Infos-Seite für Beiträge und Ankündigungen',
      'Mitarbeiter-Verwaltung mit Rollen (Chef, Developer, Mitarbeiter, Test) und Einzelrechten',
      'Protokoll für Chef und Developer: wer hat wann was gemacht',
      'Infos zeigen Ersteller und letzten Bearbeiter mit Datum und Uhrzeit',
      'Erledigte Aufgaben und Protokoll-Einträge werden nach 7 Tagen automatisch gelöscht',
      'Beim Schließen des Tabs oder Fensters wirst du automatisch abgemeldet',
      'Bestätigungsmeldung nach dem Ändern des Passworts',
      'Optimiert für Handy und PC'
    ]
  }
];

/* Kleine Versionsanzeige unten mittig auf jeder Seite */
(function () {
  const css = '.app-version{position:fixed;left:50%;bottom:3px;transform:translateX(-50%);font-size:.72rem;opacity:.7;pointer-events:none;z-index:5;color:#6b5d4d}body{padding-bottom:1.5rem}';
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');
  document.body.insertAdjacentHTML('beforeend', '<div class="app-version">' + APP_VERSION + '</div>');
})();
