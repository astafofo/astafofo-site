export const projects: {
  name: string;
  description: string;
  stack: string[];
  image?: string;
  alt?: string;
  github: string;
  demo?: string;
}[] = [
  {
    name: "Disk Serial Reader",
    description:
      "Reads the C: volume serial number through the Windows API and prints it in hexadecimal.",
    stack: ["C++"],
    github: "https://github.com/astafofo/Disk-Serial-Reader",
  },
  {
    name: "File Signature Analysis",
    description:
      "Identifies file formats from their opening bytes, even when the extension is missing or misleading.",
    stack: ["Python"],
    github:
      "https://github.com/astafofo/Identify-file-types-using-magic-number-analysis",
  },
  {
    name: "File Integrity Checker",
    description:
      "Detects changes to monitored files and records modifications in a log.",
    stack: ["Python"],
    github: "https://github.com/astafofo/file-integrity-checker",
  },
  {
    name: "Network Anomaly Detection",
    description:
      "Uses Isolation Forest, One-Class SVM and autoencoders to flag unusual network activity.",
    stack: ["Python"],
    github: "https://github.com/astafofo/Detect-network-anomalies",
  },
];
