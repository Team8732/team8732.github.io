export const FORM_URL = "https://forms.gle/N9xeWS7eBrRYzWuo9";
export const GIVE_URL = "https://www.paypal.com/paypalme/stemcycles";
export const MEDIA_URL =
  "https://stemcycles.smugmug.com/Team-8732-Trinity-Force/2022-2025";
export const EMAIL = "info@stemcycles.com";

export const socials = [
  { label: "Email", detail: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: "Instagram",
    detail: "@frc8732",
    href: "https://www.instagram.com/frc8732",
  },
  { label: "X", detail: "@frc8732", href: "https://x.com/frc8732" },
  {
    label: "GitHub",
    detail: "github.com/Team8732",
    href: "https://github.com/Team8732",
  },
  {
    label: "The Blue Alliance",
    detail: "thebluealliance.com/team/8732",
    href: "https://www.thebluealliance.com/team/8732",
  },
];

export const students = [
  {
    image: "/images/profiles/shreya.png",
    name: "Shreya",
    title: "Code Lead",
    note: "fueled by syntax + solder fumes. also built this website! 💖",
  },
  {
    image: "/images/profiles/trinity.png",
    name: "Trinity",
    title: "Mechanical Lead",
    note: "can fix anything with zip ties",
  },
  {
    image: "/images/profiles/callie.png",
    name: "Callie-Rae",
    title: "Electrical Lead",
    note: "our daisy-chain queen",
  },
];

export const mentors = [
  {
    image: "/images/profiles/josh.png",
    name: "Joshua Lewis",
    title: "Head Mentor",
    note: "Happy birthday!",
  },
  {
    image: "/images/profiles/josh-pack.png",
    name: "Joshua Pack",
    title: "Design Mentor",
    note: "The best packer in the world!",
  },
  {
    image: "/images/profiles/brandon.png",
    name: "Brandon Diaz",
    title: "Manufacturing Mentor",
    note: "My favorite robot is Germy Cheese",
  },
  {
    image: "/images/profiles/darius.png",
    name: "Darius Blount",
    title: "Mentor",
    note: "10312!",
  },
];

export const sponsorTiers = [
  {
    name: "Diamond",
    benefits: [
      "Demonstration of the robot at your organization’s function (within traveling distance)",
      "Company name announced with our team before matches",
      "Personalized video showing your impact on our team",
      "Isolated section for your company logo on our robot",
      "Personalized sponsor page on our website",
    ],
    range: "$10,000+",
    sponsors: [
      {
        name: "STEMCYCLES",
        logo: "/images/sponsors/stemcycles.png",
        url: "https://stemcycles.com/",
        description:
          "STEMCYCLES is the nonprofit organization that created Trinity Force as its first educative initiative to get more underrepresented students involved in STEM. Their support has allowed us to build a family that will go on to found a new wave of STEM leaders!",
      },
      {
        name: "Transocean",
        logo: "/images/sponsors/transocean.png",
        url: "https://www.deepwater.com/",
        description:
          "Transocean is one of the world’s leading offshore drilling contractors and has been a vital partner in supporting our mission. Their sponsorship helps cover essential costs ensuring students can fully participate in the program without financial barriers. Just as importantly, Transocean’s commitment to investing in STEM aligns with our mission of preparing underrepresented students for impactful futures in engineering and technology.",
      },
    ],
  },
  {
    name: "Platinum",
    benefits: [
      "Your logo (large) on our website, t-shirt, banner and robot",
      "Up to a dozen team t-shirts (pre-ordered)",
    ],
    range: "$5,000 - $9,999",
    sponsors: [
      {
        name: "Limelight",
        logo: "/images/sponsors/limelight.png",
        url: "https://limelightvision.io/",
      },
    ],
  },
  {
    name: "Gold",
    benefits: [
      "Your logo on our website, t-shirt, banner and robot",
      "Four team t-shirts (pre-ordered)",
    ],
    range: "$2,500 - $4,999",
    sponsors: [
      {
        name: "Bezos Family Foundation",
        logo: "/images/sponsors/bezos.png",
        url: "https://www.bezosfamilyfoundation.org/",
      },
    ],
  },
  {
    name: "Silver",
    benefits: [
      "Your logo (medium) on our website, t-shirt and banner",
    ],
    range: "$1,000 - $2,499",
    sponsors: [
      {
        name: "The Argosy Foundation",
        logo: "/images/sponsors/argosy.png",
        url: "https://www.argosyfnd.org/",
      },
      {
        name: "FIRST in Texas",
        logo: "/images/sponsors/firstintexas.png",
        url: "https://firstintexas.org/home",
      },
      {
        name: "Mouser Electronics",
        logo: "/images/sponsors/mouser.png",
        url: "https://www.mouser.com/",
      },
    ],
  },
  { name: "Bronze", benefits: [
    "A thank-you team picture",
    "Your name on our website",
  ], range: "$500 - $999", sponsors: [] },
  { name: "Iron", benefits: [
    "Social media post",
    "A thank-you team letter",
    "An invitation to a local event",
  ], range: "$100 - $499", sponsors: [] },
];

export const keySponsors = [
  sponsorTiers[0].sponsors[0],
  sponsorTiers[0].sponsors[1],
  sponsorTiers[1].sponsors[0],
];

// ---- everything below comes from the program pamphlet, equity plan and grant applications ----

export const timeline = [
  {
    year: "2022",
    title: "Rookie season",
    text: "Formed in the New Orleans area, meeting wherever a library had room. Won Rookie All-Star at the Bayou Regional and the Rookie Inspiration Award at the World Championship in Houston.",
  },
  {
    year: "2024",
    title: "New soil, same roots",
    text: "Moved to Dallas–Fort Worth to reach more students, joined the FIRST in Texas district, and won the Judges' Award in Plano.",
  },
  {
    year: "2025",
    title: "Winners in Waco",
    text: "Won the FIRST in Texas district event in Waco.",
  },
  {
    year: "2026",
    title: "NTX Tournament of Robots",
    text: "Champions at the NTX Tournament of Robots offseason event.",
  },
];

// the hero photos: one from each milestone. `tag` is the label on the photo,
// `focus` keeps the faces in frame when the photo is cropped wide
export const heroSlides = [
  {
    src: "/images/photos/team-2400.jpg",
    width: 2400,
    tag: "2025 District Event Winners",
    to: "/robots/2025",
    focus: "50% 30%",
    alt: "Trinity Force with the 2025 Waco district event winner banner",
  },
  {
    src: "/images/years/2026-ntx.jpg",
    width: 1600,
    tag: "2026 NTX Tournament of Robots Champions",
    to: "/robots/2026",
    focus: "50% 35%",
    alt: "Trinity Force with the NTX Tournament of Robots Champion banner and robot",
  },
  {
    src: "/images/years/2022-bayou.jpg",
    width: 1600,
    tag: "2022 Rookie All-Star, Bayou Regional",
    to: "/robots/2022",
    focus: "50% 35%",
    alt: "Trinity Force's rookie team holding their awards in 2022",
  },
];

// the three organizations behind every season, in the order 254 lists theirs
export const orgs = [
  {
    name: "STEMCYCLES",
    logo: "/images/sponsors/stemcycles.png",
    href: "https://stemcycles.com/",
    text: "Trinity Force is the first program of STEMCYCLES, a 501(c)(3) nonprofit founded in 2021 to bring industry-level STEM teaching to underrepresented and low-resource students. STEMCYCLES also runs Annalytix, FRC Team 10312, and student-led Cultivation Camps.",
  },
  {
    name: "FIRST Robotics Competition",
    // the black-wordmark version; first-logo.png (white wordmark) is for the footer
    logo: "/images/first-logo-dark.png",
    href: "https://www.firstinspires.org/programs/frc/",
    text: "FIRST is an international organization that uses competitive robotics to get students into science and technology. In FRC, high-school teams get six weeks to design, build and program a 125-pound robot for a game that changes every January, working alongside professional mentors.",
  },
  {
    name: "FIRST in Texas",
    logo: "/images/sponsors/firstintexas.png",
    href: "https://www.firstintexas.org/",
    text: "Since moving to Dallas–Fort Worth in 2024, Trinity Force has competed in the FIRST in Texas district: two district events each spring with the chance to qualify for the District Championship, then the FIRST Championship in Houston.",
  },
];

// the Resources page, grouped the way team254.com/resources is
export const resources = [
  {
    title: "Team documents",
    links: [
      {
        label: "Program Pamphlet 2024–2025",
        note: "PDF",
        href: "/docs/program-pamphlet-2024-2025.pdf",
      },
      {
        label: "Equity Plan 2022–2023",
        note: "PDF",
        href: "/docs/equity-plan-2022-2023.pdf",
      },
    ],
  },
  {
    title: "Code",
    links: [
      {
        label: "Team 8732 on GitHub",
        note: "Robot code",
        href: "https://github.com/Team8732",
      },
      {
        label: "WPILib documentation",
        href: "https://docs.wpilib.org/",
      },
    ],
  },
  {
    title: "FRC resources",
    links: [
      { label: "FIRST", href: "https://www.firstinspires.org/" },
      {
        label: "FIRST Robotics Competition",
        href: "https://www.firstinspires.org/programs/frc/",
      },
      {
        label: "8732 on The Blue Alliance",
        href: "https://www.thebluealliance.com/team/8732",
      },
      { label: "8732 on Statbotics", href: "https://www.statbotics.io/team/8732" },
      { label: "Chief Delphi", href: "https://www.chiefdelphi.com/" },
      { label: "FIRST in Texas", href: "https://www.firstintexas.org/" },
    ],
  },
];

// the Class of 2026 and where they went, in the order of the program
// pamphlet. Logos are trimmed to 200px tall in /images/colleges.
export const classOf2026 = [
  {
    school: "UT Austin",
    logo: "/images/colleges/ut-austin.png",
    study: "Electrical Engineering",
    note: "Full ride",
    role: "Team Captain",
  },
  {
    school: "Rice University",
    logo: "/images/colleges/rice.png",
    study: "Mechanical Engineering",
    note: "Full ride",
    role: "Non-technical Lead",
  },
  {
    school: "Columbia University",
    logo: "/images/colleges/columbia.png",
    study: "Computer Science",
    role: "Software Lead",
  },
  {
    school: "Texas A&M",
    logo: "/images/colleges/texas-am.png",
    study: "Neuroscience",
    role: "Driver",
  },
  {
    school: "UT Dallas",
    logo: "/images/colleges/ut-dallas.png",
    study: "Computer Science",
  },
];

// from the STEMCYCLES take-home booklet
export const alumniSchools = ["Columbia", "USC", "Rice", "Duke", "UT Austin", "Texas A&M"];

// press coverage, listed on the Media page
export const press = [
  {
    label: "St. Rose native brings Texas STEM training back home",
    note: "St. Charles Herald-Guide",
    href: "https://www.heraldguide.com/lifestyles/profiles/st-rose-native-brings-texas-stem-training-back-home/",
  },
  {
    label: "College student starts nonprofit to help youth excel in STEM",
    note: "L'Observateur",
    href: "https://lobservateur.com/2021/12/29/college-student-starts-nonprofit-to-help-youth-excel-in-stem/",
  },
];
