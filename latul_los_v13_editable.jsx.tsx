import { useState, useEffect, createContext, useContext } from "react";

const saffron = "#FF6B35";
const gold = "#F4A726";
const green = "#2D7D46";
const blue = "#1A4B8C";
const dark = "#0F1923";
const card = "#1A2535";
const cardLight = "#212F42";
const text = "#E8EDF4";
const muted = "#7A8FA6";

const sections = [
  { id: "identity", label: "👑 Identity", icon: "👑" },
  { id: "schedule", label: "🌅 Schedule", icon: "🌅" },
  { id: "study", label: "📚 Study", icon: "📚" },
  { id: "health", label: "💪 Health", icon: "💪" },
  { id: "digital", label: "💻 Digital", icon: "💻" },
  { id: "money", label: "💰 Money", icon: "💰" },
  { id: "weekly", label: "📅 Weekly", icon: "📅" },
  { id: "tracker", label: "📋 Tracker", icon: "📋" },
  { id: "scorecard", label: "🏆 Scorecard", icon: "🏆" },
  { id: "ideas", label: "💡 Ideas", icon: "💡" },
  { id: "metrics", label: "📐 Metrics", icon: "📐" },
  { id: "checklist", label: "✅ Checklist", icon: "✅" },
];

// ============ DEFAULT CONTENT (used only if nothing saved yet) ============

const DEFAULTS = {
  identityStatement: "Main yoga trainer haan.\nMain disciplined aspirant haan.\nMain Nishkam Karam karda haan.\nMera pehla mission ADO + Patwari + AFO Selection hai.\nHar roz meri routine meri selection, sehat, character, te future nu mazboot karegi.",

  morningAffirmation: "Main aaj sirf ONE task te full focus karaanga. Mera karam mere haath, phal prabhu de haath.",
  eveningAffirmation: "Aaj jo bhi hoya, theek hoya. Kal fir behtar karaanga. All Is Well.",

  priorityOrder: [
    "🎯 ADO + Patwari + AFO Selection (The Ultimate Target)",
    "💪 Health & Recovery",
    "❤️ Me Time",
    "🎥 YouTube (only after exam tasks done)",
    "💻 Digital Productivity & Skills (only after exam tasks done)",
    "🎮 Entertainment",
  ],

  lifeVision: [
    { icon: "💵", label: "Paisa", sub: "₹50,000 Min Salary", color: gold },
    { icon: "🧘", label: "Healthy Fit", sub: "Body + Mind peak", color: green },
    { icon: "🌸", label: "Happy", sub: "Calm + Clear", color: "#E91E8C" },
    { icon: "👑", label: "Character", sub: "Strong + Honest", color: saffron },
    { icon: "🌾", label: "Sewa Work", sub: "Yoga + Community", color: blue },
  ],

  philosophyCodes: [
    "Only I can change my life. No one else can do it for me.",
    "Champion = Recovery after failure. Resilience defines identity.",
    "Don't wait for perfect time. Execution starts exactly where you are.",
    "Best preparation for tomorrow = Best work today.",
    "If it doesn't challenge you, it won't change you.",
    "Work for a cause, not applause. Let results make the noise.",
    "Express, don't impress. Stay transparent and honest.",
    "Everything happens for betterment. Trust the process.",
    "Life is a gift. Celebrate it with unshakeable discipline.",
    "Keep growing without fear. Fear is illusion; progress is real.",
    "Focus on today. Live strictly in the present moment.",
    "All Is Well. Clear mind, calm soul, absolute focus.",
  ],

  mindsetRules: [
    { icon: "⚓", title: "Discipline Over Motivation", detail: "Motivation temporary hai, routine permanent. 3:25 AM = table pe baith jao. No debate with alarm." },
    { icon: "🎯", title: "Done > Perfect", detail: "Perfectionism = high-disguise procrastination. Concept done → Next topic. No overthinking." },
    { icon: "🛡️", title: "Comparison Kills Focus", detail: "Sirf yesterday-self se compare karo. Doojeya de profiles scan karna artificial anxiety hai." },
    { icon: "🧱", title: "Fixed Structure > Random Actions", detail: "Schedule deewar te chipkao. Subjects randomly shift karna = strictly banned." },
    { icon: "🧭", title: "Focus on Controllables", detail: "Exam rumors, board shifts — ignore. Focus: agriculture notes + math solutions." },
    { icon: "📊", title: "80/20 Weightage Matrix", detail: "Core 20% topics = 80% marks. PYQs analysis karo, anchor high-yield topics." },
    { icon: "🔄", title: "Never Miss Twice", detail: "Ik din miss = rare variance. Do din consecutive miss = bad habit birth. Bounce back instantly." },
    { icon: "🔋", title: "Recovery is Productive", detail: "Yoga Nidra + 90 min nap = high-performance maintenance. Never skip recovery." },
    { icon: "📈", title: "Target-Based Study", detail: "Hours count illusion hai. Count: topics done, MCQs solved, Anki cards created." },
    { icon: "📵", title: "Zero Digital Pollution", detail: "Phone OFF until morning study ends. First dopamine from subject mastery, not scrolling." },
    { icon: "🎯", title: "Single Task Focus", detail: "Ik time te ik hi kaam. Multi-tasking = both tasks weak. Stress-free morning = one fixed task only." },
    { icon: "⏳", title: "Parkinson's Law Guard", detail: "Kaam usni der lainda hai jinna time dao. Last 30 days before exam = hard deadlines per topic, no open-ended study." },
  ],

  eliminationMatrix: [
    "Vehra (Procrastination / Unproductive Sitting)",
    "Money & Job Fear",
    "Inconsistency from roots",
  ],

  antiThugRules: [
    "❌ No Overplanning", "❌ No Productivity Addiction", "❌ No Random Reels",
    "❌ No Perfectionism", "❌ No Exam Hopping", "❌ No Late Night Scrolling", "❌ No Missing Same Habit Twice",
    "❌ No One Subject Overdose (balance all subjects daily)",
  ],

  thugs: [
    { thug: "Mobile Check at 3 AM", trap: "\"Bas 2 minute WhatsApp dekh laan\"", result: "2 min → 20 min, focus khatam", rule: "Study Block 1 complete tak social media band" },
    { thug: "YouTube as Fake Study", trap: "\"Strategy videos dekh reha haan\"", result: "Study = 0, fake productivity feeling", rule: "Study > Notes > MCQs. Motivation binge nahi" },
    { thug: "Overplanning", trap: "Roz nava timetable banana", result: "Planning zyada, execution ghatt", rule: "Monthly review only, daily sirf follow" },
    { thug: "Perfectionism", trap: "\"Sab perfect hove fir start\"", result: "Delay, no action", rule: "Done > Perfect" },
    { thug: "Too Many Skills", trap: "AI+Canva+Excel+Editing ikathe", result: "Kise vich mastery nahi", rule: "One skill at a time" },
    { thug: "Nap Overrun", trap: "Alarm snooze", result: "Evening study gayi", rule: "90 min fixed, hard stop" },
    { thug: "Night Screen Time", trap: "Reels before sleep", result: "Sleep quality down, 3 AM wake hard", rule: "9 PM baad reels nahi" },
    { thug: "Health Optimization Addiction", trap: "New supplements/biohacks weekly", result: "Study time kha janda", rule: "Simple food + sleep + yoga + running" },
    { thug: "Missing MCQs", trap: "Sirf reading", result: "Exam performance weak", rule: "Roz MCQs — non-negotiable" },
    { thug: "Chasing Every Exam", trap: "Patwari+ADO+10 hor exams", result: "Focus divide", rule: "Main target clear rakho" },
    { thug: "Emotional Distractions", trap: "Chats, crush, unnecessary drama", result: "Energy + focus leak", rule: "Chat = reward, not replacement" },
    { thug: "Weekend Waste", trap: "Mon-Fri discipline, Sat-Sun loose", result: "Most dangerous thug of all", rule: "Same wake-up time weekend bhi" },
    { thug: "Single Subject Overdose", trap: "Ik favorite subject vich din kadna", result: "Other subjects weak rahi jaande", rule: "Daily rotation fixed rakho" },
  ],

  goldenRuleQuestions: [
    "Aaj 6 hr study hoi?",
    "Aaj sleep schedule follow hoya?",
    "Aaj phone ne mainu control kita ya main phone nu?",
  ],

  nonIdealDayBackup: [
    { trigger: "Woke up late (missed 3 AM)", plan: "Compress Study Block 1 to highest-yield only: Agriculture MCQs + Punjab GK." },
    { trigger: "Class ran long / no gaps today", plan: "Anki + Current Affairs shift to lunch + evening. Don't skip — just relocate." },
    { trigger: "Sick / low energy", plan: "Emergency Minimum Day only: 20 MCQs + 10 min Anki + Meditation + Sleep on time." },
    { trigger: "Unexpected event ate the evening block", plan: "Protect Quant + Agriculture only (highest weightage)." },
    { trigger: "Mock score badly affects mood", plan: "No same-day deep analysis. Quick scan only, analyze fresh next morning." },
  ],

  consistencyPrinciples: [
    { title: "Never Miss Twice (Hard Rule)", detail: "Ik din miss ho sakda hai. Do din lagatar miss = pattern. Agle din table te baith jao." },
    { title: "Minimum Viable Day > Zero Day", detail: "Emergency Minimum zaroor karo. Streak survive rehni chahidi." },
    { title: "Identity-Based, Not Goal-Based", detail: "\"Main disciplined aspirant haan\" — identity reinforce karo, sirf goal nahi." },
    { title: "Visible Streak Tracking", detail: "Streak dikhdi honi chahidi — breaking the chain painful lagda hai." },
    { title: "Pre-Commitment Over Willpower", detail: "Decision pehlan locked hai. Willpower sirf execution layi." },
    { title: "Environment Removes Friction", detail: "Books/table raat nu hi ready ho jaan." },
    { title: "Two-Day Rule for New Habits", detail: "Naya habit add karde time pehle do din easy version rakho." },
    { title: "Review Without Self-Punishment", detail: "Lagging dikhe taan plan adjust karo, khud nu punish nahi." },
  ],

  schedule: [
    { time: "3:00 AM", activity: "Wake Up", detail: "2 Glasses Copper Water pi ke uth jao. Alarm label: \"ADO chahida ya 3 hor saal?\"", tag: "🌙 Morning", color: "#6B4EFF" },
    { time: "3:02–3:07", activity: "Nishkam Karma", detail: "\"Karam te adhikar, phal te nahi\" — 5 min silent affirmation", tag: "🧘", color: "#6B4EFF" },
    { time: "3:07–3:15", activity: "Running", detail: "Spot Jog / Brisk Run — blood flow tej karo", tag: "🏃", color: "#6B4EFF" },
    { time: "3:15–3:25", activity: "Meditation + Breathing", detail: "Belly → Ribs → Chest", tag: "🧘", color: "#6B4EFF" },
    { time: "3:25–3:27", activity: "Pre-Study Ritual", detail: "5 Breaths + Sankalp + Visualize + Today's ONE task fix karo", tag: "🎯", color: "#6B4EFF" },
    { time: "3:27–4:10", activity: "🌾 Agriculture — New Learning", detail: "Deep Study. Hardest topic pehle. Zero phone interference.", tag: "📖 STUDY", color: green },
    { time: "4:10–4:35", activity: "🌾 Agriculture MCQs", detail: "Padhe hoye topic di validation.", tag: "📖 STUDY", color: green },
    { time: "4:35–5:05", activity: "Punjab GK + Current Affairs", detail: "Learn + Active Recall.", tag: "📖 STUDY", color: green },
    { time: "5:05–5:15", activity: "Bath + Datun", detail: "Full hygiene reset", tag: "🚿", color: saffron },
    { time: "5:15–5:25", activity: "Breakfast", detail: "Milk/Curd + Besan item + Fruit", tag: "🍽️", color: saffron },
    { time: "5:25–5:35", activity: "Ready + Leave", detail: "Kit pack, Tilak, Vastra Dharan", tag: "🚶", color: saffron },
    { time: "5:35–2:00 PM", activity: "CM Yogshala", detail: "Classes + Travel. Breaks: Kegel + Anki × 2.", tag: "🧘 SEVA", color: gold },
    { time: "9:00–10:00", activity: "Snack", detail: "Chana + Peanuts", tag: "🍛", color: gold },
    { time: "2:00–2:15 PM", activity: "Lunch", detail: "Dal + Sabzi + Roti + Salad + Curd", tag: "🍽️ PM", color: blue },
    { time: "2:15–2:30", activity: "Me Time ❤️", detail: "Family / Music / Tea", tag: "💆", color: blue },
    { time: "2:30–4:00", activity: "😴 Nap", detail: "90 Min deep recovery.", tag: "💤", color: blue },
    { time: "4:00–4:10", activity: "Bath + Reset", detail: "Fresh ho jao for evening block", tag: "🚿", color: blue },
    { time: "4:10–4:25", activity: "Deep Breathing + Meditation", detail: "Belly→Ribs→Chest + reset", tag: "🧘", color: blue },
    { time: "4:25–4:30", activity: "Fruit + Strength", detail: "Pushups / Squats / Plank", tag: "💪", color: blue },
    { time: "4:30–5:00", activity: "📊 Quant Concepts", detail: "New math tricks + formula logging", tag: "📖 STUDY", color: green },
    { time: "5:00–5:30", activity: "📊 Quant MCQs", detail: "43-21 problems on rough paper.", tag: "📖 STUDY", color: green },
    { time: "5:30–5:45", activity: "🧩 Reasoning Concepts", detail: "Analogy, Blood Relation, Puzzles", tag: "📖 STUDY", color: green },
    { time: "5:45–6:00", activity: "🧩 Reasoning MCQs", detail: "Timed practice", tag: "📖 STUDY", color: green },
    { time: "6:00–6:15", activity: "📖 English Concepts", detail: "Grammar + Vocab", tag: "📖 STUDY", color: green },
    { time: "6:15–6:30", activity: "📖 English Practice", detail: "RC passages + error tracking", tag: "📖 STUDY", color: green },
    { time: "6:30–6:40", activity: "💻 Computer Concepts", detail: "IT / Computer logic", tag: "📖 STUDY", color: green },
    { time: "6:40–6:50", activity: "💻 Computer MCQs", detail: "Practice + error notes", tag: "📖 STUDY", color: green },
    { time: "6:50–7:10", activity: "Punjab GK Revision", detail: "Recall, no new content", tag: "📖 STUDY", color: green },
    { time: "7:10–7:30", activity: "Punjab GK MCQs", detail: "Lock memory with practice", tag: "📖 STUDY", color: green },
    { time: "7:30–7:40", activity: "🌅 Sunset Walk", detail: "Mindful walk", tag: "🌿", color: "#2D7D46" },
    { time: "7:40–8:00", activity: "Me Time ❤️", detail: "Relax. (Kabhi-kabhi: Mandir visit)", tag: "💆", color: "#2D7D46" },
    { time: "8:00–8:20", activity: "YouTube Workflow", detail: "ONLY if all exam tasks done.", tag: "🎥", color: "#2D7D46" },
    { time: "8:20–8:30", activity: "Digital Skill", detail: "ONLY if all exam tasks done.", tag: "💻", color: "#2D7D46" },
    { time: "8:30–9:00", activity: "Dinner", detail: "Light meal. Bhara pet nahi sona.", tag: "🍽️", color: "#2D7D46" },
    { time: "9:00–9:05", activity: "Planning + Journal", detail: "Tomorrow ka ONE task fix karo.", tag: "📋", color: "#6B4EFF" },
    { time: "9:05–9:10", activity: "📿 Geeta — 1 Page", detail: "Daily 1 page padho.", tag: "📿", color: gold },
    { time: "9:10–9:18", activity: "Night Meditation", detail: "Deep sleep preparation", tag: "🧘", color: "#6B4EFF" },
    { time: "9:18–9:25", activity: "🌙 Ida Nadi Activation", detail: "Left-side lie down OR Nadi Shodhana", tag: "🌬️", color: "#6B4EFF" },
    { time: "9:25–9:28", activity: "Gratitude + Affirmations", detail: "Evening affirmation repeat.", tag: "🙏", color: "#6B4EFF" },
    { time: "9:28–9:30", activity: "Sleep Prep", detail: "Phone OFF. Left-side posture.", tag: "😴", color: "#6B4EFF" },
    { time: "9:30 PM", activity: "💤 Sleep", detail: "6.5h deep cellular repair.", tag: "🌙", color: "#6B4EFF" },
  ],

  subjectAllocation: [
    { label: "🌾 Agriculture", time: "1 hr 13 min", note: "3:27-4:10 + 4:10-4:35 + GK overlap excluded", color: green },
    { label: "🏛️ Punjab GK + Current Affairs", time: "55 min", note: "4:35-5:05 new + 6:50-7:30 revision", color: "#9C27B0" },
    { label: "📊 Quant", time: "1 hr", note: "4:30-5:00 concepts + 5:00-5:30 MCQs", color: gold },
    { label: "🧩 Reasoning", time: "30 min", note: "5:30-5:45 concepts + 5:45-6:00 MCQs", color: blue },
    { label: "📖 English", time: "30 min", note: "6:00-6:15 concepts + 6:15-6:30 practice", color: "#E91E8C" },
    { label: "💻 Computer (ICT)", time: "20 min", note: "6:30-6:50 — low time, high weightage", color: saffron },
    { label: "🎴 Anki (portable)", time: "~20-30 min", note: "Class gaps + breaks", color: "#FF5722" },
    { label: "🎥 YouTube + Skill", time: "20 min (conditional)", note: "Only if exam tasks finished", color: "#00BCD4" },
    { label: "❤️ Me Time (total)", time: "35 min", note: "2:15-2:30 PM + 7:40-8:00 PM", color: "#E91E8C" },
  ],

  nadiActivation: [
    { title: "☀️ Surya Nadi (Right Nostril) — Before Something Important", color: saffron, when: "Mock tests, exams, high-focus study blocks", methods: ["Lie/sit on LEFT side briefly, or block left nostril, breathe through right only — 5-10 rounds", "Activates alertness, energy — ideal before Quant/Reasoning or exam day"] },
    { title: "🌙 Ida Nadi (Left Nostril) — At Night", color: "#6B4EFF", when: "Before sleep, 9:18-9:25 PM slot", methods: ["Lie on LEFT side (fetal position) — calms mind", "Nadi Shodhana: close right nostril, breathe ONLY left for 10-15 min", "Armpit Trick: lie on right side, press right fist into left armpit", "End evening session breathing right-side-last to balance"] },
  ],

  preStudyRitual: ["5 Deep Breaths", "Sankalp", "Visualize Selection", "Open Mind Map", "Identify Keywords", "Set Target", "Phone Silent", "Deep Work Start"],

  pomodoroProtocol: [
    { mode: "Deep Subject (Agriculture, Quant new concepts)", rule: "50 min focus → 10 min break" },
    { mode: "Lighter Subject (MCQs, Revision, GK)", rule: "25 min focus → 5 min break" },
    { mode: "Break Rule", rule: "Stand, water, stretch — NO phone/reels during break" },
    { mode: "Overdo Guard", rule: "After 2 Pomodoros same subject → forced switch" },
  ],

  studyFramework: ["Big Picture", "Topic Breakdown", "Keyword Notes", "Detailed Study", "Question Yourself", "Active Recall", "Write From Memory", "MCQs", "PYQs", "Flashcards", "1 Page Notes", "Teach Wall", "Voice Note", "Revision Sheet"],

  studyHacks: [
    { hack: "Topic-End Teach", detail: "Har topic khatam hone te deewar nu explain karo (Teach Wall)" },
    { hack: "Finger/Stylus Fast Revision", detail: "Notes te finger naal fast scan, har line 2-3 sec" },
    { hack: "Sectional Tests (Topic-End)", detail: "Har major topic khatam hone te sectional test do" },
    { hack: "Separate Short-Notes Copy", detail: "Ultra-condensed 1-liners, sirf final revision layi" },
    { hack: "PYQ + Mistake Book (Combined)", detail: "Ik hi copy vich PYQs te mistakes record karo" },
    { hack: "Write-by-Deadline Revision", detail: "Likh ke revision karo, har topic da deadline fix karo" },
    { hack: "Emotion-Tagged Notes", detail: "Mushkil topics te emoji/music memory tag laga do" },
    { hack: "Sidhasana for Short Tasks", detail: "Chhote tasks Sidhasana posture vich karo" },
    { hack: "Click/Note Reminders", detail: "Important cheez turant note/reminder click karo" },
    { hack: "Buffer Zone (Daily)", detail: "Roz 15-20 min unscheduled buffer rakho" },
    { hack: "Summary Sheet Post-Study", detail: "Session khatam hon baad summary sheet banao" },
    { hack: "Cross-Disciplinary Linking", detail: "Agriculture concepts ko GK naal jodo" },
    { hack: "Instrumental Study Playlist", detail: "Lyrics-free music deep-focus blocks layi" },
    { hack: "Visual Aids + Diagrams", detail: "Process topics diagram bana ke yaad rakho" },
    { hack: "Milestone Reward System", detail: "Har milestone te chhota self-reward" },
    { hack: "Gamify Daily Targets", detail: "Kal de score nu beat karna hai" },
    { hack: "Quant Fundamentals Refresh", detail: "Tables/squares/cubes/% apna recurring category" },
    { hack: "Peer/Group Discussion", detail: "Kabhi-kabhi mushkil topic discuss karo" },
    { hack: "Post-Nap Recap", detail: "Nap ke baad recap+summarize step rakho" },
  ],

  examFinalPhase: [
    { rule: "5x Revision Before Exam", detail: "Har core topic ghatt to ghatt 5 vaar revise karo" },
    { rule: "Parkinson's Law — Last 30 Days", detail: "Har topic di hard deadline fix karo" },
    { rule: "Mixed-Mock Recovery Rule", detail: "Score down jaave taan extra recovery effort lagao" },
  ],

  afoPrelims: ["Static + Current Agriculture: agronomy, soil science, animal husbandry, horticulture, govt schemes", "Mock tests regularly — speed + accuracy", "Tough question pe atak ke time waste na karo"],
  afoMains: ["PYQs deeply analyze karo", "English typing practice zaroori", "Time management strict", "Strategic skip karo"],
  afoTopperTips: [
    { tip: "Self-Study Foundation", detail: "Coaching madad karda hai par self-study hi foundation" },
    { tip: "Neglected Subjects Coverage", detail: "Forestry te Sericulture nu poora time deo" },
    { tip: "Major Crops Deep Dive", detail: "Major fruits + vegetables in-depth coverage" },
    { tip: "Reasoning Start Point", detail: "Inequality, Syllogism, Blood Relations pehle" },
    { tip: "Quant Priority", detail: "Arithmetic + DI — sab ton zyada weightage" },
    { tip: "Overlap Exam Strategy", detail: "Patwari + ADO + AFO syllabi overlap karde" },
  ],

  agricultureChecklist: ["Lecture watched", "Detailed Notes made", "Short Notes condensed", "Active Recall done", "MCQs practiced", "PYQs analyzed", "Voice Notes recorded", "Revision Sheet ready"],

  subjectRatios: [
    { subject: "🌾 Agriculture", new: 45, mcq: 30, rev: 25 },
    { subject: "🏛️ Punjab GK", new: 20, mcq: 40, rev: 40 },
    { subject: "📰 Current Affairs", new: 30, mcq: 30, rev: 40 },
    { subject: "📊 Quant", new: 30, mcq: 70, rev: 0 },
    { subject: "🧩 Reasoning", new: 20, mcq: 80, rev: 0 },
    { subject: "📖 English", new: 30, mcq: 70, rev: 0 },
    { subject: "💻 Computer", new: 40, mcq: 60, rev: 0 },
  ],

  ankiCardRules: [
    { rule: "Card Creation Rule", detail: "1 Concept/Fact = 1 Card. Never long paragraph cards." },
    { rule: "Cloze Deletion", detail: "Formulas/dates → Fill-in-the-blank cards" },
    { rule: "Card Formula", detail: "Question → Answer → Real Example" },
    { rule: "Review Timing", detail: "Class breaks ya lunch ton pehla" },
    { rule: "Priority Order", detail: "Weak topics hamesha pehla hit karna" },
  ],

  memorySystem: [
    { method: "Feynman Technique", use: "Deewar nu explain karo (Teach Wall)" },
    { method: "Story Method", use: "Funny/emotional stories banao" },
    { method: "Memory Palace", use: "Home/Village/College raste te info map" },
    { method: "Keyword Linking", use: "Purani info naal navi connect karo" },
    { method: "Mnemonics", use: "Weird + visual + emotional shortcuts" },
  ],

  dietSystem: [
    { meal: "Breakfast", food: "Milk/Curd + Besan item + Fruit", icon: "🌅" },
    { meal: "Snack (9-10 AM)", food: "Chana + Peanuts", icon: "🫘" },
    { meal: "Lunch", food: "Dal + Sabzi + Roti + Salad + Curd", icon: "🍛" },
    { meal: "Evening", food: "Fruit + Peanuts", icon: "🍎" },
    { meal: "Dinner", food: "Light meal only", icon: "🌙" },
  ],

  healthHabits: ["🏃 Running (Daily)", "🧘 Meditation (Morn+Eve+Night)", "🌬️ Deep Breathing", "💪 Kegel (Break 1+2)", "⬆️ Pushups", "⬇️ Squats", "🛤️ Plank", "🧱 Wall Hold", "🌅 Sunrise (2-5 min)", "🌇 Sunset Walk", "😴 Nap 90 min", "👃 Nose Breathing", "🦷 Datun (Morning)"],

  postureSystem: [
    { situation: "Study", rule: "Feet flat + Neutral spine + Screen at eye level" },
    { situation: "Short Tasks", rule: "Sidhasana for focused short tasks" },
    { situation: "Mobile", rule: "Phone up, neck up" },
    { situation: "Walking", rule: "Tall head, confident stride" },
    { situation: "Meditation", rule: "Straight spine, Siddhasana preferred" },
    { situation: "Every 40 min", rule: "Stand up, 10 shoulder rolls" },
    { situation: "After 2 hrs", rule: "Legs up wall 3 min" },
    { situation: "Sleep", rule: "Back / Left side. Head North or East." },
  ],

  sexualHealth: [
    { item: "Kegel Exercises", detail: "2-3 sets/day — embedded in class breaks" },
    { item: "Sleep Consistency", detail: "Fixed timing — hormone regulation depends on this" },
    { item: "Regular Exercise", detail: "Running + yoga + bodyweight" },
    { item: "Nutrition", detail: "Protein + fruits + veggies + water" },
    { item: "Compulsive Stimulation Guard", detail: "Excessive porn/stimulation avoid karo" },
    { item: "Sunrise + Sunset Exposure", detail: "2-5 min each — circadian support" },
  ],

  digitalTools: [
    { tool: "GPT", purpose: "Notes, MCQs, Anki card generation", color: green },
    { tool: "OneNote", purpose: "Knowledge Hub — Cornell method", color: blue },
    { tool: "Anki", purpose: "Spaced repetition revision engine", color: gold },
    { tool: "Excel", purpose: "Productivity tracking + financial logs", color: "#4CAF50" },
    { tool: "Canva", purpose: "YouTube thumbnails + design", color: "#E91E8C" },
    { tool: "AI Tools", purpose: "Speed up workflows", color: saffron },
  ],

  digitalRules: ["Notifications completely OFF during study", "No random scrolling / reels", "Monthly digital cleanup", "One skill at a time", "Phone locked away during morning study", "Important reminders: click/note instantly"],

  youtubeSystem: [
    { day: "Monday", task: "Idea", color: "#9C27B0" },
    { day: "Tuesday", task: "Research", color: blue },
    { day: "Wednesday", task: "Script", color: green },
    { day: "Thursday", task: "Record", color: saffron },
    { day: "Friday", task: "Edit", color: gold },
    { day: "Saturday", task: "Thumbnail", color: "#E91E8C" },
    { day: "Sunday", task: "Upload 🚀", color: "#00BCD4" },
  ],

  moneyJars: [
    { jar: "Daily Jar", amount: "₹1,500", rule: "₹50/day hard cap", color: green },
    { jar: "Shizuka/Friend Jar", amount: "₹300", rule: "Dedicated focus", color: "#E91E8C" },
    { jar: "Fun Jar", amount: "₹300", rule: "Bas masti limit ch", color: gold },
    { jar: "Learning Jar", amount: "₹200", rule: "Resources only", color: blue },
    { jar: "Saving Jar", amount: "₹2,620", rule: "Emergency ONLY. Never touch.", color: saffron },
  ],

  weeklySystem: [
    { day: "Monday", focus: "Full Rotation Engine", detail: "Agriculture + Quant + All subjects. YouTube: Idea day." },
    { day: "Tuesday", focus: "Full Rotation Engine", detail: "Agriculture + Quant. YouTube: Research day." },
    { day: "Wednesday", focus: "Full Rotation Engine", detail: "Agriculture + Quant. YouTube: Script day." },
    { day: "Thursday", focus: "Full Rotation Engine", detail: "Agriculture + Aptitude domains. YouTube: Record day." },
    { day: "Friday", focus: "Full Rotation Engine", detail: "All subjects. YouTube: Edit day." },
    { day: "Saturday", focus: "🎯 MOCK TEST NIGHT", detail: "Fully normal day → 8:00-10:00 PM Full Mock Test. Surya Nadi activation before mock.", highlight: true },
    { day: "Sunday", focus: "🔄 REVISION + AUDIT + ANALYSIS DAY", detail: "Saturday's mock analysis. Full week revision, Anki, PYQs. Power Hour.", highlight: true },
  ],

  weeklyMisc: [
    { item: "🌱 Gardening", freq: "Weekly", slot: "Sunday Me Time window" },
    { item: "👨‍👩‍👦 Family Time", freq: "Weekly", slot: "Sunday — flexible" },
    { item: "🎨 Creative Time", freq: "Weekly", slot: "Sunday — free choice" },
    { item: "🛕 Mandir Visit", freq: "Kabhi-kabhi", slot: "Evening Me Time slot" },
  ],

  monthlySystem: [
    { item: "⚖️ Weight Check", detail: "Track trend, not daily fluctuation" },
    { item: "🏠 Environment Upgrade", detail: "Desk, lighting, room refresh" },
    { item: "📖 Revision Day (Full)", detail: "Last Sunday — entire month syllabus scan" },
    { item: "📊 Progress Review", detail: "Marks trend, mock score trend" },
    { item: "🔀 Interleaved Practice Day", detail: "All subjects' MCQs mixed in ONE sitting" },
    { item: "🎯 Theme Week (Optional)", detail: "Deep-dive a neglected subject" },
    { item: "🔍 Study Habit Audit", detail: "Adjust technique based on what works" },
  ],

  weeklyReviewAgenda: [
    { step: "Pages/Content Read Check", detail: "Actual coverage vs weekly goal" },
    { step: "Lecture/Topic Completion Count", detail: "Planned vs actual" },
    { step: "Active Recall Time Check", detail: "Planned vs actual time" },
    { step: "Mock Test Performance", detail: "Strength + weak areas" },
    { step: "Adjust Next Week's Goals", detail: "Target ya extra session add karo" },
    { step: "Plan Revision Focus", detail: "Weak topics ko revision focus banao" },
    { step: "Reflection", detail: "Honest 2-3 line note" },
  ],

  checklistItems: [
    "Meditation (Morning + Night)", "Deep Breathing", "🌾 Agriculture topic done",
    "📊 Quant lecture + MCQs (solved)", "🧩 Reasoning MCQs", "📖 English Vocab + Grammar",
    "Punjab GK Revision + MCQs", "Current Affairs quick check", "MCQs batch done",
    "PYQs analyzed", "Anki Old Cards reviewed", "10-15 New Anki Cards created",
    "Voice Notes recorded", "Short Notes (1 Page per topic)", "Active Recall session",
    "Water goal 3-4L met", "Walking (Lunch + Dinner)", "Gratitude Note written",
    "Daily Revision done", "Journal + Tomorrow's ONE task fixed", "📿 Geeta — 1 Page read",
    "Morning + Evening Affirmation said", "Mistake Book entry (if any mistake today)",
  ],

  topperEdgeItems: [
    { item: "PYQ pattern logged", why: "Tells you what to over-prepare" },
    { item: "1 mistake added to Mistake Notebook (re-solved)", why: "Same mistake twice = biggest score leak" },
    { item: "Tomorrow's hardest topic pre-read 5 min", why: "Removes morning friction" },
    { item: "Current Affairs 1-liner in own words", why: "Forces real recall" },
    { item: "No scrolling after 9:25 PM", why: "Protects sleep latency" },
    { item: "Sat at table within 2 min of alarm", why: "Discipline compounding" },
    { item: "Topic-end fast revision done", why: "30-sec recall check catches gaps" },
    { item: "One mnemonic created today", why: "Weird/visual hooks beat rote" },
    { item: "Summary sheet written post-session", why: "Forces synthesis" },
    { item: "Today's score compared to yesterday's", why: "Self-competition compounds" },
  ],

  summer60Tasks: [
    { id: "circadian", icon: "🌅", phase: "Circadian Anchor", time: "05:00 AM", how: "Wake up instantly. No snooze. Phone far from bed. 🕡", max: 10 },
    { id: "strike", icon: "🛩️", phase: "Early Surgical Strike", time: "05:15 AM - 07:15 AM (120 Mins)", how: "No Phone. No Dopamine. Finish your hardest work. 📵", max: 20 },
    { id: "fuel", icon: "🥗", phase: "Clean Fuel Lunch", time: "12:30 PM", how: "No fried/heavy food. Curd rice, khichdi, lassi. 🥣", max: 10 },
    { id: "coolair", icon: "🌬️", phase: "Cool Air Trap Hack", time: "Afternoon Study", how: "No direct cooler blast on face. 🥶", max: 5 },
    { id: "cave", icon: "🕳️", phase: "Cave Mode Block", time: "01:15 PM - 02:45 PM (90 Mins)", how: "Sensory blackout. Tough problems, mock tests. 🚪", max: 15 },
    { id: "reading", icon: "📚", phase: "Fast Reading", time: "Evening (20 Mins)", how: "Read exactly 10 pages at high focus. 📖", max: 10 },
    { id: "microskill", icon: "🛠️", phase: "Micro-Skill Block", time: "Evening (30 Mins)", how: "30 mins to chosen skill. Cross 1 box. 📈", max: 10 },
    { id: "finisher", icon: "🏁", phase: "Finisher Mode Block", time: "09:00 PM - 10:00 PM (60 Mins)", how: "Finish leftover tasks, revise, prep tomorrow. 🔥", max: 10 },
    { id: "scan", icon: "📝", phase: "Mental Day Scan", time: "10:00 PM (10 Mins)", how: "Write mistakes, wins, calculate score. 🖋️", max: 5 },
    { id: "hydration", icon: "💧", phase: "Regular Hydration", time: "All Day Baseline", how: "3.5-4 Liters. Keep bottle in sight. 🚰", max: 5 },
  ],

  monthlyTargetSubjects: ["Quant", "Reasoning", "Agriculture", "English", "Punjabi", "GK", "Computer", "Current Affairs", "Other"],
};

// ============ EDIT MODE CONTEXT ============

const EditModeContext = createContext({ editMode: false, content: DEFAULTS, updateContent: () => {} });
const useEditMode = () => useContext(EditModeContext);

// ============ GENERIC EDITABLE PRIMITIVES ============

function EditPencil({ onClick }) {
  return (
    <button onClick={onClick} style={{ background: gold + "33", border: "1px solid " + gold + "66", color: gold, borderRadius: 6, width: 26, height: 26, fontSize: 12, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      ✏️
    </button>
  );
}

function EditableText({ value, onChange, multiline, style }) {
  const { editMode } = useEditMode();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (!editMode) return <span style={style}>{value}</span>;

  if (editing) {
    const InputTag = multiline ? "textarea" : "input";
    return (
      <span style={{ display: "flex", gap: 4, alignItems: "flex-start", width: "100%" }}>
        <InputTag
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          style={{ flex: 1, background: cardLight, border: "1px solid " + gold, borderRadius: 6, padding: "6px 8px", color: text, fontSize: 12, minHeight: multiline ? 60 : undefined, boxSizing: "border-box" }}
        />
        <button onClick={() => { onChange(draft); setEditing(false); }} style={{ background: green, color: "#fff", border: "none", borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>✓</button>
        <button onClick={() => { setDraft(value); setEditing(false); }} style={{ background: "#FF000033", color: "#FF6B6B", border: "none", borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>×</button>
      </span>
    );
  }

  return (
    <span style={{ display: "flex", gap: 6, alignItems: "center", width: "100%" }}>
      <span style={Object.assign({ flex: 1, background: gold + "0d", borderRadius: 4, padding: "2px 4px" }, style)}>{value}</span>
      <EditPencil onClick={() => setEditing(true)} />
    </span>
  );
}

function EditableListWrapper({ children, onAdd, addLabel }) {
  const { editMode } = useEditMode();
  if (!editMode) return children;
  return (
    <div>
      {children}
      <button onClick={onAdd} style={{ marginTop: 8, background: green + "22", border: "1px solid " + green + "44", color: green, borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", width: "100%" }}>
        + {addLabel || "Add Item"}
      </button>
    </div>
  );
}

function RemoveButton({ onClick }) {
  const { editMode } = useEditMode();
  if (!editMode) return null;
  return (
    <button onClick={onClick} style={{ background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 6, padding: "3px 7px", fontSize: 10, cursor: "pointer", flexShrink: 0 }}>Remove</button>
  );
}

function Tag({ label, color }) {
  return (
    <span style={{ background: color + "22", color: color, border: "1px solid " + color + "44", borderRadius: 4, padding: "1px 7px", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>
      {label}
    </span>
  );
}

function Card({ children, style }) {
  return (
    <div style={{ background: card, borderRadius: 12, padding: "16px", marginBottom: 12, border: "1px solid #ffffff0f", ...style }}>
      {children}
    </div>
  );
}

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <span style={{ fontSize: 28 }}>{icon}</span>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: text }}>{title}</h2>
      </div>
      {subtitle ? <p style={{ margin: 0, color: muted, fontSize: 13 }}>{subtitle}</p> : null}
    </div>
  );
}

// ============ SIMPLE STRING LIST EDITOR (for arrays of plain strings) ============

function EditableStringList({ path, content, updateContent, renderItem, addLabel }) {
  const { editMode } = useEditMode();
  const list = content[path] || [];

  const updateItem = (i, val) => {
    const updated = list.slice();
    updated[i] = val;
    updateContent(path, updated);
  };
  const removeItem = (i) => updateContent(path, list.filter((_, idx) => idx !== i));
  const addItem = () => updateContent(path, list.concat(["New item..."]));

  return (
    <EditableListWrapper onAdd={addItem} addLabel={addLabel}>
      {list.map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", padding: "5px 0" }}>
          <div style={{ flex: 1 }}>
            {renderItem ? renderItem(item, i) : (
              <EditableText value={item} onChange={(v) => updateItem(i, v)} style={{ color: "#B8C7D8", fontSize: 13 }} />
            )}
          </div>
          {editMode ? <RemoveButton onClick={() => removeItem(i)} /> : null}
        </div>
      ))}
    </EditableListWrapper>
  );
}

// ============ OBJECT LIST EDITOR (for arrays of {field: value} objects) ============

function EditableObjectList({ path, content, updateContent, fields, blankItem, renderDisplay, addLabel }) {
  const { editMode } = useEditMode();
  const list = content[path] || [];

  const updateField = (i, field, val) => {
    const updated = list.map((it, idx) => idx === i ? Object.assign({}, it, { [field]: val }) : it);
    updateContent(path, updated);
  };
  const removeItem = (i) => updateContent(path, list.filter((_, idx) => idx !== i));
  const addItem = () => updateContent(path, list.concat([blankItem]));

  if (!editMode) {
    return <div>{list.map((item, i) => <div key={i}>{renderDisplay(item, i)}</div>)}</div>;
  }

  return (
    <div>
      {list.map((item, i) => (
        <div key={i} style={{ background: gold + "0d", border: "1px solid " + gold + "33", borderRadius: 8, padding: "10px", marginBottom: 8 }}>
          {fields.map(f => (
            <div key={f.key} style={{ marginBottom: 6 }}>
              <div style={{ color: muted, fontSize: 10, marginBottom: 2 }}>{f.label}</div>
              <input
                value={item[f.key] || ""}
                onChange={(e) => updateField(i, f.key, e.target.value)}
                style={{ width: "100%", background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "6px 8px", color: text, fontSize: 12, boxSizing: "border-box" }}
              />
            </div>
          ))}
          <button onClick={() => removeItem(i)} style={{ background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer" }}>Remove This Item</button>
        </div>
      ))}
      <button onClick={addItem} style={{ background: green + "22", border: "1px solid " + green + "44", color: green, borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer", width: "100%" }}>
        + {addLabel || "Add Item"}
      </button>
    </div>
  );
}

// ============ MNEMONIC LIBRARY (kept as reference, not edited — too large) ============

const mnemonicLibrary = [
  { name: "Method of Loci (Memory Palace)", steps: ["Ek jaana-pehchana jagah chunein", "Key spots yaad karein", "Information assign karein", "Path mentally walk karein", "Path follow karke recall karein"] },
  { name: "Acronyms and Acrostics", steps: ["Items ki list banayein", "Initial letter lein", "Word/sentence banayein", "Meaningful banayein", "Yaad karein aur recall karein"] },
  { name: "Visualization", steps: ["Concept identify karein", "Vivid image banayein", "Details/emotions add karein", "Known concept se link karein", "Yaad karein jab zarurat ho"] },
  { name: "Chunking", steps: ["Information divide karein", "Groups mein organize karein", "Subset banayein", "Label karein", "Chunk revise karein"] },
  { name: "Spaced Repetition", steps: ["Points identify karein", "Schedule banayein", "Intervals par review karein", "Test karein", "Intervals adjust karein"] },
  { name: "Peg System", steps: ["Pegs yaad karein", "Info jodein", "Visualize karein", "Recall karein", "Practice karein"] },
  { name: "Mind Mapping", steps: ["Central idea chunein", "Branches dikhayein", "Details add karein", "Colors use karein", "Review karein"] },
  { name: "Keyword Method", steps: ["Foreign word identify karein", "Native word dhundhein", "Image se link karein", "Visualize karein", "Recall karein"] },
  { name: "Storytelling", steps: ["Information ikattha karein", "Kahani banayein", "Emotions add karein", "Sequence karein", "Repeat karein"] },
  { name: "Rhymes and Songs", steps: ["Info chunein", "Rhyme set karein", "Rhythmic banayein", "Practice karein", "Tune se yaad karein"] },
  { name: "Retrieval Practice", steps: ["Topic choose karein", "Test karein", "Gaps identify karein", "Focus karein", "Repeat testing"] },
  { name: "Dual Coding", steps: ["Material chunein", "Visual aids banayein", "Text se link karein", "Saath review karein", "Dono use karke recall"] },
  { name: "Elaborative Interrogation", steps: ["Fact identify karein", "Why poochhein", "Explore karein", "Knowledge se link karein", "Review karein"] },
  { name: "Active Learning", steps: ["Topic choose karein", "Engage karein", "Summarize karein", "Apply karein", "Reflect karein"] },
  { name: "Interleaved Practice", steps: ["Topics choose karein", "Mix karein", "Switch karein", "Connections dhundhein", "Review karein"] },
  { name: "Feedback and Correction", steps: ["Feedback lein", "Mistakes identify", "Correct karein", "Implement karein", "Check karein"] },
  { name: "Meditation and Stress Reduction", steps: ["Shaant jagah dhundhein", "Saans dhyan", "Practice karein", "Stress release", "Focus improve"] },
  { name: "Analogies and Metaphors", steps: ["Concept identify", "Analogy dhundhein", "Explain karein", "Connection banayein", "Review karein"] },
  { name: "Peer Teaching", steps: ["Topic choose", "Explanation prepare", "Sikhayein", "Feedback lein", "Reflect karein"] },
  { name: "Healthy Diet and Hydration", steps: ["Diet plan", "Pani piyein", "Monitor karein", "Brain foods", "Impact assess"] },
  { name: "Use of Technology and Apps", steps: ["Tools identify", "Goals set", "Regular use", "Track progress", "Adjust strategies"] },
  { name: "Role-Playing", steps: ["Scenario select", "Roles assign", "Act out", "Reflect", "Discuss"] },
  { name: "Sensory Association", steps: ["Element identify", "Info se link", "Association banayein", "Recall karein", "Refine karein"] },
  { name: "Change of Scenery", steps: ["Environment choose", "Space set up", "Engage karein", "Impact observe", "Adjust karein"] },
  { name: "Memory Journaling", steps: ["Journal select", "Insights record", "Reflect karein", "Goals set", "Review karein"] },
  { name: "Backward Review", steps: ["Material select", "End se shuru", "Backward review", "Key points identify", "Consolidate karein"] },
  { name: "Personalization", steps: ["Info identify", "Personal relate", "Connection banayein", "Visualize", "Recall karein"] },
  { name: "Overlearning", steps: ["Basics master", "Practice beyond", "Skills refine", "Challenges dhundhein", "Retention ensure"] },
  { name: "Mnemonics with Movement", steps: ["Info identify", "Movement se link", "Practice karein", "Action visualize", "Recall karein"] },
  { name: "Visualization Techniques", steps: ["Concept select", "Image banayein", "Senses incorporate", "Review karein", "Recall karein"] },
  { name: "Progressive Summarization", steps: ["Material read", "Key points highlight", "Summary write", "Refine karein", "Review karein"] },
  { name: "Storytelling and Emotional Connection", steps: ["Info identify", "Story build", "Emotions include", "Elements link", "Recall karein"] },
  { name: "Time Management and Distributed Practice", steps: ["Sessions plan", "Distribute karein", "Goals set", "Monitor karein", "Plan adjust"] },
  { name: "Digital Flashcards with Multimedia", steps: ["App select", "Cards create", "Organize karein", "Review karein", "Track karein"] },
  { name: "Social Learning", steps: ["Group join", "Share karein", "Engage karein", "Seekhein", "Reflect karein"] },
  { name: "Self-Reference Effect", steps: ["Info identify", "Personally relate", "Examples banayein", "Visualize", "Recall karein"] },
  { name: "Gamification", steps: ["Goals set", "Challenges create", "Rewards implement", "Track karein", "Reflect karein"] },
  { name: "Physical Exercise", steps: ["Routine plan", "Brain exercises", "Consistent follow", "Benefits observe", "Adjust karein"] },
  { name: "Memory through Music (Ragas)", steps: ["Raga select", "Basics seekhein", "Practice karein", "Memory enhance", "Reflect karein"] },
  { name: "Narrative Chain", steps: ["Info select", "Chain banayein", "Flow add", "Visuals add", "Recall karein"] },
  { name: "Association Linking", steps: ["Facts identify", "Associations banayein", "Imagery use", "Practice karein", "Review karein"] },
  { name: "Focused Study Sessions", steps: ["Environment set", "Goals define", "Timers use", "Breaks lein", "Reflect karein"] },
  { name: "Semantic Mapping", steps: ["Topic identify", "Map draw", "Concepts link", "Examples add", "Use for revision"] },
  { name: "The Feynman Technique", steps: ["Topic choose", "Simple explain", "Gaps identify", "Material review", "Refine explanation"] },
  { name: "Use of Colors", steps: ["Material select", "Color code", "Patterns banayein", "Review karein", "Recall karein"] },
  { name: "Keyword Mnemonics", steps: ["Keywords select", "Images banayein", "Concepts link", "Visualize", "Recall karein"] },
  { name: "The Pomodoro Technique", steps: ["Task choose", "Timer set 25min", "Focus karein", "Break lein", "Cycle repeat"] },
  { name: "Reflective Writing", steps: ["Topic choose", "Reflections likhe", "Analyze karein", "Insights identify", "Use for learning"] },
  { name: "Cumulative Learning", steps: ["Previous review", "New integrate", "Old-new link", "Understanding unify", "Test knowledge"] },
  { name: "Conceptual Diagrams", steps: ["Concepts identify", "Diagrams draw", "Visually link", "Annotations add", "Use for revision"] },
];

function MnemonicLibrary() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(-1);
  const filtered = mnemonicLibrary.map((m, idx) => Object.assign({}, m, { idx: idx })).filter(m => m.name.toLowerCase().indexOf(search.toLowerCase()) !== -1);

  return (
    <Card>
      <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🧩 MNEMONIC TECHNIQUE LIBRARY (50)</div>
      <div style={{ color: muted, fontSize: 11, marginBottom: 10 }}>Tap any technique to expand its 5-step method. Search to filter.</div>
      <input placeholder="Search technique..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: "100%", background: cardLight, border: "1px solid #ffffff22", borderRadius: 8, padding: "8px 10px", color: text, fontSize: 13, marginBottom: 10, boxSizing: "border-box" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 420, overflowY: "auto" }}>
        {filtered.map((m) => {
          const isOpen = expanded === m.idx;
          return (
            <div key={m.idx} style={{ background: cardLight, borderRadius: 8, overflow: "hidden" }}>
              <div onClick={() => setExpanded(isOpen ? -1 : m.idx)} style={{ padding: "9px 12px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: text, fontSize: 12, fontWeight: 600 }}>{m.idx + 1}. {m.name}</span>
                <span style={{ color: gold, fontSize: 11 }}>{isOpen ? "−" : "+"}</span>
              </div>
              {isOpen ? (
                <div style={{ padding: "0 12px 10px" }}>
                  {m.steps.map((s, j) => (
                    <div key={j} style={{ display: "flex", gap: 6, padding: "3px 0", fontSize: 11, color: muted }}>
                      <span style={{ color: saffron, fontWeight: 700, minWidth: 14 }}>{j + 1}.</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ============ SECTIONS ============

function IdentitySection() {
  const { content, updateContent, editMode } = useEditMode();

  return (
    <div>
      <SectionTitle icon="👑" title="Identity, Mission & Life Philosophy" subtitle="Jadon vi aalas aave — isnu unchi aawaz ch padhna hai!" />

      <div style={{ background: "linear-gradient(135deg, " + saffron + "22, " + gold + "11)", border: "1px solid " + saffron + "44", borderRadius: 14, padding: "20px", marginBottom: 16 }}>
        <div style={{ fontSize: 13, color: gold, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>🔥 IDENTITY STATEMENT</div>
        <EditableText
          value={content.identityStatement}
          onChange={(v) => updateContent("identityStatement", v)}
          multiline
          style={{ fontSize: 15, color: text, lineHeight: 1.8, fontWeight: 600, whiteSpace: "pre-line" }}
        />
      </div>

      <Card style={{ background: gold + "11", border: "1px solid " + gold + "33" }}>
        <div style={{ fontSize: 12, color: gold, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🙏 AFFIRMATION — MORNING & EVENING</div>
        <div style={{ marginBottom: 10 }}>
          <div style={{ color: saffron, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>🌅 Morning:</div>
          <EditableText value={content.morningAffirmation} onChange={(v) => updateContent("morningAffirmation", v)} multiline style={{ color: text, fontSize: 13 }} />
        </div>
        <div>
          <div style={{ color: "#6B4EFF", fontWeight: 700, fontSize: 12, marginBottom: 4 }}>🌙 Evening:</div>
          <EditableText value={content.eveningAffirmation} onChange={(v) => updateContent("eveningAffirmation", v)} multiline style={{ color: text, fontSize: 13 }} />
        </div>
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>👑 MACRO PRIORITY ORDER</div>
        <EditableStringList path="priorityOrder" content={content} updateContent={updateContent} addLabel="Add Priority" />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🪐 LIFE VISION</div>
        <EditableObjectList
          path="lifeVision"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "icon", label: "Icon (emoji)" }, { key: "label", label: "Label" }, { key: "sub", label: "Subtitle" }]}
          blankItem={{ icon: "✨", label: "New Goal", sub: "Details", color: saffron }}
          addLabel="Add Vision Item"
          renderDisplay={(item) => (
            <div style={{ flex: "1 1 140px", background: item.color + "11", border: "1px solid " + item.color + "33", borderRadius: 10, padding: "10px 12px", marginBottom: 8 }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{item.icon}</div>
              <div style={{ color: item.color, fontWeight: 700, fontSize: 13 }}>{item.label}</div>
              <div style={{ color: muted, fontSize: 11 }}>{item.sub}</div>
            </div>
          )}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>💎 LIFE PHILOSOPHY CODES</div>
        <EditableStringList path="philosophyCodes" content={content} updateContent={updateContent} addLabel="Add Philosophy Code" />
      </Card>

      <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🧠 CORE MINDSET RULES</div>
      <Card>
        <EditableObjectList
          path="mindsetRules"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "icon", label: "Icon" }, { key: "title", label: "Title" }, { key: "detail", label: "Detail" }]}
          blankItem={{ icon: "⭐", title: "New Rule", detail: "Detail here" }}
          addLabel="Add Mindset Rule"
          renderDisplay={(rule, i) => (
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: "1px solid #ffffff08" }}>
              <span style={{ fontSize: 18, minWidth: 28 }}>{rule.icon}</span>
              <div>
                <div style={{ color: text, fontWeight: 700, fontSize: 13 }}>{rule.title}</div>
                <div style={{ color: muted, fontSize: 12, marginTop: 2 }}>{rule.detail}</div>
              </div>
            </div>
          )}
        />
      </Card>

      <Card style={{ marginTop: 12 }}>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🛠️ ELIMINATION MATRIX</div>
        <EditableStringList
          path="eliminationMatrix"
          content={content}
          updateContent={updateContent}
          addLabel="Add Item to Eliminate"
          renderItem={(item) => <span style={{ color: "#FF6B6B", fontSize: 13 }}>✕ {item}</span>}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>⚔️ ANTI-THUG RULES</div>
        {!editMode ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {content.antiThugRules.map((rule, i) => (
              <span key={i} style={{ background: "#FF000015", border: "1px solid #FF000030", color: "#FF6B6B", borderRadius: 20, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>{rule}</span>
            ))}
          </div>
        ) : (
          <EditableStringList path="antiThugRules" content={content} updateContent={updateContent} addLabel="Add Anti-Thug Rule" />
        )}
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🚫 HIDDEN THUGS (Schedule Killers)</div>
        <div style={{ color: "#FF6B6B", fontSize: 11, marginBottom: 10 }}>Sab ton vadda khatra laziness nahi — distraction disguised as productivity hai.</div>
        <EditableObjectList
          path="thugs"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "thug", label: "Thug Name" }, { key: "trap", label: "The Trap (what you tell yourself)" }, { key: "result", label: "Result" }, { key: "rule", label: "Counter-Rule" }]}
          blankItem={{ thug: "New Thug", trap: "...", result: "...", rule: "..." }}
          addLabel="Add Thug"
          renderDisplay={(t, i) => (
            <div style={{ padding: "10px 0", borderBottom: "1px solid #ffffff08" }}>
              <div style={{ color: "#FF8A8A", fontWeight: 700, fontSize: 13 }}>{i + 1}. {t.thug}</div>
              <div style={{ color: muted, fontSize: 11, marginTop: 2 }}><span style={{ fontStyle: "italic" }}>{t.trap}</span> → {t.result}</div>
              <div style={{ color: green, fontSize: 12, marginTop: 4 }}>✅ {t.rule}</div>
            </div>
          )}
        />
      </Card>

      <Card style={{ background: gold + "11", border: "1px solid " + gold + "33" }}>
        <div style={{ fontSize: 12, color: gold, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🌙 GOLDEN RULE — Har Raat 9:00 PM</div>
        <EditableStringList path="goldenRuleQuestions" content={content} updateContent={updateContent} addLabel="Add Question" />
        <div style={{ marginTop: 10, color: text, fontSize: 12, fontWeight: 600 }}>Je zyada positive ne → sahi direction vich ja reha hai.</div>
      </Card>

      <Card style={{ background: "#FF6B0010", border: "1px solid #FF6B0030" }}>
        <div style={{ fontSize: 12, color: "#FF9D5C", fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🛟 NON-IDEAL DAY — BACKUP PLANS</div>
        <EditableObjectList
          path="nonIdealDayBackup"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "trigger", label: "Trigger / Situation" }, { key: "plan", label: "Backup Plan" }]}
          blankItem={{ trigger: "New situation", plan: "Backup plan" }}
          addLabel="Add Backup Plan"
          renderDisplay={(b) => (
            <div style={{ padding: "8px 0", borderBottom: "1px solid #ffffff08" }}>
              <div style={{ color: "#FF9D5C", fontWeight: 700, fontSize: 12 }}>⚠️ {b.trigger}</div>
              <div style={{ color: text, fontSize: 12, marginTop: 2 }}>→ {b.plan}</div>
            </div>
          )}
        />
      </Card>

      <Card style={{ background: green + "0d", border: "1px solid " + green + "33" }}>
        <div style={{ fontSize: 12, color: green, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🔗 LONG-RUN CONSISTENCY SYSTEM</div>
        <EditableObjectList
          path="consistencyPrinciples"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "title", label: "Principle" }, { key: "detail", label: "Detail" }]}
          blankItem={{ title: "New Principle", detail: "..." }}
          addLabel="Add Principle"
          renderDisplay={(c) => (
            <div style={{ padding: "9px 0", borderBottom: "1px solid #ffffff08" }}>
              <div style={{ color: text, fontWeight: 700, fontSize: 12 }}>{c.title}</div>
              <div style={{ color: muted, fontSize: 11, marginTop: 2 }}>{c.detail}</div>
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function ScheduleSection() {
  const { content, updateContent, editMode } = useEditMode();
  const [showMock, setShowMock] = useState(false);

  return (
    <div>
      <SectionTitle icon="🌅" title="Daily Master Schedule" subtitle="Pura din is blueprint de hisaab naal" />

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>📋 FULL DAY TIMELINE</div>
        <EditableObjectList
          path="schedule"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "time", label: "Time" }, { key: "activity", label: "Activity" }, { key: "detail", label: "Detail" }, { key: "tag", label: "Tag" }]}
          blankItem={{ time: "00:00", activity: "New Activity", detail: "Detail", tag: "🆕", color: saffron }}
          addLabel="Add Schedule Block"
          renderDisplay={(item) => (
            <div style={{ background: card, borderRadius: 10, padding: "10px 12px", borderLeft: "3px solid " + item.color, display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 6 }}>
              <div style={{ minWidth: 70 }}><div style={{ color: item.color, fontSize: 11, fontWeight: 800 }}>{item.time}</div></div>
              <div style={{ flex: 1 }}>
                <div style={{ color: text, fontWeight: 700, fontSize: 13 }}>{item.activity}</div>
                <div style={{ color: muted, fontSize: 11, marginTop: 2 }}>{item.detail}</div>
              </div>
              <Tag label={item.tag} color={item.color} />
            </div>
          )}
        />
      </Card>

      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>📊 DAILY SUBJECT ALLOCATION</div>
        <Card>
          <EditableObjectList
            path="subjectAllocation"
            content={content}
            updateContent={updateContent}
            fields={[{ key: "label", label: "Subject" }, { key: "time", label: "Time" }, { key: "note", label: "Note" }]}
            blankItem={{ label: "New Subject", time: "0 min", note: "...", color: saffron }}
            addLabel="Add Subject Allocation"
            renderDisplay={(s) => (
              <div style={{ padding: "8px 0", borderBottom: "1px solid #ffffff08" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: text, fontSize: 13 }}>{s.label}</span>
                  <span style={{ color: s.color, fontWeight: 700, fontSize: 13 }}>{s.time}</span>
                </div>
                <div style={{ color: muted, fontSize: 10, marginTop: 1 }}>{s.note}</div>
              </div>
            )}
          />
        </Card>
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🌬️ NADI ACTIVATION SYSTEM</div>
        <Card>
          <EditableObjectList
            path="nadiActivation"
            content={content}
            updateContent={updateContent}
            fields={[{ key: "title", label: "Title" }, { key: "when", label: "When to use" }]}
            blankItem={{ title: "New Nadi Practice", when: "...", color: blue, methods: [] }}
            addLabel="Add Nadi Practice"
            renderDisplay={(n) => (
              <div style={{ background: n.color + "0d", border: "1px solid " + n.color + "33", borderRadius: 8, padding: "10px", marginBottom: 8 }}>
                <div style={{ color: n.color, fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{n.title}</div>
                <div style={{ color: muted, fontSize: 11, marginBottom: 8 }}>When: {n.when}</div>
                {(n.methods || []).map((m, j) => <div key={j} style={{ display: "flex", gap: 8, padding: "4px 0", color: text, fontSize: 12 }}><span style={{ color: n.color }}>•</span><span>{m}</span></div>)}
              </div>
            )}
          />
        </Card>
      </div>
    </div>
  );
}

function StudySection() {
  const { content, updateContent } = useEditMode();
  return (
    <div>
      <SectionTitle icon="📚" title="Study, Memory & Anki System" subtitle="Passive reading allowed nahi. Active execution only." />

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🎯 PRE-STUDY RITUAL</div>
        <EditableStringList path="preStudyRitual" content={content} updateContent={updateContent} addLabel="Add Ritual Step" renderItem={(s, i) => <span style={{ color: text, fontSize: 13 }}>{i + 1}. {s}</span>} />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>⏱️ POMODORO PROTOCOL</div>
        <EditableObjectList path="pomodoroProtocol" content={content} updateContent={updateContent}
          fields={[{ key: "mode", label: "Mode" }, { key: "rule", label: "Rule" }]}
          blankItem={{ mode: "New Mode", rule: "..." }} addLabel="Add Pomodoro Rule"
          renderDisplay={(p) => (<div style={{ padding: "8px 0", borderBottom: "1px solid #ffffff08" }}><div style={{ color: gold, fontWeight: 700, fontSize: 12 }}>{p.mode}</div><div style={{ color: text, fontSize: 13, marginTop: 2 }}>{p.rule}</div></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>📚 STUDY FRAMEWORK STEPS</div>
        <EditableStringList path="studyFramework" content={content} updateContent={updateContent} addLabel="Add Framework Step" renderItem={(s, i) => <span style={{ color: text, fontSize: 12 }}>{i + 1}. {s}</span>} />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>⚡ ADVANCED STUDY HACKS</div>
        <EditableObjectList path="studyHacks" content={content} updateContent={updateContent}
          fields={[{ key: "hack", label: "Hack Name" }, { key: "detail", label: "Detail" }]}
          blankItem={{ hack: "New Hack", detail: "..." }} addLabel="Add Study Hack"
          renderDisplay={(h) => (<div style={{ padding: "8px 0", borderBottom: "1px solid #ffffff08" }}><div style={{ color: gold, fontWeight: 700, fontSize: 12 }}>{h.hack}</div><div style={{ color: text, fontSize: 12, marginTop: 2 }}>{h.detail}</div></div>)}
        />
      </Card>

      <Card style={{ background: "#FF000010", border: "1px solid #FF000030" }}>
        <div style={{ fontSize: 12, color: "#FF6B6B", fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🏁 EXAM FINAL PHASE RULES</div>
        <EditableObjectList path="examFinalPhase" content={content} updateContent={updateContent}
          fields={[{ key: "rule", label: "Rule" }, { key: "detail", label: "Detail" }]}
          blankItem={{ rule: "New Rule", detail: "..." }} addLabel="Add Final Phase Rule"
          renderDisplay={(e) => (<div style={{ padding: "8px 0", borderBottom: "1px solid #ffffff08" }}><div style={{ color: "#FF8A8A", fontWeight: 700, fontSize: 12 }}>{e.rule}</div><div style={{ color: text, fontSize: 12, marginTop: 2 }}>{e.detail}</div></div>)}
        />
      </Card>

      <Card style={{ background: blue + "0d", border: "1px solid " + blue + "33" }}>
        <div style={{ fontSize: 12, color: blue, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🏦 AFO — PRELIMS STRATEGY</div>
        <EditableStringList path="afoPrelims" content={content} updateContent={updateContent} addLabel="Add Prelims Tip" />
      </Card>

      <Card style={{ background: blue + "0d", border: "1px solid " + blue + "33" }}>
        <div style={{ fontSize: 12, color: blue, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🏦 AFO — MAINS STRATEGY</div>
        <EditableStringList path="afoMains" content={content} updateContent={updateContent} addLabel="Add Mains Tip" />
      </Card>

      <Card style={{ background: gold + "0d", border: "1px solid " + gold + "33" }}>
        <div style={{ fontSize: 12, color: gold, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🥇 AFO TOPPER TIPS</div>
        <EditableObjectList path="afoTopperTips" content={content} updateContent={updateContent}
          fields={[{ key: "tip", label: "Tip" }, { key: "detail", label: "Detail" }]}
          blankItem={{ tip: "New Tip", detail: "..." }} addLabel="Add Topper Tip"
          renderDisplay={(t) => (<div style={{ padding: "7px 0", borderBottom: "1px solid #ffffff08" }}><div style={{ color: text, fontWeight: 700, fontSize: 12 }}>{t.tip}</div><div style={{ color: muted, fontSize: 11, marginTop: 2 }}>{t.detail}</div></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🌾 AGRICULTURE COMPLETION CHECKLIST</div>
        <EditableStringList path="agricultureChecklist" content={content} updateContent={updateContent} addLabel="Add Completion Item" renderItem={(item) => <span style={{ color: text, fontSize: 13 }}>✅ {item}</span>} />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>📊 SUBJECT STUDY RATIO</div>
        {content.subjectRatios.map((s, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: text, fontSize: 13 }}>{s.subject}</span>
              <span style={{ color: muted, fontSize: 11 }}>New {s.new}% | MCQs {s.mcq}%{s.rev ? " | Rev " + s.rev + "%" : ""}</span>
            </div>
            <div style={{ display: "flex", height: 6, borderRadius: 4, overflow: "hidden" }}>
              <div style={{ width: s.new + "%", background: green }} />
              <div style={{ width: s.mcq + "%", background: gold }} />
              {s.rev > 0 ? <div style={{ width: s.rev + "%", background: blue }} /> : null}
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🧠 ANKI CARD RULES</div>
        <EditableObjectList path="ankiCardRules" content={content} updateContent={updateContent}
          fields={[{ key: "rule", label: "Rule" }, { key: "detail", label: "Detail" }]}
          blankItem={{ rule: "New Rule", detail: "..." }} addLabel="Add Anki Rule"
          renderDisplay={(r) => (<div style={{ padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: gold, fontWeight: 700, fontSize: 12 }}>{r.rule}: </span><span style={{ color: text, fontSize: 12 }}>{r.detail}</span></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🧠 MEMORY SYSTEM</div>
        <EditableObjectList path="memorySystem" content={content} updateContent={updateContent}
          fields={[{ key: "method", label: "Method" }, { key: "use", label: "How to use" }]}
          blankItem={{ method: "New Method", use: "..." }} addLabel="Add Memory Method"
          renderDisplay={(m) => (<div style={{ padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: gold, fontWeight: 700, fontSize: 13 }}>{m.method}: </span><span style={{ color: muted, fontSize: 13 }}>{m.use}</span></div>)}
        />
      </Card>

      <MnemonicLibrary />
    </div>
  );
}

function HealthSection() {
  const { content, updateContent } = useEditMode();
  return (
    <div>
      <SectionTitle icon="💪" title="Health, Diet & Posture System" subtitle="Sareer theek = Dimaag sharp." />

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🍽️ DIET SYSTEM</div>
        <EditableObjectList path="dietSystem" content={content} updateContent={updateContent}
          fields={[{ key: "meal", label: "Meal" }, { key: "food", label: "Food" }, { key: "icon", label: "Icon" }]}
          blankItem={{ meal: "New Meal", food: "...", icon: "🍽️" }} addLabel="Add Meal"
          renderDisplay={(item) => (<div style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ fontSize: 16 }}>{item.icon}</span><div><span style={{ color: gold, fontWeight: 700, fontSize: 13 }}>{item.meal}: </span><span style={{ color: text, fontSize: 13 }}>{item.food}</span></div></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>💪 DAILY HEALTH HABITS</div>
        <EditableStringList path="healthHabits" content={content} updateContent={updateContent} addLabel="Add Health Habit"
          renderItem={(h) => <span style={{ background: green + "11", border: "1px solid " + green + "22", color: "#A8D8A8", borderRadius: 8, padding: "5px 10px", fontSize: 12 }}>{h}</span>}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🧍 POSTURE SYSTEM</div>
        <EditableObjectList path="postureSystem" content={content} updateContent={updateContent}
          fields={[{ key: "situation", label: "Situation" }, { key: "rule", label: "Rule" }]}
          blankItem={{ situation: "New Situation", rule: "..." }} addLabel="Add Posture Rule"
          renderDisplay={(p) => (<div style={{ display: "flex", gap: 10, padding: "5px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: gold, fontWeight: 700, fontSize: 12, minWidth: 80 }}>{p.situation}</span><span style={{ color: muted, fontSize: 12 }}>{p.rule}</span></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>❤️‍🩹 SEXUAL & HORMONAL HEALTH</div>
        <EditableObjectList path="sexualHealth" content={content} updateContent={updateContent}
          fields={[{ key: "item", label: "Item" }, { key: "detail", label: "Detail" }]}
          blankItem={{ item: "New Item", detail: "..." }} addLabel="Add Item"
          renderDisplay={(s) => (<div style={{ padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: "#E91E8C", fontWeight: 700, fontSize: 12 }}>{s.item}: </span><span style={{ color: text, fontSize: 12 }}>{s.detail}</span></div>)}
        />
      </Card>

      <SleepDebtTracker />

      <Card style={{ background: green + "0d", border: "1px solid " + green + "33" }}>
        <div style={{ fontSize: 12, color: green, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>♻️ HEALTH = EMBEDDED, NOT SEPARATE</div>
        <div style={{ color: text, fontSize: 13 }}>Health alag pillar nahi — study system de andar embedded habit hai.</div>
      </Card>
    </div>
  );
}

function SleepDebtTracker() {
  const [nights, setNights] = useState([7, 7]);
  const updateNight = (idx, val) => {
    const updated = nights.slice();
    updated[idx] = Number(val);
    setNights(updated);
  };
  const isAlert = nights.filter(n => n < 7).length >= 2;
  return (
    <Card style={{ background: isAlert ? "#FF000012" : blue + "0d", border: "1px solid " + (isAlert ? "#FF000040" : blue + "33") }}>
      <div style={{ fontSize: 12, color: isAlert ? "#FF6B6B" : blue, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>😴 SLEEP DEBT TRACKER</div>
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        {nights.map((n, i) => (
          <div key={i} style={{ flex: 1 }}>
            <div style={{ color: muted, fontSize: 11, marginBottom: 4 }}>{i === 0 ? "2 nights ago" : "Last night"}</div>
            <input type="number" step="0.5" value={n} onChange={(e) => updateNight(i, e.target.value)} style={{ width: "100%", background: cardLight, border: "1px solid " + (n < 7 ? "#FF6B6B" : "#ffffff22"), borderRadius: 8, padding: "8px", color: text, fontSize: 14, fontWeight: 700, textAlign: "center", boxSizing: "border-box" }} />
          </div>
        ))}
      </div>
      {isAlert ? <div style={{ background: "#FF000020", border: "1px solid #FF000040", borderRadius: 8, padding: "10px", color: "#FF6B6B", fontWeight: 700, fontSize: 12 }}>🚨 2 nights below 7hrs — early-sleep override tonight.</div> : <div style={{ color: green, fontSize: 12 }}>✅ Sleep on track.</div>}
    </Card>
  );
}

function DigitalSection() {
  const { content, updateContent } = useEditMode();
  return (
    <div>
      <SectionTitle icon="💻" title="Digital, YouTube & Skills System" subtitle="Tech nu weapon banao, distraction nahi." />

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>💻 DIGITAL PRODUCTIVITY TOOLS</div>
        <EditableObjectList path="digitalTools" content={content} updateContent={updateContent}
          fields={[{ key: "tool", label: "Tool" }, { key: "purpose", label: "Purpose" }]}
          blankItem={{ tool: "New Tool", purpose: "...", color: saffron }} addLabel="Add Tool"
          renderDisplay={(t) => (<div style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: t.color, fontWeight: 800, fontSize: 13, minWidth: 70 }}>{t.tool}</span><span style={{ color: muted, fontSize: 13 }}>{t.purpose}</span></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🔒 DIGITAL RULES</div>
        <EditableStringList path="digitalRules" content={content} updateContent={updateContent} addLabel="Add Rule" renderItem={(r) => <span style={{ color: text, fontSize: 13 }}>→ {r}</span>} />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 12, letterSpacing: 1 }}>🎥 YOUTUBE SYSTEM</div>
        <EditableObjectList path="youtubeSystem" content={content} updateContent={updateContent}
          fields={[{ key: "day", label: "Day" }, { key: "task", label: "Task" }]}
          blankItem={{ day: "Day", task: "Task", color: blue }} addLabel="Add Day"
          renderDisplay={(d) => (<div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}><span style={{ color: muted, fontSize: 12, minWidth: 70 }}>{d.day}</span><div style={{ flex: 1, height: 28, background: d.color + "22", border: "1px solid " + d.color + "44", borderRadius: 6, display: "flex", alignItems: "center", paddingLeft: 10 }}><span style={{ color: d.color, fontSize: 12, fontWeight: 700 }}>{d.task}</span></div></div>)}
        />
      </Card>
    </div>
  );
}

function MoneySection() {
  const { content, updateContent } = useEditMode();
  return (
    <div>
      <SectionTitle icon="💰" title="Financial Jars & Budget System" subtitle="Strict jar allocation" />
      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>💰 MONEY JARS</div>
        <EditableObjectList path="moneyJars" content={content} updateContent={updateContent}
          fields={[{ key: "jar", label: "Jar Name" }, { key: "amount", label: "Amount" }, { key: "rule", label: "Rule" }]}
          blankItem={{ jar: "New Jar", amount: "₹0", rule: "...", color: saffron }} addLabel="Add Jar"
          renderDisplay={(jar) => (
            <div style={{ background: jar.color + "11", border: "1px solid " + jar.color + "33", borderRadius: 10, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div><div style={{ color: jar.color, fontWeight: 700, fontSize: 14 }}>{jar.jar}</div><div style={{ color: muted, fontSize: 12, marginTop: 2 }}>{jar.rule}</div></div>
              <div style={{ color: jar.color, fontWeight: 800, fontSize: 18 }}>{jar.amount}</div>
            </div>
          )}
        />
      </Card>
    </div>
  );
}

function MockTrendChart() {
  const [scores, setScores] = useState([62, 68, 71, 75]);
  const [cutoff, setCutoff] = useState(78);
  const updateScore = (i, val) => { const u = scores.slice(); u[i] = Number(val); setScores(u); };
  const addWeek = () => setScores(scores.concat([scores[scores.length - 1] || 0]));
  const removeWeek = () => { if (scores.length > 1) setScores(scores.slice(0, -1)); };
  const maxVal = Math.max.apply(null, scores.concat([cutoff])) + 10;
  const minVal = Math.max(0, Math.min.apply(null, scores.concat([cutoff])) - 10);
  const range = maxVal - minVal || 1;
  const chartH = 140, chartW = 100;
  const points = scores.map((s, i) => { const x = scores.length > 1 ? (i / (scores.length - 1)) * chartW : chartW / 2; const y = chartH - ((s - minVal) / range) * chartH; return x + "," + y; }).join(" ");
  const cutoffY = chartH - ((cutoff - minVal) / range) * chartH;
  const gap = scores[scores.length - 1] - cutoff;
  const velocity = scores.length > 1 ? (scores[scores.length - 1] - scores[0]) / (scores.length - 1) : 0;
  const weeksToTarget = gap < 0 && velocity > 0 ? Math.ceil(-gap / velocity) : null;

  return (
    <Card>
      <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>📈 MOCK SCORE TRENDLINE</div>
      <svg viewBox={"0 0 " + chartW + " " + chartH} style={{ width: "100%", height: 140, background: cardLight, borderRadius: 8 }}>
        <line x1="0" y1={cutoffY} x2={chartW} y2={cutoffY} stroke="#FF6B35" strokeWidth="0.6" strokeDasharray="2,2" />
        <polyline points={points} fill="none" stroke={green} strokeWidth="1.2" />
        {scores.map((s, i) => { const x = scores.length > 1 ? (i / (scores.length - 1)) * chartW : chartW / 2; const y = chartH - ((s - minVal) / range) * chartH; return <circle key={i} cx={x} cy={y} r="1.5" fill={gold} />; })}
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
        {scores.map((s, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{ color: muted, fontSize: 9 }}>Wk{i + 1}</span>
            <input type="number" value={s} onChange={(e) => updateScore(i, e.target.value)} style={{ width: 44, background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "4px", color: text, fontSize: 11, textAlign: "center" }} />
          </div>
        ))}
        <div style={{ display: "flex", gap: 4, alignSelf: "flex-end" }}>
          <button onClick={addWeek} style={{ background: green + "22", border: "1px solid " + green + "44", color: green, borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>+wk</button>
          <button onClick={removeWeek} style={{ background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 6, padding: "4px 8px", fontSize: 11, cursor: "pointer" }}>-wk</button>
        </div>
      </div>
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: muted, fontSize: 11 }}>Cutoff Estimate:</span>
        <input type="number" value={cutoff} onChange={(e) => setCutoff(Number(e.target.value))} style={{ width: 50, background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "4px", color: text, fontSize: 11, textAlign: "center" }} />
      </div>
      <div style={{ marginTop: 10, padding: "10px", background: gap >= 0 ? green + "11" : "#FF6B0011", borderRadius: 8, border: "1px solid " + (gap >= 0 ? green + "33" : "#FF6B0033") }}>
        <div style={{ color: gap >= 0 ? green : "#FF9D5C", fontWeight: 700, fontSize: 13 }}>{gap >= 0 ? "✅ " + gap + " above cutoff" : "⚠️ " + Math.abs(gap) + " below cutoff"}</div>
        <div style={{ color: muted, fontSize: 11, marginTop: 4 }}>Velocity: {velocity > 0 ? "+" : ""}{velocity.toFixed(1)}/week{weeksToTarget ? <span> — ~{weeksToTarget} weeks to cross</span> : null}</div>
      </div>
    </Card>
  );
}

function WeeklyReviewTracker() {
  const [rows, setRows] = useState([{ subject: "", planned: "", actual: "" }]);
  const updateRow = (i, field, val) => { const u = rows.slice(); u[i][field] = val; setRows(u); };
  const addRow = () => setRows(rows.concat([{ subject: "", planned: "", actual: "" }]));
  const removeRow = (i) => { if (rows.length > 1) setRows(rows.filter((_, idx) => idx !== i)); };
  const inputStyle = { background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "6px 8px", color: text, fontSize: 12, width: "100%", boxSizing: "border-box" };
  return (
    <Card>
      <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>📝 WEEKLY REVIEW TRACKER</div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
          <input style={{ ...inputStyle, flex: 2 }} placeholder="Subject" value={r.subject} onChange={(e) => updateRow(i, "subject", e.target.value)} />
          <input style={{ ...inputStyle, flex: 1 }} placeholder="Planned" value={r.planned} onChange={(e) => updateRow(i, "planned", e.target.value)} />
          <input style={{ ...inputStyle, flex: 1 }} placeholder="Actual" value={r.actual} onChange={(e) => updateRow(i, "actual", e.target.value)} />
          <button onClick={() => removeRow(i)} style={{ width: 20, height: 20, background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 4, fontSize: 11, cursor: "pointer" }}>×</button>
        </div>
      ))}
      <button onClick={addRow} style={{ background: green + "22", border: "1px solid " + green + "44", color: green, borderRadius: 6, padding: "5px 10px", fontSize: 11, cursor: "pointer" }}>+ Add Subject</button>
    </Card>
  );
}

function WeeklySection() {
  const { content, updateContent } = useEditMode();
  return (
    <div>
      <SectionTitle icon="📅" title="Weekly, Monthly & Quarterly Review" subtitle="Consistency ke engine" />
      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>📅 WEEKLY SCHEDULE ARCHITECTURE</div>
        <EditableObjectList path="weeklySystem" content={content} updateContent={updateContent}
          fields={[{ key: "day", label: "Day" }, { key: "focus", label: "Focus" }, { key: "detail", label: "Detail" }]}
          blankItem={{ day: "Day", focus: "Focus", detail: "..." }} addLabel="Add Day"
          renderDisplay={(w) => (
            <div style={{ background: w.highlight ? blue + "11" : card, border: "1px solid " + (w.highlight ? blue + "44" : "#ffffff0f"), borderRadius: 10, padding: "10px 14px", marginBottom: 6 }}>
              <span style={{ color: w.highlight ? blue : muted, fontWeight: 800, fontSize: 12 }}>{w.day}</span>
              <div style={{ color: w.highlight ? text : "#B8C7D8", fontWeight: w.highlight ? 700 : 400, fontSize: 14, marginTop: 2 }}>{w.focus}</div>
              <div style={{ color: muted, fontSize: 12, marginTop: 4 }}>{w.detail}</div>
            </div>
          )}
        />
      </Card>

      <MockTrendChart />

      <Card style={{ background: blue + "0d", border: "1px solid " + blue + "33" }}>
        <div style={{ fontSize: 12, color: blue, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>📋 WEEKLY REVIEW AGENDA</div>
        <EditableObjectList path="weeklyReviewAgenda" content={content} updateContent={updateContent}
          fields={[{ key: "step", label: "Step" }, { key: "detail", label: "Detail" }]}
          blankItem={{ step: "New Step", detail: "..." }} addLabel="Add Agenda Step"
          renderDisplay={(w, i) => (<div style={{ padding: "8px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: blue, fontWeight: 800, fontSize: 12 }}>{i + 1}. </span><span style={{ color: text, fontWeight: 700, fontSize: 12 }}>{w.step}</span><div style={{ color: muted, fontSize: 11, marginTop: 2 }}>{w.detail}</div></div>)}
        />
      </Card>

      <WeeklyReviewTracker />

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🌱 SUNDAY EXTRAS</div>
        <EditableObjectList path="weeklyMisc" content={content} updateContent={updateContent}
          fields={[{ key: "item", label: "Item" }, { key: "freq", label: "Frequency" }, { key: "slot", label: "Slot" }]}
          blankItem={{ item: "New Item", freq: "Weekly", slot: "..." }} addLabel="Add Activity"
          renderDisplay={(w) => (<div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: text, fontSize: 13 }}>{w.item}</span><span style={{ color: muted, fontSize: 11 }}>{w.slot}</span></div>)}
        />
      </Card>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>📆 MONTHLY SYSTEM</div>
        <EditableObjectList path="monthlySystem" content={content} updateContent={updateContent}
          fields={[{ key: "item", label: "Item" }, { key: "detail", label: "Detail" }]}
          blankItem={{ item: "New Item", detail: "..." }} addLabel="Add Monthly Item"
          renderDisplay={(m) => (<div style={{ padding: "6px 0", borderBottom: "1px solid #ffffff08" }}><span style={{ color: gold, fontWeight: 700, fontSize: 13 }}>{m.item}: </span><span style={{ color: muted, fontSize: 12 }}>{m.detail}</span></div>)}
        />
      </Card>
    </div>
  );
}

const trackerDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const trackerSubjectColors = { "General Knowledge": "#9C27B0", "Quant": gold, "Agriculture": green, "English": "#E91E8C", "Computer": saffron, "Punjabi": "#00BCD4", "Reasoning": blue, "Current Affairs": "#FF5722", "Other": muted };
function makeEmptyRow() { return { id: Date.now() + Math.random(), time: "", subject: "General Knowledge", notes: "", done: false, remarks: "" }; }
function makeEmptyDay(day) { return { day: day, rows: [makeEmptyRow()] }; }
function makeBlankWeek() { return { weekLabel: "", days: trackerDays.map(d => makeEmptyDay(d)) }; }
function weekStats(week) {
  let total = 0, done = 0;
  week.days.forEach(d => d.rows.forEach(r => { if (r.time || r.notes) { total++; if (r.done) done++; } }));
  return { total: total, done: done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
}

function DayBlock({ dayData, dayIndex, onUpdateRow, onAddRow, onRemoveRow }) {
  const inputStyle = { background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "6px 8px", color: text, fontSize: 11, width: "100%", boxSizing: "border-box" };
  return (
    <Card>
      <div style={{ fontSize: 13, color: saffron, fontWeight: 800, marginBottom: 10 }}>📌 {dayData.day}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {dayData.rows.map((row, ri) => {
          const subColor = trackerSubjectColors[row.subject] || muted;
          return (
            <div key={row.id} style={{ background: cardLight, borderRadius: 10, padding: "10px", borderLeft: "3px solid " + subColor }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                <input style={Object.assign({}, inputStyle, { flex: 1 })} placeholder="Time" value={row.time} onChange={(e) => onUpdateRow(dayIndex, ri, "time", e.target.value)} />
                <select style={Object.assign({}, inputStyle, { flex: 1 })} value={row.subject} onChange={(e) => onUpdateRow(dayIndex, ri, "subject", e.target.value)}>
                  {Object.keys(trackerSubjectColors).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <textarea style={Object.assign({}, inputStyle, { minHeight: 44, resize: "vertical", marginBottom: 6 })} placeholder="Notes" value={row.notes} onChange={(e) => onUpdateRow(dayIndex, ri, "notes", e.target.value)} />
              <textarea style={Object.assign({}, inputStyle, { minHeight: 32, resize: "vertical", marginBottom: 6 })} placeholder="Remarks for Improvement..." value={row.remarks} onChange={(e) => onUpdateRow(dayIndex, ri, "remarks", e.target.value)} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div onClick={() => onUpdateRow(dayIndex, ri, "done", !row.done)} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                  <div style={{ width: 18, height: 18, borderRadius: 5, border: "2px solid " + (row.done ? green : "#ffffff33"), background: row.done ? green : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {row.done ? <span style={{ color: "#fff", fontSize: 10, fontWeight: 800 }}>✓</span> : null}
                  </div>
                  <span style={{ color: row.done ? green : muted, fontSize: 11, fontWeight: 600 }}>{row.done ? "Done" : "Pending"}</span>
                </div>
                <button onClick={() => onRemoveRow(dayIndex, ri)} style={{ background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 6, padding: "3px 8px", fontSize: 10, cursor: "pointer" }}>Remove</button>
              </div>
            </div>
          );
        })}
        <button onClick={() => onAddRow(dayIndex)} style={{ background: green + "22", border: "1px solid " + green + "44", color: green, borderRadius: 8, padding: "8px", fontSize: 12, cursor: "pointer", fontWeight: 700 }}>+ Add Time Block</button>
      </div>
    </Card>
  );
}

function TrackerSection() {
  const { content, updateContent } = useEditMode();
  const [week, setWeek] = useState(makeBlankWeek());
  const [savedWeeks, setSavedWeeks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [compareIds, setCompareIds] = useState([null, null]);
  const [view, setView] = useState("edit");

  const loadAll = async () => {
    setLoading(true);
    try {
      const list = await window.storage.list("week:", false);
      if (list && list.keys && list.keys.length > 0) {
        const loaded = [];
        for (const k of list.keys) {
          try { const res = await window.storage.get(k, false); if (res) loaded.push(JSON.parse(res.value)); } catch (e) {}
        }
        loaded.sort((a, b) => (a.savedAt || 0) - (b.savedAt || 0));
        setSavedWeeks(loaded);
      }
    } catch (e) {}
    setLoading(false);
  };
  useEffect(() => { loadAll(); }, []);

  const updateRow = (dayIndex, rowIndex, field, value) => {
    const updated = Object.assign({}, week);
    updated.days = week.days.map((d, di) => di !== dayIndex ? d : Object.assign({}, d, { rows: d.rows.map((r, ri) => ri === rowIndex ? Object.assign({}, r, { [field]: value }) : r) }));
    setWeek(updated);
  };
  const addRow = (dayIndex) => { const u = Object.assign({}, week); u.days = week.days.map((d, di) => di === dayIndex ? Object.assign({}, d, { rows: d.rows.concat([makeEmptyRow()]) }) : d); setWeek(u); };
  const removeRow = (dayIndex, rowIndex) => { const u = Object.assign({}, week); u.days = week.days.map((d, di) => { if (di !== dayIndex) return d; const nr = d.rows.filter((_, ri) => ri !== rowIndex); return Object.assign({}, d, { rows: nr.length > 0 ? nr : [makeEmptyRow()] }); }); setWeek(u); };

  const saveWeek = async () => {
    setSaving(true);
    const id = "week:" + (week.weekLabel || "Week-" + Date.now());
    try { await window.storage.set(id, JSON.stringify(Object.assign({}, week, { savedAt: Date.now(), id: id })), false); await loadAll(); } catch (e) {}
    setSaving(false);
  };
  const startNewWeek = () => { setWeek(makeBlankWeek()); setView("edit"); };
  const loadWeek = (w) => { setWeek(w); setView("edit"); };
  const deleteWeek = async (w) => { try { await window.storage.delete(w.id, false); await loadAll(); } catch (e) {} };

  const currentStats = weekStats(week);

  return (
    <div>
      <SectionTitle icon="📋" title="Weekly Table Tracker" subtitle="Fully editable. Saved per week." />

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={() => setView("edit")} style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", background: view === "edit" ? saffron : cardLight, color: view === "edit" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>✏️ Edit</button>
        <button onClick={() => setView("history")} style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", background: view === "history" ? blue : cardLight, color: view === "history" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>🗂️ Saved ({savedWeeks.length})</button>
        <button onClick={() => setView("compare")} style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", background: view === "compare" ? green : cardLight, color: view === "compare" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>⚖️ Compare</button>
      </div>

      {view === "edit" ? (
        <div>
          <Card style={{ background: gold + "11", border: "1px solid " + gold + "33" }}>
            <div style={{ color: gold, fontSize: 11, fontWeight: 700, marginBottom: 4 }}>Week Label</div>
            <input style={{ width: "100%", background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "8px", color: text, fontSize: 13, boxSizing: "border-box" }} placeholder="Name this week..." value={week.weekLabel} onChange={(e) => setWeek(Object.assign({}, week, { weekLabel: e.target.value }))} />
          </Card>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><div style={{ color: muted, fontSize: 11 }}>Completion</div><div style={{ color: text, fontSize: 20, fontWeight: 800 }}>{currentStats.done}/{currentStats.total} <span style={{ color: green, fontSize: 14 }}>({currentStats.pct}%)</span></div></div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={saveWeek} disabled={saving} style={{ background: green, color: "#fff", border: "none", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{saving ? "Saving..." : "💾 Save"}</button>
                <button onClick={startNewWeek} style={{ background: cardLight, color: muted, border: "1px solid #ffffff22", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>🆕 New</button>
              </div>
            </div>
          </Card>
          {week.days.map((d, di) => <DayBlock key={di} dayData={d} dayIndex={di} onUpdateRow={updateRow} onAddRow={addRow} onRemoveRow={removeRow} />)}

          <Card style={{ background: blue + "0d", border: "1px solid " + blue + "33" }}>
            <div style={{ fontSize: 12, color: blue, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🎯 MONTHLY TARGETS PER SUBJECT</div>
            <EditableStringList path="monthlyTargetSubjects" content={content} updateContent={updateContent} addLabel="Add Subject" />
          </Card>
        </div>
      ) : null}

      {view === "history" ? (
        <div>
          {loading ? <Card><div style={{ color: muted, fontSize: 12 }}>Loading...</div></Card> : null}
          {!loading && savedWeeks.length === 0 ? <Card><div style={{ color: muted, fontSize: 12 }}>No weeks saved yet.</div></Card> : null}
          {savedWeeks.slice().reverse().map((w, i) => {
            const s = weekStats(w);
            return (
              <Card key={w.id || i}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><div style={{ color: text, fontWeight: 700, fontSize: 13 }}>{w.weekLabel || "Untitled"}</div><div style={{ color: muted, fontSize: 11, marginTop: 2 }}>{s.done}/{s.total} ({s.pct}%)</div></div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => loadWeek(w)} style={{ background: blue + "22", border: "1px solid " + blue + "44", color: blue, borderRadius: 6, padding: "6px 10px", fontSize: 11, cursor: "pointer" }}>Open</button>
                    <button onClick={() => deleteWeek(w)} style={{ background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 6, padding: "6px 10px", fontSize: 11, cursor: "pointer" }}>Delete</button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : null}

      {view === "compare" ? (
        <div>
          <Card>
            <div style={{ display: "flex", gap: 8 }}>
              {[0, 1].map(slot => (
                <select key={slot} value={compareIds[slot] || ""} onChange={(e) => { const u = compareIds.slice(); u[slot] = e.target.value; setCompareIds(u); }} style={{ flex: 1, background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "8px", color: text, fontSize: 12 }}>
                  <option value="">Select Week {slot + 1}</option>
                  {savedWeeks.map((w, i) => <option key={i} value={w.id}>{w.weekLabel || "Untitled " + i}</option>)}
                </select>
              ))}
            </div>
          </Card>
          {compareIds[0] && compareIds[1] ? (() => {
            const wA = savedWeeks.find(w => w.id === compareIds[0]);
            const wB = savedWeeks.find(w => w.id === compareIds[1]);
            if (!wA || !wB) return null;
            const sA = weekStats(wA), sB = weekStats(wB);
            return (
              <Card>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ flex: 1, textAlign: "center", padding: "10px", background: blue + "11", borderRadius: 8 }}><div style={{ color: blue, fontWeight: 700, fontSize: 12 }}>{wA.weekLabel}</div><div style={{ color: text, fontSize: 22, fontWeight: 800 }}>{sA.pct}%</div></div>
                  <div style={{ flex: 1, textAlign: "center", padding: "10px", background: green + "11", borderRadius: 8 }}><div style={{ color: green, fontWeight: 700, fontSize: 12 }}>{wB.weekLabel}</div><div style={{ color: text, fontSize: 22, fontWeight: 800 }}>{sB.pct}%</div></div>
                </div>
              </Card>
            );
          })() : null}
        </div>
      ) : null}
    </div>
  );
}

function todayKey() { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

function ScorecardSection() {
  const { content, updateContent } = useEditMode();
  const [scores, setScores] = useState({});
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("today");

  const load = async () => {
    setLoading(true);
    try { const r = await window.storage.get("scorecard:" + todayKey(), false); if (r) setScores(JSON.parse(r.value).scores || JSON.parse(r.value)); } catch (e) {}
    try {
      const list = await window.storage.list("scorecard:", false);
      if (list && list.keys) {
        const loaded = [];
        for (const k of list.keys) { try { const r = await window.storage.get(k, false); if (r) loaded.push(Object.assign({ key: k }, JSON.parse(r.value))); } catch (e) {} }
        loaded.sort((a, b) => (a.savedAt || 0) - (b.savedAt || 0));
        setHistory(loaded);
      }
    } catch (e) {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const updateScore = (taskId, val, max) => { let n = Number(val); if (isNaN(n)) n = 0; if (n > max) n = max; if (n < 0) n = 0; setScores(Object.assign({}, scores, { [taskId]: n })); };
  const tasks = content.summer60Tasks;
  const total = tasks.reduce((sum, t) => sum + (scores[t.id] || 0), 0);
  const maxTotal = tasks.reduce((sum, t) => sum + t.max, 0);
  const pct = maxTotal > 0 ? Math.round((total / maxTotal) * 100) : 0;

  const saveToday = async () => {
    const payload = { scores: scores, total: total, maxTotal: maxTotal, pct: pct, date: new Date().toDateString(), savedAt: Date.now() };
    try {
      await window.storage.set("scorecard:" + todayKey(), JSON.stringify(payload), false);
      let streakHist = [];
      try { const sr = await window.storage.get("streak-history", false); if (sr) streakHist = JSON.parse(sr.value); } catch (e) {}
      const entry = { date: new Date().toDateString(), pct: pct };
      streakHist = streakHist.filter(h => h.date !== entry.date).concat([entry]);
      await window.storage.set("streak-history", JSON.stringify(streakHist), false);
      await load();
    } catch (e) {}
  };

  const weeklyAvg = (() => { const last7 = history.slice(-7); if (last7.length === 0) return null; return Math.round(last7.reduce((s, h) => s + (h.pct || 0), 0) / last7.length); })();

  return (
    <div>
      <SectionTitle icon="🏆" title="Summer 60 Challenge — Daily Scorecard" subtitle="Focus: 100% Execution | Top 1% Mindset Only" />
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={() => setView("today")} style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", background: view === "today" ? saffron : cardLight, color: view === "today" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>📝 Today</button>
        <button onClick={() => setView("history")} style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", background: view === "history" ? blue : cardLight, color: view === "history" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>📊 History ({history.length})</button>
        <button onClick={() => setView("edit-tasks")} style={{ flex: 1, padding: "9px", borderRadius: 8, border: "none", background: view === "edit-tasks" ? gold : cardLight, color: view === "edit-tasks" ? "#000" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>✏️ Edit Tasks</button>
      </div>

      {view === "today" ? (
        <div>
          <Card style={{ background: "linear-gradient(135deg, " + saffron + "22, " + gold + "11)", border: "1px solid " + saffron + "44" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><div style={{ color: muted, fontSize: 11 }}>Today's Total</div><div style={{ color: text, fontSize: 28, fontWeight: 900 }}>{total}<span style={{ color: muted, fontSize: 16 }}>/{maxTotal}</span></div><div style={{ color: pct >= 70 ? green : pct >= 40 ? gold : "#FF6B6B", fontWeight: 700, fontSize: 13 }}>{pct}%</div></div>
              <button onClick={saveToday} style={{ background: green, color: "#fff", border: "none", borderRadius: 10, padding: "12px 18px", fontSize: 13, fontWeight: 800, cursor: "pointer" }}>💾 Save Today</button>
            </div>
          </Card>
          {tasks.map(t => {
            const val = scores[t.id] || 0;
            return (
              <Card key={t.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ flex: 1 }}><div style={{ color: text, fontWeight: 700, fontSize: 13 }}>{t.icon} {t.phase}</div><div style={{ color: gold, fontSize: 11, marginTop: 2 }}>⏰ {t.time}</div></div>
                  <div style={{ color: saffron, fontWeight: 800, fontSize: 13 }}>⭐ Max {t.max}</div>
                </div>
                <div style={{ color: muted, fontSize: 12, marginBottom: 8 }}>🎯 {t.how}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input type="range" min="0" max={t.max} value={val} onChange={(e) => updateScore(t.id, e.target.value, t.max)} style={{ flex: 1 }} />
                  <input type="number" min="0" max={t.max} value={val} onChange={(e) => updateScore(t.id, e.target.value, t.max)} style={{ width: 50, background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "6px", color: text, fontSize: 13, textAlign: "center", boxSizing: "border-box" }} />
                </div>
              </Card>
            );
          })}
          <Card style={{ background: blue + "11", border: "1px solid " + blue + "33" }}>
            <div style={{ color: blue, fontWeight: 700, fontSize: 12 }}>🚀 Top 1% Rule</div>
            <div style={{ color: text, fontSize: 12, marginTop: 4 }}>Har Sunday apna 7-day average score Telegram group vich share karna hai.</div>
            {weeklyAvg !== null ? <div style={{ marginTop: 8, color: gold, fontWeight: 700, fontSize: 13 }}>Current 7-day average: {weeklyAvg}%</div> : null}
          </Card>
        </div>
      ) : null}

      {view === "history" ? (
        <div>
          {!loading && history.length === 0 ? <Card><div style={{ color: muted, fontSize: 12 }}>No days saved yet.</div></Card> : null}
          {history.slice().reverse().map((h, i) => (
            <Card key={h.key || i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: text, fontWeight: 700, fontSize: 13 }}>{h.date}</div>
                <div style={{ color: h.pct >= 70 ? green : h.pct >= 40 ? gold : "#FF6B6B", fontWeight: 800, fontSize: 16 }}>{h.total}/{h.maxTotal} ({h.pct}%)</div>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      {view === "edit-tasks" ? (
        <Card>
          <div style={{ color: gold, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>✏️ Edit Scorecard Tasks</div>
          <EditableObjectList
            path="summer60Tasks"
            content={content}
            updateContent={updateContent}
            fields={[{ key: "icon", label: "Icon" }, { key: "phase", label: "Phase Name" }, { key: "time", label: "Time/Target" }, { key: "how", label: "How To Do" }, { key: "max", label: "Max Points (number)" }]}
            blankItem={{ id: "task-" + Date.now(), icon: "⭐", phase: "New Task", time: "Time", how: "How to do this", max: 10 }}
            addLabel="Add Scorecard Task"
            renderDisplay={(t) => <div style={{ padding: "6px 0", color: text, fontSize: 12 }}>{t.icon} {t.phase} — max {t.max}</div>}
          />
        </Card>
      ) : null}
    </div>
  );
}

function IdeasSection() {
  const [ideas, setIdeas] = useState([]);
  const [newIdea, setNewIdea] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("open");

  const load = async () => { setLoading(true); try { const r = await window.storage.get("ideas-inbox", false); if (r) setIdeas(JSON.parse(r.value)); } catch (e) {} setLoading(false); };
  useEffect(() => { load(); }, []);
  const persist = async (updated) => { setIdeas(updated); try { await window.storage.set("ideas-inbox", JSON.stringify(updated), false); } catch (e) {} };
  const addIdea = () => { if (!newIdea.trim()) return; persist(ideas.concat([{ id: Date.now() + Math.random(), text: newIdea.trim(), createdAt: new Date().toDateString(), done: false }])); setNewIdea(""); };
  const toggleDone = (id) => persist(ideas.map(i => i.id === id ? Object.assign({}, i, { done: !i.done }) : i));
  const removeIdea = (id) => persist(ideas.filter(i => i.id !== id));
  const filtered = ideas.filter(i => filter === "open" ? !i.done : i.done);
  const openCount = ideas.filter(i => !i.done).length;

  return (
    <div>
      <SectionTitle icon="💡" title="Ideas Inbox" subtitle="Capture instantly. Review on Sunday." />
      <Card>
        <div style={{ display: "flex", gap: 6 }}>
          <input placeholder="Quick capture an idea..." value={newIdea} onChange={(e) => setNewIdea(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addIdea(); }} style={{ flex: 1, background: cardLight, border: "1px solid #ffffff22", borderRadius: 8, padding: "10px", color: text, fontSize: 13, boxSizing: "border-box" }} />
          <button onClick={addIdea} style={{ background: saffron, color: "#fff", border: "none", borderRadius: 8, padding: "10px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ Add</button>
        </div>
      </Card>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={() => setFilter("open")} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: filter === "open" ? blue : cardLight, color: filter === "open" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>📥 Open ({openCount})</button>
        <button onClick={() => setFilter("done")} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: filter === "done" ? green : cardLight, color: filter === "done" ? "#fff" : muted, fontWeight: 700, cursor: "pointer", fontSize: 12 }}>✅ Executed ({ideas.length - openCount})</button>
      </div>
      {filtered.slice().reverse().map(idea => (
        <Card key={idea.id} style={{ background: idea.done ? green + "0d" : card }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div onClick={() => toggleDone(idea.id)} style={{ width: 22, height: 22, borderRadius: 6, border: "2px solid " + (idea.done ? green : "#ffffff33"), background: idea.done ? green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
              {idea.done ? <span style={{ color: "#fff", fontSize: 13, fontWeight: 800 }}>✓</span> : null}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: idea.done ? green : text, fontSize: 13, textDecoration: idea.done ? "line-through" : "none" }}>{idea.text}</div>
              <div style={{ color: muted, fontSize: 10, marginTop: 3 }}>{idea.createdAt}</div>
            </div>
            <button onClick={() => removeIdea(idea.id)} style={{ background: "#FF000022", border: "1px solid #FF000044", color: "#FF6B6B", borderRadius: 6, padding: "4px 8px", fontSize: 10, cursor: "pointer" }}>×</button>
          </div>
        </Card>
      ))}
    </div>
  );
}

function MetricsSection() {
  const [daily, setDaily] = useState({ studyHrs: "", mcqs: "", ankiCards: "", pagesOrTopics: "", checklistScore: "" });
  const [weekly, setWeekly] = useState({ mockScore: "", coverage: "", weakTopics: "", revisionDone: "" });
  const [monthly, setMonthly] = useState({ syllabusPct: "", mockTrend: "", weight: "", habitRating: "" });
  const inputStyle = { background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "7px 9px", color: text, fontSize: 12, width: "100%", boxSizing: "border-box" };
  const dailyFields = [{ key: "studyHrs", label: "Study Hours" }, { key: "mcqs", label: "MCQs Solved" }, { key: "ankiCards", label: "Anki Cards" }, { key: "pagesOrTopics", label: "Pages/Topics" }, { key: "checklistScore", label: "Checklist Score" }];
  const weeklyFields = [{ key: "mockScore", label: "Mock Score" }, { key: "coverage", label: "Coverage" }, { key: "weakTopics", label: "Weak Topics" }, { key: "revisionDone", label: "Revision %" }];
  const monthlyFields = [{ key: "syllabusPct", label: "Syllabus % Done" }, { key: "mockTrend", label: "Mock Trend" }, { key: "weight", label: "Weight" }, { key: "habitRating", label: "Habit Rating /10" }];
  const renderBlock = (title, color, fields, state, setState) => (
    <Card style={{ background: color + "0d", border: "1px solid " + color + "33" }}>
      <div style={{ fontSize: 12, color: color, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>{title}</div>
      {fields.map(f => (<div key={f.key} style={{ marginBottom: 8 }}><div style={{ color: muted, fontSize: 11, marginBottom: 3 }}>{f.label}</div><input style={inputStyle} value={state[f.key]} onChange={(e) => setState(Object.assign({}, state, { [f.key]: e.target.value }))} /></div>))}
    </Card>
  );
  return (
    <div>
      <SectionTitle icon="📐" title="Measurability Dashboard" subtitle="Daily → Weekly → Monthly." />
      {renderBlock("📅 DAILY METRICS", green, dailyFields, daily, setDaily)}
      {renderBlock("📆 WEEKLY METRICS", blue, weeklyFields, weekly, setWeekly)}
      {renderBlock("🗓️ MONTHLY METRICS", saffron, monthlyFields, monthly, setMonthly)}
    </div>
  );
}

function StreakTracker() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todayPct, setTodayPct] = useState("");
  const load = async () => { setLoading(true); try { const r = await window.storage.get("streak-history", false); if (r) setHistory(JSON.parse(r.value)); } catch (e) {} setLoading(false); };
  useEffect(() => { load(); }, []);
  const logToday = async () => {
    const pct = Number(todayPct); if (isNaN(pct)) return;
    const entry = { date: new Date().toDateString(), pct: pct };
    const updated = history.filter(h => h.date !== entry.date).concat([entry]);
    setHistory(updated); setTodayPct("");
    try { await window.storage.set("streak-history", JSON.stringify(updated), false); } catch (e) {}
  };
  let streak = 0;
  const sorted = history.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  for (const h of sorted) { if (h.pct >= 70) streak++; else break; }
  return (
    <Card style={{ background: saffron + "0d", border: "1px solid " + saffron + "33" }}>
      <div style={{ fontSize: 12, color: saffron, fontWeight: 700, marginBottom: 4, letterSpacing: 1 }}>🔥 CONSISTENCY STREAK</div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ fontSize: 36, fontWeight: 900, color: streak > 0 ? saffron : muted }}>{loading ? "—" : streak}</div>
        <div style={{ color: muted, fontSize: 12 }}>day streak (70%+ days)</div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <input type="number" placeholder="Today's %" value={todayPct} onChange={(e) => setTodayPct(e.target.value)} style={{ flex: 1, background: cardLight, border: "1px solid #ffffff22", borderRadius: 6, padding: "8px", color: text, fontSize: 12, boxSizing: "border-box" }} />
        <button onClick={logToday} style={{ background: saffron, color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Log</button>
      </div>
      {sorted.length > 0 ? <div style={{ display: "flex", gap: 3, marginTop: 12, flexWrap: "wrap" }}>{sorted.slice(0, 14).reverse().map((h, i) => <div key={i} title={h.date + ": " + h.pct + "%"} style={{ width: 16, height: 16, borderRadius: 3, background: h.pct >= 70 ? green : h.pct >= 40 ? gold : "#FF6B6B" }} />)}</div> : null}
    </Card>
  );
}

function ChecklistSection() {
  const { content, updateContent } = useEditMode();
  const [checked, setChecked] = useState({});
  const toggle = (key) => setChecked(prev => Object.assign({}, prev, { [key]: !prev[key] }));
  const score = Object.keys(checked).filter(k => checked[k]).length;
  const maxScore = content.checklistItems.length + content.topperEdgeItems.length;

  return (
    <div>
      <SectionTitle icon="✅" title="Daily Success Checklist" subtitle="Raat nu har item tick karna hai." />
      <StreakTracker />
      <div style={{ background: "linear-gradient(135deg, " + saffron + "22, " + gold + "11)", borderRadius: 12, padding: "14px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><div style={{ color: muted, fontSize: 12 }}>Today's Score</div><div style={{ color: text, fontWeight: 800, fontSize: 28 }}>{score}<span style={{ color: muted, fontSize: 14 }}>/{maxScore}</span></div></div>
        <div style={{ fontSize: 32 }}>{score === maxScore ? "🏆" : score > 20 ? "🔥" : score > 10 ? "💪" : "🚀"}</div>
      </div>

      <Card>
        <div style={{ fontSize: 12, color: muted, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>📋 DAILY CHECKLIST ITEMS</div>
        <EditableStringList path="checklistItems" content={content} updateContent={updateContent} addLabel="Add Checklist Item"
          renderItem={(item, i) => (
            <div onClick={() => toggle("c" + i)} style={{ display: "flex", gap: 10, alignItems: "center", cursor: "pointer" }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, border: "2px solid " + (checked["c" + i] ? green : "#ffffff22"), background: checked["c" + i] ? green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {checked["c" + i] ? <span style={{ color: "#fff", fontSize: 11 }}>✓</span> : null}
              </div>
              <span style={{ color: checked["c" + i] ? green : text, fontSize: 13, textDecoration: checked["c" + i] ? "line-through" : "none" }}>{item}</span>
            </div>
          )}
        />
      </Card>

      <Card style={{ background: gold + "0d", border: "1px solid " + gold + "33" }}>
        <div style={{ fontSize: 12, color: gold, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🥇 TOPPER'S EDGE</div>
        <EditableObjectList
          path="topperEdgeItems"
          content={content}
          updateContent={updateContent}
          fields={[{ key: "item", label: "Item" }, { key: "why", label: "Why It Matters" }]}
          blankItem={{ item: "New item", why: "..." }}
          addLabel="Add Topper Item"
          renderDisplay={(t, i) => (
            <div onClick={() => toggle("e" + i)} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid #ffffff08", cursor: "pointer" }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, border: "2px solid " + (checked["e" + i] ? gold : "#ffffff22"), background: checked["e" + i] ? gold : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                {checked["e" + i] ? <span style={{ color: "#000", fontSize: 11 }}>✓</span> : null}
              </div>
              <div><div style={{ color: checked["e" + i] ? gold : text, fontSize: 13, fontWeight: 600, textDecoration: checked["e" + i] ? "line-through" : "none" }}>{t.item}</div><div style={{ color: muted, fontSize: 11, marginTop: 1 }}>{t.why}</div></div>
            </div>
          )}
        />
      </Card>

      <div style={{ marginTop: 16, background: "linear-gradient(135deg, " + dark + ", " + card + ")", border: "1px solid " + gold + "22", borderRadius: 14, padding: "16px", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: gold, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>🏆 MASTER SUCCESS FORMULA</div>
        <div style={{ color: text, fontSize: 12, lineHeight: 2 }}>
          {["Breathe", "Visualize", "Learn", "Understand", "Mind Map", "Notes", "Active Recall", "Write", "MCQs", "PYQs", "Anki", "Revision", "Teach", "Improve", "Repeat!"].map((step, i, arr) => (
            <span key={i}><span style={{ color: i % 3 === 0 ? saffron : i % 3 === 1 ? gold : green, fontWeight: 700 }}>{step}</span>{i < arr.length - 1 ? <span style={{ color: muted }}> → </span> : null}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ ROOT APP ============

export default function App() {
  const [activeSection, setActiveSection] = useState("identity");
  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("app-content", false);
        if (res) setContent(Object.assign({}, DEFAULTS, JSON.parse(res.value)));
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  const updateContent = (path, value) => {
    const updated = Object.assign({}, content, { [path]: value });
    setContent(updated);
    setSaveStatus("saving");
    window.storage.set("app-content", JSON.stringify(updated), false)
      .then(() => setSaveStatus("saved"))
      .catch(() => setSaveStatus("error"));
  };

  const renderSection = () => {
    if (activeSection === "identity") return <IdentitySection />;
    if (activeSection === "schedule") return <ScheduleSection />;
    if (activeSection === "study") return <StudySection />;
    if (activeSection === "health") return <HealthSection />;
    if (activeSection === "digital") return <DigitalSection />;
    if (activeSection === "money") return <MoneySection />;
    if (activeSection === "weekly") return <WeeklySection />;
    if (activeSection === "tracker") return <TrackerSection />;
    if (activeSection === "scorecard") return <ScorecardSection />;
    if (activeSection === "ideas") return <IdeasSection />;
    if (activeSection === "metrics") return <MetricsSection />;
    if (activeSection === "checklist") return <ChecklistSection />;
    return null;
  };

  return (
    <EditModeContext.Provider value={{ editMode: editMode, content: content, updateContent: updateContent }}>
      <div style={{
        background: dark, minHeight: "100dvh", fontFamily: "'Segoe UI', system-ui, sans-serif", color: text,
        overscrollBehavior: "none", WebkitTapHighlightColor: "transparent",
        paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)",
      }}>
        <style>{"input, select, textarea { font-size: max(16px, 1em); } ::-webkit-scrollbar { display: none; } * { -webkit-tap-highlight-color: transparent; }"}</style>

        <div style={{ position: "sticky", top: 0, zIndex: 50, background: "linear-gradient(135deg, " + dark + " 0%, #1a1030 100%)", borderBottom: "1px solid " + saffron + "22", padding: "calc(env(safe-area-inset-top) + 12px) 16px 0", marginTop: "calc(-1 * env(safe-area-inset-top))" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 24 }}>🎯</span>
              <div>
                <h1 style={{ margin: 0, fontSize: 18, fontWeight: 900, background: "linear-gradient(90deg, " + saffron + ", " + gold + ")", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>ATUL'S LIFE OS v13.0</h1>
                <p style={{ margin: 0, fontSize: 11, color: muted }}>Fully Editable Edition</p>
              </div>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              style={{
                background: editMode ? gold : cardLight,
                color: editMode ? "#000" : muted,
                border: "1px solid " + (editMode ? gold : "#ffffff22"),
                borderRadius: 10,
                padding: "10px 14px",
                fontSize: 12,
                fontWeight: 800,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {editMode ? "✓ Editing ON" : "✏️ Edit Mode"}
            </button>
          </div>

          {editMode ? (
            <div style={{ background: gold + "15", border: "1px solid " + gold + "33", borderRadius: 8, padding: "6px 10px", marginBottom: 8, fontSize: 11, color: gold }}>
              ✏️ Edit Mode ON — pencil icons + Add/Remove buttons everywhere. {saveStatus === "saving" ? "Saving..." : saveStatus === "saved" ? "✓ All changes saved" : ""}
            </div>
          ) : null}

          <div style={{ display: "flex", gap: 2, overflowX: "auto", paddingBottom: 8 }}>
            {sections.map(sec => (
              <button key={sec.id} onClick={() => setActiveSection(sec.id)} style={{
                background: activeSection === sec.id ? saffron : "transparent",
                color: activeSection === sec.id ? "#fff" : muted,
                border: "none", borderRadius: "8px 8px 0 0", padding: "10px 12px", fontSize: 11, fontWeight: 700,
                cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
              }}>
                {sec.icon} {sec.label.split(" ").slice(1).join(" ")}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px", paddingBottom: "calc(40px + env(safe-area-inset-bottom))", maxWidth: 600, margin: "0 auto" }}>
          {!loaded ? <div style={{ color: muted, fontSize: 13, textAlign: "center", padding: 40 }}>Loading your Life OS...</div> : renderSection()}
        </div>
      </div>
    </EditModeContext.Provider>
  );
}