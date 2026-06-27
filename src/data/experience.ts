export type Experience = {
  company: string;
  role: string;
  period: string;
  href?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Synseis",
    role: "Founding Engineer",
    period: "Nov 2025 — Present",
    href: "https://www.synseis.com",
    points: [
      "Spearheading a flagship desktop app with Electron, Vite, Monaco, xterm and node-pty — custom title bar, menu system and integrated terminal.",
      "Built the backend on Python, AWS Lambda and API Gateway for high availability and scale.",
      "Cut transfer latency ~60% with S3 pre-signed URL uploads and real-time progress tracking.",
      "Implemented secure auth and admin workflows with AWS Cognito and Lambda triggers.",
    ],
  },
  {
    company: "Nexathread",
    role: "Software Engineer Intern",
    period: "Feb 2025 — Sept 2025",
    href: "https://www.nexathread.com",
    points: [
      "Improved UI performance ~40% with Next.js, Tailwind CSS and Framer Motion.",
      "Designed scalable REST APIs for products and categories using Node.js, Express and DynamoDB.",
      "Led a React Native mobile app to launch with auth via React Native Firebase.",
    ],
  },
];
