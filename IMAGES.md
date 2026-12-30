# Φωτογραφίες

Βάλε κάθε αρχείο στο `public/images/` με το όνομα του πίνακα. Κατάληξη: `.jpg`, `.png`, `.webp`, `.avif`, ή `.mp4`/`.webm` για βίντεο. Αν λείπει, φαίνεται placeholder. Το ✓ σημαίνει ότι έχει μπει.

Μέγεθος: πλάτος 1600 px, κάτω από 400 KB. Βίντεο: έως 15 δευτερόλεπτα, κάτω από 5 MB, χωρίς ήχο. Βάλε το θέμα στο κέντρο, γιατί οι άκρες κόβονται στα μικρά πλαίσια. Στο lightbox η εικόνα φαίνεται ολόκληρη.

**Πρώτα αυτά:** `eye-frame-cad`, `portrait`. Είναι ό,τι βλέπει κανείς στα πρώτα δευτερόλεπτα.

| Όνομα αρχείου | Τι δείχνει | Πού εμφανίζεται |
|---|---|---|
| `portrait` | Πορτρέτο σου, πρόσωπο στο κέντρο | Πάνω αριστερά, παντού |
| `eye-diagram` | Κάμερα → ESP32-S3 → πηνία → μαγνήτης | Prosthetic eye, 2/2 |
| `eye-frame-cad` | CAD render του σκελετού με τα πηνία | Work (εξώφυλλο), Now, panel 1/2 |
| `inkroads-map` ✓ | Χάρτης: 5 χώρες, 8 περιοχές | Work (εξώφυλλο), Now, panel 1/2 |
| `inkroads-papers` | Η σελίδα με τα 31 papers | Inkroads, 2/2 |
| `cupexs-medal` ✓ | Διαγωνισμός ή μετάλλιο | Work (εξώφυλλο), panel 1/3 |
| `cupexs-timing-chart` | Διάγραμμα χρόνων από το drag race | CupExS, 2/3 |
| `cupexs-clip.mp4` | Σύντομο κλιπ, αν υπάρχει | CupExS, 3/3 |
| `seaperch-build` ✓ | Το ROV στον πάγκο | SeaPerch, 1/3 |
| `seaperch-control-box` ✓ | Τα ηλεκτρονικά ελέγχου | SeaPerch, 2/3 και About, The person behind |
| `seaperch-pool` ✓ | Στην πισίνα του MIT Sea Grant | SeaPerch, 3/3 |
| `stem-racing` ✓ | Δύο αυτοκίνητα στην εκκίνηση | STEM Racing και About, The person behind |
| `iynt` ✓ | Πιστοποιητικό και μετάλλιο | Selected |
| `gallery-1` έως `gallery-4` ✓ | Ομιλία, μικροσκόπιο, MIT, χορωδία και ορχήστρα | Work, Gallery |
| `gallery-5`, `gallery-6` | Δύο ακόμα φωτογραφίες | Work, Gallery |
| `team-collage` ✓ | Κολάζ: ομάδα, ομιλία, εκκίνηση, πάγκος, πιστοποιητικό | About, Who I am |
| `about-portrait` | Πορτρέτο | About, The person behind |

Λεζάντες, τίτλοι και περιγραφές γράφονται στο `src/content.ts` (`caption`, `title`). Αν δεν υπάρχει κλιπ από το CupExS, σβήσε τη γραμμή `cupexs-clip`.
