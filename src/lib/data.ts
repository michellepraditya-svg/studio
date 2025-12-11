import placeholderData from './placeholder-images.json';

export const placeholderImages = placeholderData.placeholderImages;

export type Idol = {
  id: string;
  name: string;
  group: string;
  role: string;
  mbti: string;
  imageId: string;
  personality: string;
};

export type QuizQuestion = {
  id: number;
  question: string;
  type: 'multiple-choice' | 'slider';
  options?: { text: string; value: string }[];
  sliderLabels?: { min: string; max: string };
  key: string;
};

export const idols: Idol[] = [
  { id: 'jungkook', name: 'Jungkook', group: 'BTS', role: 'Vocalist', mbti: 'INFP', imageId: 'jungkook-trending', personality: 'A passionate and multi-talented artist who is both playful and deeply sensitive. He values authenticity and emotional connections.' },
  { id: 'lisa', name: 'Lisa', group: 'BLACKPINK', role: 'Dancer', mbti: 'ESFP', imageId: 'lisa-trending', personality: 'An energetic and charismatic performer with a bright, sunny disposition. She lives in the moment and loves to have fun.' },
  { id: 'v', name: 'V', group: 'BTS', role: 'Vocalist', mbti: 'ENFP', imageId: 'v-trending', personality: 'A unique and artistic soul with a friendly, sociable nature. He is known for his creative thinking and deep friendships.' },
  { id: 'jennie', name: 'Jennie', group: 'BLACKPINK', role: 'Rapper', mbti: 'INFP', imageId: 'jennie-trending', personality: 'A charismatic and confident performer with a shy and sweet side off-stage. She has a strong sense of style and a professional mindset.' },
  { id: 'kai', name: 'Kai', group: 'EXO', role: 'Dancer', mbti: 'INFJ', imageId: 'kai-trending', personality: 'A powerful and captivating performer who is thoughtful and gentle in his personal life. He is introspective and values deep, meaningful connections.' },
  { id: 'karina', name: 'Karina', group: 'aespa', role: 'Leader', mbti: 'INTJ', imageId: 'karina-list', personality: 'A charismatic leader with a calm and collected demeanor. She is strategic, thoughtful, and often perceived as a perfectionist with a cool yet caring personality.' },
  { id: 'felix', name: 'Felix', group: 'Stray Kids', role: 'Dancer', mbti: 'ENFP', imageId: 'felix-list', personality: 'Known for his deep voice and sunshine personality, Felix is incredibly caring, positive, and sociable. He loves to make others happy and is a source of energy for his group.' },
  { id: 'wonyoung', name: 'Wonyoung', group: 'IVE', role: 'Center', mbti: 'ESFP', imageId: 'wonyoung-list', personality: 'A natural-born idol with a charming and confident stage presence. She is trendy, sociable, and has a princess-like aura, but is also hardworking and professional.' },
  { id: 'yeonjun', name: 'Yeonjun', group: 'TXT', role: 'Rapper', mbti: 'ENFP', imageId: 'yeonjun-list', personality: 'Charismatic and playful, Yeonjun is a passionate performer and a fashion enthusiast. He is known for being a reliable older brother figure who is also a social butterfly.' },
  { id: 'hanni', name: 'Hanni', group: 'NewJeans', role: 'Vocalist', mbti: 'INFP', imageId: 'hanni-list', personality: 'Sweet and multilingual, Hanni has a bubbly and curious personality. She is creative, empathetic, and brings a bright, positive energy to her group.' },
  { id: 'mingyu', name: 'Mingyu', group: 'Seventeen', role: 'Visual', mbti: 'ENTJ', imageId: 'mingyu-list', personality: 'A "master of all trades," Mingyu is clumsy, optimistic, and very handy. He is an extroverted and caring person who loves cooking and taking care of his members.' },
  { id: 'chaewon', name: 'Chaewon', group: 'LE SSERAFIM', role: 'Leader', mbti: 'ISTP', imageId: 'chaewon-list', personality: 'A charismatic and bold leader with a cool and confident image. She is adaptable, fearless, and known for her straightforward personality and strong performance skills.' },
  { id: 'beomgyu', name: 'Beomgyu', group: 'TXT', role: 'Vocalist', mbti: 'INFJ', imageId: 'beomgyu-list', personality: 'A mischievous and energetic member with a thoughtful and quiet side. He is the mood maker of his group but also deeply empathetic and an attentive listener.' },
  { id: 'haerin', name: 'Haerin', group: 'NewJeans', role: 'Vocalist', mbti: 'ISTP', imageId: 'haerin-list', personality: 'Known for her unique cat-like visuals and calm, introverted personality. She is observant, curious, and has a quirky charm that unfolds over time.' },
  { id: 'soobin', name: 'Soobin', group: 'TXT', role: 'Leader', mbti: 'ISFJ', imageId: 'soobin-list', personality: 'A tall and caring leader with a shy and introverted nature. He is responsible, patient, and known for his love of bread and his endearing dimples.' },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'How do you typically handle stressful situations?',
    type: 'multiple-choice',
    options: [
      { text: 'I plan everything out in advance', value: 'planner' },
      { text: 'I prefer to go with the flow', value: 'go-with-the-flow' },
      { text: 'I seek advice from friends', value: 'social' },
      { text: 'I tend to isolate myself', value: 'isolate' },
    ],
    key: 'stressResponse',
  },
  {
    id: 2,
    question: 'On a free evening, you would rather:',
    type: 'multiple-choice',
    options: [
      { text: 'Go to a big party', value: 'party' },
      { text: 'Have a quiet night in with a book or movie', value: 'quiet-night' },
      { text: 'Meet up with a small group of close friends', value: 'small-group' },
      { text: 'Work on a creative personal project', value: 'creative-project' },
    ],
    key: 'freeEvening',
  },
  {
    id: 3,
    question: 'Your social battery recharges through:',
    type: 'slider',
    sliderLabels: { min: 'Alone Time', max: 'Socializing' },
    key: 'socialBattery',
  },
  {
    id: 4,
    question: 'When making decisions, you rely more on:',
    type: 'multiple-choice',
    options: [
      { text: 'Logic and facts', value: 'logic' },
      { text: 'Gut feeling and emotions', value: 'emotion' },
    ],
    key: 'decisionMaking',
  },
  {
    id: 5,
    question: 'Which best describes your approach to life?',
    type: 'slider',
    sliderLabels: { min: 'Spontaneous', max: 'Organized' },
    key: 'lifeApproach',
  },
];