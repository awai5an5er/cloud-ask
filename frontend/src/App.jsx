import { useEffect, useState } from 'react';
import './App.css';
import {
  createQuestion,
  fetchQuestions,
  resolveQuestion,
  submitAnswer,
} from './api.js';
import { QuestionForm } from './components/QuestionForm.jsx';
import { QuestionCard } from './components/QuestionCard.jsx';

const STORAGE_KEY = 'cloud-ask:myQuestions';

const readStoredQuestionIds = () => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const persistQuestionIds = (ids) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore write failures (e.g. storage blocked)
  }
};

function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formBusy, setFormBusy] = useState(false);
  const [activeQuestionId, setActiveQuestionId] = useState(null);
  const [myQuestionIds, setMyQuestionIds] = useState(() =>
    readStoredQuestionIds()
  );

  useEffect(() => {
    setMyQuestionIds(readStoredQuestionIds());
  }, []);

  useEffect(() => {
    persistQuestionIds(myQuestionIds);
  }, [myQuestionIds]);

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const data = await fetchQuestions();
      setQuestions(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const handleCreateQuestion = async (payload) => {
    setFormBusy(true);
    try {
      const created = await createQuestion(payload);
      setQuestions((prev) => [created, ...prev]);
      setMyQuestionIds((prev) =>
        prev.includes(created._id) ? prev : [created._id, ...prev]
      );
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setFormBusy(false);
    }
  };

  const handleAnswer = async (questionId, payload) => {
    setActiveQuestionId(questionId);
    try {
      const updated = await submitAnswer(questionId, payload);
      setQuestions((prev) =>
        prev.map((question) =>
          question._id === updated._id ? updated : question
        )
      );
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setActiveQuestionId(null);
    }
  };

  const handleResolve = async (questionId) => {
    if (!myQuestionIds.includes(questionId)) {
      setError(
        'You can only resolve questions that were created from this browser.'
      );
      return;
    }

    setActiveQuestionId(questionId);
    try {
      const updated = await resolveQuestion(questionId);
      setQuestions((prev) =>
        prev.map((question) =>
          question._id === updated._id ? updated : question
        )
      );
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setActiveQuestionId(null);
    }
  };

  return (
    <div className="app">
      <header>
        <div>
          <p className="tag">Cloud Ask</p>
          <h1>Lightweight Q&amp;A board</h1>
          <p className="muted">
            Let people post questions, answer them, and mark them resolved when
            done.
          </p>
        </div>
      </header>

      {error && (
        <div className="banner error" role="alert">
          {error}
        </div>
      )}

      <main>
        <QuestionForm onSubmit={handleCreateQuestion} busy={formBusy} />

        <section className="question-list">
          <div className="list-header">
            <h2>Recent questions</h2>
            <button className="ghost" type="button" onClick={loadQuestions}>
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="muted">Loading…</p>
          ) : questions.length ? (
            questions.map((question) => (
              <QuestionCard
                key={question._id}
                question={question}
                onAnswer={handleAnswer}
                onResolve={handleResolve}
                busyQuestionId={activeQuestionId}
                canResolve={myQuestionIds.includes(question._id)}
              />
            ))
          ) : (
            <p className="muted">No questions yet. Be the first to ask!</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
