// UI texts in four languages (tr, de, en, fr). Feedback tags and absence reasons are keys, so every
// reader sees them in their own language: a coach writing in Turkish is read in German.
export const LANGS = { tr: 'Türkçe', de: 'Deutsch', en: 'English', fr: 'Français' };

export const T = {
  tr: {
    appName: 'TTSC Takım', tagline: 'Kulübün kaydı, oyuncunun gelişimi',
    tab_home: 'Ana sayfa', tab_cal: 'Takvim', tab_team: 'Kadro', tab_stats: 'İstatistik', tab_me: 'Ben',
    games_usage: 'Kim ne oynadı', plays_n: '{n} kez · {p} kişi', last_played: 'son', no_plays: 'Henüz kimse oynamadı.', my_games: 'Eklediğim oyunlar', my_games_hint: 'Yeni bir şey geliştirince linkini buraya ekle. "Sadece ben" seçersen önce sadece sen görürsün; hazır olunca "Herkese aç".', aud_admin: 'Sadece ben (test)', aud_all: 'Herkes', publish_game: 'Herkese aç', hide_game: 'Gizle', add_game: 'Oyun ekle', usage_results_hint: 'Skorlar ve isabet, oyuncunun sayfasındaki futbol zekası kartında.', game_name: 'Adı', game_link: 'Link', game_desc: 'Kısa açıklama', game_audience: 'Kim görsün', game_invalid: 'Ad ve https:// ile başlayan bir link gerekli', game_added: 'Oyun eklendi', test_badge: 'Test', role_member: 'Üye', role_player: 'Oyuncu', role_coach: 'Antrenör', role_board: 'Yönetim',
    login_title: 'Kim olarak giriş yapıyorsun?', login_hint: 'Prototip: herhangi bir kişiyi seçerek o rolün ekranlarını görebilirsin.',
    hello: 'Merhaba', switchUser: 'Kişi değiştir',
    training: 'Antrenman', match: 'Maç', home: 'İç saha', away: 'Deplasman', vs: 'karşı',
    next_event: 'Sıradaki etkinlik', no_events: 'Planlı etkinlik yok',
    rsvp_yes: 'Geliyorum', rsvp_no: 'Gelemiyorum', rsvp_open: 'Cevap yok', your_answer: 'Cevabın',
    pick_reason: 'Neden gelemiyorsun?', note_optional: 'Not (isteğe bağlı)', save: 'Kaydet', cancel: 'Vazgeç', close: 'Kapat', send: 'Gönder', delete: 'Sil',
    reason_work: 'İş', reason_school: 'Okul', reason_sick: 'Hasta', reason_injured: 'Sakat', reason_family: 'Aile', reason_travel: 'Seyahat', reason_other: 'Diğer',
    avail_title: 'Durumun', avail_fit: 'Oynayabilir', avail_limited: 'Kısıtlı', avail_injured: 'Sakat',
    coming: 'gelecek', not_coming: 'gelemeyecek', open: 'cevapsız',
    alert_low_squad: '{n} oyuncu onay verdi. Maç için en az {min} gerekli.', alert_open: '{n} oyuncu henüz cevap vermedi.',
    alert_missed: '{name} son {n} antrenmanı kaçırdı.', alert_injured: 'Sakat: {names}',
    coach_alerts: 'Antrenör uyarıları', all_good: 'Her şey yolunda görünüyor.',
    new_notes: 'Yeni notların', new_feedback: 'Oyunculardan gelen geri bildirim',
    to_assess: 'Kendini değerlendir', assess_prompt: '{event} nasıl geçti?',
    upcoming: 'Yaklaşan', past: 'Geçmiş', new_event: 'Yeni etkinlik', type: 'Tür', date: 'Tarih', time: 'Saat', place: 'Yer', opponent: 'Rakip', note: 'Not',
    repeat_weekly: 'Her hafta tekrarla (4 hafta)',
    responses: 'Cevaplar', attendance: 'Katılım', confirm_attendance: 'Katılımı onayla', attendance_saved: 'Katılım kaydedildi',
    attended: 'Geldi', missed: 'Gelmedi', match_report: 'Maç kaydı', score: 'Skor', us: 'Biz', them: 'Onlar',
    minutes: 'Dk', goals: 'Gol', assists: 'Asist', yellow: 'Sarı', red: 'Kırmızı', played: 'Oynadı',
    enter_score: 'Skoru gir', score_saved: 'Skor kaydedildi', score_hint: 'Maçtan sonra skoru gir, maç sonu görseli hemen hazır olsun. fussball.de skoru da her akşam kendiliğinden gelir.', report_saved: 'Maç kaydedildi', report_hint: 'Oynayanları işaretle, sonra sadece değişeni düzelt. 30 saniyelik iş.',
    write_note: 'Not yaz', note_to: '{name} için not', private_hint: 'Bu notu sadece oyuncu ve antrenörler görür.',
    went_well: 'İyi gitti', to_improve: 'Geliştirmeli', rating: 'Kendi puanın', feedback_coach: 'Antrenöre geri bildirim',
    feedback_hint: 'Antrenmanlar, takım, sen nasılsın? Sadece antrenörler görür.',
    note_sent: 'Gönderildi', self_saved: 'Değerlendirmen kaydedildi',
    attendance_rate: 'Katılım', matches: 'Maç', season: 'Sezon 2026/27', last_events: 'Son etkinlikler',
    notes_thread: 'Notlar', no_notes: 'Henüz not yok.', self_history: 'Öz değerlendirmeler', private_area: 'Bu bölüm gizli: sadece oyuncunun kendisi ve antrenörler görür.',
    record: 'Bilanço', wins: 'G', draws: 'B', losses: 'M', goals_for: 'Atılan', goals_against: 'Yenen', form: 'Form', top_scorers: 'Gol krallığı',
    table_players: 'Oyuncu istatistikleri', export_csv: 'CSV indir', sort_by: 'Sırala',
    language: 'Dil', games: 'Oyun köşesi', games_hint: 'Antrenman aralarında kulübün kendi oyunları.',
    play: 'Oyna', reset_demo: 'Demo verisini sıfırla', reset_confirm: 'Tüm demo verisi baştan yüklensin mi?',
    about: 'Prototip hakkında', about_text: 'Bu ilk sürüm. Veriler şu an sadece bu cihazda saklanıyor. Geri bildirimlerden sonra herkesin aynı verileri gördüğü ortak sunucuya geçeceğiz.',
    from: 'Kimden', coach_note: 'Antrenör notu', to_coaches: 'Antrenörlere', you: 'Sen',
    add_player: 'Oyuncu ekle', name: 'Ad Soyad', number: 'Numara', position: 'Pozisyon',
    pos_TW: 'Kaleci', pos_AB: 'Defans', pos_MF: 'Orta saha', pos_ST: 'Forvet',
    today: 'Bugün', tomorrow: 'Yarın', days_left: '{n} gün sonra',
    no_access: 'Bu bölümü görme yetkin yok.', unread: 'yeni', view_profile: 'Profili aç', all_players: 'Tüm oyuncular',
    multi_hint: 'Etiketler herkese kendi dilinde görünür.', pick_tags: 'Etiket seç',
    tag_pass: 'Pas', tag_touch: 'İlk kontrol', tag_position: 'Pozisyon alma', tag_press: 'Pres', tag_duel: 'İkili mücadele', tag_header: 'Kafa topu',
    tag_finish: 'Bitiricilik', tag_stamina: 'Kondisyon', tag_talk: 'İletişim', tag_discipline: 'Disiplin', tag_attitude: 'Tavır', tag_speed: 'Hız',
    tag_dribble: 'Top sürme', tag_defend: 'Savunma', tag_setpiece: 'Duran top', tag_lead: 'Liderlik',
    fb_training: 'Antrenman içeriği', fb_team: 'Takım havası', fb_tired: 'Yorgunum', fb_role: 'Rolüm', fb_time: 'Antrenman saati', fb_motivation: 'Motivasyon',
  },
  de: {
    appName: 'TTSC Team', tagline: 'Vereinsdaten und Spielerentwicklung',
    tab_home: 'Start', tab_cal: 'Kalender', tab_team: 'Kader', tab_stats: 'Statistik', tab_me: 'Ich',
    games_usage: 'Wer spielt was', plays_n: '{n}× · {p} Personen', last_played: 'zuletzt', no_plays: 'Noch niemand hat gespielt.', my_games: 'Meine Spiele', my_games_hint: 'Wenn du etwas Neues baust, füge hier den Link ein. Mit „Nur ich“ siehst nur du es zum Testen; wenn es fertig ist: „Für alle freigeben“.', aud_admin: 'Nur ich (Test)', aud_all: 'Alle', publish_game: 'Für alle freigeben', hide_game: 'Ausblenden', add_game: 'Spiel hinzufügen', usage_results_hint: 'Punkte und Trefferquote stehen auf der Spielerseite in der Karte Fußball-IQ.', game_name: 'Name', game_link: 'Link', game_desc: 'Kurze Beschreibung', game_audience: 'Wer sieht es', game_invalid: 'Name und ein Link mit https:// nötig', game_added: 'Spiel hinzugefügt', test_badge: 'Test', role_member: 'Mitglied', role_player: 'Spieler', role_coach: 'Trainer', role_board: 'Vorstand',
    login_title: 'Wer bist du?', login_hint: 'Prototyp: Wähle eine Person, um die Ansicht dieser Rolle zu sehen.',
    hello: 'Hallo', switchUser: 'Person wechseln',
    training: 'Training', match: 'Spiel', home: 'Heim', away: 'Auswärts', vs: 'gegen',
    next_event: 'Nächster Termin', no_events: 'Keine Termine geplant',
    rsvp_yes: 'Ich komme', rsvp_no: 'Ich kann nicht', rsvp_open: 'Keine Antwort', your_answer: 'Deine Antwort',
    pick_reason: 'Warum kannst du nicht?', note_optional: 'Notiz (optional)', save: 'Speichern', cancel: 'Abbrechen', close: 'Schließen', send: 'Senden', delete: 'Löschen',
    reason_work: 'Arbeit', reason_school: 'Schule', reason_sick: 'Krank', reason_injured: 'Verletzt', reason_family: 'Familie', reason_travel: 'Reise', reason_other: 'Sonstiges',
    avail_title: 'Dein Status', avail_fit: 'Einsatzbereit', avail_limited: 'Eingeschränkt', avail_injured: 'Verletzt',
    coming: 'kommen', not_coming: 'abgesagt', open: 'offen',
    alert_low_squad: '{n} Zusagen. Für das Spiel braucht ihr mindestens {min}.', alert_open: '{n} Spieler haben noch nicht geantwortet.',
    alert_missed: '{name} hat die letzten {n} Trainings verpasst.', alert_injured: 'Verletzt: {names}',
    coach_alerts: 'Hinweise für Trainer', all_good: 'Alles sieht gut aus.',
    new_notes: 'Neue Notizen für dich', new_feedback: 'Feedback von Spielern',
    to_assess: 'Selbsteinschätzung', assess_prompt: 'Wie lief {event}?',
    upcoming: 'Anstehend', past: 'Vergangen', new_event: 'Neuer Termin', type: 'Art', date: 'Datum', time: 'Uhrzeit', place: 'Ort', opponent: 'Gegner', note: 'Notiz',
    repeat_weekly: 'Wöchentlich wiederholen (4 Wochen)',
    responses: 'Antworten', attendance: 'Anwesenheit', confirm_attendance: 'Anwesenheit bestätigen', attendance_saved: 'Anwesenheit gespeichert',
    attended: 'Da', missed: 'Gefehlt', match_report: 'Spielbericht', score: 'Ergebnis', us: 'Wir', them: 'Gegner',
    minutes: 'Min', goals: 'Tore', assists: 'Vorl.', yellow: 'Gelb', red: 'Rot', played: 'Gespielt',
    enter_score: 'Ergebnis eintragen', score_saved: 'Ergebnis gespeichert', score_hint: 'Nach dem Spiel das Ergebnis eintragen, dann ist die Endstand-Grafik sofort fertig. Das Ergebnis von fussball.de kommt abends auch von selbst.', report_saved: 'Spielbericht gespeichert', report_hint: 'Spieler abhaken, dann nur Abweichungen ändern. 30 Sekunden.',
    write_note: 'Notiz schreiben', note_to: 'Notiz für {name}', private_hint: 'Nur der Spieler und die Trainer sehen diese Notiz.',
    went_well: 'Lief gut', to_improve: 'Verbessern', rating: 'Deine Note', feedback_coach: 'Feedback an Trainer',
    feedback_hint: 'Training, Team, wie geht es dir? Nur die Trainer sehen das.',
    note_sent: 'Gesendet', self_saved: 'Einschätzung gespeichert',
    attendance_rate: 'Anwesenheit', matches: 'Spiele', season: 'Saison 2026/27', last_events: 'Letzte Termine',
    notes_thread: 'Notizen', no_notes: 'Noch keine Notizen.', self_history: 'Selbsteinschätzungen', private_area: 'Privater Bereich: nur der Spieler selbst und die Trainer sehen ihn.',
    record: 'Bilanz', wins: 'S', draws: 'U', losses: 'N', goals_for: 'Tore', goals_against: 'Gegentore', form: 'Form', top_scorers: 'Torjäger',
    table_players: 'Spielerstatistik', export_csv: 'CSV herunterladen', sort_by: 'Sortieren',
    language: 'Sprache', games: 'Spielecke', games_hint: 'Die eigenen Spiele des Vereins für zwischendurch.',
    play: 'Spielen', reset_demo: 'Demodaten zurücksetzen', reset_confirm: 'Alle Demodaten neu laden?',
    about: 'Über den Prototyp', about_text: 'Das ist die erste Version. Die Daten liegen im Moment nur auf diesem Gerät. Nach dem Feedback kommt ein gemeinsamer Server, auf dem alle dieselben Daten sehen.',
    from: 'Von', coach_note: 'Trainernotiz', to_coaches: 'An die Trainer', you: 'Du',
    add_player: 'Spieler hinzufügen', name: 'Name', number: 'Nummer', position: 'Position',
    pos_TW: 'Torwart', pos_AB: 'Abwehr', pos_MF: 'Mittelfeld', pos_ST: 'Sturm',
    today: 'Heute', tomorrow: 'Morgen', days_left: 'in {n} Tagen',
    no_access: 'Du hast keinen Zugriff auf diesen Bereich.', unread: 'neu', view_profile: 'Profil öffnen', all_players: 'Alle Spieler',
    multi_hint: 'Schlagwörter erscheinen jedem in seiner Sprache.', pick_tags: 'Schlagwörter wählen',
    tag_pass: 'Passspiel', tag_touch: 'Ballannahme', tag_position: 'Stellungsspiel', tag_press: 'Pressing', tag_duel: 'Zweikampf', tag_header: 'Kopfball',
    tag_finish: 'Abschluss', tag_stamina: 'Ausdauer', tag_talk: 'Kommunikation', tag_discipline: 'Disziplin', tag_attitude: 'Einstellung', tag_speed: 'Tempo',
    tag_dribble: 'Dribbling', tag_defend: 'Defensive', tag_setpiece: 'Standards', tag_lead: 'Führung',
    fb_training: 'Trainingsinhalt', fb_team: 'Teamklima', fb_tired: 'Ich bin müde', fb_role: 'Meine Rolle', fb_time: 'Trainingszeit', fb_motivation: 'Motivation',
  },
  en: {
    appName: 'TTSC Team', tagline: 'Club records and player development',
    tab_home: 'Home', tab_cal: 'Calendar', tab_team: 'Squad', tab_stats: 'Stats', tab_me: 'Me',
    games_usage: 'Who plays what', plays_n: '{n}× · {p} people', last_played: 'last', no_plays: 'Nobody has played yet.', my_games: 'My games', my_games_hint: 'When you build something new, add its link here. With "Only me" only you see it, to test first; when it is ready: "Open to everyone".', aud_admin: 'Only me (test)', aud_all: 'Everyone', publish_game: 'Open to everyone', hide_game: 'Hide', add_game: 'Add game', usage_results_hint: 'Scores and accuracy are on the player page, in the football IQ card.', game_name: 'Name', game_link: 'Link', game_desc: 'Short description', game_audience: 'Who sees it', game_invalid: 'Needs a name and a link starting with https://', game_added: 'Game added', test_badge: 'Test', role_member: 'Member', role_player: 'Player', role_coach: 'Coach', role_board: 'Board',
    login_title: 'Who are you?', login_hint: 'Prototype: pick anyone to see that role\'s screens.',
    hello: 'Hi', switchUser: 'Switch person',
    training: 'Training', match: 'Match', home: 'Home', away: 'Away', vs: 'vs',
    next_event: 'Next up', no_events: 'Nothing planned',
    rsvp_yes: 'I\'m in', rsvp_no: 'Can\'t make it', rsvp_open: 'No answer', your_answer: 'Your answer',
    pick_reason: 'Why can\'t you come?', note_optional: 'Note (optional)', save: 'Save', cancel: 'Cancel', close: 'Close', send: 'Send', delete: 'Delete',
    reason_work: 'Work', reason_school: 'School', reason_sick: 'Sick', reason_injured: 'Injured', reason_family: 'Family', reason_travel: 'Travel', reason_other: 'Other',
    avail_title: 'Your status', avail_fit: 'Available', avail_limited: 'Limited', avail_injured: 'Injured',
    coming: 'in', not_coming: 'out', open: 'open',
    alert_low_squad: '{n} players confirmed. You need at least {min} for the match.', alert_open: '{n} players haven\'t answered yet.',
    alert_missed: '{name} missed the last {n} trainings.', alert_injured: 'Injured: {names}',
    coach_alerts: 'Coach alerts', all_good: 'Everything looks fine.',
    new_notes: 'New notes for you', new_feedback: 'Feedback from players',
    to_assess: 'Rate yourself', assess_prompt: 'How did {event} go?',
    upcoming: 'Upcoming', past: 'Past', new_event: 'New event', type: 'Type', date: 'Date', time: 'Time', place: 'Place', opponent: 'Opponent', note: 'Note',
    repeat_weekly: 'Repeat weekly (4 weeks)',
    responses: 'Responses', attendance: 'Attendance', confirm_attendance: 'Confirm attendance', attendance_saved: 'Attendance saved',
    attended: 'Came', missed: 'Missed', match_report: 'Match report', score: 'Score', us: 'Us', them: 'Them',
    minutes: 'Min', goals: 'Goals', assists: 'Ast', yellow: 'Yel', red: 'Red', played: 'Played',
    enter_score: 'Enter score', score_saved: 'Score saved', score_hint: 'Enter the score after the match so the full-time graphic is ready at once. The fussball.de score also arrives by itself in the evening.', report_saved: 'Match report saved', report_hint: 'Tick who played, then only fix what differs. 30 seconds.',
    write_note: 'Write a note', note_to: 'Note for {name}', private_hint: 'Only the player and the coaches see this note.',
    went_well: 'Went well', to_improve: 'To improve', rating: 'Your rating', feedback_coach: 'Feedback to coach',
    feedback_hint: 'Training, team, how are you doing? Only coaches see this.',
    note_sent: 'Sent', self_saved: 'Your rating is saved',
    attendance_rate: 'Attendance', matches: 'Matches', season: 'Season 2026/27', last_events: 'Recent events',
    notes_thread: 'Notes', no_notes: 'No notes yet.', self_history: 'Self ratings', private_area: 'Private: only the player and the coaches see this.',
    record: 'Record', wins: 'W', draws: 'D', losses: 'L', goals_for: 'Scored', goals_against: 'Conceded', form: 'Form', top_scorers: 'Top scorers',
    table_players: 'Player stats', export_csv: 'Download CSV', sort_by: 'Sort',
    language: 'Language', games: 'Game corner', games_hint: 'The club\'s own games for in between.',
    play: 'Play', reset_demo: 'Reset demo data', reset_confirm: 'Reload all demo data?',
    about: 'About this prototype', about_text: 'This is the first version. Data is stored on this device only for now. After your feedback we move to a shared server where everyone sees the same data.',
    from: 'From', coach_note: 'Coach note', to_coaches: 'To the coaches', you: 'You',
    add_player: 'Add player', name: 'Name', number: 'Number', position: 'Position',
    pos_TW: 'Goalkeeper', pos_AB: 'Defence', pos_MF: 'Midfield', pos_ST: 'Attack',
    today: 'Today', tomorrow: 'Tomorrow', days_left: 'in {n} days',
    no_access: 'You don\'t have access to this.', unread: 'new', view_profile: 'Open profile', all_players: 'All players',
    multi_hint: 'Tags appear to everyone in their own language.', pick_tags: 'Pick tags',
    tag_pass: 'Passing', tag_touch: 'First touch', tag_position: 'Positioning', tag_press: 'Pressing', tag_duel: 'Duels', tag_header: 'Headers',
    tag_finish: 'Finishing', tag_stamina: 'Stamina', tag_talk: 'Communication', tag_discipline: 'Discipline', tag_attitude: 'Attitude', tag_speed: 'Pace',
    tag_dribble: 'Dribbling', tag_defend: 'Defending', tag_setpiece: 'Set pieces', tag_lead: 'Leadership',
    fb_training: 'Training content', fb_team: 'Team spirit', fb_tired: 'I\'m tired', fb_role: 'My role', fb_time: 'Training time', fb_motivation: 'Motivation',
  },
  fr: {
    appName: "TTSC Équipe", tagline: "Le suivi du club, la progression du joueur",
    tab_home: "Accueil", tab_cal: "Calendrier", tab_team: "Effectif", tab_stats: "Stats", tab_me: "Moi",
    games_usage: 'Qui joue à quoi', plays_n: '{n}× · {p} personnes', last_played: 'dernière fois', no_plays: "Personne n'a encore joué.", my_games: 'Mes jeux', my_games_hint: "Quand tu crées quelque chose de nouveau, ajoute son lien ici. Avec « Moi seul », toi seul le vois pour tester ; quand c'est prêt : « Ouvrir à tous ».", aud_admin: 'Moi seul (test)', aud_all: 'Tout le monde', publish_game: 'Ouvrir à tous', hide_game: 'Masquer', add_game: 'Ajouter un jeu', usage_results_hint: 'Les scores et la précision sont sur la page du joueur, dans la carte QI football.', game_name: 'Nom', game_link: 'Lien', game_desc: 'Courte description', game_audience: 'Qui le voit', game_invalid: 'Il faut un nom et un lien commençant par https://', game_added: 'Jeu ajouté', test_badge: 'Test', role_member: 'Membre', role_player: "Joueur", role_coach: "Entraîneur", role_board: "Comité",
    login_title: "Qui es-tu ?", login_hint: "Prototype : choisis n'importe qui pour voir les écrans de ce rôle.",
    hello: "Salut", switchUser: "Changer de personne",
    training: "Entraînement", match: "Match", home: "Domicile", away: "Extérieur", vs: "contre",
    next_event: "Prochain événement", no_events: "Rien de prévu",
    rsvp_yes: "Je viens", rsvp_no: "Je ne peux pas", rsvp_open: "Sans réponse", your_answer: "Ta réponse",
    pick_reason: "Pourquoi tu ne peux pas venir ?", note_optional: "Remarque (facultatif)", save: "Enregistrer", cancel: "Annuler", close: "Fermer", send: "Envoyer", delete: "Supprimer",
    reason_work: "Travail", reason_school: "École", reason_sick: "Malade", reason_injured: "Blessé", reason_family: "Famille", reason_travel: "Voyage", reason_other: "Autre",
    avail_title: "Ton état", avail_fit: "Apte", avail_limited: "Limité", avail_injured: "Blessé",
    coming: "présents", not_coming: "absents", open: "sans réponse",
    alert_low_squad: "{n} joueurs ont confirmé. Il en faut au moins {min} pour le match.", alert_open: "{n} joueurs n'ont pas encore répondu.",
    alert_missed: "{name} a manqué les {n} derniers entraînements.", alert_injured: "Blessés : {names}",
    coach_alerts: "Alertes entraîneur", all_good: "Tout a l'air en ordre.",
    new_notes: "Nouvelles notes pour toi", new_feedback: "Retours des joueurs",
    to_assess: "Auto-évaluation", assess_prompt: "Comment s'est passé {event} ?",
    upcoming: "À venir", past: "Passés", new_event: "Nouvel événement", type: "Type", date: "Date", time: "Heure", place: "Lieu", opponent: "Adversaire", note: "Remarque",
    repeat_weekly: "Répéter chaque semaine (4 semaines)",
    responses: "Réponses", attendance: "Présence", confirm_attendance: "Confirmer la présence", attendance_saved: "Présence enregistrée",
    attended: "Présent", missed: "Absent", match_report: "Feuille de match", score: "Score", us: "Nous", them: "Eux",
    minutes: "Min", goals: "Buts", assists: "Pd", yellow: "Jaune", red: "Rouge", played: "A joué",
    enter_score: 'Saisir le score', score_saved: 'Score enregistré', score_hint: "Saisis le score après le match pour avoir tout de suite le visuel de fin de match. Le score de fussball.de arrive aussi tout seul le soir.", report_saved: "Match enregistré", report_hint: "Coche ceux qui ont joué, puis corrige seulement ce qui diffère. 30 secondes.",
    write_note: "Écrire une note", note_to: "Note pour {name}", private_hint: "Seuls le joueur et les entraîneurs voient cette note.",
    went_well: "Bien passé", to_improve: "À améliorer", rating: "Ta note", feedback_coach: "Retour à l'entraîneur",
    feedback_hint: "Entraînements, équipe, comment ça va ? Seuls les entraîneurs le voient.",
    note_sent: "Envoyé", self_saved: "Ton évaluation est enregistrée",
    attendance_rate: "Présence", matches: "Matchs", season: "Saison 2026/27", last_events: "Derniers événements",
    notes_thread: "Notes", no_notes: "Pas encore de notes.", self_history: "Auto-évaluations", private_area: "Privé : seuls le joueur et les entraîneurs voient ceci.",
    record: "Bilan", wins: "V", draws: "N", losses: "D", goals_for: "Marqués", goals_against: "Encaissés", form: "Forme", top_scorers: "Meilleurs buteurs",
    table_players: "Stats des joueurs", export_csv: "Télécharger le CSV", sort_by: "Trier",
    language: "Langue", games: "Coin jeux", games_hint: "Les jeux du club pour les pauses.",
    play: "Jouer", reset_demo: "Réinitialiser les données de démo", reset_confirm: "Recharger toutes les données de démo ?",
    about: "À propos de ce prototype", about_text: "C'est la première version. Pour l'instant, les données sont enregistrées uniquement sur cet appareil. Après vos retours, nous passerons à un serveur commun où tout le monde voit les mêmes données.",
    from: "De", coach_note: "Note de l'entraîneur", to_coaches: "Aux entraîneurs", you: "Toi",
    add_player: "Ajouter un joueur", name: "Nom", number: "Numéro", position: "Poste",
    pos_TW: "Gardien", pos_AB: "Défense", pos_MF: "Milieu", pos_ST: "Attaque",
    today: "Aujourd'hui", tomorrow: "Demain", days_left: "dans {n} jours",
    no_access: "Tu n'as pas accès à cette section.", unread: "nouveau", view_profile: "Ouvrir le profil", all_players: "Tous les joueurs",
    multi_hint: "Les étiquettes s'affichent pour chacun dans sa langue.", pick_tags: "Choisir des étiquettes",
    tag_pass: "Passes", tag_touch: "Première touche", tag_position: "Placement", tag_press: "Pressing", tag_duel: "Duels", tag_header: "Jeu de tête",
    tag_finish: "Finition", tag_stamina: "Endurance", tag_talk: "Communication", tag_discipline: "Discipline", tag_attitude: "Attitude", tag_speed: "Vitesse",
    tag_dribble: "Dribble", tag_defend: "Défense", tag_setpiece: "Coups de pied arrêtés", tag_lead: "Leadership",
    fb_training: "Contenu des entraînements", fb_team: "Esprit d'équipe", fb_tired: "Je suis fatigué", fb_role: "Mon rôle", fb_time: "Horaire d'entraînement", fb_motivation: "Motivation",
  },
};


// Texts added for the module layout (login, tiles, chat, admin modules).
const EXTRA = {
  tr: {
    role_admin: 'Admin', event: 'Etkinlik', all: 'Hepsi', back: 'Geri',
    login_email: 'E-posta adresin', login_send: 'Giriş kodu gönder', login_soon: 'Sunucuya geçince e-postana tek kullanımlık kod gelecek. Bir kez giriş yaptıktan sonra telefonda açık kalır.',
    login_demo: 'Prototip: kişi seçerek gir', logout: 'Çıkış yap',
    mod_cal: 'Takvim', mod_msg: 'Mesajlar', mod_stats: 'İstatistik', mod_games: 'Oyunlar', mod_players: 'Oyuncu takibi', mod_members: 'Üye takibi', mod_building: 'Kulüp evi', mod_me: 'Profil',
    modules: 'Modüller', for_board: 'Yönetim',
    ch_team: 'Takım sohbeti', ch_board: 'Yönetim sohbeti', ch_notes: 'Notlar', type_message: 'Mesaj yaz…',
    notes_in: 'Gelen', notes_out: 'Giden', pick_player: 'Oyuncu seç', write_to_coach: 'Antrenöre yaz',
    my_stats: 'Benim istatistiğim', team_stats: 'Takım', player_stats_tab: 'Oyuncular',
    event_title: 'Başlık', club_event: 'Kulüp etkinliği',
    members_total: 'Üye', fees_paid: 'Ödedi', fees_open: 'Ödemedi', fees_sum: 'Toplanan', fee_year: 'Aidat {y}',
    m_active: 'Aktif', m_passive: 'Pasif', m_support: 'Destekçi', member_since: 'Üyelik: {y}', add_member: 'Üye ekle', member_type: 'Üyelik türü',
    mark_paid: 'Ödendi', mark_open: 'Açık', only_open: 'Sadece ödemeyenler', app_user: 'Uygulamada', roles_title: 'Roller', role: 'Rol',
    bookings: 'Etkinlikler', repairs: 'Arızalar', add_booking: 'Etkinlik ekle', add_repair: 'Arıza bildir', organizer: 'Düzenleyen', description: 'Açıklama',
    st_open: 'Açık', st_doing: 'Yapılıyor', st_done: 'Tamamlandı', reported_by: 'Bildiren', no_items: 'Kayıt yok.',
    squad_overview: 'Kadro durumu', available_n: '{n} oynayabilir', injured_n: '{n} sakat', limited_n: '{n} kısıtlı',
    games_soon: 'Yeni oyunlar zamanla eklenecek.',
    iq_title: 'Futbol zekası', iq_hint: 'Dört kısa antrenman oyunu: tarama, öngörü, topsuz oyun ve doğru karar. Sonuçların profiline kaydedilir; onları sadece sen ve antrenörler görür.',
    iq_mine: 'Benim futbol zekam', other_games: 'Diğer oyunlar',
    g_omuz: 'Topu almadan önce omzunun üstünden bak', g_sonkare: 'Pas atılmadan önce kime gideceğini oku', g_kornokta: 'Savunmanın kör noktasında pası iste', g_taktik_karar: 'Pozisyon dersleri ve "Sen karar ver"',
    sk_scan: 'Tarama', sk_antic: 'Öngörü', sk_offball: 'Topsuz oyun', sk_decide: 'Karar',
    iq_empty: 'Henüz oynamadın. Bir oyunu bitirince sonucun burada görünür.', iq_none: 'Henüz oyun sonucu yok.',
    iq_played: '{n} oyun', iq_best: 'rekor {n}', iq_saved: 'Sonuç kaydedildi', iq_note: 'Yüzde: son 5 oyunun ortalama isabeti.',
  },
  de: {
    role_admin: 'Admin', event: 'Veranstaltung', all: 'Alle', back: 'Zurück',
    login_email: 'Deine E-Mail-Adresse', login_send: 'Anmeldecode senden', login_soon: 'Mit dem Server bekommst du einen Einmalcode per E-Mail. Nach der ersten Anmeldung bleibst du auf dem Handy angemeldet.',
    login_demo: 'Prototyp: Person wählen', logout: 'Abmelden',
    mod_cal: 'Kalender', mod_msg: 'Nachrichten', mod_stats: 'Statistik', mod_games: 'Spiele', mod_players: 'Spielerübersicht', mod_members: 'Mitglieder', mod_building: 'Vereinsheim', mod_me: 'Profil',
    modules: 'Module', for_board: 'Vorstand',
    ch_team: 'Team-Chat', ch_board: 'Vorstands-Chat', ch_notes: 'Notizen', type_message: 'Nachricht schreiben…',
    notes_in: 'Eingang', notes_out: 'Gesendet', pick_player: 'Spieler wählen', write_to_coach: 'An Trainer schreiben',
    my_stats: 'Meine Statistik', team_stats: 'Team', player_stats_tab: 'Spieler',
    event_title: 'Titel', club_event: 'Vereinsveranstaltung',
    members_total: 'Mitglieder', fees_paid: 'Bezahlt', fees_open: 'Offen', fees_sum: 'Eingenommen', fee_year: 'Beitrag {y}',
    m_active: 'Aktiv', m_passive: 'Passiv', m_support: 'Förderer', member_since: 'Mitglied seit {y}', add_member: 'Mitglied hinzufügen', member_type: 'Mitgliedsart',
    mark_paid: 'Bezahlt', mark_open: 'Offen', only_open: 'Nur offene', app_user: 'In der App', roles_title: 'Rollen', role: 'Rolle',
    bookings: 'Belegung', repairs: 'Mängel', add_booking: 'Termin eintragen', add_repair: 'Mangel melden', organizer: 'Veranstalter', description: 'Beschreibung',
    st_open: 'Offen', st_doing: 'In Arbeit', st_done: 'Erledigt', reported_by: 'Gemeldet von', no_items: 'Keine Einträge.',
    squad_overview: 'Kaderstatus', available_n: '{n} einsatzbereit', injured_n: '{n} verletzt', limited_n: '{n} eingeschränkt',
    games_soon: 'Neue Spiele kommen nach und nach dazu.',
    iq_title: 'Fußballintelligenz', iq_hint: 'Vier kurze Trainingsspiele: Scanning, Antizipation, Spiel ohne Ball und richtige Entscheidungen. Deine Ergebnisse werden in deinem Profil gespeichert; nur du und die Trainer sehen sie.',
    iq_mine: 'Meine Fußballintelligenz', other_games: 'Weitere Spiele',
    g_omuz: 'Vor der Ballannahme über die Schulter schauen', g_sonkare: 'Vor dem Pass lesen, wohin er geht', g_kornokta: 'Im toten Winkel der Abwehr den Ball fordern', g_taktik_karar: 'Positionslektionen und „Du entscheidest“',
    sk_scan: 'Scanning', sk_antic: 'Antizipation', sk_offball: 'Spiel ohne Ball', sk_decide: 'Entscheidung',
    iq_empty: 'Noch nicht gespielt. Nach dem ersten Spiel siehst du hier dein Ergebnis.', iq_none: 'Noch keine Spielergebnisse.',
    iq_played: '{n} Spiele', iq_best: 'Rekord {n}', iq_saved: 'Ergebnis gespeichert', iq_note: 'Prozent: durchschnittliche Trefferquote der letzten 5 Spiele.',
  },
  en: {
    role_admin: 'Admin', event: 'Event', all: 'All', back: 'Back',
    login_email: 'Your email address', login_send: 'Send login code', login_soon: 'With the server you\'ll get a one-time code by email. After the first login you stay signed in on your phone.',
    login_demo: 'Prototype: pick a person', logout: 'Sign out',
    mod_cal: 'Calendar', mod_msg: 'Messages', mod_stats: 'Stats', mod_games: 'Games', mod_players: 'Player tracking', mod_members: 'Members', mod_building: 'Clubhouse', mod_me: 'Profile',
    modules: 'Modules', for_board: 'Board',
    ch_team: 'Team chat', ch_board: 'Board chat', ch_notes: 'Notes', type_message: 'Write a message…',
    notes_in: 'Inbox', notes_out: 'Sent', pick_player: 'Pick a player', write_to_coach: 'Write to coach',
    my_stats: 'My stats', team_stats: 'Team', player_stats_tab: 'Players',
    event_title: 'Title', club_event: 'Club event',
    members_total: 'Members', fees_paid: 'Paid', fees_open: 'Open', fees_sum: 'Collected', fee_year: 'Fees {y}',
    m_active: 'Active', m_passive: 'Passive', m_support: 'Supporter', member_since: 'Member since {y}', add_member: 'Add member', member_type: 'Membership',
    mark_paid: 'Paid', mark_open: 'Open', only_open: 'Only unpaid', app_user: 'In the app', roles_title: 'Roles', role: 'Role',
    bookings: 'Bookings', repairs: 'Repairs', add_booking: 'Add booking', add_repair: 'Report a fault', organizer: 'Organiser', description: 'Description',
    st_open: 'Open', st_doing: 'In progress', st_done: 'Done', reported_by: 'Reported by', no_items: 'Nothing here.',
    squad_overview: 'Squad status', available_n: '{n} available', injured_n: '{n} injured', limited_n: '{n} limited',
    games_soon: 'More games will be added over time.',
    iq_title: 'Football intelligence', iq_hint: 'Four short training games: scanning, anticipation, off-the-ball play and good decisions. Your results are saved to your profile; only you and the coaches see them.',
    iq_mine: 'My football intelligence', other_games: 'More games',
    g_omuz: 'Check your shoulder before you receive', g_sonkare: 'Read where the pass goes before it is played', g_kornokta: 'Call for the ball in the defence’s blind spot', g_taktik_karar: 'Position lessons and “You decide”',
    sk_scan: 'Scanning', sk_antic: 'Anticipation', sk_offball: 'Off the ball', sk_decide: 'Decisions',
    iq_empty: 'Not played yet. Finish a game and your result shows up here.', iq_none: 'No game results yet.',
    iq_played: '{n} games', iq_best: 'best {n}', iq_saved: 'Result saved', iq_note: 'Percent: average accuracy of the last 5 games.',
  },
  fr: {
    role_admin: 'Admin', event: 'Événement', all: 'Tous', back: 'Retour',
    login_email: 'Ton adresse e-mail', login_send: 'Envoyer le code de connexion', login_soon: 'Avec le serveur, tu recevras un code unique par e-mail. Après la première connexion, tu restes connecté sur ton téléphone.',
    login_demo: 'Prototype : choisir une personne', logout: 'Se déconnecter',
    mod_cal: 'Calendrier', mod_msg: 'Messages', mod_stats: 'Stats', mod_games: 'Jeux', mod_players: 'Suivi des joueurs', mod_members: 'Membres', mod_building: 'Club-house', mod_me: 'Profil',
    modules: 'Modules', for_board: 'Comité',
    ch_team: "Chat d'équipe", ch_board: 'Chat du comité', ch_notes: 'Notes', type_message: 'Écrire un message…',
    notes_in: 'Reçues', notes_out: 'Envoyées', pick_player: 'Choisir un joueur', write_to_coach: "Écrire à l'entraîneur",
    my_stats: 'Mes stats', team_stats: 'Équipe', player_stats_tab: 'Joueurs',
    event_title: 'Titre', club_event: 'Événement du club',
    members_total: 'Membres', fees_paid: 'Payé', fees_open: 'Non payé', fees_sum: 'Encaissé', fee_year: 'Cotisation {y}',
    m_active: 'Actif', m_passive: 'Passif', m_support: 'Soutien', member_since: 'Membre depuis {y}', add_member: 'Ajouter un membre', member_type: "Type d'adhésion",
    mark_paid: 'Payé', mark_open: 'Ouvert', only_open: 'Seulement non payés', app_user: "Dans l'appli", roles_title: 'Rôles', role: 'Rôle',
    bookings: 'Réservations', repairs: 'Pannes', add_booking: 'Ajouter une réservation', add_repair: 'Signaler une panne', organizer: 'Organisateur', description: 'Description',
    st_open: 'Ouvert', st_doing: 'En cours', st_done: 'Terminé', reported_by: 'Signalé par', no_items: 'Aucune entrée.',
    squad_overview: "État de l'effectif", available_n: '{n} aptes', injured_n: '{n} blessés', limited_n: '{n} limités',
    games_soon: "D'autres jeux arriveront au fur et à mesure.",
    iq_title: 'Intelligence de jeu', iq_hint: 'Quatre courts jeux d’entraînement : scanning, anticipation, jeu sans ballon et bonnes décisions. Tes résultats sont enregistrés dans ton profil ; seuls toi et les entraîneurs les voient.',
    iq_mine: 'Mon intelligence de jeu', other_games: 'Autres jeux',
    g_omuz: 'Regarde par-dessus l’épaule avant de recevoir', g_sonkare: 'Lis où va la passe avant qu’elle parte', g_kornokta: 'Demande le ballon dans l’angle mort de la défense', g_taktik_karar: 'Leçons par poste et « À toi de décider »',
    sk_scan: 'Scanning', sk_antic: 'Anticipation', sk_offball: 'Jeu sans ballon', sk_decide: 'Décision',
    iq_empty: 'Pas encore joué. Termine une partie et ton résultat apparaîtra ici.', iq_none: 'Pas encore de résultats.',
    iq_played: '{n} parties', iq_best: 'record {n}', iq_saved: 'Résultat enregistré', iq_note: 'Pourcentage : réussite moyenne des 5 dernières parties.',
  },
};
for (const l in EXTRA) Object.assign(T[l], EXTRA[l]);


// Texts for server login and invitations.
const LOGIN = {
 "tr": {
  "login_once": "E-postana bir giriş kodu ya da linki gelecek. Bir kez girdikten sonra açık kalırsın.",
  "login_code_sent": "{email} adresine e-posta gönderdik. İçinde kod varsa buraya yaz, link varsa linke bas. Spam klasörüne de bak.",
  "login_code": "Giriş kodu",
  "login_verify": "Giriş yap",
  "login_other_email": "Başka e-posta",
  "login_try_demo": "Önce demoyu dene",
  "login_back_real": "Gerçek girişe dön",
  "login_wrong": "Kod yanlış ya da süresi dolmuş.",
  "loading": "Yükleniyor…",
  "retry": "Tekrar dene",
  "pending_title": "Davet bekleniyor",
  "pending_text": "Bu e-posta henüz davet listesinde yok. Kulüp yönetimine e-posta adresini ver, seni ekledikten sonra burada \"Tekrar dene\"ye bas.",
  "demo_banner": "Demo modu: uydurma veriler, sadece bu cihazda.",
  "invites_pending": "Davet edildi, henüz girmedi",
  "invite_person": "Kişi davet et",
  "invite_hint": "Kişi bu e-posta ile ilk kez giriş yaptığında uygulamada görünür. Uygulama linkini ona sen gönder.",
  "invite_sent": "Davet kaydedildi",
  "email": "E-posta",
  "in_app": "Uygulamadakiler",
  "sync_error": "Kaydedilemedi"
 },
 "de": {
  "login_once": "Du bekommst einen Code oder Link per E-Mail. Danach bleibst du angemeldet.",
  "login_code_sent": "Wir haben eine E-Mail an {email} geschickt. Code hier eingeben oder auf den Link tippen. Schau auch im Spam-Ordner.",
  "login_code": "Anmeldecode",
  "login_verify": "Anmelden",
  "login_other_email": "Andere E-Mail",
  "login_try_demo": "Erst die Demo ausprobieren",
  "login_back_real": "Zur echten Anmeldung",
  "login_wrong": "Code falsch oder abgelaufen.",
  "loading": "Lädt…",
  "retry": "Erneut versuchen",
  "pending_title": "Einladung fehlt noch",
  "pending_text": "Diese E-Mail ist noch nicht eingeladen. Gib sie dem Vorstand; wenn du eingetragen bist, tippe hier auf „Erneut versuchen“.",
  "demo_banner": "Demo-Modus: erfundene Daten, nur auf diesem Gerät.",
  "invites_pending": "Eingeladen, noch nicht angemeldet",
  "invite_person": "Person einladen",
  "invite_hint": "Die Person erscheint in der App, sobald sie sich zum ersten Mal mit dieser E-Mail anmeldet. Den App-Link schickst du ihr selbst.",
  "invite_sent": "Einladung gespeichert",
  "email": "E-Mail",
  "in_app": "In der App",
  "sync_error": "Nicht gespeichert"
 },
 "en": {
  "login_once": "You'll get a code or a link by email. After that you stay signed in.",
  "login_code_sent": "We sent an email to {email}. Enter the code here or tap the link. Check your spam folder too.",
  "login_code": "Login code",
  "login_verify": "Sign in",
  "login_other_email": "Different email",
  "login_try_demo": "Try the demo first",
  "login_back_real": "Back to real sign-in",
  "login_wrong": "Wrong or expired code.",
  "loading": "Loading…",
  "retry": "Try again",
  "pending_title": "Waiting for an invitation",
  "pending_text": "This email isn't invited yet. Give it to the club board; once you're added, tap “Try again” here.",
  "demo_banner": "Demo mode: invented data, on this device only.",
  "invites_pending": "Invited, not signed in yet",
  "invite_person": "Invite a person",
  "invite_hint": "They appear in the app as soon as they sign in with this email for the first time. Send them the app link yourself.",
  "invite_sent": "Invitation saved",
  "email": "Email",
  "in_app": "In the app",
  "sync_error": "Not saved"
 },
 "fr": {
  "login_once": "Tu recevras un code ou un lien par e-mail. Ensuite, tu restes connecté.",
  "login_code_sent": "Nous avons envoyé un e-mail à {email}. Saisis le code ici ou appuie sur le lien. Regarde aussi dans les spams.",
  "login_code": "Code de connexion",
  "login_verify": "Se connecter",
  "login_other_email": "Autre e-mail",
  "login_try_demo": "Essayer d'abord la démo",
  "login_back_real": "Retour à la vraie connexion",
  "login_wrong": "Code incorrect ou expiré.",
  "loading": "Chargement…",
  "retry": "Réessayer",
  "pending_title": "En attente d'invitation",
  "pending_text": "Cet e-mail n'est pas encore invité. Donne-le au comité ; une fois ajouté, appuie ici sur « Réessayer ».",
  "demo_banner": "Mode démo : données inventées, uniquement sur cet appareil.",
  "invites_pending": "Invités, pas encore connectés",
  "invite_person": "Inviter une personne",
  "invite_hint": "La personne apparaît dans l'appli dès sa première connexion avec cet e-mail. Envoie-lui toi-même le lien de l'appli.",
  "invite_sent": "Invitation enregistrée",
  "email": "E-mail",
  "in_app": "Dans l'appli",
  "sync_error": "Non enregistré"
 }
};
for (const l in LOGIN) Object.assign(T[l], LOGIN[l]);

// Club links and installing the app.
const APP = {
 "tr": {
  "mod_club": "Kulüp",
  "club_since": "1972'den beri Buchen'in futbol kulübü",
  "club_web": "Web sitesi",
  "club_insta": "Instagram",
  "club_shop": "Fanshop",
  "share_app": "Uygulamayı paylaş",
  "share_text": "TTSC Buchen takım uygulaması",
  "link_copied": "Link kopyalandı",
  "install_title": "Uygulamayı ana ekrana ekle",
  "install_now": "Yükle",
  "install_ios": "Safari'de alttaki Paylaş düğmesine bas, sonra \"Ana Ekrana Ekle\".",
  "install_other": "Tarayıcı menüsünden \"Ana ekrana ekle\" ya da \"Uygulamayı yükle\".",
  "update_ready": "Yeni sürüm hazır, yenilemek için dokun"
 },
 "de": {
  "mod_club": "Verein",
  "club_since": "Fußball in Buchen seit 1972",
  "club_web": "Webseite",
  "club_insta": "Instagram",
  "club_shop": "Fanshop",
  "share_app": "App teilen",
  "share_text": "Die Team-App des TTSC Buchen",
  "link_copied": "Link kopiert",
  "install_title": "App zum Startbildschirm hinzufügen",
  "install_now": "Installieren",
  "install_ios": "In Safari unten auf Teilen tippen, dann „Zum Home-Bildschirm“.",
  "install_other": "Im Browsermenü „Zum Startbildschirm hinzufügen“ oder „App installieren“.",
  "update_ready": "Neue Version bereit, zum Aktualisieren tippen"
 },
 "en": {
  "mod_club": "Club",
  "club_since": "Buchen's football club since 1972",
  "club_web": "Website",
  "club_insta": "Instagram",
  "club_shop": "Fan shop",
  "share_app": "Share the app",
  "share_text": "The TTSC Buchen team app",
  "link_copied": "Link copied",
  "install_title": "Add the app to your home screen",
  "install_now": "Install",
  "install_ios": "In Safari tap Share at the bottom, then “Add to Home Screen”.",
  "install_other": "In the browser menu: “Add to home screen” or “Install app”.",
  "update_ready": "New version ready, tap to reload"
 },
 "fr": {
  "mod_club": "Club",
  "club_since": "Le club de foot de Buchen depuis 1972",
  "club_web": "Site web",
  "club_insta": "Instagram",
  "club_shop": "Boutique",
  "share_app": "Partager l'appli",
  "share_text": "L'appli d'équipe du TTSC Buchen",
  "link_copied": "Lien copié",
  "install_title": "Ajouter l'appli à l'écran d'accueil",
  "install_now": "Installer",
  "install_ios": "Dans Safari, touche Partager en bas, puis « Sur l'écran d'accueil ».",
  "install_other": "Dans le menu du navigateur : « Ajouter à l'écran d'accueil » ou « Installer l'appli ».",
  "update_ready": "Nouvelle version prête, touche pour recharger"
 }
};
for (const l in APP) Object.assign(T[l], APP[l]);

// League table texts.
const LEAGUE_T = {"tr": {"lt_title": "Lig tablosu", "lt_played": "O", "lt_goals": "Gol", "lt_pts": "P", "lt_source": "Kaynak: fussball.de · {date}", "club_fussball": "Maçlar ve tablo"}, "de": {"lt_title": "Tabelle", "lt_played": "Sp", "lt_goals": "Tore", "lt_pts": "Pkt", "lt_source": "Quelle: fussball.de · {date}", "club_fussball": "Spiele und Tabelle"}, "en": {"lt_title": "League table", "lt_played": "P", "lt_goals": "Goals", "lt_pts": "Pts", "lt_source": "Source: fussball.de · {date}", "club_fussball": "Fixtures and table"}, "fr": {"lt_title": "Classement", "lt_played": "J", "lt_goals": "Buts", "lt_pts": "Pts", "lt_source": "Source : fussball.de · {date}", "club_fussball": "Matchs et classement"}};
for (const l in LEAGUE_T) Object.assign(T[l], LEAGUE_T[l]);

// Privacy link.
const PRIV = {"tr": {"privacy": "Veri koruma (Datenschutz)"}, "de": {"privacy": "Datenschutz"}, "en": {"privacy": "Privacy"}, "fr": {"privacy": "Confidentialité"}};
for (const l in PRIV) Object.assign(T[l], PRIV[l]);

// Season stats from fussball.de.
const SEASON = {"tr": {"ss_title": "Sezon istatistiği (fussball.de)", "ss_apps": "Maç"}, "de": {"ss_title": "Saisonstatistik (fussball.de)", "ss_apps": "Einsätze"}, "en": {"ss_title": "Season stats (fussball.de)", "ss_apps": "Apps"}, "fr": {"ss_title": "Stats de la saison (fussball.de)", "ss_apps": "Matchs"}};
for (const l in SEASON) Object.assign(T[l], SEASON[l]);

// Player-coach.
const PC = {"tr": {"also_plays": "Oyuncu da"}, "de": {"also_plays": "Spielt auch"}, "en": {"also_plays": "Also plays"}, "fr": {"also_plays": "Joue aussi"}};
for (const l in PC) Object.assign(T[l], PC[l]);

// Import link.
const IMP = {"tr": {"import_bad": "Bu link bozuk ya da eksik.", "import_demo": "İçe aktarma sadece gerçek girişte çalışır.", "import_what": "{n} oyuncu, toplam {g} gol. Uygulamaya yüklensin mi? Daha önce yüklenenler güncellenir.", "import_go": "Yükle", "import_done": "{n} oyuncu yüklendi"}, "de": {"import_bad": "Dieser Link ist ungültig oder unvollständig.", "import_demo": "Import funktioniert nur mit echter Anmeldung.", "import_what": "{n} Spieler, zusammen {g} Tore. In die App übernehmen? Vorhandene Einträge werden aktualisiert.", "import_go": "Übernehmen", "import_done": "{n} Spieler übernommen"}, "en": {"import_bad": "This link is broken or incomplete.", "import_demo": "Import only works with a real sign-in.", "import_what": "{n} players, {g} goals in total. Load them into the app? Existing entries are updated.", "import_go": "Load", "import_done": "{n} players loaded"}, "fr": {"import_bad": "Ce lien est invalide ou incomplet.", "import_demo": "L'import ne fonctionne qu'avec une vraie connexion.", "import_what": "{n} joueurs, {g} buts au total. Les charger dans l'appli ? Les entrées existantes sont mises à jour.", "import_go": "Charger", "import_done": "{n} joueurs chargés"}};
for (const l in IMP) Object.assign(T[l], IMP[l]);

const EMPTY_P = {"tr": {"no_app_players": "Uygulamada henüz oyuncu yok. Oyuncular davet edilip giriş yaptıkça bu tablo dolar."}, "de": {"no_app_players": "Noch keine Spieler in der App. Die Tabelle füllt sich, sobald eingeladene Spieler sich anmelden."}, "en": {"no_app_players": "No players in the app yet. This table fills up as invited players sign in."}, "fr": {"no_app_players": "Pas encore de joueurs dans l'appli. Ce tableau se remplit quand les joueurs invités se connectent."}};
for (const l in EMPTY_P) Object.assign(T[l], EMPTY_P[l]);

// Joining by QR code and approval.
const JOIN = {"tr": {"intro_title": "Hoş geldin!", "intro_text": "Yönetimin seni tanıyıp onaylayabilmesi için adını yaz.", "wait_title": "Onay bekleniyor", "wait_text": "Teşekkürler {name}. Yönetim onaylayınca uygulama kendiliğinden açılacak.", "wait_edit": "Adımı düzelt", "pending_n": "{n} kişi onay bekliyor", "pending_list": "Onay bekleyenler", "approve": "Onayla", "approved": "{name} onaylandı", "fb_name": "fussball.de kadrosundaki isim", "fb_none": "— listede yok —", "join_qr": "Katılma QR kodu", "join_qr_hint": "Antrenmanda göster: okutan herkes kendi e-postasıyla girer, sen burada onaylarsın.", "join_poster": "Afişi yazdır"}, "de": {"intro_title": "Willkommen!", "intro_text": "Schreib deinen Namen, damit der Vorstand dich erkennt und freischaltet.", "wait_title": "Freischaltung ausstehend", "wait_text": "Danke, {name}. Sobald der Vorstand dich freischaltet, öffnet sich die App von selbst.", "wait_edit": "Namen korrigieren", "pending_n": "{n} Person(en) warten auf Freischaltung", "pending_list": "Warten auf Freischaltung", "approve": "Freischalten", "approved": "{name} freigeschaltet", "fb_name": "Name im fussball.de-Kader", "fb_none": "— nicht in der Liste —", "join_qr": "QR-Code zum Beitreten", "join_qr_hint": "Im Training zeigen: wer ihn scannt, meldet sich mit seiner E-Mail an, du schaltest hier frei.", "join_poster": "Aushang drucken"}, "en": {"intro_title": "Welcome!", "intro_text": "Enter your name so the board can recognise and approve you.", "wait_title": "Waiting for approval", "wait_text": "Thanks, {name}. As soon as the board approves you, the app opens by itself.", "wait_edit": "Fix my name", "pending_n": "{n} waiting for approval", "pending_list": "Waiting for approval", "approve": "Approve", "approved": "{name} approved", "fb_name": "Name in the fussball.de squad", "fb_none": "— not in the list —", "join_qr": "Join QR code", "join_qr_hint": "Show it at training: whoever scans it signs in with their email, you approve them here.", "join_poster": "Print the poster"}, "fr": {"intro_title": "Bienvenue !", "intro_text": "Écris ton nom pour que le comité te reconnaisse et te valide.", "wait_title": "En attente de validation", "wait_text": "Merci {name}. Dès que le comité te valide, l'appli s'ouvre toute seule.", "wait_edit": "Corriger mon nom", "pending_n": "{n} en attente de validation", "pending_list": "En attente de validation", "approve": "Valider", "approved": "{name} validé", "fb_name": "Nom dans l'effectif fussball.de", "fb_none": "— pas dans la liste —", "join_qr": "QR code pour rejoindre", "join_qr_hint": "À montrer à l'entraînement : qui le scanne se connecte avec son e-mail, tu valides ici.", "join_poster": "Imprimer l'affiche"}};
for (const l in JOIN) Object.assign(T[l], JOIN[l]);

// Push notifications.
const PUSH = {"tr": {"push_title": "Bildirimler", "push_why": "Yeni maç, hatırlatma ve mesajlarda telefonun titresin.", "push_turn_on": "Aç", "push_turn_off": "Kapat", "push_on": "Bildirimler açık", "push_ios": "iPhone'da bildirimler için önce uygulamayı ana ekrana ekle, sonra oradan aç.", "push_denied": "Bildirimler engellenmiş. Telefonun Ayarlar → Bildirimler bölümünden izin ver.", "push_no": "Bu tarayıcı bildirimleri desteklemiyor."}, "de": {"push_title": "Benachrichtigungen", "push_why": "Bei neuen Spielen, Erinnerungen und Nachrichten meldet sich dein Handy.", "push_turn_on": "Einschalten", "push_turn_off": "Ausschalten", "push_on": "Benachrichtigungen an", "push_ios": "Auf dem iPhone die App zuerst zum Home-Bildschirm hinzufügen und von dort öffnen.", "push_denied": "Benachrichtigungen sind blockiert. In den Einstellungen des Handys erlauben.", "push_no": "Dieser Browser unterstützt keine Benachrichtigungen."}, "en": {"push_title": "Notifications", "push_why": "Your phone buzzes for new matches, reminders and messages.", "push_turn_on": "Turn on", "push_turn_off": "Turn off", "push_on": "Notifications on", "push_ios": "On iPhone, add the app to the home screen first and open it from there.", "push_denied": "Notifications are blocked. Allow them in your phone settings.", "push_no": "This browser does not support notifications."}, "fr": {"push_title": "Notifications", "push_why": "Ton téléphone te prévient des nouveaux matchs, rappels et messages.", "push_turn_on": "Activer", "push_turn_off": "Désactiver", "push_on": "Notifications activées", "push_ios": "Sur iPhone, ajoute d'abord l'appli à l'écran d'accueil et ouvre-la depuis là.", "push_denied": "Les notifications sont bloquées. Autorise-les dans les réglages du téléphone.", "push_no": "Ce navigateur ne gère pas les notifications."}};
for (const l in PUSH) Object.assign(T[l], PUSH[l]);

// Match graphics.
const GFX = {"tr": {"graphic": "Paylaşım görseli", "gfx_pre": "Maç öncesi", "gfx_end": "Maç sonu", "gfx_photo": "Fotoğraf seç", "gfx_hint": "Fotoğraf sadece bu telefonda kalır, hiçbir yere yüklenmez.", "gfx_save": "Kaydet", "gfx_share": "Paylaş"}, "de": {"graphic": "Grafik zum Teilen", "gfx_pre": "Vor dem Spiel", "gfx_end": "Nach dem Spiel", "gfx_photo": "Foto wählen", "gfx_hint": "Das Foto bleibt auf diesem Handy und wird nirgends hochgeladen.", "gfx_save": "Speichern", "gfx_share": "Teilen"}, "en": {"graphic": "Share graphic", "gfx_pre": "Before the match", "gfx_end": "After the match", "gfx_photo": "Choose a photo", "gfx_hint": "The photo stays on this phone and is not uploaded anywhere.", "gfx_save": "Save", "gfx_share": "Share"}, "fr": {"graphic": "Visuel à partager", "gfx_pre": "Avant le match", "gfx_end": "Après le match", "gfx_photo": "Choisir une photo", "gfx_hint": "La photo reste sur ce téléphone et n'est envoyée nulle part.", "gfx_save": "Enregistrer", "gfx_share": "Partager"}};
for (const l in GFX) Object.assign(T[l], GFX[l]);

const GFX2 = {"tr": {"gfx_save_hint": "Açılan menüde \"Görüntüyü Kaydet\"e bas, Fotoğraflar'a kaydedilir."}, "de": {"gfx_save_hint": "Im Menü „Bild sichern“ wählen, dann landet es in den Fotos."}, "en": {"gfx_save_hint": "Choose “Save Image” in the menu to put it in your Photos."}, "fr": {"gfx_save_hint": "Choisis « Enregistrer l’image » dans le menu pour l’ajouter à tes Photos."}};
for (const l in GFX2) Object.assign(T[l], GFX2[l]);
export const TAGS = ['pass', 'touch', 'position', 'press', 'duel', 'header', 'finish', 'stamina', 'talk', 'discipline', 'attitude', 'speed', 'dribble', 'defend', 'setpiece', 'lead'];
export const FB_TAGS = ['training', 'team', 'tired', 'role', 'time', 'motivation'];
export const REASONS = ['work', 'school', 'sick', 'injured', 'family', 'travel', 'other'];

let lang = 'tr';
export const setLang = l => { lang = T[l] ? l : 'tr'; document.documentElement.lang = lang; };
export const getLang = () => lang;
export function t(key, vars) {
  let s = (T[lang] && T[lang][key]) ?? T.de[key] ?? key;
  if (vars) for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
  return s;
}
export const locale = () => ({ tr: 'tr-TR', de: 'de-DE', en: 'en-GB', fr: 'fr-FR' }[lang]);
