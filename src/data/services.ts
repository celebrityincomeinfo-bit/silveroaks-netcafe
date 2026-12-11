import {
  Cpu,
  FileText,
  Handshake,
  Keyboard,
  LifeBuoy,
  Monitor,
  PenTool,
  Printer,
  ScanLine,
  ShieldCheck,
  Smile,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

/**
 * Proposed service list — editable placeholder content.
 * Not a claim that every service is currently available.
 */
export const services: Service[] = [
  {
    id: "internet",
    code: "S-01",
    title: "High-Speed Internet",
    description: "Reliable internet access for browsing, research, and online activities.",
    icon: Wifi,
  },
  {
    id: "browsing",
    code: "S-02",
    title: "Computer & Browsing Services",
    description: "Convenient computer access for everyday digital tasks.",
    icon: Monitor,
  },
  {
    id: "printing",
    code: "S-03",
    title: "Printing & Photocopying",
    description: "Professional document printing and photocopying services.",
    icon: Printer,
  },
  {
    id: "scanning",
    code: "S-04",
    title: "Scanning & Document Services",
    description: "Digital document scanning and file preparation.",
    icon: ScanLine,
  },
  {
    id: "applications",
    code: "S-05",
    title: "Online Applications",
    description: "Assistance with online forms, registrations, and applications.",
    icon: FileText,
  },
  {
    id: "design",
    code: "S-06",
    title: "Graphic Design",
    description: "Creative design assistance for digital and print materials.",
    icon: PenTool,
  },
  {
    id: "typing",
    code: "S-07",
    title: "Typing & Documentation",
    description: "Professional typing and document formatting assistance.",
    icon: Keyboard,
  },
  {
    id: "support",
    code: "S-08",
    title: "Digital Support",
    description: "Helpful assistance with common computer and digital tasks.",
    icon: LifeBuoy,
  },
];

export type Feature = {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    id: "reliable",
    index: "01",
    title: "Reliable Experience",
    description: "A convenient environment for your everyday digital needs.",
    icon: ShieldCheck,
  },
  {
    id: "assistance",
    index: "02",
    title: "Professional Assistance",
    description: "Helpful support for common computer and online tasks.",
    icon: Handshake,
  },
  {
    id: "technology",
    index: "03",
    title: "Modern Technology",
    description: "A technology-focused environment designed for convenience.",
    icon: Cpu,
  },
  {
    id: "satisfaction",
    index: "04",
    title: "Customer Satisfaction",
    description: "Focus on providing a welcoming and helpful customer experience.",
    icon: Smile,
  },
];

export type Step = {
  index: string;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    index: "01",
    title: "Visit Us",
    description: "Come to Silveroaks NetCafe.",
  },
  {
    index: "02",
    title: "Choose Your Service",
    description: "Select the internet or digital service you need.",
  },
  {
    index: "03",
    title: "Get It Done",
    description: "Use our facilities and receive assistance where needed.",
  },
];
