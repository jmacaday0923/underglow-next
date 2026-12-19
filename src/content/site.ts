export const site = {
  name: "Underglow",
  url: "https://underglow.johnmacaday.com",
  title: "Underglow | Skin clinic website concept",
  description:
    "A website concept for a fictional skin clinic. Find out which layer of skin a concern sits in, and what reaches it.",
  caseStudyUrl: "https://johnmacaday.com/work/underglow/",
  builtBy: "John Macaday",
};

export const nav = [
  { label: "Find a treatment", href: "#finder" },
  { label: "Prices", href: "#prices" },
  { label: "Your first visit", href: "#first-visit" },
];

export const hero = {
  title: ["Good skin work", "starts below the surface"],
  text: "Tell us what bothers you. We'll show you which layer of skin it sits in, and what reaches it.",
  tags: [
    { layer: "epidermis", label: "Epidermis: tone and glow" },
    { layer: "dermis", label: "Dermis: scars and firmness" },
    { layer: "fat", label: "Fat: volume and shape" },
    { layer: "muscle", label: "Muscle: lines when you move" },
  ],
} as const;

export const finder = {
  title: "Find the layer first, then the treatment",
  intro:
    "Pick a concern to see where it sits, what reaches it and what the visit involves.",
  question: "What would you like to change?",
  note: "Illustration is not to scale. A clinician confirms what suits your skin.",
};

export const prices = {
  title: "Prices, from the surface down",
  intro:
    "Every price includes your follow-up visit. You'll have it in writing before we start.",
};

export const firstVisit = {
  title: "Your first visit takes 45 minutes",
  intro:
    "We don't treat on the first day. You get time to look, ask and think it over.",
  steps: [
    {
      minutes: 10,
      title: "Talk",
      text: "Your history, your medications and what you've already tried.",
    },
    {
      minutes: 15,
      title: "Look",
      text: "We photograph your skin in normal and UV light, then go through it with you.",
    },
    {
      minutes: 20,
      title: "Plan",
      text: "You leave with a written plan, the prices and what happens if you do nothing.",
    },
  ],
};

export const honesty = {
  title: "Sometimes the right answer is no",
  points: [
    "If a cheaper option does the same job, we'll tell you.",
    "If a mole or rash needs a diagnosis, we'll refer you to a dermatologist.",
    "If a treatment won't make a difference you can see, we won't sell it to you.",
  ],
};

export const booking = {
  title: "Book 45 minutes with a clinician",
  text: "It costs $75, and we take that off your first treatment. Move or cancel for free up to 24 hours before.",
  month: "January 2027",
  days: [
    { id: "tue-12", short: "Tue 12", long: "Tuesday" },
    { id: "wed-13", short: "Wed 13", long: "Wednesday" },
    { id: "thu-14", short: "Thu 14", long: "Thursday" },
    { id: "fri-15", short: "Fri 15", long: "Friday" },
    { id: "sat-16", short: "Sat 16", long: "Saturday" },
  ],
  times: ["9:00 AM", "10:15 AM", "11:30 AM", "1:45 PM", "3:00 PM", "4:15 PM"],
  confirmation:
    "Bring a list of any medications you take. We'll do the rest together.",
  demoNote: "This is a demo. Nothing is sent or booked.",
};

export const footer = {
  disclaimer:
    "Underglow is a fictional clinic, created as a website design concept. Treatments, prices and times are illustrative.",
};
