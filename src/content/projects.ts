export type Shot = { src: string; alt: string; width: number; height: number; caption: string };

export type Project = {
  slug: string;
  name: string;
  /** One line for cards and search results. */
  summary: string;
  status: string;
  /** My part, for work done in a team or for an employer. */
  role?: string;
  /** Picture the dots form for this project, on the home page and at the top of its own page. */
  dots?: { src: string; ratio: string; alt: string };
  /** How the screens sit on the home page. */
  layout?: "wide" | "pair";
  stack: string[];
  links: { label: string; href: string }[];
  shots: Shot[];
  facts: { value: string; label: string }[];
  /** The parts of the system, for the home page. Only the largest projects have these. */
  built?: { title: string; text: string }[];
  /** The path through the system, start to finish. */
  flow?: string[];
  story: { heading: string; text: string[] }[];
  /** What the project does not do, or has not proved yet. */
  limits: string[];
};

const gh = (repo: string) => `https://github.com/faisal03-develop/${repo}`;
const wide = { width: 1200, height: 750 };
const app = { width: 1600, height: 1000 };
const screen = { width: 1440, height: 900 };
const page = { width: 1374, height: 868 };

export const projects: Project[] = [
  {
    slug: "exiqtive",
    name: "exIQtive",
    summary: "A platform that helps companies set clear expectations and fair pay. I worked on its backend and on IQ, the AI assistant you can question from inside it.",
    status: "Live client product.",
    role: "Backend developer, at ZAPTA Technologies",
    dots: { src: "/dots/answer.webp", ratio: "8 / 7", alt: "A question and a longer answer in two speech bubbles, drawn in dots" },
    stack: ["Microservices", "Retrieval-augmented generation (RAG)"],
    links: [{ label: "Visit exIQtive", href: "https://www.exiqtive.com" }],
    shots: [
      { src: "/images/exiqtive-iq.webp", alt: "exIQtive's page about IQ, with a sample request and the assistant's reply", width: 1374, height: 654, caption: "IQ, as exIQtive presents it on its website." },
      { src: "/images/exiqtive-readiness.webp", alt: "The Readiness screen, with a readiness map and weekly bars for one employee", ...page, caption: "Readiness, one of the platform's eight modules. Picture from its website." },
      { src: "/images/exiqtive-home.webp", alt: "exIQtive's home page", ...page, caption: "The public home page." },
    ],
    facts: [
      { value: "8", label: "modules on the platform" },
      { value: "1", label: "assistant working across all of them" },
    ],
    flow: ["Someone asks IQ", "Find what is relevant", "Pass it to the model", "Answer inside the platform"],
    story: [
      { heading: "The product", text: ["exIQtive covers readiness, knowledge, procedures, performance, pay, bonuses, engagement and rituals. Each is a module in one platform, so what a company knows about its work is spread across many screens."] },
      { heading: "An assistant that looks things up", text: ["I implemented the AI IQ microservices and connected them to the rest of the platform. IQ is a chatbot built on retrieval: it finds the relevant material first and answers from that, so people can ask a question instead of searching module by module."] },
      { heading: "Backend work across the platform", text: ["Beyond IQ, I worked as a backend developer on many of the platform's features."] },
    ],
    limits: ["exIQtive belongs to Kish & Partners Consulting. I worked on it through ZAPTA Technologies and did not build all of it.", "The code is private, so the pictures here come from the public website."],
  },
  {
    slug: "trendpilot-ai",
    name: "TrendPilot AI",
    summary: "Finds stories worth posting about, scores them in the open, drafts the post, and waits for a person to approve it.",
    status: "Built and tested. Private code.",
    dots: { src: "/dots/trend.webp", ratio: "2 / 1", alt: "A field of blue dots with one topic rising out of it" },
    stack: ["Next.js 16", "TypeScript", "FastAPI", "PostgreSQL", "Redis", "Celery", "Gemini", "Cloudflare Workers AI", "Docker"],
    links: [],
    shots: [
      { src: "/images/trendpilot-overview.webp", alt: "TrendPilot's overview screen with counts, a content pipeline and trending topics", ...app, caption: "The overview: what is being tracked and what is waiting for a decision. Sample data." },
      { src: "/images/trendpilot-trends.webp", alt: "TrendPilot's Explore Trends screen listing scored stories beside a detail panel", ...app, caption: "Every story shows its score, its sources and how fast it is moving. Sample data." },
      { src: "/images/trendpilot-studio.webp", alt: "TrendPilot's Content Studio with a LinkedIn draft and a quality score", ...app, caption: "Content Studio, where a draft is written, checked and edited. Sample data." },
      { src: "/images/trendpilot-approvals.webp", alt: "TrendPilot's approval queue with two drafts waiting", ...app, caption: "Nothing is published until someone approves it here. Sample data." },
    ],
    facts: [
      { value: "35,000", label: "lines of Python and TypeScript, about" },
      { value: "172", label: "API endpoints" },
      { value: "68", label: "database tables" },
      { value: "34", label: "pages in the web app" },
      { value: "88", label: "backend tests" },
    ],
    flow: ["Collect stories", "Remove duplicates", "Score", "Draft", "Approve", "Publish", "Measure"],
    built: [
      { title: "Trend engine", text: "Collects from Hacker News, Google Trends and RSS feeds, groups related stories and gives each a score that can be explained." },
      { title: "Content studio", text: "Text, image and carousel posts, with quality checks and a full history of every version." },
      { title: "Approval and publishing", text: "Approval is tied to the exact wording. LinkedIn and Instagram posts are scheduled and never sent twice by a blind retry." },
      { title: "Teams and security", text: "Separate workspaces, five roles, rotating sign-in tokens, usage limits and an audit log." },
    ],
    story: [
      {
        heading: "The problem",
        text: [
          "People who post for work spend most of their time deciding what to post about. The AI tools that offer to help usually hide why they picked a topic, and some publish without asking.",
        ],
      },
      {
        heading: "A score you can check",
        text: [
          "TrendPilot collects stories from Hacker News, Google Trends and RSS feeds, removes duplicates and groups the ones about the same thing. Each group gets a score out of 100 from five measures with fixed weights.",
          "When a measure is missing, its weight is shared among the others and the gap is recorded. It is never quietly counted as zero.",
        ],
      },
      {
        heading: "Approval is tied to the exact words",
        text: [
          "An approval belongs to one version of a post. Edit a single word afterwards and the approval is cancelled, so what goes out is always what somebody read.",
          "If LinkedIn does not confirm whether a post went through, the system checks before doing anything else. It does not blindly try again and risk posting twice.",
        ],
      },
      {
        heading: "Ready for more than one team",
        text: [
          "Each workspace sees only its own data. Sign-in uses Argon2 password hashing and refresh tokens that rotate, and a reused token is treated as stolen. Long jobs run in Celery workers, away from the web requests.",
        ],
      },
    ],
    limits: [
      "LinkedIn and Instagram need approved app access before live post statistics can be shown. Until then the app says a figure is unavailable instead of estimating it.",
      "Payments are laid out in the code but no payment provider is connected.",
    ],
  },
  {
    slug: "dentalook",
    name: "Dentalook",
    summary: "Software for a Canadian dental group, including a leave portal for its providers and its marketing platform. I worked on the front end and the back end.",
    status: "Client work. Public website online.",
    role: "Full-stack developer, at ZAPTA Technologies",
    dots: { src: "/dots/tooth.webp", ratio: "4 / 5", alt: "A tooth drawn in pale blue dots" },
    stack: [],
    links: [{ label: "Visit Dentalook", href: "https://dentalook.ca" }],
    shots: [{ src: "/images/dentalook-home.webp", alt: "Dentalook's home page with two dental professionals", ...page, caption: "Dentalook's public website." }],
    facts: [
      { value: "2", label: "projects: the provider leave portal and the marketing platform" },
      { value: "Both", label: "ends of the code, front and back" },
    ],
    story: [
      { heading: "The client", text: ["Dentalook is a dentist-led group that partners with dental practices in Canada and takes on the running of the business, so dentists can concentrate on patients."] },
      { heading: "Provider leave portal", text: ["A portal for the group's providers and their leave. I worked on the screens people use and the server code behind them."] },
      { heading: "Marketing platform", text: ["I also worked on Dentalook's dental marketing platform, again on both the front end and the back end."] },
    ],
    limits: ["This was client work through ZAPTA Technologies. The code is private and the portal's screens are not shown here."],
  },
  {
    slug: "mayo-japan",
    name: "Mayo Japan",
    summary: "A new website for a Himalayan salt exporter. It opens on a 3D rock you can turn, break into chunks, crumble into grains or rebuild as a wall of tiles.",
    status: "Design finished. Not launched yet.",
    dots: { src: "/dots/salt.webp", ratio: "4 / 5", alt: "A glowing salt lamp drawn in orange dots" },
    layout: "pair",
    stack: ["Three.js", "GLSL shaders", "JavaScript", "HTML", "CSS"],
    links: [],
    shots: [
      { src: "/images/mayo-rock.webp", alt: "Mayo Japan home page with a large pink salt rock in 3D", ...screen, caption: "The rock is live 3D, not a picture. Tap it and it breaks." },
      { src: "/images/mayo-shelves.webp", alt: "Shelves of edible salt and lit salt lamps", ...screen, caption: "The product range on lit shelves, from fine powder to 40 kg lamps." },
      { src: "/images/mayo-grains.webp", alt: "A pile of salt granules beside a centimetre scale", ...screen, caption: "Every grade of salt shown against a ruler, so a buyer can judge the size." },
    ],
    facts: [
      { value: "9", label: "pages" },
      { value: "12", label: "grades of salt to compare" },
      { value: "4", label: "forms one 3D rock can take" },
    ],
    story: [
      { heading: "The problem", text: ["The company sells salt by the grade, the lamp and the tile. Wholesale buyers need to see size, colour and finish before they ask for a price, and photographs on a white background say little about any of them."] },
      { heading: "One rock, every product", text: ["The first screen is a salt rock modelled in the browser and cut into fitted pieces. The same pieces fall into chunks, crumble into grains or settle into a tiled wall, so one object explains the whole range."] },
      { heading: "Made for buyers", text: ["Grades sit beside a centimetre scale, lamps are lined up by weight, and every product page leads to a request for a quote."] },
    ],
    limits: ["The company's current website is still the older design. This version is waiting to go live.", "The 3D rock needs WebGL 2."],
  },
  {
    slug: "cattle-farm-app",
    name: "Haji Altaf Cattle Farm",
    summary: "An Android app for a goat farm's accounts and animal records, in Urdu or English, with or without internet. And the farm's website.",
    status: "App in active development. Website online.",
    dots: { src: "/dots/goat.webp", ratio: "4 / 5", alt: "A Beetal goat drawn in dots" },
    stack: ["Kotlin", "Jetpack Compose", "Room", "Firebase Auth", "Firestore", "Google Drive and Sheets"],
    links: [{ label: "Visit the farm's website", href: "https://haji-altaf-goat-farm.vercel.app" }],
    shots: [
      { src: "/images/goats.webp", alt: "Beetal goats grazing at the farm in Vehari at sunset", width: 1400, height: 782, caption: "The farm keeps Beetal goats in Vehari, South Punjab. Picture from its website." },
      { src: "/images/farm.webp", alt: "The farm's website, opening on goats grazing at sunset", ...wide, caption: "The farm's website, which I also designed and built." },
    ],
    facts: [
      { value: "21,000", label: "lines of Kotlin, about" },
      { value: "21", label: "database tables" },
      { value: "10", label: "financial reports" },
      { value: "700", label: "phrases translated to Urdu, about" },
      { value: "62", label: "unit tests" },
    ],
    flow: ["Record on the phone", "Balance the entry", "Save offline", "Sync phones", "Back up nightly", "Report"],
    built: [
      { title: "Farm accounts", text: "Double-entry bookkeeping for expenses, sales, loans and transfers. An entry whose two sides differ is refused." },
      { title: "Herd records", text: "Every goat has a tag, photos, weights, health notes, parents and kids, with seasonal vaccine reminders." },
      { title: "Offline sync", text: "Works without a signal, then syncs between phones. Two people working offline cannot create the same record number." },
      { title: "Backup and reports", text: "Nightly copies to Google Drive and Sheets, PDF and CSV exports, and email summaries." },
    ],
    story: [
      {
        heading: "The problem",
        text: [
          "A farm's money moves in many small amounts: feed, medicine, bills, an animal bought or sold. The records had to be kept on a phone, with or without a signal, in Urdu as well as English.",
        ],
      },
      {
        heading: "Books that have to balance",
        text: [
          "Every expense, sale, loan or transfer becomes a double-entry journal record. The posting code refuses any entry whose two sides differ, and money is stored in whole paisa, so nothing is lost to rounding.",
          "The people using it never see the word debit. They choose what happened and the app works out the accounts.",
        ],
      },
      {
        heading: "Every goat has a record",
        text: [
          "Each animal has a tag, photos, weights, health notes, parents and kids. Vaccination reminders follow the season, and a morning notification lists what is due. Buying or selling a goat updates the accounts at the same time.",
        ],
      },
      {
        heading: "Offline first",
        text: [
          "The phone's own database is the source of truth. Changes sync between phones when there is a connection, and record numbers carry a phone code so two people working offline cannot create the same one. A copy goes to Google Drive and Sheets each night.",
        ],
      },
    ],
    limits: [
      "It is not on the Play Store. It is made for one farm and installed directly on its phones.",
      "If two phones edit the same record before syncing, the last save wins.",
    ],
  },
  {
    slug: "sobia-hamza-couture",
    name: "Sobia Hamza Couture",
    summary: "A concept site for a groom's wear studio in Multan. Nine coats hang on a rail. Pull one out and walk around it.",
    status: "Unofficial concept, made to show the studio.",
    dots: { src: "/dots/coat.webp", ratio: "41 / 50", alt: "A black and gold sherwani in front of red velvet, drawn in dots" },
    layout: "pair",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [],
    shots: [
      { src: "/images/sobia-stage.webp", alt: "An ivory sherwani on a dark stage with a red velvet drape", ...screen, caption: "The opening stage. A soft light follows the cursor across the cloth." },
      { src: "/images/sobia-rail.webp", alt: "Nine embroidered coats side by side on a rail", ...screen, caption: "The rail: front, close-up and back of each coat." },
    ],
    facts: [
      { value: "9", label: "coats, each from three sides" },
      { value: "4", label: "wedding days with advice on what to wear" },
      { value: "1", label: "page, with no framework" },
    ],
    story: [
      { heading: "The idea", text: ["Handwork is the reason to choose this studio, and it disappears in a small photo grid. So the site behaves like a visit: coats on a rail, a stage, and a magnifying glass for the embroidery."] },
      { heading: "From looking to booking", text: ["Visitors keep a shortlist, choose the event and the date, and leave with a WhatsApp message already written for the studio."] },
      { heading: "Colour from the shoot", text: ["The red, charcoal, ivory and gold are all taken from the studio's own photographs, so the page and the clothes belong together."] },
    ],
    limits: ["This is a concept, not the studio's official website. The photographs belong to the studio."],
  },
  {
    slug: "task-agent",
    name: "The agent that asks first",
    summary: "A task assistant that does small jobs by itself, then stops and waits for a person before it deletes anything or changes many things at once.",
    status: "Working prototype. Private code.",
    dots: { src: "/dots/hand.webp", ratio: "4 / 5", alt: "A raised hand drawn in amber dots" },
    stack: ["Next.js 16", "React 19", "TypeScript", "FastAPI", "Python", "MongoDB"],
    links: [],
    shots: [{ src: "/images/agent-reviews.webp", alt: "Review screen listing held actions with risk scores and approve and reject buttons", ...screen, caption: "The review queue. Each held action shows its risk, its reason and what would change. Sample data." }],
    facts: [
      { value: "5", label: "tasks is the most it may change alone" },
      { value: "0", label: "deletions without approval" },
      { value: "7", label: "screens, from task board to audit log" },
    ],
    flow: ["You ask in plain words", "It works out the action", "Risk is scored", "Safe goes ahead, risky waits for a person"],
    story: [
      { heading: "The problem", text: ["An assistant that can act can also delete the wrong thing. Asking before every step makes it useless, and never asking makes it dangerous."] },
      { heading: "Where the line is", text: ["Creating, tagging and moving a task happens at once. Any deletion, and any change to more than five tasks, is stopped before it reaches the database and becomes a review with a risk score and a reason."] },
      { heading: "Approve with the facts in view", text: ["The reviewer sees the tasks before and after the change, then approves or rejects it. Only an approval lets the action run."] },
    ],
    limits: ["Commands are understood with written rules today. A language model is the next step, not a feature it already has."],
  },
  {
    slug: "financebot",
    name: "FinanceBot",
    summary: "Type a money note in Urdu, Roman Urdu or English and get back a clean, checked transaction.",
    status: "Working prototype. Public code.",
    dots: { src: "/dots/udhaar.webp", ratio: "7 / 5", alt: "The Urdu word udhaar, meaning a loan, written in green dots" },
    stack: ["Next.js", "Node", "Express", "Gemini", "Groq (Llama 3.3)", "Zod", "Firestore"],
    links: [{ label: "Code on GitHub", href: gh("FinanceBot") }],
    shots: [],
    facts: [
      { value: "3", label: "ways to write: Urdu script, Roman Urdu, English" },
      { value: "2", label: "AI models to choose from" },
      { value: "4", label: "kinds of transaction" },
    ],
    story: [
      {
        heading: "The problem",
        text: [
          "Expense apps ask you to fill in a form. People write “Ahmed ko 5000 udhaar diye” in a chat and move on. FinanceBot starts from the sentence.",
        ],
      },
      {
        heading: "The model reads, the code decides",
        text: [
          "The language model is asked for one fixed structure: amount, currency, type, person, description and how confident it is. The answer is then checked against a Zod schema before anything is saved, so a badly formed answer is rejected instead of stored.",
          "The prompt spells out how Urdu speakers describe debt. “Diye” to a person is money lent, “liye” is money borrowed, and “wapas kiye” settles it.",
        ],
      },
      {
        heading: "Two models behind one switch",
        text: ["Requests can go to Gemini or to Llama 3.3 on Groq. Both return the same structure, so the rest of the app does not need to know which one answered."],
      },
    ],
    limits: [
      "There is no measured accuracy figure yet. That needs a labelled set of real sentences.",
      "The demo on the home page is a smaller, rule-based version of this idea. It does not call a model.",
    ],
  },
  {
    slug: "printbuild3d",
    name: "PrintBuild3D",
    summary: "A website for a company that prints concrete homes, with a drawing that shows a wall going up layer by layer.",
    status: "Finished. Public code.",
    dots: { src: "/dots/house.webp", ratio: "3 / 2", alt: "A curved two-storey house at dusk drawn in dots" },
    stack: ["HTML", "CSS", "JavaScript", "Canvas"],
    links: [{ label: "Code on GitHub", href: gh("printbuild3d") }],
    shots: [{ src: "/images/print3d.webp", alt: "PrintBuild3D home page with a curved two-storey house", ...wide, caption: "The home page opens on what the method can build." }],
    facts: [
      { value: "5", label: "pages" },
      { value: "0", label: "frameworks to update later" },
    ],
    story: [
      { heading: "The problem", text: ["Most people have never seen a house being printed. The site has to show that the result is a real home before it explains the machine."] },
      { heading: "Show the method", text: ["A small animation prints a wall one layer at a time, next to plain text on how the process works, what it suits and which homes are for sale."] },
    ],
    limits: ["Figures and homes shown on the site belong to the company's own content."],
  },
  {
    slug: "hospital-system",
    name: "Hospital management system",
    summary: "Appointments, medical reports and user accounts for patients, doctors and administrators.",
    status: "Portfolio build. Public code.",
    stack: ["React", "Vite", "Tailwind CSS", "Node", "Express", "MongoDB", "JWT", "Cloudinary"],
    links: [
      { label: "Open the live front end", href: "https://krankenhaus-front-end.vercel.app" },
      { label: "Front end on GitHub", href: gh("Krankenhaus-FrontEnd") },
      { label: "Back end on GitHub", href: gh("Hospital-Managment-System") },
    ],
    shots: [{ src: "/images/hospital.webp", alt: "Home page of the hospital app with a booking button", ...wide, caption: "The public home page. The clinic, its name and its figures are placeholders." }],
    facts: [
      { value: "22", label: "API routes" },
      { value: "19", label: "page components" },
      { value: "3", label: "roles, each with its own dashboard" },
      { value: "7", label: "medical departments" },
    ],
    flow: ["Patient books", "Admin accepts", "Doctor sees patient", "Doctor writes report", "Patient reads it"],
    built: [
      { title: "For patients", text: "Register, book an appointment by department and doctor, follow its status and read reports." },
      { title: "For doctors", text: "A schedule of accepted appointments and a form for diagnosis, symptoms and follow-up." },
      { title: "For administrators", text: "Accept or decline bookings, add doctors and administrators, and read messages and reports." },
    ],
    story: [
      { heading: "The problem", text: ["A clinic has three groups of people looking at the same appointment for different reasons. Each should see what they need and be able to change only what is theirs."] },
      {
        heading: "Who can do what",
        text: [
          "Patients book appointments and follow their own. Doctors see their schedule and write the report after a visit. Administrators accept or decline appointments, add doctors and read messages.",
          "For bookings, approvals and admin work, the server checks the role too, so hiding a button is not the only protection.",
        ],
      },
      { heading: "Two separate parts", text: ["The React app and the Express API live in separate repositories and talk over a versioned REST API, so either can be replaced without touching the other."] },
    ],
    limits: ["It has not been used in a real clinic, and it would need a security review before it held patient records."],
  },
  {
    slug: "recycling-plant",
    name: "Recycling plant in 3D",
    summary: "Three layouts for a plastic bottle recycling plant, each a 3D site you can turn, walk through and compare in a browser.",
    status: "Concept planning. Private.",
    stack: ["Three.js", "JavaScript", "HTML"],
    links: [],
    shots: [
      { src: "/images/plant-model.webp", alt: "3D model of a long narrow plant with labelled yards and halls", ...screen, caption: "The budget layout. Buttons fly the camera to each part of the site." },
      { src: "/images/plant-line.webp", alt: "Cutaway of the process hall with 13 numbered machines", ...screen, caption: "The process hall with its roof lifted, and the wash line numbered in order." },
    ],
    facts: [
      { value: "3", label: "layouts to compare" },
      { value: "13", label: "numbered stations on the wash line" },
      { value: "45%", label: "less roofed area in the budget layout, about" },
    ],
    story: [
      { heading: "The problem", text: ["A flat drawing does not show whether a truck can turn or whether the wash line fits under one roof. The people deciding needed to stand inside the plan before paying for it."] },
      { heading: "A plan you can walk through", text: ["Each layout is built to scale and opens in a normal browser. You can orbit the site, jump to the gate, yard, hall or office, and lift the roof to follow the process."] },
    ],
    limits: ["These are concept layouts. They do not replace an engineer's drawings."],
  },
  {
    slug: "contactvault",
    name: "ContactVault",
    summary: "A contact manager for the Linux terminal, written in C++17 to put operating-system ideas to real use.",
    status: "Finished. Public code.",
    stack: ["C++17", "SQLite", "CMake", "Threads", "POSIX signals"],
    links: [{ label: "Code on GitHub", href: gh("Contact-Vault") }],
    shots: [],
    facts: [
      { value: "4 of 4", label: "test suites passing when last built" },
      { value: "2", label: "extra builds that hunt memory errors and data races" },
      { value: "0", label: "network connections: contacts stay on the machine" },
    ],
    story: [
      { heading: "Why build it", text: ["Threads, signals and file locks are usually taught in small demos that do nothing else. I wanted each one to be there because a real program needed it."] },
      {
        heading: "Where the ideas earn their place",
        text: [
          "Imports and backups run on a worker thread fed by a queue, so the menu stays responsive. Pressing Ctrl+C stops the current job, closes the database cleanly and exits. A lock stops a second copy from opening the same data, and files are replaced in one step so a crash cannot leave half of one behind.",
        ],
      },
      { heading: "Data you can trust", text: ["Phone numbers are stored in one standard form, so searching 0300-1234567 finds +923001234567. A CSV import shows a preview and then saves everything or nothing."] },
    ],
    limits: ["It runs in a terminal on Linux. The layers below the screens are separate, so a graphical version could reuse them."],
  },
  {
    slug: "credit-risk-api",
    name: "Credit risk API",
    summary: "Logistic regression written from scratch in NumPy, then tested and packaged like production software.",
    status: "Finished. Public code.",
    stack: ["Python", "NumPy", "Flask", "Docker", "pytest", "GitHub Actions"],
    links: [{ label: "Code on GitHub", href: gh("logistic-regression-cicd-pipeline") }],
    shots: [],
    facts: [
      { value: "64", label: "tests across the model and the API" },
      { value: "0", label: "machine learning libraries used for training" },
      { value: "5,000", label: "synthetic applicants in the dataset" },
    ],
    story: [
      { heading: "Two goals", text: ["Understand the maths well enough to write it without a library, and give a small model the same care as any other software that ships."] },
      { heading: "From push to deploy", text: ["Each push installs the project, generates the data, trains the model, runs the tests, builds the Docker image and checks that the running container answers. Only the main branch goes on to deploy."] },
    ],
    limits: [
      "The data is synthetic, so this is not a lending tool.",
      "Accuracy is 86%, but the model finds only 17% of the defaults because they are rare in the data. For real use, that second number is the one to fix first.",
    ],
  },
  {
    slug: "traffic-signs",
    name: "Traffic sign classifier",
    summary: "Neural networks that recognise 43 kinds of German road sign.",
    status: "Finished. Public code.",
    stack: ["Python", "TensorFlow", "Keras", "OpenCV"],
    links: [{ label: "Code on GitHub", href: gh("Traffic-Sign-Classification") }],
    shots: [],
    facts: [
      { value: "97.5%", label: "test accuracy, best of two networks" },
      { value: "43", label: "kinds of sign" },
      { value: "50,000+", label: "images in the GTSRB dataset" },
    ],
    story: [
      { heading: "The question", text: ["How much does a network gain from seeing its training pictures shifted, turned and zoomed? I trained two designs on the German Traffic Sign Recognition Benchmark to find out."] },
      { heading: "The result", text: ["The two networks reached 96.3% and 97.5% on the test images."] },
    ],
    limits: ["Test images come from the same benchmark as the training images. A camera on a road in Lahore would be a harder test."],
  },
];

/** Smaller pieces of work that have no page of their own. */
export const more = [
  { name: "Design Aura Studio", text: "A website for a studio that makes 3D pictures of buildings before they are built.", stack: "HTML, CSS, JavaScript", href: gh("DAS") },
  { name: "Document chat", text: "Ask questions about your own files. Runs on a local model or OpenAI, and says so when the answer is not in them.", stack: "LangChain, ChromaDB, Streamlit", href: gh("Retrieval-Augmented-Reality") },
  { name: "Stock-Eye", text: "Architecture demo for a Pakistan Stock Exchange app. The forecasts and prices in it are samples, not predictions.", stack: "FastAPI, Redis, Celery, React", href: gh("Stock-Eye") },
  { name: "Dental scan classifier", text: "Sorts scans into four classes, with 80% validation accuracy on 352 images. A study project, not a medical tool.", stack: "TensorFlow, Flask, PHP", href: gh("ERR-Detection-using-Deep-Learning") },
  { name: "Islam Nursery Farm", text: "A plant shop with a catalogue, a cart and a journal.", stack: "Next.js, TypeScript", href: gh("Nursery-Farm") },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
