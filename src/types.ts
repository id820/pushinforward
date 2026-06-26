export interface TriviaQuestion {
  id: number;
  question: string;
  category: string;
  options: string[];
  correctAnswer: string;
  points: number;
}

export interface TriviaState {
  currentQuestionIndex: number;
  selectedAnswer: string | null;
  answered: boolean;
  score: number;
  isGameOver: boolean;
  userAnswers: { [key: number]: string };
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
