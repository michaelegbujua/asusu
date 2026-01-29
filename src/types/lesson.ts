export type ExerciseType = 'multiple_choice' | 'fill_blank' | 'matching' | 'translation';

export interface ExerciseOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  hint?: string;
  options?: ExerciseOption[];
  correctAnswer?: string;
  matchingPairs?: MatchingPair[];
  xpReward: number;
}

export interface LessonContent {
  lessonId: string;
  title: string;
  description: string;
  exercises: Exercise[];
  totalXp: number;
}

// Generate exercises based on lesson content
export const generateExercisesForLesson = (
  lessonId: string,
  title: string,
  languageName: string
): Exercise[] => {
  // Based on lesson title, generate appropriate exercises
  const lowerTitle = title.toLowerCase();

  if (lowerTitle.includes('greeting')) {
    return getGreetingExercises(languageName);
  } else if (lowerTitle.includes('number')) {
    return getNumberExercises(languageName);
  } else if (lowerTitle.includes('family')) {
    return getFamilyExercises(languageName);
  } else if (lowerTitle.includes('phrase') || lowerTitle.includes('common')) {
    return getCommonPhrasesExercises(languageName);
  } else if (lowerTitle.includes('food') || lowerTitle.includes('drink')) {
    return getFoodExercises(languageName);
  } else if (lowerTitle.includes('color')) {
    return getColorExercises(languageName);
  }
  
  // Default exercises
  return getDefaultExercises(languageName);
};

const getGreetingExercises = (language: string): Exercise[] => {
  const greetings: Record<string, { hello: string; goodbye: string; howAreYou: string; fine: string }> = {
    'Igbo': { hello: 'Ndewo', goodbye: 'Ka ọdị', howAreYou: 'Kedu?', fine: 'Ọ dị mma' },
    'Yoruba': { hello: 'Bawo', goodbye: 'Ó dàbò', howAreYou: 'Ṣé àlàáfíà?', fine: 'Àlàáfíà' },
    'Zulu': { hello: 'Sawubona', goodbye: 'Sala kahle', howAreYou: 'Unjani?', fine: 'Ngiyaphila' },
  };

  const g = greetings[language] || greetings['Igbo'];

  return [
    {
      id: '1',
      type: 'multiple_choice',
      question: `What is "Hello" in ${language}?`,
      options: [
        { id: 'a', text: g.hello, isCorrect: true },
        { id: 'b', text: g.goodbye, isCorrect: false },
        { id: 'c', text: g.howAreYou, isCorrect: false },
        { id: 'd', text: g.fine, isCorrect: false },
      ],
      xpReward: 5,
    },
    {
      id: '2',
      type: 'fill_blank',
      question: `Complete: "_____" means "How are you?" in ${language}`,
      correctAnswer: g.howAreYou,
      hint: 'This is a question asking about someone\'s wellbeing',
      xpReward: 8,
    },
    {
      id: '3',
      type: 'matching',
      question: 'Match the greetings with their meanings:',
      matchingPairs: [
        { id: '1', left: g.hello, right: 'Hello' },
        { id: '2', left: g.goodbye, right: 'Goodbye' },
        { id: '3', left: g.howAreYou, right: 'How are you?' },
        { id: '4', left: g.fine, right: 'I am fine' },
      ],
      xpReward: 12,
    },
    {
      id: '4',
      type: 'translation',
      question: `Translate to ${language}: "Goodbye"`,
      correctAnswer: g.goodbye,
      hint: 'This is what you say when leaving',
      xpReward: 10,
    },
  ];
};

const getNumberExercises = (language: string): Exercise[] => {
  const numbers: Record<string, { one: string; two: string; three: string; five: string; ten: string }> = {
    'Igbo': { one: 'Otu', two: 'Abụọ', three: 'Atọ', five: 'Ise', ten: 'Iri' },
    'Yoruba': { one: 'Ọkan', two: 'Èjì', three: 'Ẹ̀ta', five: 'Àrún', ten: 'Ẹ̀wá' },
    'Zulu': { one: 'Kunye', two: 'Kubili', three: 'Kuthathu', five: 'Kuhlanu', ten: 'Ishumi' },
  };

  const n = numbers[language] || numbers['Igbo'];

  return [
    {
      id: '1',
      type: 'multiple_choice',
      question: `What is "One" in ${language}?`,
      options: [
        { id: 'a', text: n.one, isCorrect: true },
        { id: 'b', text: n.two, isCorrect: false },
        { id: 'c', text: n.three, isCorrect: false },
        { id: 'd', text: n.five, isCorrect: false },
      ],
      xpReward: 5,
    },
    {
      id: '2',
      type: 'fill_blank',
      question: `The number 5 in ${language} is "_____"`,
      correctAnswer: n.five,
      hint: 'Count: 1, 2, 3, 4, ...',
      xpReward: 8,
    },
    {
      id: '3',
      type: 'matching',
      question: 'Match the numbers with their values:',
      matchingPairs: [
        { id: '1', left: n.one, right: '1' },
        { id: '2', left: n.two, right: '2' },
        { id: '3', left: n.five, right: '5' },
        { id: '4', left: n.ten, right: '10' },
      ],
      xpReward: 12,
    },
    {
      id: '4',
      type: 'multiple_choice',
      question: `Which number is "${n.ten}" in ${language}?`,
      options: [
        { id: 'a', text: '3', isCorrect: false },
        { id: 'b', text: '5', isCorrect: false },
        { id: 'c', text: '10', isCorrect: true },
        { id: 'd', text: '2', isCorrect: false },
      ],
      xpReward: 5,
    },
  ];
};

const getFamilyExercises = (language: string): Exercise[] => {
  const family: Record<string, { father: string; mother: string; sibling: string; child: string }> = {
    'Igbo': { father: 'Nna', mother: 'Nne', sibling: 'Nwanne', child: 'Nwa' },
    'Yoruba': { father: 'Bàbá', mother: 'Ìyá', sibling: 'Ẹ̀gbọ́n', child: 'Ọmọ' },
    'Zulu': { father: 'Ubaba', mother: 'Umama', sibling: 'Umfowethu', child: 'Umntwana' },
  };

  const f = family[language] || family['Igbo'];

  return [
    {
      id: '1',
      type: 'multiple_choice',
      question: `What is "Father" in ${language}?`,
      options: [
        { id: 'a', text: f.father, isCorrect: true },
        { id: 'b', text: f.mother, isCorrect: false },
        { id: 'c', text: f.sibling, isCorrect: false },
        { id: 'd', text: f.child, isCorrect: false },
      ],
      xpReward: 5,
    },
    {
      id: '2',
      type: 'fill_blank',
      question: `"_____" means "Mother" in ${language}`,
      correctAnswer: f.mother,
      hint: 'The person who gives birth to you',
      xpReward: 8,
    },
    {
      id: '3',
      type: 'matching',
      question: 'Match the family members:',
      matchingPairs: [
        { id: '1', left: f.father, right: 'Father' },
        { id: '2', left: f.mother, right: 'Mother' },
        { id: '3', left: f.sibling, right: 'Sibling' },
        { id: '4', left: f.child, right: 'Child' },
      ],
      xpReward: 12,
    },
    {
      id: '4',
      type: 'translation',
      question: `Translate to ${language}: "Child"`,
      correctAnswer: f.child,
      hint: 'A young person in the family',
      xpReward: 10,
    },
  ];
};

const getCommonPhrasesExercises = (language: string): Exercise[] => {
  const phrases: Record<string, { thanks: string; please: string; yes: string; no: string }> = {
    'Igbo': { thanks: 'Daalụ', please: 'Biko', yes: 'Ee', no: 'Mba' },
    'Yoruba': { thanks: 'Ó ṣeun', please: 'Ẹ jọ̀wọ́', yes: 'Bẹ́ẹ̀ ni', no: 'Bẹ́ẹ̀ kọ́' },
    'Zulu': { thanks: 'Ngiyabonga', please: 'Ngicela', yes: 'Yebo', no: 'Cha' },
  };

  const p = phrases[language] || phrases['Igbo'];

  return [
    {
      id: '1',
      type: 'multiple_choice',
      question: `How do you say "Thank you" in ${language}?`,
      options: [
        { id: 'a', text: p.thanks, isCorrect: true },
        { id: 'b', text: p.please, isCorrect: false },
        { id: 'c', text: p.yes, isCorrect: false },
        { id: 'd', text: p.no, isCorrect: false },
      ],
      xpReward: 5,
    },
    {
      id: '2',
      type: 'fill_blank',
      question: `"_____" is how you say "Please" in ${language}`,
      correctAnswer: p.please,
      hint: 'A polite word when asking for something',
      xpReward: 8,
    },
    {
      id: '3',
      type: 'matching',
      question: 'Match the phrases with their meanings:',
      matchingPairs: [
        { id: '1', left: p.thanks, right: 'Thank you' },
        { id: '2', left: p.please, right: 'Please' },
        { id: '3', left: p.yes, right: 'Yes' },
        { id: '4', left: p.no, right: 'No' },
      ],
      xpReward: 12,
    },
    {
      id: '4',
      type: 'translation',
      question: `Translate to ${language}: "Yes"`,
      correctAnswer: p.yes,
      hint: 'Affirmative response',
      xpReward: 10,
    },
  ];
};

const getFoodExercises = (language: string): Exercise[] => {
  const food: Record<string, { water: string; food: string; rice: string; meat: string }> = {
    'Igbo': { water: 'Mmiri', food: 'Nri', rice: 'Osikapa', meat: 'Anụ' },
    'Yoruba': { water: 'Omi', food: 'Oúnjẹ', rice: 'Ìrẹsì', meat: 'Ẹran' },
    'Zulu': { water: 'Amanzi', food: 'Ukudla', rice: 'Irayisi', meat: 'Inyama' },
  };

  const f = food[language] || food['Igbo'];

  return [
    {
      id: '1',
      type: 'multiple_choice',
      question: `What is "Water" in ${language}?`,
      options: [
        { id: 'a', text: f.water, isCorrect: true },
        { id: 'b', text: f.food, isCorrect: false },
        { id: 'c', text: f.rice, isCorrect: false },
        { id: 'd', text: f.meat, isCorrect: false },
      ],
      xpReward: 5,
    },
    {
      id: '2',
      type: 'fill_blank',
      question: `"_____" means "Food" in ${language}`,
      correctAnswer: f.food,
      hint: 'What you eat when hungry',
      xpReward: 8,
    },
    {
      id: '3',
      type: 'matching',
      question: 'Match the food items:',
      matchingPairs: [
        { id: '1', left: f.water, right: 'Water' },
        { id: '2', left: f.food, right: 'Food' },
        { id: '3', left: f.rice, right: 'Rice' },
        { id: '4', left: f.meat, right: 'Meat' },
      ],
      xpReward: 12,
    },
    {
      id: '4',
      type: 'translation',
      question: `Translate to ${language}: "Rice"`,
      correctAnswer: f.rice,
      hint: 'A popular grain dish',
      xpReward: 10,
    },
  ];
};

const getColorExercises = (language: string): Exercise[] => {
  const colors: Record<string, { red: string; white: string; black: string; green: string }> = {
    'Igbo': { red: 'Uhie', white: 'Ọcha', black: 'Ojii', green: 'Akwụkwọ ndụ' },
    'Yoruba': { red: 'Pupa', white: 'Funfun', black: 'Dúdú', green: 'Ewé' },
    'Zulu': { red: 'Bomvu', white: 'Mhlophe', black: 'Mnyama', green: 'Luhlaza' },
  };

  const c = colors[language] || colors['Igbo'];

  return [
    {
      id: '1',
      type: 'multiple_choice',
      question: `What is "Red" in ${language}?`,
      options: [
        { id: 'a', text: c.red, isCorrect: true },
        { id: 'b', text: c.white, isCorrect: false },
        { id: 'c', text: c.black, isCorrect: false },
        { id: 'd', text: c.green, isCorrect: false },
      ],
      xpReward: 5,
    },
    {
      id: '2',
      type: 'fill_blank',
      question: `The color white in ${language} is "_____"`,
      correctAnswer: c.white,
      hint: 'The color of snow or clouds',
      xpReward: 8,
    },
    {
      id: '3',
      type: 'matching',
      question: 'Match the colors:',
      matchingPairs: [
        { id: '1', left: c.red, right: 'Red' },
        { id: '2', left: c.white, right: 'White' },
        { id: '3', left: c.black, right: 'Black' },
        { id: '4', left: c.green, right: 'Green' },
      ],
      xpReward: 12,
    },
    {
      id: '4',
      type: 'translation',
      question: `Translate to ${language}: "Black"`,
      correctAnswer: c.black,
      hint: 'The darkest color',
      xpReward: 10,
    },
  ];
};

const getDefaultExercises = (language: string): Exercise[] => {
  return getGreetingExercises(language);
};
