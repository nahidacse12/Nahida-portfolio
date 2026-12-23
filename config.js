/* =====================================================
   MY DETAILS
   Write between the quotes, then save the file.
   Anything left empty is simply not shown on the page.
   Photo: save it as assets/images/profile.jpg
   ===================================================== */
const SITE = {
  email: "nahidaislamchoity@gmail.com",
  linkedin: "https://www.linkedin.com/in/nahida-islam-choity-163024403/",
  github: "",     // example: "https://github.com/yourname"
  facebook: "",   // optional
  cv: ""          // example: "assets/Nahida-Aktar-CV.pdf"
};

const EXPERIENCE = [
  {
    title: "Social Media Executive",
    place: "Digital marketing agency",   // you can write the agency name here
    years: "July 2025 to present",
    text: "Set up and optimize Meta campaigns, write ad copy, report results, and handle day-to-day client updates."
  }
];

const EDUCATION = [
  { title: "BSc in CSE", place: "Bangladesh University of Business and Technology", years: "" }
];

const TRAINING = [
  { title: "", place: "", years: "" }    // example: title "Digital Marketing Course", place "Institute name", years "2025"
];

/* The projects section is built from this list.
   type must be one of: Sales, Traffic, Leads, Web */
const PROJECTS = [
  {
    type: "Sales",
    title: "Sales campaign for a kids' clothing brand",
    text: "Planned and ran a 15-day Meta sales campaign, testing image ads against video ads on a small budget.",
    results: ["ROAS of 11", "100+ sales", "$50 budget"],
    stack: ["Meta Ads Manager", "Image ads", "Video ads"],
    github: "", live: ""
  },
  {
    type: "Traffic",
    title: "Store traffic for a silk scarf shop",
    text: "Tested new creatives to bring visitors to the online shop at a lower cost. Results are from 16 to 22 December 2026.",
    results: ["839 landing page views", "$0.15 per view", "7.51% link CTR"],
    stack: ["Meta Ads Manager", "Creative testing", "Reporting"],
    github: "", live: ""
  },
  {
    type: "Leads",
    title: "Lead campaign for a car finance company",
    text: "Run and optimize an ongoing lead campaign in Australia, where people ask for a quote through a form inside the ad.",
    results: [],
    stack: ["Meta Ads Manager", "Instant forms", "Ad copywriting"],
    github: "", live: ""
  },
  {
    type: "Web",
    title: "This portfolio website",
    text: "Built with an AI coding assistant from written prompts, then reviewed and tested on phone, tablet and desktop sizes.",
    results: [],
    stack: ["HTML", "CSS", "JavaScript", "AI assistant"],
    github: "", live: ""   // repository link and live website link
  }
];