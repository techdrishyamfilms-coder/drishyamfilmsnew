export const contactEmail = "hello@drishyamfilms.com";

export const socialProfiles = [
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/drishyamfilms/" },
  { platform: "linkedin", label: "LinkedIn", href: "https://in.linkedin.com/company/drishyam-films" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@DrishyamfilmsIndia" },
];

export const archivePaths = [
  "/about-awards",
];

export const aboutLinks = [
  {
    label: "About Drishyam",
    path: "/about-drishyam",
  },
  {
    label: "Founder & Team",
    path: "/meet-our-team",
  },
  {
    label: "Team Detail",
    path: "/team-detail",
  },
];

export const aboutPaths = [...aboutLinks.map(({ path }) => path), "/from-founder"];
