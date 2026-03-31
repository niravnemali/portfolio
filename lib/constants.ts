export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS = [
  {
    id: 1,
    title: "YouTube Sentiment Analyzer",
    description:
      "A sentiment analysis tool that fetches comments from any YouTube video and classifies them as positive, negative, or neutral using a fine-tuned Twitter-RoBERTa model. Results stream to the page in real time as each comment is classified.",
    tags: ["Python", "FastAPI", "PyTorch", "Transformers", "Next.js", "Railway", "Vercel"],
    github: "https://github.com/niravnemali/sentimentAnalysis",
    demo: "https://nirav-nemali-youtube-sentiment-analysis.vercel.app/",
  },
  {
    id: 2,
    title: "MNIST Number Classification",
    description:
      "A convolutional neural network trained on the MNIST dataset to classify handwritten digits. Features an interactive web interface where you can draw a digit and get a real-time prediction from the model.",
    tags: ["Python", "PyTorch", "CNN", "Next.js", "Vercel"],
    github: "https://github.com/niravnemali/MNIST-Number-Classification",
    demo: "https://mnist-number-classification.vercel.app/",
  },
];

export const SKILLS = {
  Languages: [
    { name: "Python", icon: "python" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Java", icon: "java" },
    { name: "JavaScript", icon: "javascript" },
    { name: "SQL", icon: "sql" },
    { name: "HTML/CSS", icon: "html" },
  ],
  "Frameworks & Libraries": [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "PyTorch", icon: "pytorch" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Framer Motion", icon: "framer" },
  ],
  Tools: [
    { name: "Git & GitHub", icon: "git" },
    { name: "VS Code", icon: "vscode" },
    { name: "Docker", icon: "docker" },
    { name: "Linux", icon: "linux" },
    { name: "Jupyter", icon: "jupyter" },
    { name: "Vercel", icon: "vercel" },
  ],
};

export const QUICK_FACTS = [
  { label: "Class", value: "2029" },
  { label: "GPA", value: "3.92 / 4.0" },
  { label: "Location", value: "Seattle, WA" },
  { label: "Focus", value: "AI / ML Research" },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/niravnemali",
  linkedin: "https://www.linkedin.com/in/nirav-nemali/",
  email: "niravn6@uw.edu",
};
