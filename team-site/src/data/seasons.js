// one entry per FRC season, newest first. Ranks and records are from
// The Blue Alliance / Statbotics; the events link to The Blue Alliance.
//
// optional, shown on the season page only when filled in:
//   name:    the robot's name
//   specs:   ["Swerve drivetrain", ...]  one line each
//   videos:  [{ title: "Finals 2", youtube: "VIDEO_ID" }]
//   renders: [{ src, alt, caption }]  CAD views, cut out on a clear background
//   photos:  [{ src, width, alt, caption }]  real photos of the robot, under the specs
//   notable: true puts the season on the home page
//   transition: ["line", "line"]  shown in place of a robot photo for a year in between

const tba = (key) => `https://www.thebluealliance.com/event/${key}`;

export const seasons = [
  {
    year: 2026,
    name: "Echo",
    gameLogo: "/images/games/2026.png",
    specs: [
      "MK4n L3 swerve drivetrain on a 27.5 in × 27.5 in frame",
      "115 lb as v1 with the double turret, 107.5 lb as v2, the dumper",
      "Rack-and-pinion deployed intake that agitates Fuel into the feeders faster",
      "Three Limelight cameras for full-field localization and shooting from anywhere",
    ],
    videos: [
      { title: "Echo in a match", youtube: "4ceNoStV9IA" },
      { title: "Game reveal", youtube: "_fybREErgyM" },
    ],
    renders: [
      {
        src: "/images/robots/2026-turret.webp",
        alt: "CAD view of the 2026 robot from behind, with two turreted shooters side by side",
        caption: "Echo v1, the double turret, from the shooter side",
      },
      {
        src: "/images/robots/2026-turret-front.webp",
        alt: "CAD view of the 2026 robot from the front, with the intake deployed past the bumpers",
        caption: "Echo v1 from the intake side, with the intake deployed",
      },
    ],
    game: "REBUILT",
    photo: "/images/robots/2026.jpg",
    photoSize: [1800, 1200],
    thumb: "/images/robots/2026-sm.jpg",
    alt: "8732's 2026 robot in blue bumpers on the field at Tidal Tumble, its hopper holding Fuel",
    summary:
      "Our fifth season and third in the FIRST in Texas district. Echo played the San Antonio district event with a double turret, then was rebuilt as a dumper before Amarillo. In the fall the team won the NTX Tournament of Robots offseason event and took Echo to Tidal Tumble.",
    events: [
      {
        name: "FIT District San Antonio Event",
        href: tba("2026txsan"),
        rank: "15 of 37",
        record: "8–4",
      },
      {
        name: "FIT District Amarillo Event",
        href: tba("2026txama"),
        rank: "31 of 31",
        record: "5–11",
      },
      {
        name: "NTX Tournament of Robots",
        note: "Offseason",
        result: "Champions",
      },
      { name: "Tidal Tumble", note: "Offseason" },
    ],
    gameText:
      "REBUILT was the game for the 2026 FIRST Robotics Competition. Alliances of three robots collect Fuel and score it in the Hub, then climb the Tower in the final seconds of the match.",
    gameHref: "https://en.wikipedia.org/wiki/Rebuilt_(FIRST)",
  },
  {
    year: 2025,
    gameLogo: "/images/games/2025.png",
    specs: [
      "MK4i L2 swerve drivetrain on a 28 in × 28 in frame, 115 lb",
      "Three-stage continuous belted elevator, bottom to top in 0.75 seconds",
      "Lateral mechanism on the carriage, to score from any touch point on the Reef",
      "Beak-style attachment into the Barge cage for a secure climb",
    ],
    photos: [
      {
        src: "/images/media/season-2025/season-2025-05.jpg",
        width: 1800,
        alt: "8732's 2025 robot in red bumpers on the field while team members check it over",
        caption: "Checking the robot over on the field before a match",
      },
    ],
    videos: [
      { title: "Qualification 41 at Plano", youtube: "UhG6i9ZpU-k" },
      { title: "Game reveal", youtube: "YWbxcjlY9JY" },
    ],
    game: "REEFSCAPE",
    photo: "/images/robots/2025.jpg",
    photoSize: [1440, 1800],
    thumb: "/images/robots/2025-sm.jpg",
    alt: "8732's 2025 robot in blue bumpers on the field, its elevator raised",
    notable: true,
    summary:
      "The team's first event win. Picked for the playoffs at the Waco district event, the alliance went all the way and 8732 came home District Event Winners, then went on to Plano and the FIRST in Texas District Championship.",
    events: [
      {
        name: "FIT District Waco Event",
        href: tba("2025txwac"),
        rank: "38 of 41",
        record: "8–9",
        result: "District Event Winner",
      },
      {
        name: "FIT District Plano Event",
        href: tba("2025txpla"),
        rank: "13 of 31",
        record: "6–8",
      },
      {
        name: "FIT District Championship · Mercury Division",
        href: tba("2025txcmp1"),
        rank: "40 of 45",
        record: "4–8",
      },
    ],
    gameText:
      "REEFSCAPE was the game for the 2025 FIRST Robotics Competition. Robots place Coral (PVC pipe) on the branches of a Reef, clear and score Algae, and finish by hanging from a Cage on the Barge.",
    gameHref: "https://en.wikipedia.org/wiki/Reefscape",
  },
  {
    year: 2024,
    transition: ["Moved to Texas", "Our one coed season"],
    game: "CRESCENDO",
    photo: null,
    thumb: null,
    alt: "",
    summary:
      "A transition year. The program moved from Louisiana to Dallas–Fort Worth, joined the FIRST in Texas district, and for this one season the team was coed. It played Plano and Dallas, took home the Judges' Award in Plano, and qualified for the District Championship.",
    events: [
      {
        name: "FIT District Plano Event",
        href: tba("2024txpla"),
        rank: "13 of 29",
        record: "7–8",
        result: "Judges' Award",
      },
      {
        name: "FIT District Dallas Event",
        href: tba("2024txdal"),
        rank: "16 of 43",
        record: "7–7",
      },
      {
        name: "FIT District Championship · Mercury Division",
        href: tba("2024txcmp1"),
        rank: "43 of 43",
        record: "2–10",
      },
    ],
    gameText:
      "CRESCENDO was the game for the 2024 FIRST Robotics Competition. Robots score foam Notes in the Speaker and the Amp, then climb a chain on the Stage, with bonus points for a Note placed in the Trap.",
    gameHref: "https://en.wikipedia.org/wiki/Crescendo_(FIRST)",
  },
  {
    year: 2023,
    gameLogo: "/images/games/2023.png",
    specs: [
      "MK4i L2 swerve drivetrain on a 26 in × 26 in frame, 100 lb",
      "Three-stage diagonal elevator",
      "Pivot arm with a compliant intake for Cones and Cubes",
    ],
    videos: [{ title: "Game reveal", youtube: "0zpflsYc4PA" }],
    game: "CHARGED UP",
    photo: "/images/robots/2023.jpg",
    photoSize: [1440, 1800],
    thumb: "/images/robots/2023-sm.jpg",
    alt: "8732's 2023 robot on the build table with its arm raised",
    summary:
      "Season two, still in Louisiana, with a bigger roster and more in-person training in the fall. The team returned to the Bayou Regional and added the Magnolia Regional in Mississippi.",
    events: [
      {
        name: "Bayou Regional",
        href: tba("2023lake"),
        rank: "12 of 39",
        record: "7–8",
      },
      {
        name: "Magnolia Regional",
        href: tba("2023mslr"),
        rank: "27 of 29",
        record: "4–11",
      },
    ],
    gameText:
      "CHARGED UP was the game for the 2023 FIRST Robotics Competition. Robots place Cones and Cubes on a three-level Grid and balance together on the Charge Station at the end of the match.",
    gameHref: "https://en.wikipedia.org/wiki/Charged_Up",
  },
  {
    year: 2022,
    name: "Bandit",
    gameLogo: "/images/games/2022.png",
    specs: [
      "Six-motor WCP tank drive on a 25 in × 25 in frame, 90 lb",
      "Passive intake deployment",
      "S-curve serializer with an adjustable hood",
      "One Limelight for vision",
      "About 90% shooting accuracy from any distance",
    ],
    videos: [{ title: "Game reveal", youtube: "LgniEjI9cCM" }],
    game: "RAPID REACT",
    photo: "/images/robots/2022.jpg",
    photoSize: [1586, 1800],
    thumb: "/images/robots/2022-sm.jpg",
    alt: "8732's rookie-season robot in blue bumpers at a community outreach event",
    notable: true,
    summary:
      "The rookie season, built in library meeting rooms around New Orleans. Trinity Force won Rookie All-Star and Highest Rookie Seed at the Bayou Regional, which sent the team to the FIRST Championship in Houston, where it received the Rookie Inspiration Award.",
    events: [
      {
        name: "Bayou Regional",
        href: tba("2022lake"),
        rank: "21 of 41",
        record: "6–7",
        result: "Rookie All-Star Award · Highest Rookie Seed",
      },
      {
        name: "Tallahassee Regional",
        href: tba("2022flta"),
        rank: "27 of 36",
        record: "6–9",
      },
      {
        name: "FIRST Championship · Newton Division",
        href: tba("2022new"),
        rank: "75 of 76",
        record: "2–8",
        result: "Rookie Inspiration Award",
      },
    ],
    gameText:
      "RAPID REACT was the game for the 2022 FIRST Robotics Competition. Robots shoot Cargo into the upper and lower Hub, then climb a series of rungs on the Hangar before the buzzer.",
    gameHref: "https://en.wikipedia.org/wiki/Rapid_React",
  },
];

export const seasonByYear = (year) =>
  seasons.find((season) => String(season.year) === String(year));

// every award and event win the team has earned, for the hero numbers
export const awards = seasons.flatMap((season) =>
  season.events.filter((event) => event.result)
);

// an offseason title is labelled as one, so it is never read as an official event win
export const resultLabel = (event) =>
  event.note === "Offseason"
    ? `Offseason ${event.result.toLowerCase()}, ${event.name}`
    : event.result.replace(/ · /g, ", ");
