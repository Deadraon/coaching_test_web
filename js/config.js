// ============================================================
//  CONFIG.JS — CHANGE THIS FILE FOR EACH NEW CLIENT
//  Everything on the website is controlled from here.
// ============================================================

const CONFIG = {

  // --- INSTITUTE DETAILS ---
  institute: {
    name: "Shikhar Coaching Centre",
    tagline: "10 Years of Excellence · 2000+ Toppers",
    established: "2014",
    address: "123, Civil Lines, Bareilly, Uttar Pradesh - 243001",
    phone: "+91 98765 43210",
    whatsapp: "919876543210",   // Country code + number, no + or spaces
    email: "info@shikharchoaching.com",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.9!2d79.4!3d28.36!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDIxJzM2LjAiTiA3OcKwMjQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1",
    logo: "",   // Leave empty to show initials, or put image URL
  },

  // --- THEME COLORS (change to match client's branding) ---
  theme: {
    primary: "#1a3c6e",      // Deep navy — main color
    accent:  "#f5a623",      // Gold — buttons, highlights
    light:   "#eef3fb",      // Very light blue — backgrounds
    text:    "#1a2340",      // Dark text
    white:   "#ffffff",
  },

  // --- STATS (shown on home page) ---
  stats: [
    { number: "2000+", label: "Students Taught" },
    { number: "10+",   label: "Years Experience" },
    { number: "98%",   label: "Pass Percentage" },
    { number: "150+",  label: "Toppers Produced" },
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
      title: "JEE / NEET Foundation",
      subjects: ["Physics", "Chemistry", "Mathematics / Biology"],
      timing: "Weekends 9 AM–1 PM",
      fee: "₹3,500 / month",
      icon: "🎯",
    },
  ],

  // --- FACULTY ---
  faculty: [
    {
      name: "Mr. Rajesh Kumar",
      subject: "Mathematics",
      qualification: "M.Sc Mathematics, BHU",
      experience: "12 years",
      photo: "",   // Image URL or leave empty for initials
    },
    {
      name: "Mrs. Sunita Sharma",
      subject: "Science & Biology",
      qualification: "M.Sc Biology, MJPRU",
      experience: "8 years",
      photo: "",
    },
    {
      name: "Mr. Anil Verma",
      subject: "Physics & Chemistry",
      qualification: "B.Tech, IIT Roorkee",
      experience: "10 years",
      photo: "",
    },
    {
      name: "Mrs. Pooja Singh",
      subject: "English & Commerce",
      qualification: "M.A. English, Delhi University",
      experience: "6 years",
      photo: "",
    },
  ],

  // --- TOPPERS (Results page) ---
  toppers: [
    { name: "Priya Sharma",   marks: "98.6%", exam: "Class 12 Board", year: "2024", photo: "" },
    { name: "Rahul Gupta",    marks: "97.4%", exam: "Class 10 Board", year: "2024", photo: "" },
    { name: "Ananya Mishra",  marks: "AIR 342", exam: "JEE Mains",   year: "2024", photo: "" },
    { name: "Karan Tiwari",   marks: "96.8%", exam: "Class 12 Board", year: "2023", photo: "" },
    { name: "Simran Agarwal", marks: "680/720", exam: "NEET",         year: "2023", photo: "" },
    { name: "Aryan Saxena",   marks: "99.2%", exam: "Class 10 Board", year: "2023", photo: "" },
  ],

  // --- NOTICES (Notice board on home page) ---
  notices: [
    { date: "15 Apr 2025", text: "New batch for JEE Foundation starting 1st May. Limited seats." },
    { date: "10 Apr 2025", text: "Result celebration for Class 12 toppers on 20th April." },
    { date: "5 Apr 2025",  text: "Summer holiday schedule: 25 Apr to 5 May. Classes resume 6 May." },
  ],

  // --- TESTIMONIALS ---
  testimonials: [
    {
      name: "Meena Agarwal",
      role: "Parent of Class 12 student",
      text: "My daughter scored 98% thanks to the dedicated faculty here. The teachers are always available for doubts.",
    },
    {
      name: "Vikash Yadav",
      role: "Former student, now at IIT Delhi",
      text: "Shikhar gave me the foundation I needed for JEE. The problem-solving sessions were the best part.",
    },
    {
      name: "Rekha Srivastava",
      role: "Parent of two students",
      text: "Both my children study here. The fee is very reasonable and the results speak for themselves.",
    },
  ],

  // --- GALLERY (image URLs — use real images in production) ---
  gallery: [
    { url: "", caption: "Annual Prize Distribution 2024" },
    { url: "", caption: "Science Lab Session" },
    { url: "", caption: "JEE Orientation Day" },
    { url: "", caption: "Sports Day Activities" },
    { url: "", caption: "Topper Felicitation Ceremony" },
    { url: "", caption: "Classroom Session" },
  ],

  // --- NAVIGATION PAGES TO SHOW ---
  nav: ["Home", "About", "Courses", "Faculty", "Results", "Gallery", "Contact"],
};
