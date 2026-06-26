import { TriviaQuestion, FeatureCard, FAQItem } from './types';

export const ASSETS = {
  background: "https://id820.net/misc/clientes/ambitioncrush/assets/background.jpg",
  logo: "https://id820.net/misc/clientes/ambitioncrush/assets/logo-black.png",
  appStore: "https://apps.apple.com", // Mock apple app store link
  playStore: "https://play.google.com/store", // Mock google play store link
};

export const SLOGANS = [
  "Test Your Core. Fuel Your Passion. Crush Your Goals.",
  "Supercharge your mind and directly support creative ambition with trivia.",
  "Where knowledge meets drive—play trivia to make a real-world impact!"
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 1,
    question: "Who famously said, 'Intelligence without ambition is a bird without wings'?",
    category: "Ambition & Drive",
    options: [
      "Salvador Dalí",
      "Albert Einstein",
      "Leonardo da Vinci",
      "Marie Curie"
    ],
    correctAnswer: "Salvador Dalí",
    points: 10
  },
  {
    id: 2,
    question: "How does playing Trivia directly support the Ambition Crush community and creators?",
    category: "Game Community",
    options: [
      "By sharing profits, ad revenue, and micro-contributions directly to developers",
      "By automatically mining cryptocurrency (no!)",
      "It doesn't support them at all",
      "By sending paper letters to offices"
    ],
    correctAnswer: "By sharing profits, ad revenue, and micro-contributions directly to developers",
    points: 10
  },
  {
    id: 3,
    question: "Which neurotransmitter is scientifically linked to motivation, target completion, and 'ambition'?",
    category: "Brain Science",
    options: [
      "Dopamine",
      "Serotonin",
      "Melatonin",
      "Endorphin"
    ],
    correctAnswer: "Dopamine",
    points: 10
  },
  {
    id: 4,
    question: "In standard trivia rankings, what is the highest percentage score called when every single question is answered correctly?",
    category: "Trivia Mastery",
    options: [
      "A Perfect Game",
      "Grandmaster Score",
      "Golden Blitz",
      "Max Tier"
    ],
    correctAnswer: "A Perfect Game",
    points: 10
  },
  {
    id: 5,
    question: "What is the primary objective of 'Ambition Crush' trivia?",
    category: "Game Play",
    options: [
      "To test your knowledge while raising support and awareness for creative ambition",
      "To run speed-running calculations",
      "To build physical blocks",
      "To browse social feeds"
    ],
    correctAnswer: "To test your knowledge while raising support and awareness for creative ambition",
    points: 10
  }
];

export const FEATURES_DATA: FeatureCard[] = [
  {
    title: "Support Creators Directly",
    description: "Every round of trivia you complete, every daily streak you hold, and every challenge you finish funnels resources directly to supporting independent creative drives.",
    icon: "Heart"
  },
  {
    title: "Curated Thought-Provoking Trivia",
    description: "No repeating, stale queries. Play hand-crafted trivia packs spanning pop culture, history, science, motivation, and professional arts designed to crush cognitive stagnation.",
    icon: "Brain"
  },
  {
    title: "Climb the Global Leaderboard",
    description: "Prove your knowledge and drive. Climb rankings against global players, claim exclusive digital rewards, and show off your badges of ambition.",
    icon: "Trophy"
  },
  {
    title: "Seamless Mobile Experience",
    description: "Experience zero lag, stunning responsive layouts, and elegant audio feedback. Play anywhere, anytime right in the comfort of your pocket.",
    icon: "Smartphone"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "What is Ambition Crush Trivia?",
    answer: "Ambition Crush is a premium triva gaming experience built to test your mental limits while raising direct support and building resources for creators, designers, and innovators. We marry education, quick-thinking reflex gameplay, and purposeful creation."
  },
  {
    question: "How does my gameplay 'directly support' Ambition Crush?",
    answer: "Our gaming ecosystem converts standard trivia engagement—including optional premium packages, community challenges, and unobtrusive ad revenue shares—directly back into supporting development resources, expanding independent software creators, and scaling creative platforms."
  },
  {
    question: "Is the trivia free to download and play?",
    answer: "Absolutely! The Ambition Crush Trivia app is 100% free to download on both Apple App Store and Google Play Store. It features extensive free-tier trivia databases, daily play grids, and interactive ranks with no mandatory paywalls."
  },
  {
    question: "Can I play multiplayer with friends?",
    answer: "Yes! The mobile app supports Head-to-Head PvP trivia matches, real-time lobby rooms, and team ranking tournaments where you can invite friends to determine who has the ultimate mental muscle."
  }
];
