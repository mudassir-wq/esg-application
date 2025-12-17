import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import {
  loadQuiz,
  answerQuestion,
  nextQuestion,
  resetQuiz,
} from "./quizSlice";
import { jsPDF } from "jspdf";
import "./quiz.css";

export default function Quiz() {
  const dispatch = useDispatch();
  const {
    sections,
    currentSection,
    currentQuestion,
    completed,
    score,
    answers,
  } = useSelector((state: RootState) => state.quiz);

  const fetchQuiz = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://localhost:3000/quiz/sections", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error("Failed to load quiz");
      const data = await res.json();
      dispatch(loadQuiz(data));
    } catch (err) {
      console.error("Error fetching quiz:", err);
    }
  };

  useEffect(() => {
    fetchQuiz();
  }, []);

  // Auto-submit quiz when completed
  useEffect(() => {
    if (completed) {
      handleSubmitQuiz();
    }
  }, [completed]);

  const handleRestart = () => {
    dispatch(resetQuiz());
    fetchQuiz();
  };

  const handleSubmitQuiz = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("User not authenticated");

      const res = await fetch("http://localhost:3000/quiz/submit", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ answers }),
      });

      if (!res.ok) throw new Error("Failed to submit quiz");
      const data = await res.json();
      alert(`Quiz submitted! Your score: ${data.score}`);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    let y = 20;

    sections.forEach((section) => {
      doc.setFontSize(14);
      doc.text(section.title, 20, y);
      y += 8;

      section.questions.forEach((q) => {
        const selected = answers[q.id];
        const selectedOpt = q.options.find((o) => o.id === selected);
        const correctOpt = q.options.find((o) => o.isCorrect);

        doc.setFontSize(11);
        doc.text(`Q: ${q.text}`, 25, y);
        y += 6;
        doc.text(`Selected: ${selectedOpt?.text || "Not answered"}`, 30, y);
        y += 6;
        doc.text(`Correct: ${correctOpt?.text}`, 30, y);
        y += 10;

        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });
    });

    doc.save("Quiz_Report.pdf");
  };

  if (!sections.length) return <p>Loading quiz...</p>;

  if (completed) {
    return (
      <div className="quiz-score">
        <h2>ESG Submitted</h2>
        <p>
          You scored <strong>{score}</strong> out of{" "}
          {sections.reduce((s, sec) => s + sec.questions.length, 0)}
        </p>

        <div className="score-actions">
          <button className="reset-btns border-green" onClick={handleRestart}>
            Restart Quiz
          </button>
          <button className="reset-btns border-green" onClick={handleDownloadPDF}>
            Download PDF
          </button>
        </div>
      </div>
    );
  }

  const section = sections[currentSection];
  const question = section.questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </div>

      <div className="quiz-question">
        <h2>{question.text}</h2>
      </div>

      <ul className="quiz-options">
        {question.options.map((opt) => (
          <li key={opt.id}>
            <button
              onClick={() => {
                dispatch(
                  answerQuestion({
                    questionId: Number(question.id),
                    optionId: Number(opt.id),
                    isCorrect: opt.isCorrect,
                  })
                );
                dispatch(nextQuestion());
              }}
            >
              {opt.text}
            </button>
          </li>
        ))}
      </ul>

      <div className="quiz-footer">
        <div className="quiz-progress">
          Section {currentSection + 1} of {sections.length} — Question{" "}
          {currentQuestion + 1} of {section.questions.length}
        </div>

        <button className="restart-btn" onClick={handleRestart}>
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
