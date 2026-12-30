// All the words on the site live in this file. Edit here; no other file needs to change.
// Anything still in [square brackets] is a placeholder and stays visible until you replace it.
//
// Photos: `image` is a file name WITHOUT its extension. Put the file in public/images/
// (eye-diagram.jpg, eye-diagram.png, eye-bench-video.mp4 ...) and it appears. See IMAGES.md.
// Add `whole: true` to a wide photo to show all of it in the project panel (or beside the About text) instead of cropping.
// Links: replace a [placeholder] `url` with a real address and it becomes clickable.

export type Photo = { image: string; placeholder: string; caption: string; title?: string; whole?: boolean };
export type Link = { label: string; url: string };
export type Project = {
  id: string; name: string; oneLiner?: string; status: string; role?: string;
  text: string[]; numbers: string[]; photos: Photo[]; links: Link[];
};
export type Section = {
  id: string; tab: string; title: string; text: string[]; quote?: string[]; photos?: Photo[];
};

export const identity = {
  name: "Stavros Karampasis",
  headline: "I build things that have to survive contact with the real world: a prosthetic eye designed to turn with the healthy one, a research nonprofit running in 5 countries, and a race car I tuned with a stopwatch instead of a spreadsheet.",
  portrait: { image: "portrait", placeholder: "[portrait]", caption: "Stavros Karampasis" } as Photo,
};

export const contact = [
  { kind: "email", label: "Email", text: "stavros@karabassis.com", url: "mailto:stavros@karabassis.com", note: "" },
  { kind: "linkedin", label: "LinkedIn", text: "[link]", url: "[link]", note: "(built an audience to around 1,400)" },
  { kind: "github", label: "GitHub", text: "Kart-Radiator-Curtain-Prototype---Karting-Internship", url: "https://github.com/stavroskarabassis/Kart-Radiator-Curtain-Prototype---Karting-Internship", note: "" },
  { kind: "x", label: "X", text: "[add]", url: "[add]", note: "" },
];

export const keyNumbers = [
  { value: "250 ms", tag: "target", text: "Design target: how fast the prosthetic eye catches up to the real one once the gaze settles.", project: "prosthetic-eye" },
  { value: "31", text: "Papers Inkroads published in its first month, from drafts people were sitting on.", project: "inkroads" },
  { value: "🥉", text: "World bronze at CupExS, gear ratio chosen on the strip instead of on paper.", project: "cupexs" },
];

export const flagship: Project[] = [
  {
    id: "prosthetic-eye",
    name: "Prosthetic eye system",
    oneLiner: "Designing glasses that make a prosthetic eye move with the real one, without surgery.",
    status: "In design (CAD)",
    role: "Sole designer. Mine end to end: the optics, the four coils, the control loop, and the choice not to chase the fast flicks.",
    text: [
      "A prosthetic eye is a fixed object. The muscles that would move it are usually gone, so it stares roughly straight while the healthy eye tracks, and that mismatch is the thing people register when they look at you. The existing answers are surgical, pegs or implants coupled to the socket, which carry infection risk and still move poorly. I kept landing on a different framing: the eye does not need to see, and it does not need to be driven from inside. It only needs to point the same way as the other one, and that is solvable from outside the socket without opening anything. That reframing is the project.",
      "I designed the whole system, and so far it exists in CAD. A monochrome infrared camera at the left edge of the glasses finds the pupil of the healthy eye and estimates its gaze angle. An ESP32-S3 mirrors that angle to the other side. Four coils set into the rim around the prosthetic, working with four permanent magnets at its corners, create a magnetic field whose direction I can steer, and a magnet sealed into the back of the prosthetic follows that field like a compass needle. The eye itself stays a plain copy of the existing one with a single magnet added: no battery, no wires, no electronics in the socket.",
      "The decision I spent longest on was what the system should refuse to do. The eye makes fast flicks several times a second, and chasing them means visibly missing them, which looks worse than stillness. The target here is social, not optical, so it is designed to ignore those flicks, wait for the gaze to hold, and bring the prosthetic to the same angle in about 250 ms. I am also designing it to be worn, not demonstrated: custom boards in the arms, arm-shaped batteries, magnetic charging, a target of around 68 grams, almost no coil draw looking straight ahead and under 125 mW at the extreme angles, with room for a prescription lens over the good eye.",
      "There is no working prototype yet. The next step is a bench test against a phantom eye, to see whether it reaches the right angle inside that 250 ms window. The limits after that are not software. A magnet worn in a live socket needs an ocularist to make the prosthetic and an ophthalmologist to agree it is safe, and the permanent magnet it relies on rules out an MRI for the wearer. I keep both in the description, because the version that hides them is a worse project, not a better pitch.",
    ],
    numbers: ["Target: ~250 ms to match after settling", "Target: 68 g", "0 electronics in the socket"],
    photos: [
      { image: "eye-frame-cad", placeholder: "[CAD render of frame with coils]", caption: "[Add caption]" },
      { image: "eye-diagram", placeholder: "[diagram camera → ESP32-S3 → coils → magnet]", caption: "[Add caption]" },
    ],
    links: [],
  },
  {
    id: "inkroads",
    name: "Inkroads",
    oneLiner: "Founded a nonprofit that published 31 young researchers' papers in its first month.",
    status: "Live",
    role: "Founder. I recruited all 24 ambassadors, built the partnerships, and still write most of the cold messages. When Inkroads stops moving, it is because I stopped pushing, and that is the part I am working on.",
    text: [
      "I kept meeting people my age with real research in them and nowhere to send it. The journals were not built for a teenager with a good paper and no lab behind them. So I started sending messages, most of which went nowhere, asking strangers in other countries to help me build the thing that should have already existed. The ones who answered became the first ambassadors. There are 24 of them now, in 5 countries across 3 continents, and in the first month we moved 31 papers from drafts people were sitting on to work that was actually published. I run the outreach, the partnerships, and most of the cold messages myself. I have made peace with being ignored, which is most of what outreach is and almost none of what people picture when they hear the word leadership.",
    ],
    numbers: ["24 ambassadors", "5 countries", "3 continents", "31 papers, month one"],
    photos: [
      { image: "inkroads-map", placeholder: "[map]", caption: "Greece, Italy, Switzerland, Bangladesh and, in the US, Boston, Rhode Island, Texas and Hawaii.", whole: true },
      { image: "inkroads-papers", placeholder: "[the 31-papers page]", caption: "[Add caption]" },
    ],
    links: [
      { label: "live site", url: "https://inkroads.base44.app" },
      { label: "the 31-papers page", url: "[the 31-papers page]" },
      { label: "LinkedIn/Instagram", url: "[LinkedIn/Instagram]" },
    ],
  },
  {
    id: "cupexs",
    name: "Cup of Experimental Sciences (CupExS)",
    oneLiner: "Co-captained Greece to a world bronze, choosing the winning gear ratio by experiment.",
    status: "Completed",
    role: "Co-captain, Greek team. On that team I was the one arguing we should run the gear ratio before trusting it.",
    text: [
      "The task was to pick the gear ratio that would make the car fastest, and the math pointed cleanly at one number. I had it on paper. Instead of handing it in, I asked if we could run it, then the ratios on either side of it, timing every pass down the strip. By the end it was the stopwatch I trusted, not the sheet. We took bronze at the global final. I was co-captain, which on that team mostly meant I was the one arguing that we should test the thing before we believed it.",
    ],
    numbers: ["🥉 global final"],
    photos: [
      { image: "cupexs-medal", placeholder: "[competition/medal photo]", caption: "The team with medals and certificates.", whole: true },
      { image: "cupexs-timing-chart", placeholder: "[drag-race timing chart]", caption: "[Add caption]" },
      { image: "cupexs-clip", placeholder: "[clip if it exists]", caption: "[Add caption]" },
    ],
    links: [],
  },
];

export const selected: Project[] = [
  {
    id: "seaperch",
    name: "SeaPerch ROV, MIT Summer Engineering Program",
    status: "Completed",
    text: [
      "Team lead. Built the frame from scratch, assembled the ROV, won the Odesious Award.",
    ],
    numbers: [],
    photos: [
      { image: "seaperch-build", placeholder: "[SeaPerch build]", caption: "The ROV frame on the workbench." },
      { image: "seaperch-control-box", placeholder: "[control box]", caption: "The control electronics, housed in a cardboard box." },
      { image: "seaperch-pool", placeholder: "[pool test]", caption: "In the water at MIT Sea Grant." },
    ],
    links: [],
  },
  {
    id: "stem-racing",
    name: "STEM Racing (ex F1 in Schools)",
    status: "Ongoing",
    text: [
      "Founding member and responsible for SolidWorks CAD, the CNC production of the model and bringing in sponsors",
    ],
    numbers: [],
    photos: [{ image: "stem-racing", placeholder: "[Add photo]", caption: "Two cars at the start of the track." }],
    links: [],
  },
  {
    id: "iynt",
    name: "IYNT",
    status: "Completed",
    text: [
      "Co-captain. Presented and defended our positions in front of researchers from 7 countries. Highest score on my team, 5th across the Greek mission.",
    ],
    numbers: [],
    photos: [{ image: "iynt", placeholder: "[Add photo]", caption: "Certificate from the 7th Young Naturalists' League and medal from the 7th Hellenic Young Naturalists' Tournament, 2026." }],
    links: [],
  },
];

const galleryItem = (n: number): Photo => ({
  image: `gallery-${n}`,
  placeholder: "[Add photo]",
  title: "[Add title]",
  caption: "[Add a short description: what the build was and what you made]",
});
// To fill one in, replace e.g. galleryItem(1) with:
// { image: "gallery-1", placeholder: "", title: "Your title", caption: "Your description" }
export const gallery: Photo[] = [
  {
    image: "gallery-1", placeholder: "", title: "How much of each result is signal?",
    caption: "Talk on estimating compact binary merger parameters from gravitational wave data. Thessaloniki City Hall, 26 August 2026.",
  },
  { image: "gallery-2", placeholder: "", title: "Under the microscope", caption: "The view through the eyepiece, and a pencil drawing of the same view." },
  { image: "gallery-3", placeholder: "", title: "MIT campus", caption: "Cambridge, Massachusetts." },
  { image: "gallery-4", placeholder: "", title: "Choir and orchestra", caption: "I play classical guitar in the orchestra." },
  galleryItem(5), galleryItem(6),
];

export const now = [
  {
    project: "prosthetic-eye", name: "Prosthetic eye", status: "In design (CAD)",
    text: "CAD designing, modeling, purchasing components, applying for grants and organizing the production procedure",
    next: "[first ocularist / ophthalmologist conversation]", updated: "[date]",
  },
  {
    project: "inkroads", name: "Inkroads", status: "Live",
    text: "Just published the first Inkroads issue, and currently working on the second issue",
    next: "[hand review of ___ to ___]", updated: "[date]",
  },
];

export const about: Section[] = [
  {
    id: "who-i-am", tab: "Who I am", title: "Who I am",
    text: [
      "When our CupExS team had the gear ratio the math preferred, I asked to test it anyway, then the two ratios beside it, down a strip, with a stopwatch. The formula was not wrong. The track was. We won a world bronze.",
      "The prosthetic eye is the project I started because I face the problem myself. Glasses carry a monochrome infrared camera that reads the healthy eye. An ESP32-S3 mirrors its angle, and four coils in the rim steer a magnet sealed inside the prosthetic. No battery, wires, or electronics in the socket. The eye flicks too fast to follow, so I designed it to wait. The targets are to match the gaze about 250 ms after it settles, at 68 grams and under 125 mW. Today it exists in CAD. A bench prototype comes next.",
      "I founded Inkroads because young researchers were sitting on finished papers. In its first month, it published 31 of them. I recruited all 24 ambassadors across 5 countries, mostly through cold messages, and I still write most of them myself.",
      "At MIT Summer Engineering Program, I led a team that built a SeaPerch ROV from the frame up and won the Odesious Award. At IYNT, I defended positions in front of researchers from seven countries and scored highest on my team.",
      "I am usually the youngest person in the room. I have stopped bringing it up.",
    ],
    photos: [{
      image: "team-collage", placeholder: "[team photo/collage]", whole: true,
      caption: "The CupExS team with medals, a Young Naturalists' League certificate, the STEM Racing starting line, a build session, and a talk on how much of each result is signal.",
    }],
  },
  {
    id: "person-behind", tab: "The person behind", title: "The person behind",
    text: [
      "Most of Inkroads was messages that went unanswered. I wrote to one person, waited, then wrote to the next. Twenty-four people eventually said yes, across 5 countries. I know their names. The 31 papers we published in the first month had mostly been sitting still before anyone answered.",
      "The eye is a different kind of stuck. It exists only in CAD so far, and even a working prototype would not settle the hardest part. A magnet worn in a real socket needs an ocularist and an ophthalmologist to agree it is safe, and it means whoever wears it cannot have an MRI. I can keep improving the design, but I cannot decide it is safe on a person. Sitting with that, instead of rushing it, has been its own thing to learn.",
      "People often decide how seriously to take me before I have said anything. The journals did it to Inkroads. A room of older researchers did it at IYNT, until I started answering the questions. At STEM Racing, I was a founding member doing SolidWorks CAD and CNC work while also bringing in sponsors, and the work spoke before I could.",
      "When I am new to something, other people move faster at first. They look good early. Then many of them stop. I keep working at the pace the problem allows, and later I am the one still there.",
    ],
    quote: [
      "When I join something new, the first few weeks are loud. Everyone wants to prove they belong, so they move fast and where you can see it: the quick demo, the big claim, the thing finished by Friday. I am slower at that stage, and it reads as falling behind. I am usually off to the side learning how the thing actually works, getting one small part right, asking the question that makes me look like the one who does not understand yet.",
      "Then the weeks keep going, and the fast start turns out to be expensive to keep up. The people who sprinted to make a point run out of the discipline to show up once nobody is watching the sprint. The thing finished by Friday was finished once. By the time the work gets genuinely hard, the room has thinned, and the ones still in it were never the ones racing in week one. I have ended up being that person often enough, the one people later describe as the best at it, that I no longer read the early weeks as a verdict on anyone. It still feels odd to hear, since I spent the first month looking like the slowest in the room.",
    ],
    photos: [
      { image: "about-portrait", placeholder: "[portrait]", caption: "" },
      { image: "seaperch-control-box", placeholder: "[workshop]", caption: "" },
      { image: "stem-racing", placeholder: "[race day]", caption: "" },
    ],
  },
  {
    id: "interests", tab: "Interests", title: "Interests",
    text: [
      "Motorsport is where most of my spare attention goes, karting especially. I like it for the same reason I like engineering: everything is measurable, nothing cares about your opinion, and the clock is brutally fair. That taste for things you can actually test follows me home. I lose more nights than I plan to reading about how the universe works at its very big and very small ends, and I keep starting small unrelated builds, a gear ratio to check, a radiator curtain to redesign, a website to spin up over a weekend, for the plain satisfaction of turning a vague idea into something that exists.",
      "The rest is about people rather than parts. Debate and MUN taught me I enjoy taking a side, defending it properly, and then arguing the opposite just as well, which quietly made me a better listener than people expect from someone who argues for sport. My LinkedIn started as the same curiosity pointed at myself: two months in, almost 1,400 followers, and I still spend too long working out why one post travels and the next one does not.",
    ],
  },
];

export const why: Section[] = [
  {
    id: "why-join", tab: "Why I want to join",
    title: "Why I want to join The Academy and what I want to achieve",
    text: [
      "I designed a prosthetic eye system that exists in CAD today. A camera on glasses reads the healthy eye, an ESP32-S3 mirrors its angle, and coils steer a magnet inside the prosthetic. The targets are to follow a settled gaze in about 250 ms, weigh 68 grams, and use under 125 mW. What it cannot do from Greece is become safe enough for a person. That requires an ocularist and an ophthalmologist, plus the kind of introductions that are ordinary in San Francisco and rare where I live.",
      "At The Academy, I would use that year to take the eye from CAD to a working prototype and past the bench: build it, find the right clinical people, test the design against their concerns, and build the version they would actually approve. I would also want access to better equipment and people who will test my results and tell me where I am wrong.",
      "Inkroads is the second reason. It published 31 papers in its first month and runs across 5 countries, but it runs because I push it daily. I recruited all 24 ambassadors myself and still write most of them. I need to learn how to hand parts of it off without it slowing down.",
      "I did the part I could do alone. Now both projects depend on people, tools, and judgment I do not have alone. The Academy puts those in one place, and I would use them on the two things I have already started.",
    ],
  },
  {
    id: "why-me", tab: "Why me?", title: "Why me?",
    text: [
      "Most of what reaches you is one strong thing done well: a builder, or someone who grew an audience. What I would ask you to notice is that the same person did all of mine. I drew the prosthetic eye system in CAD, set its design targets, and also wrote the sentence in its description that admits it blocks an MRI. I sent the first cold message for Inkroads and the hundredth, and I know the names of the 24 strangers who turned into a team across 5 countries. At CupExS I was the one who would not let us submit the gear ratio the formula liked until we had run it down the strip ourselves.",
      "Building something, explaining it, and convincing people to join are usually three different people's jobs. Starting from nothing collapses them into one week, often one afternoon, and I have been doing that since before anyone asked me to. What I would bring into a room of people doing the same thing is that habit of carrying a thing the whole way, from an idea in my head to a part in my hand to a person who agrees to help.",
    ],
  },
  {
    id: "why-now", tab: "Why now?", title: "Why now?",
    text: [
      "I am at the point where my two biggest projects are starting to be limited less by me and more by where I am. The eye is designed in CAD, and the next step is a prototype on a bench against a fake eye. The step after that is not engineering I can do alone in Greece. It is an ocularist and an ophthalmologist willing to put it near a real socket, plus the kind of introduction that is ordinary in San Francisco and rare where I live. Inkroads runs because I push it every morning, and what it needs now is for me to learn to hand it off before it breaks, which you learn standing next to people who have already scaled something.",
      "I could spend the next year doing both from my room and make slow progress. I could also take the normal path and defer all of it for a degree. Either one spends the year I can most afford to bet on the work itself. This is the moment the work is real enough to be worth betting on, and still small enough that the right room would change where it ends up.",
    ],
  },
];
