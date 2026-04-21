// ============================================================
//  CONFIG.JS — AXON CAREER INSTITUTE, ROORKEE
// ============================================================

const CONFIG = {

  // --- INSTITUTE DETAILS ---
  institute: {
    name: "Axon Career Institute",
    tagline: "Excellence in Education · Roorkee's Most Trusted Coaching",
    established: "2018",
    address: "Civil Lines, Roorkee, Uttarakhand - 247667",
    phone: "+91 XXXXX XXXXX",        // ← Ask client to fill this
    whatsapp: "91XXXXXXXXXX",         // ← Ask client to fill this
    email: "info@axoncareers.com",    // ← Ask client to fill this
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27803.12!2d77.8898!3d29.8543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eb3b5f9c5f6d3%3A0x5b89c0b3c8f0d1e0!2sCivil%20Lines%2C%20Roorkee%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1",
    logo: "",
  },

  // --- THEME COLORS ---
  theme: {
    primary: "#0a2e5c",   // Deep royal blue
    accent:  "#e8a020",   // Gold
    light:   "#edf3fb",
    text:    "#0f1e35",
    white:   "#ffffff",
  },

  // --- STATS ---
  stats: [
    { number: "1500+", label: "Students Taught" },
    { number: "7+",    label: "Years Experience" },
    { number: "97%",   label: "Pass Percentage" },
    { number: "120+",  label: "Toppers Produced" },
  ],

  // --- COURSES ---
  courses: [
    {
      title: "Class 6 – 10",
      subjects: ["Mathematics", "Science", "English", "Social Studies"],
      timing: "Morning 7–9 AM / Evening 5–7 PM",
      fee: "₹1,200 / month",
      icon: "📘",
    },
    {
      title: "Class 11 – 12 (Science)",
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
      timing: "Morning 8–11 AM",
      fee: "₹2,000 / month",
      icon: "🔬",
    },
    {
      title: "Class 11 – 12 (Commerce)",
      subjects: ["Accountancy", "Economics", "Business Studies", "Maths"],
      timing: "Evening 4–7 PM",
      fee: "₹1,800 / month",
      icon: "📊",
    },
    {
      title: "JEE / NEET Preparation",
      subjects: ["Physics", "Chemistry", "Mathematics / Biology"],
      timing: "Weekends 9 AM–1 PM",
      fee: "₹3,500 / month",
      icon: "🎯",
    },
  ],

  // --- FACULTY ---
  faculty: [
    {
      name: "Mr. Amit Sharma",
      subject: "Mathematics",
      qualification: "M.Sc Mathematics",
      experience: "10 years",
      photo: "",
    },
    {
      name: "Mrs. Priya Rawat",
      subject: "Science & Biology",
      qualification: "M.Sc Biology, HNB Garhwal University",
      experience: "7 years",
      photo: "",
    },
    {
      name: "Mr. Sandeep Negi",
      subject: "Physics & Chemistry",
      qualification: "B.Tech, IIT Roorkee",
      experience: "8 years",
      photo: "",
    },
    {
      name: "Mrs. Kavita Singh",
      subject: "English & Commerce",
      qualification: "M.A. English",
      experience: "6 years",
      photo: "",
    },
  ],

  // --- TOPPERS ---
  toppers: [
    { name: "Rohit Sharma",   marks: "98.2%",  exam: "Class 12 Board", year: "2024", photo: "" },
    { name: "Anjali Verma",   marks: "97.6%",  exam: "Class 10 Board", year: "2024", photo: "" },
    { name: "Deepak Rawat",   marks: "AIR 410", exam: "JEE Mains",    year: "2024", photo: "" },
    { name: "Sneha Bisht",    marks: "96.4%",  exam: "Class 12 Board", year: "2023", photo: "" },
    { name: "Arjun Chauhan",  marks: "670/720", exam: "NEET",          year: "2023", photo: "" },
    { name: "Pooja Yadav",    marks: "99.0%",  exam: "Class 10 Board", year: "2023", photo: "" },
  ],

  // --- NOTICES ---
  notices: [
    { date: "20 Apr 2025", text: "New batch for JEE / NEET starting 1st May 2025. Limited seats available — register early." },
    { date: "15 Apr 2025", text: "Class 10 & 12 result celebration for Axon toppers on 25th April." },
    { date: "10 Apr 2025", text: "Summer batch schedule updated. Morning sessions start from 6 AM from May 1st." },
  ],

  // --- TESTIMONIALS ---
  testimonials: [
    {
      name: "Suresh Rawat",
      role: "Parent of Class 12 student",
      text: "My son scored 98% in boards thanks to the exceptional guidance at Axon. The teachers are very dedicated and always available for doubt sessions.",
    },
    {
      name: "Neha Chauhan",
      role: "Former student, now at NIT Roorkee",
      text: "Axon Career Institute gave me the solid foundation I needed for JEE. The study material and mock tests are excellent.",
    },
    {
      name: "Meena Bisht",
      role: "Parent of two students",
      text: "Both my children study at Axon. The fees are very reasonable for the quality of teaching. Highly recommend to all parents in Roorkee.",
    },
  ],

  // --- GALLERY ---
  gallery: [
    { url: "", caption: "Annual Prize Distribution 2024" },
    { url: "", caption: "Science Lab Session" },
    { url: "", caption: "JEE / NEET Orientation Day" },
    { url: "", caption: "Sports Day Celebration" },
    { url: "", caption: "Topper Felicitation Ceremony" },
    { url: "", caption: "Classroom Session" },
  ],

  // --- NAV PAGES ---
  nav: ["Home", "About", "Courses", "Faculty", "Results", "Gallery", "Contact"],
};
