// ============================================================
//  MATCHUP_SNAPSHOTS — serverseitig gesicherte Vorab-Projektionen
// ============================================================
//  AUTO-GENERIERT von scripts/snapshot-projections.js über die GitHub
//  Action ".github/workflows/snapshot-projections.yml". Nicht von Hand
//  editieren — läuft automatisch einmal pro Woche (Mittwoch) und
//  schreibt NUR neue, noch nicht gespielte Wochen dazu. Einmal gesetzte
//  Einträge werden nie überschrieben, damit sie eine echte "vorher"-
//  Momentaufnahme bleiben.
//  Zuletzt synchronisiert: 2026-12-09T23:59:01.418Z
//
//  Struktur: MATCHUP_SNAPSHOTS[season][week][teamId] = {
//    capturedAt, lineup, mode, teamMean, starters: [{slot,name,pos,mean}]
//  }
//
//  Fallback: bevor der erste Lauf passiert ist (oder für Wochen, die er
//  noch nicht erreicht hat), nutzt die Seite ergänzend lokale Snapshots
//  aus dem Browser-localStorage (siehe js/app.js, loadMatchupSnapshot).
// ============================================================

const MATCHUP_SNAPSHOTS = {
 "2026": {
  "4": {
   "svennyg": {
    "capturedAt": "2026-09-30T14:41:53.282Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 19.6
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Rashod Bateman",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "FLEX",
      "name": "Jadarian Price",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 8.5
     }
    ]
   },
   "jiggydee2312": {
    "capturedAt": "2026-09-30T14:41:53.282Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 12
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Michael Pittman Jr.",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "WR",
      "name": "Rashid Shaheed",
      "pos": "WR",
      "mean": 6
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.8
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "Oronde Gadsden II",
      "pos": "TE",
      "mean": 6.7
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-09-30T14:41:53.283Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 131.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 11
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 12
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 25.7
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 16.9
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "FLEX",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 6.4
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-09-30T14:41:53.283Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 130.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 20
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.6
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 18.2
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "WR",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.8
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 14
     },
     {
      "slot": "FLEX",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 5.7
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 5
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-09-30T14:41:53.284Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 138.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 19.9
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 20.9
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 17.7
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 14
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 8.4
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.8
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 6.1
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-09-30T14:41:53.284Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 146.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Lamar Jackson",
      "pos": "QB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 20.4
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 18.2
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Dontayvion Wicks",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 7
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 6.9
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-09-30T14:41:53.284Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 114.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 26.6
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "RB",
      "name": "TreVeyon Henderson",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 6.9
     },
     {
      "slot": "FLEX",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "FLEX",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 6
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "D/ST",
      "mean": 10.2
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-09-30T14:41:53.284Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 130.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 16.5
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 16.3
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 12.5
     },
     {
      "slot": "FLEX",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.2
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 8.4
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-09-30T14:41:53.284Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 120.5,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 13.2
     },
     {
      "slot": "FLEX",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 12.9
     },
     {
      "slot": "FLEX",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 9.5
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "D/ST",
      "mean": 4.5
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-09-30T14:41:53.284Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 138.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 22.6
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.7
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 13.2
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.4
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "FLEX",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.2
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "D/ST",
      "mean": 6.1
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-09-30T14:41:53.285Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 128.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 18.5
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 19.7
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 4.7
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 18.7
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 11.2
     },
     {
      "slot": "FLEX",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Packers D/ST",
      "pos": "D/ST",
      "mean": 3.2
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-09-30T14:41:53.285Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 33.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Milroe",
      "pos": "QB",
      "mean": 0.6
     },
     {
      "slot": "RB",
      "name": "Nicholas Singleton",
      "pos": "RB",
      "mean": 2.4
     },
     {
      "slot": "RB",
      "name": "Sean Tucker",
      "pos": "RB",
      "mean": 1.9
     },
     {
      "slot": "WR",
      "name": "Elic Ayomanor",
      "pos": "WR",
      "mean": 4.9
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 4.3
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 3.2
     },
     {
      "slot": "TE",
      "name": "Evan Engram",
      "pos": "TE",
      "mean": 4.9
     },
     {
      "slot": "FLEX",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 2.8
     },
     {
      "slot": "FLEX",
      "name": "Kevin Coleman Jr.",
      "pos": "WR",
      "mean": 1.2
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 5.5
     },
     {
      "slot": "DST",
      "name": "Dolphins D/ST",
      "pos": "D/ST",
      "mean": 2.2
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-09-30T14:41:53.285Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 149.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 26.1
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 22.5
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 13.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "WR",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "TE",
      "name": "Dalton Schultz",
      "pos": "TE",
      "mean": 11
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 15.5
     },
     {
      "slot": "FLEX",
      "name": "Quentin Johnston",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Harrison Butker",
      "pos": "K",
      "mean": 7.5
     },
     {
      "slot": "DST",
      "name": "Panthers D/ST",
      "pos": "D/ST",
      "mean": 7.5
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-09-30T14:41:53.285Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 90.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 6.2
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "FLEX",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "K",
      "name": "Nick Folk",
      "pos": "K",
      "mean": 6.2
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     }
    ]
   }
  },
  "5": {
   "milchreis": {
    "capturedAt": "2026-10-07T16:18:09.526Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 126.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 12.8
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 11.4
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 6.6
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.8
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 10.8
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 17.6
     },
     {
      "slot": "FLEX",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 6.2
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "jiggydee2312": {
    "capturedAt": "2026-10-07T16:18:09.527Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 105.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 6.6
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 10.8
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "WR",
      "name": "Michael Pittman Jr.",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 15.8
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 5.9
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.1
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 6.9
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-10-07T16:18:09.527Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 148.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 19.5
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 17
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 20.1
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 16.3
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.3
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 5.8
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-10-07T16:18:09.527Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 12.5
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 6.8
     },
     {
      "slot": "FLEX",
      "name": "Cody White",
      "pos": "WR",
      "mean": 4.7
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 6.7
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 8.4
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-10-07T16:18:09.528Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.9
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 6.9
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 13.1
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "FLEX",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 6.1
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-10-07T16:18:09.528Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 25.6
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "RB",
      "name": "TreVeyon Henderson",
      "pos": "RB",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "WR",
      "name": "Laquon Treadwell",
      "pos": "WR",
      "mean": 6.5
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 4.5
     },
     {
      "slot": "FLEX",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 3.8
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 5.6
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "D/ST",
      "mean": 10
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-10-07T16:18:09.528Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 119.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 10.6
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 22.8
     },
     {
      "slot": "WR",
      "name": "Dontayvion Wicks",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.7
     },
     {
      "slot": "FLEX",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 10.7
     },
     {
      "slot": "FLEX",
      "name": "Emanuel Wilson",
      "pos": "RB",
      "mean": 6.8
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-10-07T16:18:09.528Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 139.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 22.1
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.9
     },
     {
      "slot": "RB",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 19
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 12.7
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10.8
     },
     {
      "slot": "FLEX",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 6.3
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 6.6
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "D/ST",
      "mean": 6.1
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-10-07T16:18:09.529Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 30.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 0.5
     },
     {
      "slot": "RB",
      "name": "Nicholas Singleton",
      "pos": "RB",
      "mean": 2.1
     },
     {
      "slot": "RB",
      "name": "Devin Neal",
      "pos": "RB",
      "mean": 1.4
     },
     {
      "slot": "WR",
      "name": "Marvin Harrison Jr.",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "WR",
      "name": "Elic Ayomanor",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 2.7
     },
     {
      "slot": "TE",
      "name": "Matt Hibner",
      "pos": "TE",
      "mean": 3.4
     },
     {
      "slot": "FLEX",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "FLEX",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 5.7
     },
     {
      "slot": "DST",
      "name": "Dolphins D/ST",
      "pos": "D/ST",
      "mean": 2.7
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-10-07T16:18:09.529Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 131.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 11.5
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 17.9
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 12
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.7
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 8.4
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-10-07T16:18:09.529Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 124.3,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "D/ST",
      "mean": 5.2
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-10-07T16:18:09.529Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 96.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 19.1
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 10.7
     },
     {
      "slot": "FLEX",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "FLEX",
      "name": "Isaiah Davis",
      "pos": "RB",
      "mean": 1.5
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.4
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "D/ST",
      "mean": 5.7
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-10-07T16:18:09.529Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 18.8
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 7.9
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 5.7
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-10-07T16:18:09.529Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 164.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 24.9
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 23.2
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 19.6
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 13.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 14.3
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 10.6
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "D/ST",
      "mean": 5.3
     }
    ]
   }
  },
  "6": {
   "bomba12": {
    "capturedAt": "2026-10-14T13:23:54.627Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 133,
    "starters": [
     {
      "slot": "QB",
      "name": "Sam Darnold",
      "pos": "QB",
      "mean": 14.5
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.7
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.4
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 18.3
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 14.4
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 7
     }
    ]
   },
   "jiggydee2312": {
    "capturedAt": "2026-10-14T13:23:54.627Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 102.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 18.9
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 6
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 5.6
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.5
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 7.1
     },
     {
      "slot": "FLEX",
      "name": "Troy Franklin",
      "pos": "WR",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 6.3
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-10-14T13:23:54.627Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 130.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 19.9
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 10.9
     },
     {
      "slot": "RB",
      "name": "Will Shipley",
      "pos": "RB",
      "mean": 3.2
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.7
     },
     {
      "slot": "WR",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 11.6
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 18.5
     },
     {
      "slot": "FLEX",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 7.8
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 6.1
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7.5
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 26.3
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "RB",
      "name": "TreVeyon Henderson",
      "pos": "RB",
      "mean": 8.1
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 6.7
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 8.2
     },
     {
      "slot": "FLEX",
      "name": "Laquon Treadwell",
      "pos": "WR",
      "mean": 6.3
     },
     {
      "slot": "FLEX",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 6
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "D/ST",
      "mean": 10.2
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 11.6
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 7.2
     },
     {
      "slot": "FLEX",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 6.7
     },
     {
      "slot": "FLEX",
      "name": "Cody White",
      "pos": "WR",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 148.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 21.5
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.2
     },
     {
      "slot": "RB",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 15.4
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 22.2
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 11.3
     },
     {
      "slot": "FLEX",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Keon Coleman",
      "pos": "WR",
      "mean": 8.1
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 7.4
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "D/ST",
      "mean": 5.7
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 132.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.2
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 17.8
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.3
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 13.9
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.8
     },
     {
      "slot": "FLEX",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "D/ST",
      "mean": 8.1
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 37.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 0.5
     },
     {
      "slot": "RB",
      "name": "Braelon Allen",
      "pos": "RB",
      "mean": 6.7
     },
     {
      "slot": "RB",
      "name": "Nicholas Singleton",
      "pos": "RB",
      "mean": 2.1
     },
     {
      "slot": "WR",
      "name": "Darius Cooper",
      "pos": "WR",
      "mean": 5.6
     },
     {
      "slot": "WR",
      "name": "Elic Ayomanor",
      "pos": "WR",
      "mean": 4.4
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 2.6
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 4.3
     },
     {
      "slot": "FLEX",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 2.4
     },
     {
      "slot": "FLEX",
      "name": "Jaydon Blue",
      "pos": "RB",
      "mean": 1.2
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 5.3
     },
     {
      "slot": "DST",
      "name": "Dolphins D/ST",
      "pos": "D/ST",
      "mean": 2.7
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 127.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 11.2
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.9
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 18.3
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 20.4
     },
     {
      "slot": "WR",
      "name": "Dontayvion Wicks",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "WR",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Emanuel Wilson",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.8
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 8.4
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "WR",
      "name": "Tre' Harris",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "TE",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 10.9
     },
     {
      "slot": "DST",
      "name": "Falcons D/ST",
      "pos": "D/ST",
      "mean": 5.7
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 145.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 22.3
     },
     {
      "slot": "RB",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 18.1
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 13.6
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 14.1
     },
     {
      "slot": "FLEX",
      "name": "Dalton Schultz",
      "pos": "TE",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 9
     },
     {
      "slot": "DST",
      "name": "Saints D/ST",
      "pos": "D/ST",
      "mean": 4.8
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 129.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 11.8
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 17.4
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 13.2
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 6.7
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 7.4
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-10-14T13:23:54.628Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 128.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Hurts",
      "pos": "QB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 7
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 17.5
     },
     {
      "slot": "WR",
      "name": "Davante Adams",
      "pos": "WR",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Jaylin Noel",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Kayshon Boutte",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 7.5
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-10-14T13:23:54.629Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 120.5,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 16.6
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 16.9
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 14
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 12.7
     },
     {
      "slot": "FLEX",
      "name": "Jake Ferguson",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Keaton Mitchell",
      "pos": "RB",
      "mean": 6.7
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "D/ST",
      "mean": 6.1
     }
    ]
   }
  },
  "7": {
   "jiggydee2312": {
    "capturedAt": "2026-10-21T13:32:16.534Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 96.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Mike Washington Jr.",
      "pos": "RB",
      "mean": 4.9
     },
     {
      "slot": "RB",
      "name": "Dameon Pierce",
      "pos": "RB",
      "mean": 2.1
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Rashid Shaheed",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.1
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 6.5
     },
     {
      "slot": "FLEX",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 6.9
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-10-21T13:32:16.534Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 109.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 25.5
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "RB",
      "name": "TreVeyon Henderson",
      "pos": "RB",
      "mean": 7.5
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Darnell Washington",
      "pos": "TE",
      "mean": 6.4
     },
     {
      "slot": "FLEX",
      "name": "Laquon Treadwell",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 6.1
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "D/ST",
      "mean": 7.1
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-10-21T13:32:16.534Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 138.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 18.5
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 17.3
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 16.1
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 9.7
     },
     {
      "slot": "FLEX",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 14.4
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.1
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-10-21T13:32:16.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 144.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 21.1
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 21
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 11.2
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 14.8
     },
     {
      "slot": "FLEX",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "D/ST",
      "mean": 5.5
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-10-21T13:32:16.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 136.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 20
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 9.6
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.9
     },
     {
      "slot": "WR",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 17.5
     },
     {
      "slot": "FLEX",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "FLEX",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 8.9
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 5.9
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 8.2
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-10-21T13:32:16.535Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 46.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 0.4
     },
     {
      "slot": "RB",
      "name": "Corey Kiner",
      "pos": "RB",
      "mean": 4.4
     },
     {
      "slot": "RB",
      "name": "Zonovan Knight",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "WR",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "WR",
      "name": "Darius Cooper",
      "pos": "WR",
      "mean": 5.2
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 3.6
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 4
     },
     {
      "slot": "FLEX",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 2.7
     },
     {
      "slot": "FLEX",
      "name": "Jalen Royals",
      "pos": "WR",
      "mean": 2.6
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 6
     },
     {
      "slot": "DST",
      "name": "Packers D/ST",
      "pos": "D/ST",
      "mean": 6.2
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.2
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "RB",
      "name": "Kimani Vidal",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 6.6
     },
     {
      "slot": "FLEX",
      "name": "Rashod Bateman",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "FLEX",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 6.9
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Trevor Lawrence",
      "pos": "QB",
      "mean": 19.1
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 4.6
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 11.2
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "TE",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Kendre Miller",
      "pos": "RB",
      "mean": 4.2
     },
     {
      "slot": "FLEX",
      "name": "Jaleel McLaughlin",
      "pos": "RB",
      "mean": 2.2
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 10.7
     },
     {
      "slot": "DST",
      "name": "Falcons D/ST",
      "pos": "D/ST",
      "mean": 5.7
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 162.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 26.5
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 20.6
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 17.1
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 15.2
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 15.6
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 9.9
     },
     {
      "slot": "K",
      "name": "Nick Folk",
      "pos": "K",
      "mean": 6.6
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 7.3
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 124.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 18.3
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.5
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 11.2
     },
     {
      "slot": "WR",
      "name": "Terry McLaurin",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 6.9
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Colts D/ST",
      "pos": "D/ST",
      "mean": 3.5
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 128.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 12.9
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 22.6
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 17.3
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.9
     },
     {
      "slot": "WR",
      "name": "Dontayvion Wicks",
      "pos": "WR",
      "mean": 7.3
     },
     {
      "slot": "WR",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 6.4
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Emanuel Wilson",
      "pos": "RB",
      "mean": 7.4
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.2
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Malik Willis",
      "pos": "QB",
      "mean": 14
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 8
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 17.2
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "WR",
      "name": "Jaylin Noel",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Jauan Jennings",
      "pos": "WR",
      "mean": 3.1
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 7.2
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.9,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 17.4
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 15.6
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.3
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "D/ST",
      "mean": 6.6
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-10-21T13:32:16.536Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 119.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "RB",
      "name": "MarShawn Lloyd",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 16.8
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 16
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.7
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 8.2
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 8.6
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 6.9
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 7.7
     }
    ]
   }
  },
  "8": {
   "jiggydee2312": {
    "capturedAt": "2026-10-28T14:54:39.521Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 105.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 20.3
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 13.2
     },
     {
      "slot": "RB",
      "name": "Zonovan Knight",
      "pos": "RB",
      "mean": 4.8
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 13.3
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 5.9
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 17.2
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 6
     },
     {
      "slot": "FLEX",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 3.7
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 6.6
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-10-28T14:54:39.521Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 148,
    "starters": [
     {
      "slot": "QB",
      "name": "Matthew Stafford",
      "pos": "QB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.7
     },
     {
      "slot": "RB",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 21.1
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.4
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 6.9
     },
     {
      "slot": "FLEX",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "FLEX",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-10-28T14:54:39.522Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 43.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 0.4
     },
     {
      "slot": "RB",
      "name": "Corey Kiner",
      "pos": "RB",
      "mean": 4.1
     },
     {
      "slot": "RB",
      "name": "Sean Tucker",
      "pos": "RB",
      "mean": 3.7
     },
     {
      "slot": "WR",
      "name": "Darius Cooper",
      "pos": "WR",
      "mean": 5
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 4.1
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 3.8
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 5.2
     },
     {
      "slot": "FLEX",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 2.7
     },
     {
      "slot": "FLEX",
      "name": "Jalen Royals",
      "pos": "WR",
      "mean": 2.3
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 5.8
     },
     {
      "slot": "DST",
      "name": "Packers D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-10-28T14:54:39.522Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Baker Mayfield",
      "pos": "QB",
      "mean": 13.2
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "RB",
      "name": "TreVeyon Henderson",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "Romeo Doubs",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 9.5
     },
     {
      "slot": "FLEX",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "FLEX",
      "name": "Ja'Kobi Lane",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 6.2
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "D/ST",
      "mean": 6.6
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 139.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Sam Darnold",
      "pos": "QB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.8
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 15.7
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 6
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 20.8
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 4.7
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 10
     },
     {
      "slot": "FLEX",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Kendre Miller",
      "pos": "RB",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Titans D/ST",
      "pos": "D/ST",
      "mean": 5.9
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 127.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 19.6
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 9.3
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 4.5
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 24.6
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 16.9
     },
     {
      "slot": "FLEX",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 10
     },
     {
      "slot": "FLEX",
      "name": "Tyler Higbee",
      "pos": "TE",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 5.4
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7.8
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 155.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 25.5
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 20.3
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 12.4
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10.3
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 14
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 10.3
     },
     {
      "slot": "K",
      "name": "Nick Folk",
      "pos": "K",
      "mean": 6.9
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 6.8
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 6.6
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 5.9
     },
     {
      "slot": "FLEX",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 4.9
     },
     {
      "slot": "FLEX",
      "name": "Pierre Strong",
      "pos": "RB",
      "mean": 1.8
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Jets D/ST",
      "pos": "D/ST",
      "mean": 6.2
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 82.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Malik Willis",
      "pos": "QB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "George Holani",
      "pos": "RB",
      "mean": 4
     },
     {
      "slot": "RB",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "WR",
      "name": "Jauan Jennings",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Colby Parkinson",
      "pos": "TE",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.4
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-10-28T14:54:39.523Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 112.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Jacoby Brissett",
      "pos": "QB",
      "mean": 14.2
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.2
     },
     {
      "slot": "FLEX",
      "name": "Jordan Mason",
      "pos": "RB",
      "mean": 5.1
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 3.5
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 9.5
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "D/ST",
      "mean": 6.5
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-10-28T14:54:39.524Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 124.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 19.5
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 18.6
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "WR",
      "name": "Jordan Watkins",
      "pos": "WR",
      "mean": 2.5
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 12.7
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "FLEX",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Colts D/ST",
      "pos": "D/ST",
      "mean": 3.9
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-10-28T14:54:39.524Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 146.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 13.9
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.2
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 17.4
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 20.3
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 16.9
     },
     {
      "slot": "WR",
      "name": "Ryan Flournoy",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Emanuel Wilson",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 11
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-10-28T14:54:39.524Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 122.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 15.1
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "RB",
      "name": "MarShawn Lloyd",
      "pos": "RB",
      "mean": 7.5
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 18.1
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 7.9
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.6
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 7.9
     }
    ]
   }
  },
  "9": {
   "jiggydee2312": {
    "capturedAt": "2026-11-04T15:59:36.045Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 20.5
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "Zonovan Knight",
      "pos": "RB",
      "mean": 4.5
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 13.7
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "WR",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 17.4
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 5.8
     },
     {
      "slot": "FLEX",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 6.7
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-11-04T15:59:36.046Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 40.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 0.4
     },
     {
      "slot": "RB",
      "name": "Corey Kiner",
      "pos": "RB",
      "mean": 4
     },
     {
      "slot": "RB",
      "name": "DJ Giddens",
      "pos": "RB",
      "mean": 1.4
     },
     {
      "slot": "WR",
      "name": "Darius Cooper",
      "pos": "WR",
      "mean": 4.9
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 4.1
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 3.7
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 4.8
     },
     {
      "slot": "FLEX",
      "name": "J. Michael Sturdivant",
      "pos": "WR",
      "mean": 3.2
     },
     {
      "slot": "FLEX",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 6.5
     },
     {
      "slot": "DST",
      "name": "Cardinals D/ST",
      "pos": "D/ST",
      "mean": 4.2
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-11-04T15:59:36.046Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 143,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 20.4
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 16.1
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 21.5
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 13.3
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Adonai Mitchell",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "D/ST",
      "mean": 5.7
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-11-04T15:59:36.046Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 103,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 23
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 8.5
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": "Efton Chism III",
      "pos": "WR",
      "mean": 3.6
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.1
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "D/ST",
      "mean": 5.5
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-11-04T15:59:36.046Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 135.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 17.3
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 25.4
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 19.1
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "Quentin Johnston",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "TE",
      "name": "Mason Taylor",
      "pos": "TE",
      "mean": 6.8
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 17
     },
     {
      "slot": "FLEX",
      "name": "Kendrick Bourne",
      "pos": "WR",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 6.2
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-11-04T15:59:36.046Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 100,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 25.7
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "WR",
      "name": "Ja'Kobi Lane",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 9.2
     },
     {
      "slot": "FLEX",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 1.8
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 6.1
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "D/ST",
      "mean": 6.7
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-11-04T15:59:36.046Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 134.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Sam Darnold",
      "pos": "QB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 17.9
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.7
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 10.8
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 14.8
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Malik Willis",
      "pos": "QB",
      "mean": 15.4
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "RB",
      "name": "Ty Johnson",
      "pos": "RB",
      "mean": 5.4
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "WR",
      "name": "Jauan Jennings",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 9.6
     },
     {
      "slot": "FLEX",
      "name": "Colby Parkinson",
      "pos": "TE",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.4
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 6.5
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 145.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 6.2
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 24.6
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 18.2
     },
     {
      "slot": "FLEX",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "FLEX",
      "name": "Makai Lemon",
      "pos": "WR",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.3
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7.3
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 112.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jacoby Brissett",
      "pos": "QB",
      "mean": 13.3
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "TE",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.2
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "FLEX",
      "name": "Jordan Mason",
      "pos": "RB",
      "mean": 4.8
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": "Browns D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 108.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "TE",
      "name": "Greg Dulcich",
      "pos": "TE",
      "mean": 6.9
     },
     {
      "slot": "FLEX",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 7.3
     },
     {
      "slot": "FLEX",
      "name": "A.J. Brown",
      "pos": "WR",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 8.2
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 111,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 15.5
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 12.4
     },
     {
      "slot": "RB",
      "name": "MarShawn Lloyd",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14
     },
     {
      "slot": "WR",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 7.6
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "FLEX",
      "name": "Pat Bryant",
      "pos": "WR",
      "mean": 4.4
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.9
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 9
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 142.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 12.6
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 20.3
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 17
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 19.6
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 18.3
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 10.6
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.1
     },
     {
      "slot": "FLEX",
      "name": "Ryan Flournoy",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.2
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-11-04T15:59:36.047Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 127.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 19.5
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 17.5
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 12.1
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.6
     },
     {
      "slot": "FLEX",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 9.5
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     }
    ]
   }
  },
  "10": {
   "jiggydee2312": {
    "capturedAt": "2026-11-11T15:55:26.927Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 106.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 20.6
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Elijah Mitchell",
      "pos": "RB",
      "mean": 3.6
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 12.9
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 6.3
     },
     {
      "slot": "WR",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 6.1
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 17
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 6
     },
     {
      "slot": "FLEX",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.8
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 7.4
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-11-11T15:55:26.928Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 106.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 23.6
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 9
     },
     {
      "slot": "WR",
      "name": "Xavier Worthy",
      "pos": "WR",
      "mean": 8.7
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 10.3
     },
     {
      "slot": "FLEX",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9.1
     },
     {
      "slot": "FLEX",
      "name": "Tre' Harris",
      "pos": "WR",
      "mean": 6.7
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "D/ST",
      "mean": 4.4
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-11-11T15:55:26.928Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 151.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 17.6
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 24.3
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 14.2
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "FLEX",
      "name": "Quentin Johnston",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 6.8
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-11-11T15:55:26.929Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 37.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Milroe",
      "pos": "QB",
      "mean": 0.4
     },
     {
      "slot": "RB",
      "name": "Kaleb Johnson",
      "pos": "RB",
      "mean": 2.9
     },
     {
      "slot": "RB",
      "name": "Nicholas Singleton",
      "pos": "RB",
      "mean": 1.8
     },
     {
      "slot": "WR",
      "name": "Marvin Harrison Jr.",
      "pos": "WR",
      "mean": 7
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 3.7
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 5.1
     },
     {
      "slot": "FLEX",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 2.6
     },
     {
      "slot": "FLEX",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 7
     },
     {
      "slot": "DST",
      "name": "Cardinals D/ST",
      "pos": "D/ST",
      "mean": 4
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-11-11T15:55:26.929Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 92.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Malik Willis",
      "pos": "QB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "RB",
      "name": "Ty Johnson",
      "pos": "RB",
      "mean": 5.4
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 11.8
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "Kayshon Boutte",
      "pos": "WR",
      "mean": 7.7
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Jerry Jeudy",
      "pos": "WR",
      "mean": 5
     },
     {
      "slot": "FLEX",
      "name": "Colby Parkinson",
      "pos": "TE",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-11-11T15:55:26.929Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 130.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 20.9
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 15.7
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Puka Nacua",
      "pos": "WR",
      "mean": 22.9
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Adonai Mitchell",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Demarcus Robinson",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Eddy Pineiro",
      "pos": "K",
      "mean": 5.6
     },
     {
      "slot": "DST",
      "name": "Rams D/ST",
      "pos": "D/ST",
      "mean": 6.6
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-11-11T15:55:26.929Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 114.8,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 19.1
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 17.7
     },
     {
      "slot": "RB",
      "name": "Devin Singletary",
      "pos": "RB",
      "mean": 5.6
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.1
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.8
     },
     {
      "slot": "FLEX",
      "name": "Darnell Mooney",
      "pos": "WR",
      "mean": 4
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "D/ST",
      "mean": 7.8
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-11-11T15:55:26.929Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 97.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 24.6
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 5.2
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "WR",
      "name": "Ja'Kobi Lane",
      "pos": "WR",
      "mean": 3
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 8.9
     },
     {
      "slot": "FLEX",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 2.5
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 5.8
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "D/ST",
      "mean": 6.2
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-11-11T15:55:26.930Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 148.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.5
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 18.8
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 18.1
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 17.8
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "FLEX",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 7.6
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 6.7
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-11-11T15:55:26.930Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 123.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Kyle Monangai",
      "pos": "RB",
      "mean": 12.4
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 15.6
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 13.8
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 12
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "FLEX",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 7.3
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "D/ST",
      "mean": 5.9
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-11-11T15:55:26.930Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 155.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 18.7
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 15.5
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 13.1
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23.5
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 16.6
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 18.6
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 9.9
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": "Packers D/ST",
      "pos": "D/ST",
      "mean": 7.4
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-11-11T15:55:26.930Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 149.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Michael Penix Jr.",
      "pos": "QB",
      "mean": 12.7
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 20.8
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 19.5
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.2
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 13.2
     },
     {
      "slot": "FLEX",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 6.7
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 9.8
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-11-11T15:55:26.930Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 108,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 16.2
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 8.8
     },
     {
      "slot": "TE",
      "name": "Greg Dulcich",
      "pos": "TE",
      "mean": 6.6
     },
     {
      "slot": "FLEX",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 4.9
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.7
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 8.5
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-11-11T15:55:26.930Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 132.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 16.8
     },
     {
      "slot": "WR",
      "name": "Michael Wilson",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "FLEX",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Saints D/ST",
      "pos": "D/ST",
      "mean": 5.5
     }
    ]
   }
  },
  "11": {
   "jiggydee2312": {
    "capturedAt": "2026-11-18T16:59:16.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Drake Maye",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 14.9
     },
     {
      "slot": "RB",
      "name": "Zonovan Knight",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Rashid Shaheed",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.4
     },
     {
      "slot": "FLEX",
      "name": "Chig Okonkwo",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 4
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Ravens D/ST",
      "pos": "D/ST",
      "mean": 4.8
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-11-18T16:59:16.644Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 132.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Bryce Young",
      "pos": "QB",
      "mean": 16.8
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 26
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 19.6
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "WR",
      "name": "Quentin Johnston",
      "pos": "WR",
      "mean": 6.9
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 15.4
     },
     {
      "slot": "FLEX",
      "name": "Ashton Dulin",
      "pos": "WR",
      "mean": 2.6
     },
     {
      "slot": "FLEX",
      "name": "Tutu Atwell",
      "pos": "WR",
      "mean": 2.3
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 7.2
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-11-18T16:59:16.644Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 98.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Daniel Jones",
      "pos": "QB",
      "mean": 10.6
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 6.2
     },
     {
      "slot": "WR",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Kayshon Boutte",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 9.8
     },
     {
      "slot": "FLEX",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 8.4
     },
     {
      "slot": "FLEX",
      "name": "Ty Johnson",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 7.3
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-11-18T16:59:16.644Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 95.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 24.4
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 6.3
     },
     {
      "slot": "RB",
      "name": "Emari Demercado",
      "pos": "RB",
      "mean": 2.2
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 10.9
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Tre' Harris",
      "pos": "WR",
      "mean": 7.3
     },
     {
      "slot": "TE",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 9.1
     },
     {
      "slot": "FLEX",
      "name": "Darren Waller",
      "pos": "TE",
      "mean": 8.6
     },
     {
      "slot": "FLEX",
      "name": "Brevyn Spann-Ford",
      "pos": "TE",
      "mean": 2.8
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 9.5
     },
     {
      "slot": "DST",
      "name": "Colts D/ST",
      "pos": "D/ST",
      "mean": 4.8
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-11-18T16:59:16.645Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.4,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 18
     },
     {
      "slot": "RB",
      "name": "Devin Singletary",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9.5
     },
     {
      "slot": "WR",
      "name": "Wan'Dale Robinson",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.1
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.2
     },
     {
      "slot": "FLEX",
      "name": "Corey Kiner",
      "pos": "RB",
      "mean": 4.5
     },
     {
      "slot": "K",
      "name": "Trey Smack",
      "pos": "K",
      "mean": 6.2
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-11-18T16:59:16.645Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 45.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Milroe",
      "pos": "QB",
      "mean": 0.3
     },
     {
      "slot": "RB",
      "name": "Keaton Mitchell",
      "pos": "RB",
      "mean": 5.6
     },
     {
      "slot": "RB",
      "name": "Kaleb Johnson",
      "pos": "RB",
      "mean": 3
     },
     {
      "slot": "WR",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "WR",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 4.8
     },
     {
      "slot": "FLEX",
      "name": "Audric Estime",
      "pos": "RB",
      "mean": 2.9
     },
     {
      "slot": "FLEX",
      "name": "Reggie Virgil",
      "pos": "WR",
      "mean": 1.4
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 7.3
     },
     {
      "slot": "DST",
      "name": "Cardinals D/ST",
      "pos": "D/ST",
      "mean": 3.9
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-11-18T16:59:16.645Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 141.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 17.2
     },
     {
      "slot": "RB",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10.5
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 9
     },
     {
      "slot": "FLEX",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 15
     },
     {
      "slot": "FLEX",
      "name": "Keon Coleman",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.3
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "D/ST",
      "mean": 8.9
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-11-18T16:59:16.645Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 116.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 15.6
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10
     },
     {
      "slot": "RB",
      "name": "Kaelon Black",
      "pos": "RB",
      "mean": 5.4
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 11.1
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 8.4
     },
     {
      "slot": "FLEX",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "D/ST",
      "mean": 6.4
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-11-18T16:59:16.645Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 142.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 15.7
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 14.1
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 20.7
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 20.7
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "TE",
      "name": "Dalton Kincaid",
      "pos": "TE",
      "mean": 10.1
     },
     {
      "slot": "FLEX",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "FLEX",
      "name": "Tank Dell",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 10
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.8
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-11-18T16:59:16.646Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 24.5
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 5.9
     },
     {
      "slot": "RB",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 3.1
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 8.6
     },
     {
      "slot": "WR",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 3.6
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 8.6
     },
     {
      "slot": "FLEX",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Ja'Kobi Lane",
      "pos": "WR",
      "mean": 3.5
     },
     {
      "slot": "K",
      "name": "Andy Borregales",
      "pos": "K",
      "mean": 5.7
     },
     {
      "slot": "DST",
      "name": "Patriots D/ST",
      "pos": "D/ST",
      "mean": 5.9
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-11-18T16:59:16.646Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 147.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 15.7
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.9
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.4
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 17.6
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.9
     },
     {
      "slot": "TE",
      "name": "Pat Freiermuth",
      "pos": "TE",
      "mean": 9.4
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "FLEX",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 6.7
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-11-18T16:59:16.646Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 121.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Tyler Shough",
      "pos": "QB",
      "mean": 17.5
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 22
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 16.5
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Jordan Watkins",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "WR",
      "name": "Chimere Dike",
      "pos": "WR",
      "mean": 3.8
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 10.9
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 14.6
     },
     {
      "slot": "FLEX",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Saints D/ST",
      "pos": "D/ST",
      "mean": 5.4
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-11-18T16:59:16.646Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 156.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 15.8
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 13.3
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 24.1
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "TE",
      "name": "Brock Bowers",
      "pos": "TE",
      "mean": 17.3
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 12.1
     },
     {
      "slot": "FLEX",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.5
     },
     {
      "slot": "DST",
      "name": "Packers D/ST",
      "pos": "D/ST",
      "mean": 7.2
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-11-18T16:59:16.646Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 94.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 20.1
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "RB",
      "name": "Jadarian Price",
      "pos": "RB",
      "mean": 5.6
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Keenan Allen",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "TE",
      "name": "Greg Dulcich",
      "pos": "TE",
      "mean": 6
     },
     {
      "slot": "FLEX",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 5.3
     },
     {
      "slot": "FLEX",
      "name": "Savion Williams",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.2
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 8
     }
    ]
   }
  },
  "12": {
   "jiggydee2312": {
    "capturedAt": "2026-11-25T18:29:46.761Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 86.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Fernando Mendoza",
      "pos": "QB",
      "mean": 5.5
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 6
     },
     {
      "slot": "WR",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 4
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.3
     },
     {
      "slot": "FLEX",
      "name": "Chig Okonkwo",
      "pos": "TE",
      "mean": 7.9
     },
     {
      "slot": "FLEX",
      "name": "Zonovan Knight",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": null,
      "pos": null,
      "mean": null
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-11-25T18:29:46.761Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 93.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalon Daniels",
      "pos": "QB",
      "mean": 4.9
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 6.3
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 12.2
     },
     {
      "slot": "WR",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "WR",
      "name": "Kayshon Boutte",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 9.3
     },
     {
      "slot": "FLEX",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Ty Johnson",
      "pos": "RB",
      "mean": 5.7
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.6
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 8
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-11-25T18:29:46.762Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 153.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 26.1
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 19.6
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 14.5
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 15.6
     },
     {
      "slot": "FLEX",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 6.4
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 7.3
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-11-25T18:29:46.762Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 135.1,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 19.4
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 8.4
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 16.5
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Khalil Shakir",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 12.3
     },
     {
      "slot": "FLEX",
      "name": "Jordan Mason",
      "pos": "RB",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 9.2
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 8
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-11-25T18:29:46.762Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 107.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 24
     },
     {
      "slot": "RB",
      "name": "Justice Hill",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "RB",
      "name": "Emari Demercado",
      "pos": "RB",
      "mean": 2.5
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "WR",
      "name": "Tre Tucker",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Malik Washington",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Brenton Strange",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Darren Waller",
      "pos": "TE",
      "mean": 8.5
     },
     {
      "slot": "K",
      "name": "Spencer Shrader",
      "pos": "K",
      "mean": 8.9
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "D/ST",
      "mean": 7.1
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-11-25T18:29:46.762Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 113.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Bo Nix",
      "pos": "QB",
      "mean": 15.3
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.1
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 15
     },
     {
      "slot": "WR",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 10.4
     },
     {
      "slot": "FLEX",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 7.6
     },
     {
      "slot": "FLEX",
      "name": "Pat Bryant",
      "pos": "WR",
      "mean": 5.4
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.9
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "D/ST",
      "mean": 6.3
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-11-25T18:29:46.762Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 156.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 15.1
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 21.4
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 12.1
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 13.8
     },
     {
      "slot": "FLEX",
      "name": "Antonio Williams",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 9.4
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.8
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-11-25T18:29:46.762Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 44.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 0.3
     },
     {
      "slot": "RB",
      "name": "Braelon Allen",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "RB",
      "name": "Mike Washington Jr.",
      "pos": "RB",
      "mean": 4.5
     },
     {
      "slot": "WR",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 9.2
     },
     {
      "slot": "WR",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 3.6
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 3.6
     },
     {
      "slot": "TE",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "FLEX",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "FLEX",
      "name": null,
      "pos": null,
      "mean": null
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 7.4
     },
     {
      "slot": "DST",
      "name": "Cardinals D/ST",
      "pos": "D/ST",
      "mean": 3.6
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-11-25T18:29:46.763Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 138.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 17.9
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 15.9
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "TE",
      "name": "Tyler Higbee",
      "pos": "TE",
      "mean": 5.8
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 14.2
     },
     {
      "slot": "FLEX",
      "name": "Adonai Mitchell",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "D/ST",
      "mean": 8.2
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-11-25T18:29:46.763Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 119.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Cam Ward",
      "pos": "QB",
      "mean": 14.5
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 21.4
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 9.6
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 7.3
     },
     {
      "slot": "WR",
      "name": "Chimere Dike",
      "pos": "WR",
      "mean": 4.5
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 10.7
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 14.1
     },
     {
      "slot": "FLEX",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 8.2
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.2
     },
     {
      "slot": "DST",
      "name": "Panthers D/ST",
      "pos": "D/ST",
      "mean": 5.6
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-11-25T18:29:46.763Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 106.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 21.2
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 16.4
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.7
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9.8
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "WR",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 5.3
     },
     {
      "slot": "TE",
      "name": "Greg Dulcich",
      "pos": "TE",
      "mean": 5.8
     },
     {
      "slot": "FLEX",
      "name": "Kenny Gainwell",
      "pos": "RB",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Jadarian Price",
      "pos": "RB",
      "mean": 5.6
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.2
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 7.7
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-11-25T18:29:46.763Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 108.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 23.7
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.5
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 15.1
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.1
     },
     {
      "slot": "WR",
      "name": "Laquon Treadwell",
      "pos": "WR",
      "mean": 5.2
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 7.2
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 3.5
     },
     {
      "slot": "FLEX",
      "name": "Ja'Kobi Lane",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "D/ST",
      "mean": 9.6
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-11-25T18:29:46.763Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 140.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 18.4
     },
     {
      "slot": "RB",
      "name": "Derrick Henry",
      "pos": "RB",
      "mean": 16
     },
     {
      "slot": "RB",
      "name": "Breece Hall",
      "pos": "RB",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 16
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 13.6
     },
     {
      "slot": "WR",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "TE",
      "name": "Colston Loveland",
      "pos": "TE",
      "mean": 10.2
     },
     {
      "slot": "FLEX",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 11.6
     },
     {
      "slot": "FLEX",
      "name": "Emeka Egbuka",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 10
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7.9
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-11-25T18:29:46.763Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 149.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 16.3
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.9
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 17.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.9
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 9.5
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 14.6
     },
     {
      "slot": "FLEX",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 7.3
     }
    ]
   }
  },
  "13": {
   "jiggydee2312": {
    "capturedAt": "2026-12-03T09:54:21.547Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 87,
    "starters": [
     {
      "slot": "QB",
      "name": "Fernando Mendoza",
      "pos": "QB",
      "mean": 6
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 7.5
     },
     {
      "slot": "RB",
      "name": "Zonovan Knight",
      "pos": "RB",
      "mean": 4.4
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 13.2
     },
     {
      "slot": "WR",
      "name": "Kalif Raymond",
      "pos": "WR",
      "mean": 5.9
     },
     {
      "slot": "WR",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 4.5
     },
     {
      "slot": "TE",
      "name": "Trey McBride",
      "pos": "TE",
      "mean": 16.4
     },
     {
      "slot": "FLEX",
      "name": "Chig Okonkwo",
      "pos": "TE",
      "mean": 7.8
     },
     {
      "slot": "FLEX",
      "name": "Kenyon Sadiq",
      "pos": "TE",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "D/ST",
      "mean": 7.3
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-12-03T09:54:21.547Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 145.9,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 17.9
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 16.2
     },
     {
      "slot": "WR",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 7.9
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 12.2
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 8.9
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 9.5
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 91.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Milton III",
      "pos": "QB",
      "mean": 4.1
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 8.5
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 6.7
     },
     {
      "slot": "WR",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 12.3
     },
     {
      "slot": "WR",
      "name": "Jerry Jeudy",
      "pos": "WR",
      "mean": 6.2
     },
     {
      "slot": "TE",
      "name": "Dallas Goedert",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 8.2
     },
     {
      "slot": "FLEX",
      "name": "Ty Johnson",
      "pos": "RB",
      "mean": 5.5
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 8.4
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 125.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 18.5
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 10.4
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.3
     },
     {
      "slot": "WR",
      "name": "Zay Flowers",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "TE",
      "name": "Tyler Warren",
      "pos": "TE",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "FLEX",
      "name": "Mark Andrews",
      "pos": "TE",
      "mean": 7.4
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 7.9
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "D/ST",
      "mean": 6.3
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 149.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 14.8
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "CeeDee Lamb",
      "pos": "WR",
      "mean": 21.4
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 18.5
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 11.4
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 13.8
     },
     {
      "slot": "FLEX",
      "name": "Tank Dell",
      "pos": "WR",
      "mean": 4
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 9.1
     },
     {
      "slot": "DST",
      "name": "Seahawks D/ST",
      "pos": "D/ST",
      "mean": 7.5
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 156.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 18.8
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 27.7
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 20.1
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 11.7
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 13.8
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 16.5
     },
     {
      "slot": "FLEX",
      "name": "Brian Thomas Jr.",
      "pos": "WR",
      "mean": 6
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 7.5
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 121.8,
    "starters": [
     {
      "slot": "QB",
      "name": "Geno Smith",
      "pos": "QB",
      "mean": 14.1
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 21.3
     },
     {
      "slot": "RB",
      "name": "Jonathan Taylor",
      "pos": "RB",
      "mean": 16.9
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 6.8
     },
     {
      "slot": "WR",
      "name": "Chimere Dike",
      "pos": "WR",
      "mean": 4.8
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 11
     },
     {
      "slot": "FLEX",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.4
     },
     {
      "slot": "FLEX",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 8.1
     },
     {
      "slot": "K",
      "name": "Matt Gay",
      "pos": "K",
      "mean": 8.5
     },
     {
      "slot": "DST",
      "name": "Commanders D/ST",
      "pos": "D/ST",
      "mean": 7.2
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 101.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 23.7
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 12
     },
     {
      "slot": "WR",
      "name": "Tre' Harris",
      "pos": "WR",
      "mean": 7.5
     },
     {
      "slot": "WR",
      "name": "Ted Hurst III",
      "pos": "WR",
      "mean": 5.8
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 11
     },
     {
      "slot": "FLEX",
      "name": "Darren Waller",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Austin Ekeler",
      "pos": "RB",
      "mean": 4
     },
     {
      "slot": "K",
      "name": "Dominic Zvada",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "D/ST",
      "mean": 6.9
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 104.4,
    "starters": [
     {
      "slot": "QB",
      "name": "Dak Prescott",
      "pos": "QB",
      "mean": 21.6
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 17.3
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 11.3
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 8.9
     },
     {
      "slot": "WR",
      "name": "Savion Williams",
      "pos": "WR",
      "mean": 3.3
     },
     {
      "slot": "TE",
      "name": "Greg Dulcich",
      "pos": "TE",
      "mean": 6.7
     },
     {
      "slot": "FLEX",
      "name": "Jadarian Price",
      "pos": "RB",
      "mean": 5.5
     },
     {
      "slot": "FLEX",
      "name": "Gunnar Helm",
      "pos": "TE",
      "mean": 5.4
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.1
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 7.4
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 43.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Jalen Milroe",
      "pos": "QB",
      "mean": 0.3
     },
     {
      "slot": "RB",
      "name": "Kaleb Johnson",
      "pos": "RB",
      "mean": 3.1
     },
     {
      "slot": "RB",
      "name": "Audric Estime",
      "pos": "RB",
      "mean": 2.8
     },
     {
      "slot": "WR",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 9.1
     },
     {
      "slot": "WR",
      "name": "Chris Bell",
      "pos": "WR",
      "mean": 3.7
     },
     {
      "slot": "WR",
      "name": "Cyrus Allen",
      "pos": "WR",
      "mean": 3.5
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 5.2
     },
     {
      "slot": "FLEX",
      "name": "Travis Hunter",
      "pos": "WR",
      "mean": 3.4
     },
     {
      "slot": "FLEX",
      "name": "Nicholas Singleton",
      "pos": "RB",
      "mean": 1.6
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 7.1
     },
     {
      "slot": "DST",
      "name": "Cardinals D/ST",
      "pos": "D/ST",
      "mean": 3.7
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 132.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jayden Daniels",
      "pos": "QB",
      "mean": 18.1
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 12
     },
     {
      "slot": "RB",
      "name": "Cam Skattebo",
      "pos": "RB",
      "mean": 11.2
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 24.3
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 16.3
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 13.1
     },
     {
      "slot": "TE",
      "name": "Sam Roush",
      "pos": "TE",
      "mean": 2
     },
     {
      "slot": "FLEX",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 5.7
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 10.1
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7.9
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 126.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 21.8
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 19.8
     },
     {
      "slot": "RB",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 13.6
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Keon Coleman",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "TE",
      "name": "Juwan Johnson",
      "pos": "TE",
      "mean": 8.4
     },
     {
      "slot": "FLEX",
      "name": "Tyler Allgeier",
      "pos": "RB",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 7
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.8
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "D/ST",
      "mean": 7.6
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-12-03T09:54:21.548Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 142.3,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 18.9
     },
     {
      "slot": "RB",
      "name": "Javonte Williams",
      "pos": "RB",
      "mean": 17.5
     },
     {
      "slot": "RB",
      "name": "Quinshon Judkins",
      "pos": "RB",
      "mean": 11.6
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 16.9
     },
     {
      "slot": "WR",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 14.5
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 9.1
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 9.9
     },
     {
      "slot": "FLEX",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 9
     },
     {
      "slot": "K",
      "name": "Brandon Aubrey",
      "pos": "K",
      "mean": 8.6
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 7
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-12-03T09:54:21.549Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 112.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 22.4
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 9.7
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 14.3
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 14.2
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 8.3
     },
     {
      "slot": "TE",
      "name": "Michael Mayer",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Laquon Treadwell",
      "pos": "WR",
      "mean": 5
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 3.7
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 10.3
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "D/ST",
      "mean": 10.3
     }
    ]
   }
  },
  "14": {
   "jiggydee2312": {
    "capturedAt": "2026-12-09T23:09:39.642Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Fernando Mendoza",
      "pos": "QB",
      "mean": 6
     },
     {
      "slot": "RB",
      "name": "Bhayshul Tuten",
      "pos": "RB",
      "mean": 14.4
     },
     {
      "slot": "RB",
      "name": "Chris Rodriguez Jr.",
      "pos": "RB",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Jameson Williams",
      "pos": "WR",
      "mean": 12.5
     },
     {
      "slot": "WR",
      "name": "Cooper Kupp",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "WR",
      "name": "Konata Mumpfield",
      "pos": "WR",
      "mean": 4.6
     },
     {
      "slot": "TE",
      "name": "Chig Okonkwo",
      "pos": "TE",
      "mean": 7.5
     },
     {
      "slot": "FLEX",
      "name": "Michael Pittman Jr.",
      "pos": "WR",
      "mean": 3.8
     },
     {
      "slot": "FLEX",
      "name": "Anthony Gould",
      "pos": "WR",
      "mean": 1.7
     },
     {
      "slot": "K",
      "name": "Jake Bates",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Bengals D/ST",
      "pos": "D/ST",
      "mean": 7.1
     }
    ]
   },
   "angryducks": {
    "capturedAt": "2026-12-09T23:09:39.642Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.2,
    "starters": [
     {
      "slot": "QB",
      "name": "Jared Goff",
      "pos": "QB",
      "mean": 18.3
     },
     {
      "slot": "RB",
      "name": "Aaron Jones Sr.",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "RB",
      "name": "David Montgomery",
      "pos": "RB",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Drake London",
      "pos": "WR",
      "mean": 14.8
     },
     {
      "slot": "WR",
      "name": "Malik Nabers",
      "pos": "WR",
      "mean": 14.3
     },
     {
      "slot": "WR",
      "name": "Ladd McConkey",
      "pos": "WR",
      "mean": 9.7
     },
     {
      "slot": "TE",
      "name": "Nate Boerkircher",
      "pos": "TE",
      "mean": 3.1
     },
     {
      "slot": "FLEX",
      "name": "Pat Bryant",
      "pos": "WR",
      "mean": 7.4
     },
     {
      "slot": "FLEX",
      "name": "Chris Godwin Jr.",
      "pos": "WR",
      "mean": 7.1
     },
     {
      "slot": "K",
      "name": "Cairo Santos",
      "pos": "K",
      "mean": 8
     },
     {
      "slot": "DST",
      "name": "Lions D/ST",
      "pos": "D/ST",
      "mean": 6.5
     }
    ]
   },
   "dickvanhurik": {
    "capturedAt": "2026-12-09T23:09:39.642Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 133.5,
    "starters": [
     {
      "slot": "QB",
      "name": "Kirk Cousins",
      "pos": "QB",
      "mean": 15.3
     },
     {
      "slot": "RB",
      "name": "Kenneth Walker III",
      "pos": "RB",
      "mean": 21.5
     },
     {
      "slot": "RB",
      "name": "Kyren Williams",
      "pos": "RB",
      "mean": 14.7
     },
     {
      "slot": "WR",
      "name": "Ja'Marr Chase",
      "pos": "WR",
      "mean": 19.2
     },
     {
      "slot": "WR",
      "name": "DJ Moore",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "WR",
      "name": "Tank Dell",
      "pos": "WR",
      "mean": 4.2
     },
     {
      "slot": "TE",
      "name": "Harold Fannin Jr.",
      "pos": "TE",
      "mean": 11.5
     },
     {
      "slot": "FLEX",
      "name": "Tony Pollard",
      "pos": "RB",
      "mean": 13.7
     },
     {
      "slot": "FLEX",
      "name": "Dylan Sampson",
      "pos": "RB",
      "mean": 4.7
     },
     {
      "slot": "K",
      "name": "Will Reichard",
      "pos": "K",
      "mean": 9.3
     },
     {
      "slot": "DST",
      "name": "Bears D/ST",
      "pos": "D/ST",
      "mean": 8.2
     }
    ]
   },
   "giantmarv": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 144.3,
    "starters": [
     {
      "slot": "QB",
      "name": "C.J. Stroud",
      "pos": "QB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "James Cook III",
      "pos": "RB",
      "mean": 17.8
     },
     {
      "slot": "RB",
      "name": "Rhamondre Stevenson",
      "pos": "RB",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "DeVonta Smith",
      "pos": "WR",
      "mean": 17.8
     },
     {
      "slot": "WR",
      "name": "George Pickens",
      "pos": "WR",
      "mean": 15.5
     },
     {
      "slot": "WR",
      "name": "Malachi Fields",
      "pos": "WR",
      "mean": 7.6
     },
     {
      "slot": "TE",
      "name": "George Kittle",
      "pos": "TE",
      "mean": 13.6
     },
     {
      "slot": "FLEX",
      "name": "Travis Kelce",
      "pos": "TE",
      "mean": 11.8
     },
     {
      "slot": "FLEX",
      "name": "Jonah Coleman",
      "pos": "RB",
      "mean": 9.4
     },
     {
      "slot": "K",
      "name": "Chase McLaughlin",
      "pos": "K",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Steelers D/ST",
      "pos": "D/ST",
      "mean": 9.3
     }
    ]
   },
   "teambeermode": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 79.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Milton III",
      "pos": "QB",
      "mean": 4.7
     },
     {
      "slot": "RB",
      "name": "Alvin Kamara",
      "pos": "RB",
      "mean": 8
     },
     {
      "slot": "RB",
      "name": "Travis Etienne Jr.",
      "pos": "RB",
      "mean": 7.1
     },
     {
      "slot": "WR",
      "name": "Deebo Samuel Sr.",
      "pos": "WR",
      "mean": 12.6
     },
     {
      "slot": "WR",
      "name": "Jordan Addison",
      "pos": "WR",
      "mean": 8.2
     },
     {
      "slot": "WR",
      "name": "Jahan Dotson",
      "pos": "WR",
      "mean": 6.6
     },
     {
      "slot": "TE",
      "name": "Mike Gesicki",
      "pos": "TE",
      "mean": 7.8
     },
     {
      "slot": "FLEX",
      "name": "Ty Johnson",
      "pos": "RB",
      "mean": 5.3
     },
     {
      "slot": "FLEX",
      "name": "Xavier Restrepo",
      "pos": "WR",
      "mean": 1.5
     },
     {
      "slot": "K",
      "name": "Ka'imi Fairbairn",
      "pos": "K",
      "mean": 9.6
     },
     {
      "slot": "DST",
      "name": "49ers D/ST",
      "pos": "D/ST",
      "mean": 8.2
     }
    ]
   },
   "danfre": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 110.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Cam Ward",
      "pos": "QB",
      "mean": 15.9
     },
     {
      "slot": "RB",
      "name": "Christian McCaffrey",
      "pos": "RB",
      "mean": 21.5
     },
     {
      "slot": "RB",
      "name": "Chase Brown",
      "pos": "RB",
      "mean": 13.2
     },
     {
      "slot": "WR",
      "name": "Jakobi Meyers",
      "pos": "WR",
      "mean": 10.2
     },
     {
      "slot": "WR",
      "name": "Courtland Sutton",
      "pos": "WR",
      "mean": 6.4
     },
     {
      "slot": "WR",
      "name": "Harrison Wallace III",
      "pos": "WR",
      "mean": 3.9
     },
     {
      "slot": "TE",
      "name": "Sam LaPorta",
      "pos": "TE",
      "mean": 10.6
     },
     {
      "slot": "FLEX",
      "name": "Kyle Pitts Sr.",
      "pos": "TE",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Rachaad White",
      "pos": "RB",
      "mean": 7.2
     },
     {
      "slot": "K",
      "name": "Drew Stevens",
      "pos": "K",
      "mean": 8.4
     },
     {
      "slot": "DST",
      "name": "Eagles D/ST",
      "pos": "D/ST",
      "mean": 5.5
     }
    ]
   },
   "svennyg": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 89,
    "starters": [
     {
      "slot": "QB",
      "name": "Tommy DeVito",
      "pos": "QB",
      "mean": 3.3
     },
     {
      "slot": "RB",
      "name": "Bucky Irving",
      "pos": "RB",
      "mean": 17.6
     },
     {
      "slot": "RB",
      "name": "Omarion Hampton",
      "pos": "RB",
      "mean": 10.9
     },
     {
      "slot": "WR",
      "name": "Devaughn Vele",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "WR",
      "name": "Josh Downs",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Rashod Bateman",
      "pos": "WR",
      "mean": 6.4
     },
     {
      "slot": "TE",
      "name": "Cade Otton",
      "pos": "TE",
      "mean": 5.9
     },
     {
      "slot": "FLEX",
      "name": "Mack Hollins",
      "pos": "WR",
      "mean": 6
     },
     {
      "slot": "FLEX",
      "name": "Gunnar Helm",
      "pos": "TE",
      "mean": 5
     },
     {
      "slot": "K",
      "name": "Jason Myers",
      "pos": "K",
      "mean": 7.5
     },
     {
      "slot": "DST",
      "name": "Jaguars D/ST",
      "pos": "D/ST",
      "mean": 7.1
     }
    ]
   },
   "dseinn": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 156,
    "starters": [
     {
      "slot": "QB",
      "name": "Jordan Love",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Jahmyr Gibbs",
      "pos": "RB",
      "mean": 27.4
     },
     {
      "slot": "RB",
      "name": "Bijan Robinson",
      "pos": "RB",
      "mean": 19.8
     },
     {
      "slot": "WR",
      "name": "Nico Collins",
      "pos": "WR",
      "mean": 15.2
     },
     {
      "slot": "WR",
      "name": "Jalen Coker",
      "pos": "WR",
      "mean": 11
     },
     {
      "slot": "WR",
      "name": "Jaylen Waddle",
      "pos": "WR",
      "mean": 10.1
     },
     {
      "slot": "TE",
      "name": "Isaiah Likely",
      "pos": "TE",
      "mean": 14.1
     },
     {
      "slot": "FLEX",
      "name": "D'Andre Swift",
      "pos": "RB",
      "mean": 15.7
     },
     {
      "slot": "FLEX",
      "name": "RJ Harvey",
      "pos": "RB",
      "mean": 7.9
     },
     {
      "slot": "K",
      "name": "Evan McPherson",
      "pos": "K",
      "mean": 8.3
     },
     {
      "slot": "DST",
      "name": "Chiefs D/ST",
      "pos": "D/ST",
      "mean": 7.4
     }
    ]
   },
   "milchreis": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 131.9,
    "starters": [
     {
      "slot": "QB",
      "name": "Caleb Williams",
      "pos": "QB",
      "mean": 19.2
     },
     {
      "slot": "RB",
      "name": "Blake Corum",
      "pos": "RB",
      "mean": 12.1
     },
     {
      "slot": "RB",
      "name": "Josh Jacobs",
      "pos": "RB",
      "mean": 6.1
     },
     {
      "slot": "WR",
      "name": "Jaxon Smith-Njigba",
      "pos": "WR",
      "mean": 23
     },
     {
      "slot": "WR",
      "name": "Chris Olave",
      "pos": "WR",
      "mean": 15.3
     },
     {
      "slot": "WR",
      "name": "Luther Burden III",
      "pos": "WR",
      "mean": 12.8
     },
     {
      "slot": "TE",
      "name": "Sam Roush",
      "pos": "TE",
      "mean": 1.8
     },
     {
      "slot": "FLEX",
      "name": "Rome Odunze",
      "pos": "WR",
      "mean": 12.7
     },
     {
      "slot": "FLEX",
      "name": "Rashee Rice",
      "pos": "WR",
      "mean": 11.1
     },
     {
      "slot": "K",
      "name": "Tyler Bass",
      "pos": "K",
      "mean": 9.9
     },
     {
      "slot": "DST",
      "name": "Broncos D/ST",
      "pos": "D/ST",
      "mean": 7.9
     }
    ]
   },
   "unicornsruegen": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 99.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Joe Burrow",
      "pos": "QB",
      "mean": 22.8
     },
     {
      "slot": "RB",
      "name": "Woody Marks",
      "pos": "RB",
      "mean": 7.8
     },
     {
      "slot": "RB",
      "name": "Jacory Croskey-Merritt",
      "pos": "RB",
      "mean": 7.4
     },
     {
      "slot": "WR",
      "name": "Carnell Tate",
      "pos": "WR",
      "mean": 13.5
     },
     {
      "slot": "WR",
      "name": "Tre' Harris",
      "pos": "WR",
      "mean": 7.2
     },
     {
      "slot": "WR",
      "name": "Andrei Iosivas",
      "pos": "WR",
      "mean": 2.4
     },
     {
      "slot": "TE",
      "name": "T.J. Hockenson",
      "pos": "TE",
      "mean": 11
     },
     {
      "slot": "FLEX",
      "name": "Darren Waller",
      "pos": "TE",
      "mean": 8.3
     },
     {
      "slot": "FLEX",
      "name": "Austin Ekeler",
      "pos": "RB",
      "mean": 4.1
     },
     {
      "slot": "K",
      "name": "Dominic Zvada",
      "pos": "K",
      "mean": 7.8
     },
     {
      "slot": "DST",
      "name": "Bills D/ST",
      "pos": "D/ST",
      "mean": 6.9
     }
    ]
   },
   "bomba12": {
    "capturedAt": "2026-12-09T23:09:39.643Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 129.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Patrick Mahomes II",
      "pos": "QB",
      "mean": 18.6
     },
     {
      "slot": "RB",
      "name": "Ollie Gordon II",
      "pos": "RB",
      "mean": 8.8
     },
     {
      "slot": "RB",
      "name": "Keaton Mitchell",
      "pos": "RB",
      "mean": 5.1
     },
     {
      "slot": "WR",
      "name": "Amon-Ra St. Brown",
      "pos": "WR",
      "mean": 18.8
     },
     {
      "slot": "WR",
      "name": "Tee Higgins",
      "pos": "WR",
      "mean": 17.2
     },
     {
      "slot": "WR",
      "name": "Christian Watson",
      "pos": "WR",
      "mean": 17.1
     },
     {
      "slot": "TE",
      "name": "Tucker Kraft",
      "pos": "TE",
      "mean": 8.7
     },
     {
      "slot": "FLEX",
      "name": "Tetairoa McMillan",
      "pos": "WR",
      "mean": 15
     },
     {
      "slot": "FLEX",
      "name": "KC Concepcion",
      "pos": "WR",
      "mean": 10.4
     },
     {
      "slot": "K",
      "name": "Justin Tucker",
      "pos": "K",
      "mean": 2.4
     },
     {
      "slot": "DST",
      "name": "Texans D/ST",
      "pos": "D/ST",
      "mean": 7
     }
    ]
   },
   "lovethecheesehead": {
    "capturedAt": "2026-12-09T23:09:39.644Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 80.6,
    "starters": [
     {
      "slot": "QB",
      "name": "Anthony Richardson Sr.",
      "pos": "QB",
      "mean": 1.5
     },
     {
      "slot": "RB",
      "name": "Braelon Allen",
      "pos": "RB",
      "mean": 9.2
     },
     {
      "slot": "RB",
      "name": "Mike Washington Jr.",
      "pos": "RB",
      "mean": 4.3
     },
     {
      "slot": "WR",
      "name": "Matthew Golden",
      "pos": "WR",
      "mean": 15.8
     },
     {
      "slot": "WR",
      "name": "Denzel Boston",
      "pos": "WR",
      "mean": 9.4
     },
     {
      "slot": "WR",
      "name": "Caleb Douglas",
      "pos": "WR",
      "mean": 9.3
     },
     {
      "slot": "TE",
      "name": "Eli Raridon",
      "pos": "TE",
      "mean": 5.9
     },
     {
      "slot": "FLEX",
      "name": "Marvin Harrison Jr.",
      "pos": "WR",
      "mean": 8
     },
     {
      "slot": "FLEX",
      "name": "Audric Estime",
      "pos": "RB",
      "mean": 3.4
     },
     {
      "slot": "K",
      "name": "Cameron Dicker",
      "pos": "K",
      "mean": 7.7
     },
     {
      "slot": "DST",
      "name": "Giants D/ST",
      "pos": "D/ST",
      "mean": 6.2
     }
    ]
   },
   "r4xon": {
    "capturedAt": "2026-12-09T23:09:39.644Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 145.1,
    "starters": [
     {
      "slot": "QB",
      "name": "Brock Purdy",
      "pos": "QB",
      "mean": 22.4
     },
     {
      "slot": "RB",
      "name": "Chuba Hubbard",
      "pos": "RB",
      "mean": 19.3
     },
     {
      "slot": "RB",
      "name": "Ashton Jeanty",
      "pos": "RB",
      "mean": 15.7
     },
     {
      "slot": "WR",
      "name": "Parker Washington",
      "pos": "WR",
      "mean": 14.9
     },
     {
      "slot": "WR",
      "name": "Garrett Wilson",
      "pos": "WR",
      "mean": 13.4
     },
     {
      "slot": "WR",
      "name": "Stefon Diggs",
      "pos": "WR",
      "mean": 11.9
     },
     {
      "slot": "TE",
      "name": "AJ Barner",
      "pos": "TE",
      "mean": 7.7
     },
     {
      "slot": "FLEX",
      "name": "Jaylen Warren",
      "pos": "RB",
      "mean": 13.5
     },
     {
      "slot": "FLEX",
      "name": "DK Metcalf",
      "pos": "WR",
      "mean": 10
     },
     {
      "slot": "K",
      "name": "Chris Boswell",
      "pos": "K",
      "mean": 8.7
     },
     {
      "slot": "DST",
      "name": "Buccaneers D/ST",
      "pos": "D/ST",
      "mean": 7.8
     }
    ]
   },
   "americagrizlies": {
    "capturedAt": "2026-12-09T23:09:39.644Z",
    "lineup": "current",
    "mode": "mix",
    "teamMean": 115.7,
    "starters": [
     {
      "slot": "QB",
      "name": "Josh Allen",
      "pos": "QB",
      "mean": 22.4
     },
     {
      "slot": "RB",
      "name": "Saquon Barkley",
      "pos": "RB",
      "mean": 10.8
     },
     {
      "slot": "RB",
      "name": "Samaje Perine",
      "pos": "RB",
      "mean": 6.5
     },
     {
      "slot": "WR",
      "name": "Justin Jefferson",
      "pos": "WR",
      "mean": 16.1
     },
     {
      "slot": "WR",
      "name": "Mike Evans",
      "pos": "WR",
      "mean": 13.9
     },
     {
      "slot": "WR",
      "name": "DeMario Douglas",
      "pos": "WR",
      "mean": 8.6
     },
     {
      "slot": "TE",
      "name": "Hunter Henry",
      "pos": "TE",
      "mean": 8.8
     },
     {
      "slot": "FLEX",
      "name": "Zach Charbonnet",
      "pos": "RB",
      "mean": 5.2
     },
     {
      "slot": "FLEX",
      "name": "Jordyn Tyson",
      "pos": "WR",
      "mean": 3.9
     },
     {
      "slot": "K",
      "name": "Cam Little",
      "pos": "K",
      "mean": 9.7
     },
     {
      "slot": "DST",
      "name": "Vikings D/ST",
      "pos": "D/ST",
      "mean": 9.9
     }
    ]
   }
  }
 }
};
