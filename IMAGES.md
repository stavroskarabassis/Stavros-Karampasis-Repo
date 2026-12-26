# Φωτογραφίες

Βάλε κάθε αρχείο στο `public/images/` με το όνομα του πίνακα. Κατάληξη: `.jpg`, `.png`, `.webp`, `.avif`, ή `.mp4`/`.webm` για βίντεο. Αν λείπει, φαίνεται placeholder.

Μέγεθος: πλάτος 1600 px, κάτω από 400 KB. Βίντεο: έως 15 δευτερόλεπτα, κάτω από 5 MB, χωρίς ήχο. Βάλε το θέμα στο κέντρο, γιατί οι άκρες κόβονται στα μικρά πλαίσια. Στο lightbox η εικόνα φαίνεται ολόκληρη.

**Πρώτα αυτά:** `eye-bench-video`, `inkroads-map`, `cupexs-medal`, `portrait`. Είναι ό,τι βλέπει κανείς στα πρώτα δευτερόλεπτα.

| Όνομα αρχείου | Τι δείχνει | Πού εμφανίζεται |
|---|---|---|
| `portrait` | Πορτρέτο σου, πρόσωπο στο κέντρο | Πάνω αριστερά, παντού |
| `eye-bench-video.mp4` | Το μάτι στον πάγκο να ακολουθεί το phantom | Work (εξώφυλλο), Now, panel 1/3 |
| `eye-diagram` | Κάμερα → ESP32-S3 → πηνία → μαγνήτης | Prosthetic eye, 2/3 |
| `eye-frame-cad` | CAD render ή φωτογραφία σκελετού με τα πηνία | Prosthetic eye, 3/3 |
| `inkroads-map` | Χάρτης των 11 χωρών | Work (εξώφυλλο), Now, panel 1/2 |
| `inkroads-papers` | Η σελίδα με τα 31 papers | Inkroads, 2/2 |
| `cupexs-medal` | Διαγωνισμός ή μετάλλιο | Work (εξώφυλλο), panel 1/3 |
| `cupexs-timing-chart` | Διάγραμμα χρόνων από το drag race | CupExS, 2/3 |
| `cupexs-clip.mp4` | Σύντομο κλιπ, αν υπάρχει | CupExS, 3/3 |
| `seaperch-build` | Κατασκευή του SeaPerch ROV | Selected |
| `stem-racing` | Φωτογραφία από το STEM Racing | Selected |
| `iynt` | Φωτογραφία από το IYNT | Selected |
| `gallery-1` έως `gallery-6` | Έξι ολοκληρωμένες κατασκευές | Work, Gallery |
| `team-collage` | Ομαδική φωτογραφία ή κολάζ (κατακόρυφο κάδρο) | About, Who I am |
| `about-portrait` | Πορτρέτο | About, The person behind |
| `about-workshop` | Στο εργαστήριο | About, The person behind |
| `about-race-day` | Ημέρα αγώνα | About, The person behind |

Λεζάντες, τίτλοι και περιγραφές γράφονται στο `src/content.ts` (`caption`, `title`). Αν δεν υπάρχει κλιπ από το CupExS, σβήσε τη γραμμή `cupexs-clip`.
