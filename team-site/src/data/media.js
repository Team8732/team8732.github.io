// photo albums for the Media page. Every image is color-corrected and exported at
// 1800px (src) and 720px (thumb). Albums are newest first.

// what each photo shows, for screen readers and the photo viewer. Only photos
// we can describe with certainty are here; add a line
// as you caption the rest.
const alts = {
  "tidal-tumble-2026-03": "Two team members carrying the robot off the field at Tidal Tumble",
  "tidal-tumble-2026-12": "8732's 2026 robot in blue bumpers on the field at Tidal Tumble, its hopper holding Fuel",
  "ntx-2026-01": "Trinity Force with the NTX Tournament of Robots Champion banner and the robot",
  "season-2025-01": "Trinity Force with the 2025 Waco district event winner banner",
  "season-2025-03": "8732's 2025 robot in blue bumpers on the field, its elevator raised",
  "season-2025-05": "8732's 2025 robot in red bumpers on the field while team members check it over",
  "season-2025-02": "Two drive team members and their coach by the field in Trinity Force shirts",
  "build-2022-06": "Three students assembling a gearbox at a table covered in tools and parts",
  "season-2025-04": "The winning alliance on the field in Waco with three blue winner banners laid out in front",
  "build-2023-09": "8732's 2023 robot on the build table with its arm raised",
  "worlds-2022-01": "The rookie team and mentors with the robot in their pit at the FIRST Championship",
  "bayou-2022-02": "The 2022 rookie team holding their awards at the Bayou Regional",
  "build-2022-07": "Four founding members around a table of robot parts in a library meeting room",
  "outreach-2022-05": "Team members demonstrating the robot on a stage in front of a seated audience",
  "outreach-2022-07": "8732's rookie-season robot in blue bumpers at a community outreach event",
};

function photo(album, name, width, height) {
  return {
    alt: alts[name] || "",
    src: `/images/media/${album}/${name}.jpg`,
    thumb: `/images/media/${album}/${name}-sm.jpg`,
    width,
    height,
  };
}

export const albums = [
  {
    slug: "tidal-tumble-2026",
    title: "Tidal Tumble",
    year: 2026,
    kind: "Offseason",
    photos: [
      photo("tidal-tumble-2026", "tidal-tumble-2026-01", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-02", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-03", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-04", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-05", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-06", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-07", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-08", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-09", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-10", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-11", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-12", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-13", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-14", 1800, 1200),
      photo("tidal-tumble-2026", "tidal-tumble-2026-15", 1800, 1200),
    ],
  },
  {
    slug: "ntx-2026",
    title: "NTX Tournament of Robots",
    year: 2026,
    kind: "Offseason",
    photos: [
      photo("ntx-2026", "ntx-2026-01", 1600, 1066),
    ],
  },
  {
    slug: "season-2025",
    title: "2025 Season",
    year: 2025,
    kind: "FIRST in Texas",
    photos: [
      photo("season-2025", "season-2025-01", 1800, 1350),
      photo("season-2025", "season-2025-02", 1800, 1350),
      photo("season-2025", "season-2025-03", 1800, 2400),
      photo("season-2025", "season-2025-04", 1800, 1350),
      photo("season-2025", "season-2025-05", 1800, 1200),
      photo("season-2025", "season-2025-06", 1800, 1350),
      photo("season-2025", "season-2025-07", 1800, 2400),
      photo("season-2025", "season-2025-08", 768, 1024),
    ],
  },
  {
    slug: "build-2023",
    title: "2023 Build Season",
    year: 2023,
    kind: "Build season",
    photos: [
      photo("build-2023", "build-2023-01", 1800, 1350),
      photo("build-2023", "build-2023-02", 1800, 1350),
      photo("build-2023", "build-2023-03", 1800, 1350),
      photo("build-2023", "build-2023-04", 1800, 1350),
      photo("build-2023", "build-2023-05", 1800, 2400),
      photo("build-2023", "build-2023-06", 1800, 2400),
      photo("build-2023", "build-2023-07", 1800, 1350),
      photo("build-2023", "build-2023-08", 1800, 2400),
      photo("build-2023", "build-2023-09", 1800, 2400),
      photo("build-2023", "build-2023-10", 1800, 1350),
      photo("build-2023", "build-2023-11", 1800, 2400),
    ],
  },
  {
    slug: "worlds-2022",
    title: "World Championship, Houston",
    year: 2022,
    kind: "Rookie season",
    photos: [
      photo("worlds-2022", "worlds-2022-01", 1170, 874),
      photo("worlds-2022", "worlds-2022-02", 1170, 765),
      photo("worlds-2022", "worlds-2022-03", 1800, 1350),
      photo("worlds-2022", "worlds-2022-04", 1800, 2400),
      photo("worlds-2022", "worlds-2022-05", 1170, 863),
      photo("worlds-2022", "worlds-2022-06", 1170, 1082),
      photo("worlds-2022", "worlds-2022-07", 1800, 2400),
      photo("worlds-2022", "worlds-2022-08", 1170, 871),
      photo("worlds-2022", "worlds-2022-09", 1170, 1467),
    ],
  },
  {
    slug: "bayou-2022",
    title: "Bayou Regional",
    year: 2022,
    kind: "Rookie season",
    photos: [
      photo("bayou-2022", "bayou-2022-01", 1440, 1080),
      photo("bayou-2022", "bayou-2022-02", 1800, 1350),
      photo("bayou-2022", "bayou-2022-03", 1440, 1080),
      photo("bayou-2022", "bayou-2022-04", 1800, 1350),
      photo("bayou-2022", "bayou-2022-05", 1800, 1350),
      photo("bayou-2022", "bayou-2022-06", 1800, 1350),
      photo("bayou-2022", "bayou-2022-07", 1800, 2400),
    ],
  },
  {
    slug: "build-2022",
    title: "2022 Build Season",
    year: 2022,
    kind: "Rookie season",
    photos: [
      photo("build-2022", "build-2022-01", 1800, 1350),
      photo("build-2022", "build-2022-02", 1170, 873),
      photo("build-2022", "build-2022-03", 1440, 1080),
      photo("build-2022", "build-2022-04", 1800, 1350),
      photo("build-2022", "build-2022-05", 1800, 1350),
      photo("build-2022", "build-2022-06", 1800, 1350),
      photo("build-2022", "build-2022-07", 1800, 1350),
      photo("build-2022", "build-2022-08", 1800, 1350),
      photo("build-2022", "build-2022-09", 1800, 2400),
      photo("build-2022", "build-2022-10", 1800, 1350),
      photo("build-2022", "build-2022-11", 1800, 1350),
      photo("build-2022", "build-2022-12", 1800, 1350),
    ],
  },
  {
    slug: "outreach-2022",
    title: "Community Outreach",
    year: 2022,
    kind: "Rookie season",
    photos: [
      photo("outreach-2022", "outreach-2022-01", 1800, 1350),
      photo("outreach-2022", "outreach-2022-02", 1170, 1439),
      photo("outreach-2022", "outreach-2022-03", 1170, 1441),
      photo("outreach-2022", "outreach-2022-04", 1800, 2032),
      photo("outreach-2022", "outreach-2022-05", 1170, 861),
      photo("outreach-2022", "outreach-2022-06", 1800, 2400),
      photo("outreach-2022", "outreach-2022-07", 1800, 2043),
    ],
  },
];

export const albumBySlug = (slug) => albums.find((album) => album.slug === slug);

// the pile at the top of the Media page: prints scattered over the clip.
// [album, photo number, left %, top %, width %, tilt deg]; later ones sit on top
const pilePicks = [
  ["tidal-tumble-2026", 1, 2, 6, 30, -6],
  ["bayou-2022", 1, 26, 2, 24, 4],
  ["worlds-2022", 1, 46, 8, 22, -3],
  ["build-2022", 1, 66, 3, 26, 5],
  ["tidal-tumble-2026", 3, 8, 40, 24, 3],
  ["season-2025", 1, 28, 34, 30, -4],
  ["outreach-2022", 1, 56, 36, 19, 6],
  ["build-2023", 1, 73, 42, 24, -5],
  ["tidal-tumble-2026", 2, 0, 66, 26, 5],
  ["season-2025", 5, 22, 68, 22, -2],
  ["tidal-tumble-2026", 4, 42, 64, 30, 3],
  ["worlds-2022", 3, 70, 70, 26, -4],
];

export const collage = pilePicks.map(([slug, number, x, y, w, r]) => ({
  ...albumBySlug(slug).photos[number - 1],
  album: slug,
  from: `${albumBySlug(slug).title}, ${albumBySlug(slug).year}`,
  x: `${x}%`,
  y: `${y}%`,
  w: `${w}%`,
  r: `${r}deg`,
}));
