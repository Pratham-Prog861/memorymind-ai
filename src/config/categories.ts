import { SCREENSHOT_CATEGORIES } from "../lib/constants";

export interface CategoryRule {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  classificationPrompt: string;
}

export const CATEGORY_RULES: CategoryRule[] = [
  {
    id: "banking",
    name: "Banking",
    description: "Receipts, transactions, bank statements, and financial slips",
    keywords: ["bank", "payment", "transaction", "transfer", "invoice", "receipt", "paid", "credit", "debit", "balance", "statement", "upi", "paytm", "gpay", "rupees", "rs", "$", "card", "account"],
    classificationPrompt: "Look for banking statements, payment transactions, bank accounts, UPI transaction receipts, credit/debit notifications, wallet balances, billing details, and any invoice related to payment transactions.",
  },
  {
    id: "shopping",
    name: "Shopping",
    description: "Orders, receipts, invoices, product lists, and purchase confirmations",
    keywords: ["order", "cart", "product", "delivery", "shipping", "amazon", "flipkart", "myntra", "price", "buy", "purchase", "wishlist", "checkout"],
    classificationPrompt: "Look for shopping cart screenshots, product description pages, orders placed on Amazon/Flipkart/Myntra/etc., delivery tracking screens, Wishlists, and retail store receipts.",
  },
  {
    id: "certificates",
    name: "Certificates",
    description: "Degrees, awards, licenses, ID cards, and course completion certificates",
    keywords: ["certificate", "degree", "diploma", "award", "completion", "certified", "license", "aadhaar", "pan card", "passport", "id card", "credential"],
    classificationPrompt: "Look for course completion certifications, university degrees, academic transcripts, work experience letters, identity cards (like Aadhaar, PAN card, Driver License, Passport), and awards/diplomas.",
  },
  {
    id: "job-applications",
    name: "Job Applications",
    description: "Job offers, application confirmation emails, resumes, and portals",
    keywords: ["job", "apply", "applied", "application", "resume", "cv", "offer letter", "linkedin", "naukri", "candidate", "role", "position"],
    classificationPrompt: "Look for job application confirmation emails, resume templates, LinkedIn job listing details that indicate an application, candidate portal dashboards, or official offer letters.",
  },
  {
    id: "interview-calls",
    name: "Interview Calls",
    description: "Email invites, meeting links, interview schedules, and HR chats",
    keywords: ["interview", "meeting link", "zoom", "google meet", "calendar invite", "schedule", "hr", "assessment", "round", "technical round"],
    classificationPrompt: "Look for interview invitations, Zoom/Google Meet links, calendar invites for an interview, HR coordinator messages, test assessments (HackerRank, etc.), or interview rounds schedule details.",
  },
  {
    id: "study-material",
    name: "Study Material",
    description: "Lecture notes, textbooks, quiz screenshots, study guides, and diagrams",
    keywords: ["note", "lecture", "study", "exam", "quiz", "definition", "algorithm", "code", "diagram", "course", "tutorial", "syllabus"],
    classificationPrompt: "Look for screenshots of educational slides, coding snippets/editor highlights showing textbook algorithms, whiteboard notes, definitions, graphs, tables, and study guides.",
  },
];
