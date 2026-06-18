export const NAVIGATION_ITEMS = [
  {
    name: "Dashboard",
    href: "/",
    icon: "LayoutDashboard",
  },
  {
    name: "All Photos",
    href: "/photos",
    icon: "Image",
  },
  {
    name: "AI Search",
    href: "/search",
    icon: "Search",
  },
  {
    name: "AI Albums",
    href: "/albums",
    icon: "FolderHeart",
  },
  {
    name: "Screenshot Organizer",
    href: "/organizer",
    icon: "Layers",
  },
  {
    name: "Settings",
    href: "/settings",
    icon: "Settings",
  },
] as const;

export const SCREENSHOT_CATEGORIES = [
  {
    id: "banking",
    name: "Banking",
    description: "Receipts, transactions, bank statements, and financial slips",
    color: "emerald",
  },
  {
    id: "shopping",
    name: "Shopping",
    description: "Orders, receipts, invoices, product lists, and purchase confirmations",
    color: "indigo",
  },
  {
    id: "certificates",
    name: "Certificates",
    description: "Degrees, awards, licenses, ID cards, and course completion certificates",
    color: "amber",
  },
  {
    id: "job-applications",
    name: "Job Applications",
    description: "Job offers, application confirmation emails, resumes, and portals",
    color: "blue",
  },
  {
    id: "interview-calls",
    name: "Interview Calls",
    description: "Email invites, meeting links, interview schedules, and HR chats",
    color: "purple",
  },
  {
    id: "study-material",
    name: "Study Material",
    description: "Lecture notes, textbooks, quiz screenshots, study guides, and diagrams",
    color: "rose",
  },
] as const;

export type CategoryId = typeof SCREENSHOT_CATEGORIES[number]["id"];
