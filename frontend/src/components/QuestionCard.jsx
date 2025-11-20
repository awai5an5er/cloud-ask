import { AnswerForm } from './AnswerForm.jsx';

export function QuestionCard({
  question,
  onAnswer,
  onResolve,
  busyQuestionId,
  canResolve,
}) {
  return (
    <article className={`card question ${question.resolved ? 'resolved' : ''}`}>
      <header>
        <div>
          <p className="subtle">{question.authorName}</p>
          <h3>{question.title}</h3>
        </div>
        <button
          type="button"
          className="ghost"
          disabled={
            question.resolved ||
            busyQuestionId === question._id ||
            !canResolve
          }
          title={
            canResolve
              ? undefined
              : 'Only the person who posted this question can resolve it in this browser.'
          }
          onClick={() => onResolve(question._id)}
        >
          {question.resolved
            ? 'Resolved'
            : busyQuestionId === question._id
              ? 'Closing…'
              : 'Mark resolved'}
        </button>
      </header>
      <p className="body">{question.body}</p>

      <section>
        <h4>Answers</h4>
        {question.answers?.length ? (
          <ul className="answers">
            {question.answers.map((answer, idx) => (
              <li key={idx}>
                <p className="subtle">
                  {answer.responderName || 'Anonymous'}
                </p>
                <p>{answer.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">No answers yet.</p>
        )}
      </section>

      {!canResolve && !question.resolved && (
        <p className="notice">Only the original poster can mark this resolved.</p>
      )}

      {!question.resolved && (
        <AnswerForm
          onSubmit={(values) => onAnswer(question._id, values)}
          busy={busyQuestionId === question._id}
        />
      )}
    </article>
  );
}

