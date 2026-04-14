import { useState, useCallback, useMemo } from "react";
import herbaiData from "../data/coats-of-arms.json";

interface CoatOfArms {
  id: number;
  name: string;
  filename: string;
}

interface QuizState {
  coatOfArms: CoatOfArms;
  answers: CoatOfArms[];
  selected: CoatOfArms | null;
  isCorrect: boolean | null;
}

const TOTAL_QUESTIONS = 410;

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function useQuiz() {
  const [started, setStarted] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [state, setState] = useState<QuizState | null>(null);
  const [askedIds, setAskedIds] = useState<Set<number>>(new Set());
  const [gameFinished, setGameFinished] = useState(false);

  const coatsOfArms = useMemo(() => herbaiData as CoatOfArms[], []);

  const generateQuestion = useCallback((): QuizState | null => {
    const remainingCoats = coatsOfArms.filter((c) => !askedIds.has(c.id));
    
    if (remainingCoats.length === 0) {
      return null;
    }

    const coatOfArms = remainingCoats[Math.floor(Math.random() * remainingCoats.length)];
    const others = shuffle(coatsOfArms.filter((c) => c.id !== coatOfArms.id)).slice(0, 3);
    const answers = shuffle([coatOfArms, ...others]);
    return { coatOfArms, answers, selected: null, isCorrect: null };
  }, [coatsOfArms, askedIds]);

  const start = useCallback(() => {
    setStarted(true);
    setScore({ correct: 0, total: 0 });
    setAskedIds(new Set());
    setGameFinished(false);
    const initialQuestion = generateQuestion();
    if (initialQuestion) {
      setState(initialQuestion);
    }
  }, [generateQuestion]);

  const reset = useCallback(() => {
    setStarted(false);
    setScore({ correct: 0, total: 0 });
    setAskedIds(new Set());
    setGameFinished(false);
    setState(null);
  }, []);

  const selectAnswer = useCallback(
    (selected: CoatOfArms) => {
      if (!state || state.selected) return;
      const isCorrect = selected.id === state.coatOfArms.id;
      setState({ ...state, selected, isCorrect });
      setScore((s) => ({
        correct: s.correct + (isCorrect ? 1 : 0),
        total: s.total + 1,
      }));
      
      // Mark this coat of arms as asked
      setAskedIds((prev) => new Set([...prev, state.coatOfArms.id]));
    },
    [state]
  );

  const nextQuestion = useCallback(() => {
    if (score.total + 1 >= TOTAL_QUESTIONS) {
      setGameFinished(true);
      setState(null);
    } else {
      const nextQuestionState = generateQuestion();
      if (nextQuestionState) {
        setState(nextQuestionState);
      } else {
        setGameFinished(true);
        setState(null);
      }
    }
  }, [score.total, generateQuestion]);

  return { started, state, score, start, reset, selectAnswer, nextQuestion, gameFinished };
}