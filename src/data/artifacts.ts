// Every artifact in the scrapbook: finalized narrative text and metadata.
// Text conventions: a blank line starts a new paragraph, a single newline is a line break,
// ~~words~~ are crossed out by the writer, **words** are pressed harder.
import type { Artifact } from '../types/narrative';

export const artifacts = {
  accession: {
    id: "accession",
    title: "Archive accession card",
    voice: "archive",
    text: "BRIAR GLEN HISTORICAL ARCHIVE\nAccession 0614 · Personal effects of Elias Vale\n\nReceived: one archive box.\nContents: a cloth-bound scrapbook; loose letters; photographs; copies of police and court records.\nDonor: June Vale (sister).\nCondition: Original scrapbook with accompanying loose documents."
  },
  boxPhoto: {
    id: "boxPhoto",
    title: "The archive box",
    voice: "archive",
    asset: "archive-box-desk",
    alt: "A cardboard box labelled Briar Glen Historical Archive on a desk, with loose photographs beside it",
    caption: "Box 0614, as received"
  },
  juneNote: {
    id: "juneNote",
    title: "June’s note",
    voice: "june",
    text: "Elias asked me to keep this.\n\nI thought someone might want to read it one day.\n\n— June"
  },
  eliasLetter: {
    id: "eliasLetter",
    title: "Elias’s letter",
    voice: "elias",
    text: "To whom it may concern,\n\nI don’t know what you’ve heard about me.\n\nI suppose people tend to remember the worst thing a person has done. Everything that came before it becomes a little less important.\n\nBut I was someone before all of that.\n\nA son. A brother. A friend.\n\nI wanted to leave something behind that might help you understand who that person was.\n\nI hope you’ll read it from the beginning.\n\n— Elias Vale"
  },
  familyPhoto: {
    id: "familyPhoto",
    title: "Family photograph",
    voice: "elias",
    asset: "family-porch-birthday",
    alt: "Elias, about nine, with his younger sister June, their father and their mother on the front porch, all laughing; June holds a toy rabbit",
    caption: "Dad’s birthday, on the porch",
    back: "June dropped the cake before we got to eat it. I think we laughed for ten minutes."
  },
  bigBrother: {
    id: "bigBrother",
    title: "Annotation",
    voice: "elias",
    text: "I liked being her big brother. It was the first thing I remember being good at."
  },
  eliasChild: {
    id: "eliasChild",
    title: "Elias, age 9",
    voice: "elias",
    asset: "elias-age-9",
    alt: "School portrait of Elias as a boy with curly hair and freckles",
    caption: "me, age 9",
    back: "I wanted to be an architect when I was little. I used to draw houses on the backs of Mum’s grocery lists.\n\nNever quite learned how to draw the stairs.",
    doodle: "house"
  },
  juneChild: {
    id: "juneChild",
    title: "June, age 6",
    voice: "elias",
    asset: "june-age-6",
    alt: "Portrait of June as a small girl with a fringe, grinning",
    caption: "June, age 6",
    back: "She used to make me check under her bed every night.\n\nEventually, I started telling her the monsters were afraid of big brothers.\n\nShe believed me.",
    doodle: "monster"
  },
  alderNote: {
    id: "alderNote",
    title: "Caption",
    voice: "elias",
    text: "Alder Street. Mom’s tomatoes, Dad’s terrible radio, Mr. Biscuits on every chair."
  },
  juneCard: {
    id: "juneCard",
    title: "June’s card",
    voice: "june-child",
    alt: "A handmade card of folded pink construction paper: a crayon drawing of Elias and June holding hands under a yellow sun, with stars, and the words BEST BIG BROTHER",
    caption: "BEST BIG BROTHER",
    back: "Dear Eli,\n\nThank you for checking for monsters and letting me sleep in your room when I’m scared.\n\nWhen I grow up I want to be brave like you.\n\nLove,\nJune"
  },
  aprilDiary: {
    id: "aprilDiary",
    title: "Diary: Mara moves in",
    voice: "elias-child",
    date: "April 9",
    text: "The family next door moved in last week.\n\nTheir daughter is called Mara. She’s my age and asks about a million questions.\n\nToday she asked why I never talk.\n\nI told her I didn’t have anything interesting to say.\n\nShe said she’d decide that for herself.\n\nI think we’re friends now."
  },
  siblingsPhoto: {
    id: "siblingsPhoto",
    title: "Elias and June",
    voice: "elias",
    asset: "elias-and-june-siblings",
    alt: "Elias and June as children hugging under a tree",
    caption: "June & me, Alder Street",
    back: "Our porch light hasn’t worked since the summer. Nobody’s fixed it."
  },
  novDiary: {
    id: "novDiary",
    title: "Diary: “I told her yes”",
    voice: "elias-child",
    date: "November 16",
    text: "Dad hasn’t been home in three days.\n\nMum keeps saying he’ll be back soon, but she doesn’t sound like she believes it.\n\nJune asked me if everything was going to be okay.\n\nI told her yes.\n\nI don’t know why I said that.\n~~I lied~~\n\nI think sometimes people need you to believe something, even when you don’t believe it yourself."
  },
  lightsDiary: {
    id: "lightsDiary",
    title: "Childhood diary",
    voice: "elias-child",
    date: "January 12",
    text: "I don’t like going home when all the lights are off.\n\nMara’s mum always leaves theirs on. Sometimes I sit on their steps until someone notices me.\n\nToday Mara said I didn’t have to wait outside anymore."
  },
  childPhoto: {
    id: "childPhoto",
    title: "Childhood photograph",
    voice: "elias",
    asset: "elias-and-mara-children",
    alt: "Elias and Mara as children, laughing together outdoors",
    caption: "Mara & me",
    back: "She used to knock on our window instead of ringing the doorbell.\n\nThree knocks meant she wanted me to come outside.\n\nTwo meant she’d brought something to eat.\n\nI never told her how much I looked forward to hearing them."
  },
  maraScrap: {
    id: "maraScrap",
    title: "Note from Mara",
    voice: "mara-child",
    text: "ELIAS!!!\n\nCome outside.\n\nJune says you’re being boring again.\n\nI brought biscuits.\n\n— Mara"
  },
  maraInterview: {
    id: "maraInterview",
    title: "Annotation",
    voice: "elias",
    text: "She used to interview everyone on our street.\n\nShe even interviewed June about her missing front tooth.\n\nSaid she’d have her own newspaper one day."
  },
  alderNews: {
    id: "alderNews",
    title: "Alder Street News",
    voice: "mara-child",
    alt: "A handmade newspaper drawn by Mara as a child, with a crayon drawing of a grinning girl missing a front tooth",
    caption: "ALDER STREET NEWS",
    text: "LOCAL GIRL LOSES TOOTH",
    byline: "by Mara"
  },
  smileNote: {
    id: "smileNote",
    title: "Memory",
    voice: "elias-child",
    text: "June says I smile differently when Mara’s around.\n\nI told her to mind her own business."
  },
  drawing: {
    id: "drawing",
    title: "The house we drew",
    voice: "elias-child",
    alt: "A child’s crayon drawing on cream paper: a crooked house with bright yellow windows and a yellow door, a moon and stars, two stick figures labelled Elias and Mara",
    caption: "Elias + Mara",
    text: "When we’re older, we’ll make a house where nobody has to wait outside."
  },
  kitchenNote: {
    id: "kitchenNote",
    title: "Caption",
    voice: "elias",
    text: "We drew it at her kitchen table. Her mum put it on the fridge."
  },
  openingPhoto: {
    id: "openingPhoto",
    title: "Lantern House opening photograph",
    voice: "elias",
    asset: "lantern-house-exterior",
    alt: "Lantern House, a white clapboard building with a lantern over the sign and lamps lit either side of the door",
    caption: "Opening day. We left every light on.",
    back: "Somewhere people don’t have to wait outside.\n\nWe actually did it.\n\nPromise me we’ll always remember why.\n\n— M.",
    backVoice: "mara"
  },
  drawingCopy: {
    id: "drawingCopy",
    title: "The drawing, again",
    voice: "elias",
    caption: "Mara kept the drawing all these years. Same windows."
  },
  openingClipping: {
    id: "openingClipping",
    title: "Clipping: Lantern House opens",
    voice: "press",
    date: "THE BRIAR GLEN HERALD",
    caption: "LANTERN HOUSE GRAND OPENING",
    text: "A former schoolhouse on Mill Road reopened Saturday as Lantern House, a drop-in center offering after-school tutoring, hot meals, and support for local families.\n\nFounder Elias Vale said the idea began with a drawing he made with a childhood friend.\n\n‘We wanted somewhere people didn’t have to wait outside,’ he said.\n\nThe center has already welcomed dozens of local families during its opening week.",
    byline: "By Mara Quinn, Staff Reporter"
  },
  frontPage: {
    id: "frontPage",
    title: "Annotation",
    voice: "elias",
    text: "Her first front-page story.\n\nShe called me before the paper was even printed.\n\nI think she was more excited than I was."
  },
  fiveCopies: {
    id: "fiveCopies",
    title: "Annotation",
    voice: "elias",
    text: "I bought five copies."
  },
  groupPhoto: {
    id: "groupPhoto",
    title: "Homework club photograph",
    voice: "elias",
    asset: "homework-club",
    alt: "Elias helping a group of children with an art project around a table",
    caption: "homework club, week two"
  },
  celebratePhoto: {
    id: "celebratePhoto",
    title: "Elias and Mara at the first fundraiser",
    voice: "elias",
    asset: "first-fundraiser",
    alt: "Adult Elias in a suit and Mara laughing together under string lights",
    caption: "the first fundraiser",
    back: "You did it, E.\n\nI told you people would listen to you one day.\n\nProud of you.\n\n— M.",
    backVoice: "mara"
  },
  everyRoom: {
    id: "everyRoom",
    title: "Annotation",
    voice: "elias",
    text: "I still looked for her in every room."
  },
  communityLetter: {
    id: "communityLetter",
    title: "Thank-you letter from a parent",
    voice: "community",
    text: "Dear Mr. Vale,\n\nMy son asks every afternoon if we’re going to the house with the lights on.\n\nBefore Lantern House opened, he used to sit alone after school until I finished work.\n\nNow he comes home with drawings, finished homework, and stories about his new friends.\n\nLast week, he asked if we could leave our porch light on too, in case somebody needed somewhere to go.\n\nI don’t think you realize how much this place means to us.\n\nThank you for giving him somewhere to belong.\n\n— A grateful parent"
  },
  dependDiary: {
    id: "dependDiary",
    title: "Diary: “People depend on me”",
    voice: "elias",
    text: "For the first time, I feel like I’m doing something that matters.\nPeople know my name.\nThey ask for my help.\nThey depend on me.\nI never thought I’d become someone people could depend on.\nI don’t know who I’d be without this place."
  },
  fundingNotice: {
    id: "fundingNotice",
    title: "Funding notice",
    voice: "record",
    asset: "funding-notice",
    alt: "A typed Lantern House funding notice: grant status at risk",
    text: "LANTERN HOUSE · FUNDING NOTICE\nGrant status: AT RISK\nReason: financial irregularities\nAction required: immediate review"
  },
  irregularities: {
    id: "irregularities",
    title: "Financial report",
    voice: "record",
    asset: "program-report-revised",
    alt: "A program report marked REVISED in red",
    text: "Spring program report: what was sent to the grant fund, and what Lantern House’s own bank records show.",
    rows: [
      [
        "Children attending each week",
        "148",
        "61"
      ],
      [
        "Money left at year end",
        "$11,600 surplus",
        "$4,800 short"
      ],
      [
        "Families given meals",
        "310",
        "122"
      ]
    ],
    signed: "Signed and submitted by Elias Vale, Director, March 1.",
    columns: [
      "",
      "Reported to the grant fund",
      "Actual (bank records)"
    ]
  },
  powerBill: {
    id: "powerBill",
    title: "Electric bill",
    voice: "record",
    text: "BRIAR GLEN POWER & LIGHT\nLantern House, Mill Road\nPAST DUE: $412.60\nService may be disconnected after March 31."
  },
  march3: {
    id: "march3",
    title: "Diary: March 3",
    voice: "elias-frantic",
    date: "March 3",
    level: 1,
    text: "They want numbers. Attendance. Outcomes.\nProof that the people here are worth helping.\nIf the grant disappears, the doors close.\nI know the report wasn’t accurate.\nBut I know what happens here every day.\nDoesn’t that count for anything?\nI can correct it next month.\nNobody needs to lose anything over this."
  },
  maraDeskNote: {
    id: "maraDeskNote",
    title: "Mara’s note",
    voice: "mara",
    date: "March 14",
    text: "Eli — the spring report doesn’t match the bank statements.\n\nCan we talk before the board meeting?\n\nI’m worried.\n\nCoffee Thursday?\n\n— M."
  },
  march17: {
    id: "march17",
    title: "Diary: March 17",
    voice: "elias-frantic",
    date: "March 17",
    level: 2,
    text: "Mara keeps asking about the report.\nI explained it.\nThen I explained it **again**.\nShe keeps saying she understands, but if she understood, she wouldn’t keep asking me to tell the board.\nShe knows what this place means.\nShe knows **better than anyone**."
  },
  march24: {
    id: "march24",
    title: "Diary: March 24",
    voice: "elias-frantic",
    date: "March 24",
    level: 2,
    text: "She keeps saying she has a responsibility to tell the truth.\nA responsibility **to whom**?\nThe newspaper? Her editor? People who have never set foot in this place?\nI used to love that she asked so many questions.\nNow I wish she’d stop.\nSometimes I wonder if she’s talking to me as my friend or as a reporter."
  },
  careerNote: {
    id: "careerNote",
    title: "Note",
    voice: "elias-frantic",
    level: 1,
    text: "I wonder if this is the story that finally gets her out of Briar Glen."
  },
  unsentLetter: {
    id: "unsentLetter",
    title: "Unsent letter to Mara",
    voice: "elias-frantic",
    level: 2,
    text: "Mara,\nYou were there before any of this existed.\nYou know why I did it.\nI thought you, of all people, would understand.\n~~I need you to stop making this harder than it already is.~~\nI just need a little more time.",
    caption: "UNSENT"
  },
  april17: {
    id: "april17",
    title: "Note: April 17",
    voice: "elias-frantic",
    date: "April 17",
    level: 3,
    text: "She said she’d tell them herself.\nAfter everything.\nAfter all these years.\nI haven’t slept.\nI keep trying to think of what to say to her.\nI don’t understand how she can look at me and decide I’m the problem.",
    loud: "SHE KNOWS WHAT I’LL LOSE.",
    last: "She used to understand."
  },
  eliasAccount: {
    id: "eliasAccount",
    title: "Elias’s account of April 18",
    voice: "elias",
    date: "April 18, 2014",
    text: "I have thought about that evening more times than I can count.\n\nMara wanted me to tell the board.\n\nI wanted her to understand what would happen if I did.\n\nWe argued.\n\nThings were said that neither of us could take back.\n\nI wish I could tell you exactly when everything changed.\n\nBut I remember being frightened.\n\nFrightened of losing the house.\n\nFrightened of losing everything I had worked for.\n\nI wish she had understood.\n\nI wish that evening had ended differently."
  },
  theWord: {
    id: "theWord",
    title: "Annotation",
    voice: "elias",
    text: "I know what the word means.\n\nI just don’t know how to fit my entire life inside it."
  },
  caseRecord: {
    id: "caseRecord",
    title: "Police case record",
    voice: "record",
    asset: "police-case-file",
    archival: "loose document · accession 0614",
    alt: "Briar Glen Police Department case file BG-3147 stamped CONVICTED",
    fields: [
      [
        "Case",
        "BG-3147"
      ],
      [
        "Subject",
        "Elias Vale"
      ],
      [
        "Victim",
        "Mara Quinn"
      ],
      [
        "Charge",
        "Murder"
      ],
      [
        "Status",
        "Convicted"
      ],
      [
        "Date",
        "October 14, 2014"
      ]
    ],
    text: "Mara Quinn discovered financial irregularities in reports submitted by Lantern House and urged Elias Vale to disclose them.\n\nOn April 18, 2014, during a confrontation at Lantern House, Vale deliberately struck Quinn, causing her death.\n\nVale initially provided a false account of the incident. The evidence contradicted his account.\n\nA jury subsequently found Elias Vale guilty of murder.",
    heading: "BRIAR GLEN POLICE DEPARTMENT"
  },
  tapePhoto: {
    id: "tapePhoto",
    title: "Lantern House, April 19",
    voice: "press",
    asset: "lantern-house-exterior",
    alt: "Black-and-white newspaper photograph of Lantern House with police tape across the steps",
    caption: "Police tape outside Lantern House on Mill Road, April 19."
  },
  convictionClipping: {
    id: "convictionClipping",
    title: "Clipping: conviction",
    voice: "press",
    date: "THE BRIAR GLEN HERALD · OCTOBER 15, 2014",
    caption: "Lantern House Founder Convicted in Death of Herald Reporter",
    text: "A jury on Tuesday found Elias Vale guilty of the murder of Mara Quinn, a reporter for this newspaper and a lifelong friend of the defendant."
  },
  timeline: {
    id: "timeline",
    title: "Police timeline",
    voice: "record",
    text: "TIMELINE · APRIL 18, 2014",
    rows: [
      [
        "7:58 pm",
        "Quinn enters Lantern House (door log)."
      ],
      [
        "8:31 pm",
        "Last message sent from Quinn’s phone."
      ],
      [
        "8:40 pm",
        "Building lights switched off at the main panel."
      ],
      [
        "10:52 pm",
        "Vale calls 911 and reports that Quinn fell on the basement stairs."
      ],
      [
        "11:09 pm",
        "Officers arrive. Quinn is pronounced dead at the scene."
      ]
    ]
  },
  scenePhoto: {
    id: "scenePhoto",
    title: "Scene photograph",
    voice: "record",
    alt: "A police photograph of the basement stairwell at Lantern House, heavily blurred by the archive. Numbered evidence markers are visible; nothing else can be made out.",
    caption: "EXHIBIT 9 · Basement stairwell, Lantern House",
    warning: "Scene photograph. The archive has obscured this image."
  },
  postMortem: {
    id: "postMortem",
    title: "Post-mortem findings",
    voice: "record",
    text: "POST-MORTEM FINDINGS (SUMMARY) · MARA QUINN, 29\n\nCause of death: blunt force injuries to the head.\n\nThe injuries are consistent with at least two blows from a heavy object. They are not consistent with a fall down stairs.\n\nA brass lantern from the reception desk was recovered from a storage room. It had been wiped. Traces of Quinn’s blood remained in its base.\n\nNo injuries were found on Elias Vale."
  },
  interview: {
    id: "interview",
    title: "Police interview with Elias Vale",
    voice: "record",
    archival: "loose document · accession 0614",
    text: "BRIAR GLEN POLICE DEPARTMENT · INTERVIEW TRANSCRIPT (EXCERPT)\nApril 19, 2014, 1:15 am · Subject: Elias Vale",
    lines: [
      [
        "Q",
        "Tell me what happened tonight."
      ],
      [
        "EV",
        "She came by to talk about the board meeting. She went down to the basement to get some files. I heard her fall."
      ],
      [
        "Q",
        "What time was that?"
      ],
      [
        "EV",
        "Around nine. Maybe a little after."
      ],
      [
        "Q",
        "You called us at 10:52."
      ],
      [
        "EV",
        "I was in shock. I sat with her. I tried to help her."
      ],
      [
        "Q",
        "The lights were switched off at the panel at 8:40. Why?"
      ],
      [
        "EV",
        "I don’t remember doing that."
      ],
      [
        "Q",
        "We found the brass lantern from your front desk in the storage room. Someone had cleaned it."
      ],
      [
        "EV",
        "I clean things. It’s my building."
      ],
      [
        "Q",
        "Did you and Ms. Quinn argue?"
      ],
      [
        "EV",
        "We talked. She didn’t understand what she was asking me to do."
      ],
      [
        "Q",
        "What was she asking you to do?"
      ],
      [
        "EV",
        "[No response.]"
      ],
      [
        "Q",
        "Mr. Vale?"
      ],
      [
        "EV",
        "She was going to take it away from all of them. I’d like to stop now."
      ]
    ]
  },
  maraLetter: {
    id: "maraLetter",
    title: "Mara’s letter",
    voice: "mara",
    text: "Elias,\n\nI know you’re frightened.\n\nBut the families who come here trust us.\n\nThey deserve to know what is happening, and they deserve a place that doesn’t depend on us lying for it.\n\nWe can tell them together.\n\nI’ll sit beside you when you do.\n\nRemember what we used to say about this place?\n\nIt was never supposed to be about us.\n\n— Mara"
  },
  maraNotebook: {
    id: "maraNotebook",
    title: "Mara’s notebook",
    voice: "mara",
    date: "Week of April 14, 2014",
    text: "Call Nana. Her 80th is on the 27th. Lemon cake!\nFinish river clean-up piece for Saturday.\nTribune fellowship application due May 1.\nSee the flat on Hollis Street again. The one with the window seat.\nAsk the board about emergency funding and a repayment plan for Lantern House.\nFriday: meet Eli. Show him what I found.\nTell him we can still fix this.",
    note: "Tell him how I feel.\n\nProperly this time."
  },
  maraPhoto: {
    id: "maraPhoto",
    title: "Mara at the Herald",
    voice: "archive",
    asset: "mara-at-the-herald",
    alt: "Mara at her desk in the newsroom, looking up from her work",
    caption: "Loose photograph: M. Quinn, Briar Glen Herald"
  },
  closingLetter: {
    id: "closingLetter",
    title: "Elias’s closing letter",
    voice: "elias",
    text: "To whom it may concern,\n\nI hope you remember the boy in these photographs.\n\nI hope you remember the card June made for her big brother, and the house we drew at Mara’s kitchen table.\n\nI hope you remember the families who came through those doors.\n\nI know none of this changes what happened.\n\nBut if you had known me before that evening, I wonder whether you would think of me differently.\n\nI wonder if you still do.\n\n— Elias Vale"
  },
  juneFinal: {
    id: "juneFinal",
    title: "June’s letter to Elias",
    voice: "june",
    text: "Elias,\n\nWhy did you do it?\n\nShe loved you. She supported you. She looked after us when Mum couldn’t anymore.\n\nWhy do you keep lying to everyone?\n\nYou used to be so caring. Now you’re like the monsters under my bed. Cowardly.\n\nTell the truth. Have you not learned anything from your mistakes?\n\n— June",
    back: "Telling the truth won’t bring her back, June.\n\nIt would only take away the brother you remember.\n\nThat’s who this book is for.",
    backVoice: "elias"
  }
} satisfies Record<string, Artifact>;

export type ArtifactId = keyof typeof artifacts;
