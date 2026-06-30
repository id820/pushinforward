import { FeatureCard } from './types';

export const ASSETS = {
  background: "/bg-img-top.jpg",
  logo: "https://id820.net/misc/clientes/ambitioncrush/assets/logo-black.png",
  appStore: "https://apps.apple.com", // Mock apple app store link
  playStore: "https://play.google.com/store", // Mock google play store link
};

export const SLOGANS = [
  "Test Your Core. Fuel Your Passion. Crush Your Goals.",
  "Supercharge your mind and directly support creative ambition with trivia.",
  "Where knowledge meets drive—play trivia to make a real-world impact!"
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
