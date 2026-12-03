/* =========================================================
   CONFIG — shared by every page. Fill these in before going live (see SETUP.md)
   ========================================================= */
const CONFIG = {
  GOOGLE_CLIENT_ID: "353541612670-tr8iqd78in1tcv2j99ibrp4tj1ujd31u.apps.googleusercontent.com",
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxya0FEPSFm1URSvlvECee1NDpfuP3aM9AxqgqTzF7NOD4vrUSCy4yPsl0lad9P_3RWOg/exec",
  ALLOWED_DOMAIN: "artiumacademy.com"
};

/* =========================================================
   DATA — from "Basic Information" sheet
   ========================================================= */
const ALL = "All Centres";
const CENTRES = [
  { name: "Alwarpet",      city: "Chennai" },
  { name: "Thoraipakkam",  city: "Chennai" },
  { name: "Borewell Road", city: "Bangalore" }
];
/* Everyone who can sign in. audit: "Auditor" fills audits; "Auditee" (teacher) only sees their scores.
   Keep in step with the "Offline Team" tab (the server reads that tab directly). */
const TEAM = [
  { name: "Omkar Shirsat", role: "Head of Offline Operations", centre: ALL, course: "", email: "omkar@artiumacademy.com", audit: "Auditor" },
  { name: "Padma Priya", role: "Centre Manager", centre: "Alwarpet", course: "", email: "padma@artiumacademy.com", audit: "Auditor" },
  { name: "Padma Priya", role: "Centre Manager", centre: "Thoraipakkam", course: "", email: "padma@artiumacademy.com", audit: "Auditor" },
  { name: "Abhinaya", role: "Centre Manager", centre: "Alwarpet", course: "", email: "abinaya@artiumacademy.com", audit: "Auditor" },
  { name: "Aakarshini V", role: "Centre Manager", centre: "Thoraipakkam", course: "", email: "aakarshini@artiumacademy.com", audit: "Auditor" },
  { name: "Dipali Modhvadia", role: "Centre Manager", centre: "Borewell Road", course: "", email: "dipali@artiumacademy.com", audit: "Auditor" },
  { name: "Poojalakshmi R", role: "Academic Counsellor", centre: "Alwarpet", course: "", email: "poojalakshmi@artiumacademy.com", audit: "Auditor" },
  { name: "Devika Dev", role: "Academic Counsellor", centre: "Thoraipakkam", course: "", email: "devikadev@artiumacademy.com", audit: "Auditor" },
  { name: "Sneha KS", role: "Academic Counsellor", centre: ALL, course: "", email: "sneha.ks@artiumacademy.com", audit: "Auditor" },
  { name: "Pooja Jagan", role: "Teacher", centre: "Alwarpet", course: "South Vocals", email: "pooja.j@artiumacademy.com", audit: "Auditee" },
  { name: "Anila Raman", role: "Teacher", centre: "Alwarpet", course: "South Vocals", email: "anila@artiumacademy.com", audit: "Auditee" },
  { name: "Rajasree Reghu", role: "Teacher", centre: "Alwarpet", course: "South Vocals", email: "rajasree@artiumacademy.com", audit: "Auditee" },
  { name: "Vishnu Prakash", role: "Teacher", centre: "Alwarpet", course: "South Vocals", email: "vishnu@artiumacademy.com", audit: "Auditee" },
  { name: "Suriya Prakash", role: "Teacher", centre: "Alwarpet", course: "Keyboard", email: "suriyaprakash@artiumacademy.com", audit: "Auditee" },
  { name: "Boja Rajan", role: "Teacher", centre: "Alwarpet", course: "Guitar", email: "boja@artiumacademy.com", audit: "Auditee" },
  { name: "Alex George", role: "Teacher", centre: "Thoraipakkam", course: "South Vocals", email: "alex@artiumacademy.com", audit: "Auditee" },
  { name: "Sobitha Baburaj", role: "Teacher", centre: "Thoraipakkam", course: "South Vocals", email: "sobitha@artiumacademy.com", audit: "Auditee" },
  { name: "Jisna Manoj", role: "Teacher", centre: "Thoraipakkam", course: "South Vocals", email: "jisna@artiumacademy.com", audit: "Auditee" },
  { name: "Dharshana V", role: "Teacher", centre: "Thoraipakkam", course: "South Vocals", email: "dharshana@artiumacademy.com", audit: "Auditee" },
  { name: "Shraddha Billore", role: "Teacher", centre: "Thoraipakkam", course: "Western Vocals", email: "shraddha.b@artiumacademy.com", audit: "Auditee" },
  { name: "Balu Mungali", role: "Teacher", centre: "Thoraipakkam", course: "Keyboard", email: "balu@artiumacademy.com", audit: "Auditee" },
  { name: "Siva Shanker", role: "Teacher", centre: "Thoraipakkam", course: "Guitar", email: "siva@artiumacademy.com", audit: "Auditee" },
  { name: "Prachita Patil", role: "Teacher + Auditor", centre: "Borewell Road", course: "North Vocals", email: "prachita.p@artiumacademy.com", audit: "Auditee" },
  { name: "Vrinda Pillai", role: "Teacher", centre: "Borewell Road", course: "South Vocals", email: "vrinda@artiumacademy.com", audit: "Auditee" },
  { name: "Konaok Phom", role: "Teacher", centre: "Borewell Road", course: "Western Vocals", email: "konaok@artiumacademy.com", audit: "Auditee" },
  { name: "Joel Devraj", role: "Teacher", centre: "Borewell Road", course: "Keyboard", email: "joel@artiumacademy.com", audit: "Auditee" },
  { name: "Gagan Kumar", role: "Teacher", centre: "Borewell Road", course: "Guitar", email: "gagan@artiumacademy.com", audit: "Auditee" }
];
/* Read-only reviewers: Academics Team + Teacher Training Team tabs. They can sign in and see every
   centre's scores but can't fill audits. Keep in step with those tabs (the server reads them directly). */
TEAM.push(
  { name: "Abhijit Patil",        role: "Head of Academics",       centre: ALL, course: "All Courses | North Vocals",          email: "abhijit@artiumacademy.com",   audit: "Reviewer" },
  { name: "Sanjeevani Jain",      role: "VP - Academics",          centre: ALL, course: "All Courses",                         email: "sanjeevani@artiumacademy.com", audit: "Reviewer" },
  { name: "Nithya Sudhir",        role: "Co-Founder",              centre: ALL, course: "All Courses",                         email: "nithya@artiumacademy.com",    audit: "Reviewer" },
  { name: "Pallavi Mulay",        role: "Product-Academics",       centre: ALL, course: "All Courses",                         email: "pallavi@artiumacademy.com",   audit: "Reviewer" },
  { name: "Pritesh Visave",       role: "Category Manager",        centre: ALL, course: "Guitar | Keyboard",                   email: "pritesh@artiumacademy.com",   audit: "Reviewer" },
  { name: "Sidhi Krishnamoorthy", role: "Category Manager",        centre: ALL, course: "South Vocals",                        email: "sidhi@artiumacademy.com",     audit: "Reviewer" },
  { name: "Rachel Dohling",       role: "Category Manager",        centre: ALL, course: "Western Vocals",                      email: "rachel@artiumacademy.com",    audit: "Reviewer" },
  { name: "Priya Trivedi",        role: "Head - Teacher Training", centre: ALL, course: "All Courses",                         email: "priya.t@artiumacademy.com",   audit: "Reviewer" },
  { name: "Vedashree Juvekar",    role: "Teacher Trainer",         centre: ALL, course: "Western Vocals | Guitar | Keyboard",  email: "vedashree@artiumacademy.com", audit: "Reviewer" },
  { name: "Sony S",               role: "Teacher Trainer",         centre: ALL, course: "South Vocals | North Vocals",         email: "sony@artiumacademy.com",      audit: "Reviewer" }
);
/* A teacher whose Functional Role says "Teacher + Auditor" can also fill audits at their centre (but not of their own classes). */
TEAM.filter(p => p.audit === "Auditee" && /auditor/i.test(p.role)).forEach(p => TEAM.push({ ...p, audit: "Auditor" }));
const AUDITORS = TEAM.filter(p => p.audit === "Auditor");
const REVIEWERS = TEAM.filter(p => p.audit === "Reviewer");
const TEACHERS = TEAM.filter(p => p.audit === "Auditee");
const BATCH_TYPES = ["Kids", "Adults", "Mixed"];
// Centre hours by weekday (0 = Sunday). null = weekly off. Batches run hourly within these hours.
const HOURS = { 0: [8, 16], 1: null, 2: [13, 21], 3: [13, 21], 4: [13, 21], 5: [13, 21], 6: [13, 21] };

/* Every teacher should be audited this many times a month (drives the home page targets). */
const AUDITS_PER_TEACHER_PER_MONTH = 2;

/* Leaderboard weighting. Each teacher's average is blended with the overall average as if they
   had this many extra audits at the overall average, so a teacher with one great audit can't top
   the board. The more audits a teacher has, the closer their weighted score gets to their own average. */
const LEADERBOARD = { priorAudits: 3 };

/* Automatic referral to the academic team — placeholder rules, change any time.
   Keep in sync with REFERRAL_RULES in Code.gs (the server re-checks). */
const REFERRAL_RULES = {
  minScorePct: 60,     // refer if score % is below this
  zeroRatingsLimit: 4  // refer if this many items or more are rated 0
};

/* =========================================================
   CHECKLIST — from "Audit Checklist | Centre Manager" › Omkar tab
   ========================================================= */
const CHECKLIST = [
  { id: "A", title: "Class Readiness", items: [
    { id: "A1", p: "Class starts and ends on time; setup doesn't eat into teaching time",
      look: "Teaching begins within the first five minutes; tuning (in case of 1st class of the day) and books are sorted before learners settle" },
    { id: "A2", p: "Learning resources are ready and utilised",
      look: "Instruments, books, stands and audio/video are available and accessible, and used during the class wherever applicable." }
  ]},
  { id: "B", title: "Opening the Class", items: [
    { id: "B1", p: "Teacher recaps the previous class",
      look: "Asks learners what they learned last class, or briefly revisits it, before starting the day's agenda (listed topics on the dashboard)" },
    { id: "B2", p: "Teacher checks in on homework / practice since the last class",
      look: ["Asks each learner what they practised (generally homework, and any extra mile the student has gone)",
             "Asks if they tried anything new and if they found anything difficult",
             "Asks them to demonstrate what they learned / practised / explored",
             "Offers constructive feedback on the homework and classwork done"] },
    { id: "B3", p: "Today's learning objective is stated",
      look: ["Teacher tells learners what they will learn or work on today",
             "Clearly displays / writes the lesson objectives on the screen, whiteboard, chart paper or posters"] }
  ]},
  { id: "C", title: "Teacher Demeanour", items: [
    { id: "C1", p: "Teacher greets each learner by name",
      look: "Individual greeting on arrival or at the start; uses learners' names during class" },
    { id: "C2", p: "Teacher is patient with mistakes and repeated questions",
      look: "No raised voice, sighs or visible irritation; doesn't take over the instrument or sing over the learner; lets the learner try again" }
  ]},
  { id: "D", title: "Teaching & Individual Attention", items: [
    { id: "D1", p: "Teacher demonstrates before asking learners to try",
      look: "Shows the part first, often in small chunks, then the learner attempts it" },
    { id: "D2", p: "Teacher adapts when a learner struggles",
      look: "After 2 to 3 failed attempts, the teacher changes approach: slows down, breaks it into smaller parts or demonstrates differently (employs visual / sketch / textual / aural / sensory activity prompts as applicable)" },
    { id: "D3", p: "Authentic checks on understanding, avoids 'teacher echo'",
      look: "Asks the learners to sing / play / demonstrate a skill or concept back instead of asking \"understood?\"" },
    { id: "D4", p: "Teacher actively supervises during practice time",
      look: "Moves around the room and checks on each learner; doesn't assign a task and then sit idle or look elsewhere" },
    { id: "D5", p: "Every learner gets a turn and individual attention",
      look: "Each learner sings or plays individually at least once; no learner is skipped or ignored" },
    { id: "D6", p: "No idle time, 100% engagement through the paid class duration",
      look: "No stretch of more than 2 to 3 minutes where learners are waiting with nothing to do, or on 'stand by' while another student is being attended to." }
  ]},
  { id: "E", title: "Feedback", items: [
    { id: "E1", p: "Feedback is given in an encouraging manner",
      look: "Mentions what went well before what to fix; never compares learners or corrects in a mocking way; learner tries again willingly rather than going quiet" },
    { id: "E2", p: "Feedback is specific, not generic",
      look: "Feedback refers to exact topics and gives something objective / concrete for the learner to act on, not just \"good job!\" or \"try again\" (judge specificity, not musical accuracy)" }
  ]},
  { id: "F", title: "Learner Participation", items: [
    { id: "F1", p: "Learners spend most of the class doing, not watching",
      look: "Singing class: learners are singing for more than 50% of the lesson. Instrument class: learners are playing for more than 50% of the lesson. The teacher doesn't do most of the singing or playing, and doesn't lecture for more than 15–20 minutes in a lesson." },
    { id: "F2", p: "Learners ask questions",
      look: "All learners participate actively: discussing, debating or asking questions throughout the class when they are not performing." }
  ]},
  { id: "G", title: "Closing the Class", items: [
    { id: "G1", p: "There is a visible win by the end of class: tangible outcomes per class",
      look: "At least one learner can do something at the end that they couldn't at the start" },
    { id: "G2", p: "Teacher recaps what was covered",
      look: "Summarises the class, or asks learners to summarise it" },
    { id: "G3", p: "Teacher discusses the practice plan with the learner",
      look: "Goes through what to practise, how and how often, and checks the learner understood; doesn't just post it on the app" }
  ]},
  { id: "H", title: "Learner Check (ask 1 to 2 learners after class)", items: [
    { id: "H1", p: "Learner can explain what they learned today",
      look: "The learners describe the day's learning in their own words" },
    { id: "H2", p: "Learner knows what to practise at home",
      look: "Can say what they'll practise, and roughly why and how" }
  ]}
];
const ITEMS = CHECKLIST.flatMap(s => s.items.map(i => ({ ...i, section: s.id + ". " + s.title })));
const RATINGS = [
  { v: "2",  label: "Consistently" },
  { v: "1",  label: "Partly" },
  { v: "0",  label: "Not observed" },
  { v: "NA", label: "Not applicable", short: "N/A" }
];

/* =========================================================
   SHARE INSIGHTS — turn an audit's notes into a learning email for other teachers
   ========================================================= */
// Who sees the "Share insights" button. The server checks the same list (SHARE_INSIGHTS_BY in Code.gs).
const SHARE_INSIGHTS_BY = ["Omkar Shirsat", "Dipali Modhvadia", "Padma Priya"];
// How many points are picked automatically for each group (what worked well / areas to strengthen).
const SHARE_PICK_PER_GROUP = 3;
// For each checklist item: a short heading, the recommended action, and the "what to avoid" heading used in Classroom lessons.
const INSIGHT_TEXT = {
  A1: { label: "Starting on time", action: "Always start and end classes on time.", avoid: "Starting late" },
  A2: { label: "Learning resources", action: "Have the resources ready and use them in class.", avoid: "Resources missing or unused" },
  B1: { label: "Recap of the previous class", action: "Begin each class by recapping the previous one.", avoid: "No recap of the previous class" },
  B2: { label: "Homework check-in", action: "Check each learner's homework at the start of class.", avoid: "Skipping the homework check-in" },
  B3: { label: "Today's learning objective", action: "State today's learning objective at the start.", avoid: "No learning objective for the day" },
  C1: { label: "Greeting learners by name", action: "Greet every learner by name.", avoid: "Not greeting learners by name" },
  C2: { label: "Patience with mistakes", action: "Stay patient and let learners try again.", avoid: "Impatience with mistakes" },
  D1: { label: "Demonstrating first", action: "Demonstrate first, then let learners try.", avoid: "Not demonstrating first" },
  D2: { label: "Adapting when a learner struggles", action: "When a learner struggles, change your approach.", avoid: "Not adapting when a learner struggles" },
  D3: { label: "Checking understanding", action: "Ask learners to show it back instead of asking \"understood?\"", avoid: "Not checking understanding" },
  D4: { label: "Supervising practice time", action: "Supervise actively during practice time.", avoid: "Leaving practice time unsupervised" },
  D5: { label: "Individual attention", action: "Give every learner an individual turn.", avoid: "Learners missing individual attention" },
  D6: { label: "No idle time", action: "Keep every learner engaged throughout the class.", avoid: "Learners waiting with nothing to do" },
  E1: { label: "Encouraging feedback", action: "Encourage first, then correct.", avoid: "Discouraging feedback" },
  E2: { label: "Specific feedback", action: "Make feedback specific.", avoid: "Moving on without specific feedback" },
  F1: { label: "Learners doing, not watching", action: "Let learners do most of the singing or playing.", avoid: "Learners watching more than doing" },
  F2: { label: "Learners asking questions", action: "Encourage learners to ask questions.", avoid: "Learners not asking questions" },
  G1: { label: "A visible win", action: "End every class with a visible win.", avoid: "No visible win by the end of class" },
  G2: { label: "Recap at the end", action: "Recap what was covered before the class ends.", avoid: "No recap at the end" },
  G3: { label: "Practice plan", action: "Go through the practice plan with each learner.", avoid: "No practice plan discussed" },
  H1: { label: "Learners explaining today's learning", action: "Make sure learners can explain what they learned.", avoid: "Learners unable to explain the day's learning" },
  H2: { label: "Learners knowing what to practise", action: "Make sure learners know what to practise at home.", avoid: "Learners unsure what to practise" }
};
