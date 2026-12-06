// Page sequence, project metadata and epilogue text.
import type { EpilogueContent, NarrativePage, ProjectMeta } from '../types/narrative';

export const meta: ProjectMeta = {
  title: "To Whom It May Concern",
  caseNumber: "BG-3147",
  convictionDate: "October 14, 2014",
  archive: "Briar Glen Historical Archive",
  accession: "0614"
};

export const pages: NarrativePage[] = [
  {
    id: "prologue",
    label: "Prologue",
    title: "",
    goal: "curiosity; a sincere, vulnerable introduction",
    mood: "warm"
  },
  {
    id: "p1",
    label: "Page 1",
    title: "Before Everything",
    goal: "warmth, nostalgia, curiosity, connection",
    mood: "warm"
  },
  {
    id: "p2",
    label: "Page 2",
    title: "Someone Left the Light On",
    goal: "affection, vulnerability, intimacy, belonging",
    mood: "warm"
  },
  {
    id: "p3",
    label: "Page 3",
    title: "A Place of Our Own",
    goal: "happiness, pride, fulfilment, hope (happiest page)",
    mood: "warm"
  },
  {
    id: "p4",
    label: "Page 4",
    title: "Keeping the Lights On",
    goal: "concern, unease, suspicion, psychological discomfort",
    mood: "uneasy"
  },
  {
    id: "p5",
    label: "Page 5",
    title: "What Happened",
    goal: "dread, shock, disbelief, moral conflict; his account before the record",
    mood: "cold"
  },
  {
    id: "record",
    label: "Page 6",
    title: "The Record",
    goal: "the full account in institutional language; his lie in his own words",
    mood: "cold"
  },
  {
    id: "p6",
    label: "Page 7",
    title: "Afterword",
    goal: "discomfort, grief, reflection, reinterpretation",
    mood: "grief"
  },
  {
    id: "epilogue",
    label: "Epilogue",
    title: "The Story You Tell",
    goal: "reflection on narrative framing",
    mood: "reflect"
  }
];

export const epilogue: EpilogueContent = {
  question: "If you were telling Elias’s story to someone who had never met him, which three artifacts would you choose?",
  pickCount: 3,
  confirm: "Tell this story",
  choices: [
    "childPhoto",
    "lightsDiary",
    "openingPhoto",
    "communityLetter",
    "irregularities",
    "eliasAccount",
    "caseRecord",
    "maraLetter"
  ],
  told: [
    "You have told a story about Elias.",
    "Everything you chose is true.",
    "So is everything you didn’t choose."
  ],
  twoWays: "Two ways to tell the same story",
  accounts: [
    {
      label: "Account A",
      text: "Elias Vale grew up protecting his younger sister and dreaming of creating a safe place for others. He founded Lantern House, which provided meals, tutoring, and support to local families. When the organization faced closure, he falsified its records. During a confrontation with his childhood friend, Mara Quinn, he killed her. He was subsequently convicted of murder."
    },
    {
      label: "Account B",
      text: "Elias Vale was convicted of murdering Mara Quinn, a journalist who discovered that he had falsified Lantern House’s financial records. Quinn had urged him to disclose the wrongdoing. Before his conviction, Vale had founded the community organization, drawing on his childhood experiences and a promise he shared with Quinn."
    }
  ],
  reflect: {
    question: "Did one account make you feel differently about Elias?",
    options: [
      "The first account made me more sympathetic.",
      "The second account made me more sympathetic.",
      "Both made me feel the same.",
      "I’m not sure."
    ],
    after: [
      "The events did not change.",
      "Only the way they were told."
    ]
  },
  lastLine: "I wonder if you still do.",
  links: [
    "Revisit the scrapbook",
    "Return to the beginning"
  ]
};
