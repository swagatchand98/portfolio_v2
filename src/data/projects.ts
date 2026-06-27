export type Project = {
  name: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: "Nexathread",
    description:
      "A high-performance marketing site with scroll-driven GSAP animations, Three.js 3D scenes and Framer Motion. Global state with Redux, sub-2s LCP, and an AWS Amplify CI/CD pipeline with Cognito auth.",
    tags: ["Next.js", "GSAP", "Three.js", "Framer Motion", "Redux", "AWS Amplify"],
    live: "https://www.nexathread.com",
  },
  {
    name: "DIAREV",
    description:
      "A polished, SEO-optimized marketing site with responsive layouts, smooth scroll animations and a clean contact flow.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    live: "https://www.drmadhab.com",
  },
  {
    name: "Web3-Dropbox",
    description:
      "A decentralized storage marketplace where providers rent out unused space for crypto and users upload data securely. IPFS + Helia for distributed, censorship-resistant storage, with wallet auth and on-chain payments.",
    tags: ["Next.js", "Ethers.js", "IPFS", "Hardhat", "Three.js"],
    github: "https://github.com/swagatchand98/web3-dropbox",
    live: "https://web3-dropbox.vercel.app",
  },
  {
    name: "Web3 ATM",
    description:
      "A decentralized ATM dApp — connect a wallet to deposit and withdraw ETH against an on-chain balance through a Solidity smart contract, with live transaction state on the frontend.",
    tags: ["Solidity", "Ethers.js", "Hardhat", "Next.js"],
    github: "https://github.com/swagatchand98/WEB3-ATM",
  },
  {
    name: "Selzo",
    description:
      "An AI-powered SaaS that lets small businesses spin up and manage automated WhatsApp bots — product uploads, AI-driven replies, subscriptions and analytics, built on the WhatsApp Cloud API.",
    tags: ["Next.js", "Node.js", "WhatsApp API", "AI", "Razorpay"],
    github: "https://github.com/swagatchand98/selzo-backend",
  },
  {
    name: "Thesco",
    description:
      "A production-ready landing page for an import-export company with sophisticated Framer Motion scroll reveals, a brand-consistent UI and a custom Next.js API route for contact email delivery.",
    tags: ["Next.js", "Framer Motion", "Tailwind", "Nodemailer"],
    github: "https://github.com/swagatchand98/Thesco-web",
    live: "https://thesco.vercel.app",
  },
];
