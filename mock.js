// Mock data for the One Piece themed portfolio of Aditya Biswas
// All backend-bound data lives here so backend wiring stays trivial later.

export const PROFILE_IMAGE_URL =
  "https://customer-assets.emergentagent.com/job_9ceaef5b-c145-4e3f-ae93-7830183a7061/artifacts/ytsrhpwh_WhatsApp%20Image%202026-04-21%20at%2012.54.55%20PM.jpeg";

export const personal = {
  name: "Aditya Biswas",
  codename: "The Data Voyager",
  tagline: "Data Science \u2022 Learning \u2022 Building",
  bio: "A second-year Data Science student charting a course through an endless ocean of data. I turn raw signals into meaningful insights, and I'm constantly evolving as I sail deeper into the world of data, technology, and problem-solving.",
  status: "Currently navigating the Grand Line of Machine Learning",
  location: "Somewhere on the East Blue \u2022 India",
  bountyAmount: "1,500,000,000",
  epithet: "\u201CThe Silent Analyst\u201D",
};

export const skills = [
  { name: "Python", level: 88, note: "Primary weapon of choice", hakiTier: "Observation Haki" },
  { name: "SQL", level: 80, note: "Querying hidden treasures", hakiTier: "Armament Haki" },
  { name: "Machine Learning", level: 72, note: "Training sea beasts of models", hakiTier: "Conqueror's Haki (in training)" },
  { name: "Excel", level: 90, note: "The old trusted compass", hakiTier: "Navigation" },
];

export const projects = [
  {
    id: "p1",
    code: "CH. I",
    title: "Student Performance Analysis",
    description:
      "Navigated through an ocean of student records to uncover hidden currents that shape academic performance. Exposed the silent patterns behind the numbers.",
    tools: ["Python", "Pandas", "Matplotlib"],
    bounty: "320,000,000",
    status: "Completed",
  },
  {
    id: "p2",
    code: "CH. II",
    title: "Sales Data Dashboard",
    description:
      "Forged a living dashboard to visualize sales trends, revealing the true winds driving revenue. Turned scattered logs into a clear map.",
    tools: ["Excel", "Python"],
    bounty: "210,000,000",
    status: "Completed",
  },
  {
    id: "p3",
    code: "CH. III",
    title: "Next Voyage \u2014 Undisclosed",
    description:
      "A new expedition is being charted. The details remain sealed within the captain's log until the storm breaks.",
    tools: ["TBD"],
    bounty: "???",
    status: "In Progress",
  },
];

export const education = [
  {
    title: "Data Science \u2014 2nd Year",
    place: "Undergraduate Studies",
    period: "Ongoing",
    note: "Building the foundations of a lifelong data voyage.",
  },
];

export const journey = [
  { chapter: "I", title: "The Awakening", text: "Discovered the ocean of data and set sail." },
  { chapter: "II", title: "The Crew", text: "Gathered tools \u2014 Python, SQL, Excel, ML \u2014 as companions." },
  { chapter: "III", title: "The Grand Line", text: "Currently pushing into deeper waters of machine learning." },
  { chapter: "IV", title: "The Horizon", text: "Building real projects that turn data into meaning." },
];

export const contact = {
  github: "https://github.com/Dozzy-sudo",
  instagram: "https://www.instagram.com/ay3.adi",
  email: "adityabiswas@voyage.sea",
};
