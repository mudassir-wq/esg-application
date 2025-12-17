import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Option {
  id: number;
  text: string;
  isCorrect: boolean;
}

interface Question {
  id: number;
  text: string;
  options: Option[];
}

interface Section {
  id: number;
  title: string;
  description: string;
  standards?: string[];
  questions: Question[];
}

interface QuizState {
  sections: Section[];
  currentSection: number;
  currentQuestion: number;
  score: number;
  answers: Record<number, number>;
  completed: boolean;
}

const initialState: QuizState = {
  sections: [],
  currentSection: 0,
  currentQuestion: 0,
  score: 0,
  answers: {},
  completed: false,
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    loadQuiz(state, action: PayloadAction<Section[]>) {
      state.sections = action.payload;
    },
    answerQuestion(
      state,
      action: PayloadAction<{ questionId: number; optionId: number; isCorrect: boolean }>
    ) {
      const { questionId, optionId, isCorrect } = action.payload;
      state.answers[questionId] = optionId;
      if (isCorrect) state.score += 1;
    },
    nextQuestion(state) {
      const currentSection = state.sections[state.currentSection];
      if (state.currentQuestion + 1 < currentSection.questions.length) {
        state.currentQuestion += 1;
      } else if (state.currentSection + 1 < state.sections.length) {
        state.currentSection += 1;
        state.currentQuestion = 0;
      } else {
        state.completed = true;
      }
    },
    resetQuiz() {
      return initialState;
    },
  },
});

export const { loadQuiz, answerQuestion, nextQuestion, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
