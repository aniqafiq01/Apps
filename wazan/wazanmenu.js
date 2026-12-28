const patternDefinitions = [
    {
        ar: "الْفِعْلُ الْمَاضِي",
        tagClass: "tag-verb",
        formula: "... + ed  |  Telah + ...",
        enDesc: "Something that has already happened (Past tense)",
        enEx: "play -> played",
        myDesc: "Perkara yang sudah berlaku",
        myEx: "main -> telah main"
    },
    {
        ar: "الْفِعْلُ الْمُضَارِعُ",
        tagClass: "tag-verb",
        formula: "Original / Present  |  Kata asal / Sedang",
        enDesc: "Something currently happening (Present tense)",
        enEx: "play -> play",
        myDesc: "Perkara yang sedang berlaku",
        myEx: "main -> main"
    },
    {
        ar: "فِعْلُ الْأَمْرِ",
        tagClass: "tag-verb",
        formula: "Command!  |  ... + lah",
        enDesc: "Commanding / Asking verb (Imperative Verbs)",
        enEx: "play -> play!",
        myDesc: "Kata kerja arahan / suruhan",
        myEx: "main -> mainlah"
    },
    {
        ar: "الْمَصْدَرُ",
        tagClass: "tag-noun",
        formula: "Verb -> Noun  |  Ke...an / Pe...an",
        enDesc: "From verbs to nouns",
        enEx: "play -> game",
        myDesc: "Dari kata kerja ke kata nama",
        myEx: "main -> permainan"
    },
    {
        ar: "اِسْمُ الْفَاعِلِ",
        tagClass: "tag-doer",
        formula: "... + er  |  Pe + ... / Orang yang ...",
        enDesc: "Action words (One who does the verb)",
        enEx: "play -> player",
        myDesc: "Kata pelaku (Orang yang melakukan kerja)",
        myEx: "main -> pemain"
    },
    {
        ar: "اِسْمُ الْمَفْعُولِ",
        tagClass: "tag-noun",
        formula: "Someone who is ... ed  |  Yang di ...",
        enDesc: "Action-received words (One that receives the action)",
        enEx: "hit -> someone who got hit",
        myDesc: "Kata yang dikenakan perbuatan (Sesuatu yang menerima perbuatan)",
        myEx: "pukul -> yang dipukul"
    },
    {
        ar: "اِسْمُ الْمَكَانِ",
        tagClass: "tag-place",
        formula: "Place of ...  |  Tempat ...",
        enDesc: "Noun for places",
        enEx: "eat -> place to eat",
        myDesc: "Kata nama tempat",
        myEx: "makan -> tempat makan"
    },
    {
        ar: "الصِّفَةُ الْمُشَبَّهَةُ",
        tagClass: "tag-doer",
        formula: "Permanent Trait  |  Sifat kekal",
        enDesc: "Permanent or inherent quality / attribute",
        enEx: "Most Merciful / Praiseworthy",
        myDesc: "Kata sifat yang tetap / kekal",
        myEx: "Maha Penyayang / Maha Terpuji"
    }
];

const waznLessons = [
    {
        title: "الدرس الأول",
        roots: [
            {
                root: "ح - م - د",
                meaning: "Praise  |  Puji",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "حَمِدَ", hint: "Telah memuji / Praised", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَحْمَدُ", hint: "Sedang memuji / Praises", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِحْمَدْ", hint: "Pujilah! / Praise!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْحَمْدُ", hint: "Pujian / Praise (noun)", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْحَامِد", hint: "Orang yang memuji / Praiser", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَحْمُود", hint: "Yang dipuji / Praised one", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "الْحَمِيد", hint: "Maha Terpuji / All-Praiseworthy", type: "tag-doer" }
                ]
            },
            {
                root: "ر - ح - م",
                meaning: "Mercy / Love  |  Kasih",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "رَحِمَ", hint: "Telah mengasihi / Showed mercy", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَرْحَمُ", hint: "Sedang mengasihi / Shows mercy", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِرْحَمْ", hint: "Kasihilah! / Have mercy!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الرَّحْمَة / الرَّحْمَان", hint: "Kasih sayang / Mercy", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الرَّاحِم", hint: "Yang mengasihi / Merciful one", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَرْحُوم", hint: "Yang dikasihi / Shown mercy", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "الرَّحِيم", hint: "Maha Penyayang / Most Merciful", type: "tag-doer" }
                ]
            },
            {
                root: "ع - ب - د",
                meaning: "Worship / Serve  |  Hambakan diri",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "عَبَدَ", hint: "Telah menyembah / Worshipped", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَعْبُدُ", hint: "Sedang menyembah / Worships", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اُعْبُدْ", hint: "Sembahlah! / Worship!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْعِبَادَةْ", hint: "Ibadah / Worship (noun)", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْعَابِد", hint: "Penyembah / Worshipper", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَعْبُود", hint: "Yang disembah / Worshipped", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "الْمَعْبَد", hint: "Tempat ibadah / Place of worship", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "الْعَبِيد", hint: "Hamba-hamba / Servants", type: "tag-doer" }
                ]
            },
            {
                root: "هـ - د - ي",
                meaning: "Guide  |  (Beri) hidayah",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "هَدَى", hint: "Telah memberi petunjuk / Guided", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَهْدِي", hint: "Sedang memberi petunjuk / Guides", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِهْدِ", hint: "Tunjukilah! / Guide!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْهِدَايَة", hint: "Petunjuk / Guidance", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْهَادِي", hint: "Pemberi petunjuk / Guide", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَهْدِيّ", hint: "Yang diberi petunjuk / Guided one", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "ن - ع - م",
                meaning: "Bestow Favor  |  Beri kenikmatan",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "أَنْعَمَ", hint: "Telah memberi nikmat / Bestowed favor", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُنْعِمُ", hint: "Sedang memberi nikmat / Bestows favor", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "أَنْعِمْ", hint: "Berilah nikmat! / Bestow favor!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْإِنْعَام", hint: "Pemberian nikmat / Bestowing favor", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُنْعِم", hint: "Pemberi nikmat / Bestower", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُنْعَم", hint: "Yang diberi nikmat / Favored one", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            }
        ]
    },
    {
        title: "الدرس الثاني والثالث",
        roots: [
            {
                root: "ب - ر - ك",
                meaning: "Bless  |  Berkati",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "بَارَكَ", hint: "Telah memberkati / Blessed", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُبَارِكُ", hint: "Sedang memberkati / Blesses", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "بَارِكْ", hint: "Berkatilah! / Bless!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْمُبَارَكَة", hint: "Keberkatan / Blessing", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُبَارِك", hint: "Yang memberkati / Blesser", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُبَارَك", hint: "Yang diberkati / Blessed one", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "ص - ل - ي",
                meaning: "Pray / Send Blessings  |  Solat / Selawat",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "صَلَّى", hint: "Telah bersolat / Prayed", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُصَلِّي", hint: "Sedang bersolat / Prays", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "صَلِّ", hint: "Solatlah / Berselawatlah! / Pray!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الصَّلَاة", hint: "Solat / Prayer", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُصَلِّي", hint: "Orang yang bersolat / Worshipper", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُصَلَّى", hint: "Yang didoakan / Prayed upon", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "الْمُصَلَّى", hint: "Tempat solat / Prayer place", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "س - ل - م",
                meaning: "Peace / Safety  |  Sejahtera",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "سَلِمَ", hint: "Telah sejahtera / Was safe", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَسْلِمُ", hint: "Sedang sejahtera / Is safe", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِسْلِمْ", hint: "Sejahteralah! / Be safe!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "السَّلَام", hint: "Kesejahteraan / Peace", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "السَّالِم", hint: "Yang sejahtera / Safe one", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَسْلُوم", hint: "Yang diselamatkan / Kept safe", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "السَّلِيم", hint: "Yang sejahtera (sifat kekal) / Sound", type: "tag-doer" }
                ]
            },
            {
                root: "أ - س - ل - م",
                meaning: "Submit / Embrace Islam  |  (Masuk) Islam / Mendapat kesejahteraan",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "أَسْلَمَ", hint: "Telah berserah diri / Submitted", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُسْلِمُ", hint: "Sedang berserah diri / Submits", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "أَسْلِمْ", hint: "Berserah dirilah! / Submit!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْإِسْلَام", hint: "Islam / Submission", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُسْلِم", hint: "Orang Islam / Muslim", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُسْلَم", hint: "Yang diserahkan / Submitted", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            }
        ]
    },
    {
        title: "الدرس الرابع",
        roots: [
            {
                root: "ل - ب - ي",
                meaning: "Respond to Call  |  Sahut seruan",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "لَبَّى", hint: "Telah menyahut seruan / Responded", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُلَبِّي", hint: "Sedang menyahut seruan / Responds", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "لَبِّ", hint: "Sahutlah seruan! / Respond!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "التَّلْبِيَة", hint: "Sahutan seruan / Talbiyah", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُلَبِّي", hint: "Orang yang menyahut / Responder", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُلَبَّى", hint: "Yang disahut seruannya / Answered", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "ش - ر - ك",
                meaning: "Share / Partner  |  Bergabung / Bersekutu / Berkongsi",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "شَرِكَ", hint: "Telah berkongsi / Shared", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَشْرَكُ", hint: "Sedang berkongsi / Shares", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِشْرَكْ", hint: "Kongsilah! / Share!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الشِّرْك", hint: "Perkongsian / Sekutu", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الشَّارِك", hint: "Yang berkongsi / Sharer", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الشَّرِيك", hint: "Rakan kongsi / Partner", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "ش - ا - ر - ك",
                meaning: "Co-share  |  Kongsi (فَاعَلَ)",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "شَارَكَ", hint: "Telah berkongsi bersama / Participated", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُشَارِكُ", hint: "Sedang berkongsi bersama / Participates", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "شَارِكْ", hint: "Kongsilah bersama! / Participate!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْمُشَارَكَة", hint: "Perkongsian / Participation", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُشَارِك", hint: "Peserta / Participant", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُشَارَك", hint: "Yang dikongsi / Shared with", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "أ - ش - ر - ك",
                meaning: "Associate Partners  |  Sekutukan (أَفْعَلَ)",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "أَشْرَكَ", hint: "Telah menyekutukan / Associated", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يُشْرِكُ", hint: "Sedang menyekutukan / Associates", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "أَشْرِكْ", hint: "Sekutukanlah / Associate", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْإِشْرَاك", hint: "Penyekutuan / Association", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُشْرِك", hint: "Orang musyrik / Associator", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُشْرَك", hint: "Yang disekutukan / Associated", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            },
            {
                root: "ا - ش - ت - ر - ك",
                meaning: "Join / Take Part  |  Sertai (اِفْتَعَلَ)",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "اِشْتَرَكَ", hint: "Telah menyertai / Joined", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَشْتَرِكُ", hint: "Sedang menyertai / Joins", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِشْتَرِكْ", hint: "Sertailah! / Join!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْاِشْتِرَاك", hint: "Penyertaan / Membership", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْمُشْتَرِك", hint: "Peserta / Subscriber", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمُشْتَرَك", hint: "Yang disertai / Joint", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            }
        ]
    },
    {
        title: "الدرس الخامس",
        roots: [
            {
                root: "ح - ي - ي",
                meaning: "Live  |  Hidup",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "حَيَّ", hint: "Telah hidup / Lived", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَحْيَى", hint: "Sedang hidup / Lives", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "حَيِّ", hint: "Hiduplah! / Live!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْحَيَاة", hint: "Kehidupan / Life", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْحَيّ", hint: "Yang hidup / Living one", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَحْيَى", hint: "Yang dihidupkan / Given life", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "الْحَيّ", hint: "Maha Hidup / The Ever-Living", type: "tag-doer" }
                ]
            },
            {
                root: "ح - ف - ظ",
                meaning: "Guard / Protect  |  Jaga / Pelihara",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "حَفِظَ", hint: "Telah menjaga / Guarded", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَحْفَظُ", hint: "Sedang menjaga / Guards", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِحْفَظْ", hint: "Jagalah! / Guard!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "الْحِفْظ", hint: "Penjagaan / Protection", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "الْحَافِظ", hint: "Penjaga / Guardian", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "الْمَحْفُوظ", hint: "Yang dijaga / Guarded one", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "الْحَفِيظ", hint: "Maha Memelihara / The Preserver", type: "tag-doer" }
                ]
            }
        ]
    },
    {
        title: "الدرس الثامن",
        roots: [
            {
                root: "خ - ل - ق",
                meaning: "Create  |  Cipta",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "خَلَقَ", hint: "Telah mencipta / Created", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَخْلُقُ", hint: "Sedang mencipta / Creates", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اُخْلُقْ", hint: "Ciptalah! / Create!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "خَلْقٌ", hint: "Ciptaan / Creation", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "خَالِقٌ", hint: "Pencipta / Creator", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "مَخْلُوقٌ", hint: "Yang dicipta / Creature / Created", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "—", hint: "Tiada dalam jadual", type: "tag-place" },
                    { label: "الاِسْمُ الْجَامِدُ", word: "خُلُقٌ", hint: "Akhlak / Budi pekerti / Character", type: "tag-doer" }
                ]
            }
        ]
    },
    {
        title: "الدرس التاسع",
        roots: [
            {
                root: "ص - ن - ع",
                meaning: "Make / Manufacture  |  Buat / Cipta",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "صَنَعَ", hint: "Telah membuat / Made", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَصْنَعُ", hint: "Sedang membuat / Makes", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اِصْنَعْ", hint: "Buatlah! / Make!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "صِنَاعَةٌ", hint: "Industri / Pembuatan / Craft", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "صَانِعٌ", hint: "Pembuat / Pengilang / Maker", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "مَصْنُوعٌ", hint: "Yang dibuat / Manufactured", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "مَصْنَعٌ", hint: "Kilang / Factory", type: "tag-place" },
                    { label: "الصِّفَةُ الْمُشَبَّهَةُ", word: "—", hint: "Tiada dalam jadual", type: "tag-doer" }
                ]
            }
        ]
    },

    {
        title: "الدرس الحادي عشر",
        roots: [
            {
                root: "س - ج - د",
                meaning: "Prostrate  |  Sujud",
                forms: [
                    { label: "الْفِعْلُ الْمَاضِي", word: "سَجَدَ", hint: "Telah sujud / Prostrated", type: "tag-verb" },
                    { label: "الْفِعْلُ الْمُضَارِعُ", word: "يَسْجُدُ", hint: "Sedang sujud / Prostrates", type: "tag-verb" },
                    { label: "فِعْلُ الْأَمْرِ", word: "اُسْجُدْ", hint: "Sujudlah! / Prostrate!", type: "tag-verb" },
                    { label: "الْمَصْدَرُ", word: "سُجُودٌ", hint: "Perbuatan sujud / Prostration", type: "tag-noun" },
                    { label: "اِسْمُ الْفَاعِلِ", word: "سَاجِدٌ", hint: "Orang yang sujud / One who prostrates", type: "tag-doer" },
                    { label: "اِسْمُ الْمَفْعُولِ", word: "مَسْجُودٌ", hint: "Yang disujudi / Prostrated to", type: "tag-noun" },
                    { label: "اِسْمُ الْمَكَانِ", word: "مَسْجِدٌ", hint: "Tempat sujud / Mosque", type: "tag-place" },
                    { label: "اِسْمُ الْآلَةِ", word: "سَجَّادَةٌ", hint: "Sejadah / Prayer mat", type: "tag-place" }
                ]
            }
        ]
    }
];



let activeLessonIndex = 0;
let activeRootIndex = 0;

function renderLessonPills() {
    const lessonBar = document.getElementById("lesson-selector-bar");
    if (!lessonBar) return;
    lessonBar.innerHTML = "";
    waznLessons.forEach((lesson, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lesson-pill" + (idx === activeLessonIndex ? " active" : "");
        btn.textContent = lesson.title;
        btn.onclick = () => {
            activeLessonIndex = idx;
            activeRootIndex = 0;
            renderLessonPills();
            renderRootPills();
            renderRootCards();
        };
        lessonBar.appendChild(btn);
    });
}

function renderRootPills() {
    const bar = document.getElementById("root-selector-bar");
    if (!bar) return;
    bar.innerHTML = "";
    const currentRoots = waznLessons[activeLessonIndex].roots;
    currentRoots.forEach((item, idx) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "root-pill" + (idx === activeRootIndex ? " active" : "");
        const meaningParts = item.meaning.split("|");
        const shortMeaning = meaningParts.length > 1 ? meaningParts[1].trim() : item.meaning;
        pill.innerHTML = `
            <span class="root-letters">${item.root}</span>
            <span class="root-meaning">${shortMeaning}</span>
        `;
        pill.onclick = () => {
            activeRootIndex = idx;
            renderRootPills();
            renderRootCards();
        };
        bar.appendChild(pill);
    });
}

function renderRootCards() {
    const current = waznLessons[activeLessonIndex].roots[activeRootIndex];
    if (!current) return;

    const heroLetters = document.getElementById("hero-root-letters");
    const heroMeaning = document.getElementById("hero-root-meaning");
    const inspectorTitle = document.getElementById("inspector-title");
    const inspectorDesc = document.getElementById("inspector-desc");
    const grid = document.getElementById("wazn-cards-grid");

    if (heroLetters) heroLetters.textContent = current.root;
    if (heroMeaning) heroMeaning.textContent = current.meaning;
    if (inspectorTitle) inspectorTitle.textContent = "اِضْغَطْ عَلَى أَيِّ كَلِمَةٍ لِتَعْرِفَ وَزْنَهَا";
    if (inspectorDesc) inspectorDesc.textContent = "Tap any Arabic word card below to see its morphological role in English & Malay.";

    if (!grid) return;
    grid.innerHTML = "";

    current.forms.forEach((formItem) => {
        const card = document.createElement("div");
        card.className = "morph-card";
        card.innerHTML = `
            <span class="morph-form-tag ${formItem.type}">${formItem.label}</span>
            <div class="morph-arabic-word">${formItem.word}</div>
            <div class="morph-pattern-hint">${formItem.hint}</div>
        `;
        card.onclick = () => {
            document.querySelectorAll(".morph-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            if (inspectorTitle) inspectorTitle.textContent = `${formItem.word}  —  (${formItem.label})`;
            if (inspectorDesc) inspectorDesc.textContent = formItem.hint;
        };
        grid.appendChild(card);
    });
}

function renderPatternGuide() {
    const guideContainer = document.getElementById("view-guide");
    if (!guideContainer) return;
    guideContainer.innerHTML = "";
    patternDefinitions.forEach((p) => {
        const card = document.createElement("div");
        card.className = "guide-card";
        card.innerHTML = `
            <div class="guide-card-top" dir="rtl">
                <span class="guide-ar-title">${p.ar}</span>
                <span class="guide-formula-pill">${p.formula}</span>
            </div>
            <div class="guide-langs">
                <div class="guide-lang-box">
                    <strong>EN:</strong> ${p.enDesc}<br>
                    <em>Example: ${p.enEx}</em>
                </div>
                <div class="guide-lang-box">
                    <strong>BM:</strong> ${p.myDesc}<br>
                    <em>Contoh: ${p.myEx}</em>
                </div>
            </div>
        `;
        guideContainer.appendChild(card);
    });
}

function switchWaznTab(tabName) {
    const explorerView = document.getElementById("view-explorer");
    const guideView = document.getElementById("view-guide");
    const explorerBtn = document.getElementById("tab-explorer");
    const guideBtn = document.getElementById("tab-guide");

    if (tabName === "explorer") {
        if (explorerView) explorerView.style.display = "block";
        if (guideView) guideView.style.display = "none";
        if (explorerBtn) explorerBtn.classList.add("active");
        if (guideBtn) guideBtn.classList.remove("active");
    } else {
        if (explorerView) explorerView.style.display = "none";
        if (guideView) guideView.style.display = "flex";
        if (explorerBtn) explorerBtn.classList.remove("active");
        if (guideBtn) guideBtn.classList.add("active");
    }
}

renderLessonPills();
renderRootPills();
renderRootCards();
renderPatternGuide();
