import { useState } from 'react';

const initial = {
  responderName: '',
  body: '',
};

export function AnswerForm({ onSubmit, busy }) {
  const [form, setForm] = useState(initial);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
    setForm(initial);
  };

  const disabled = busy || !form.body.trim();

  return (
    <form className="answer-form" onSubmit={handleSubmit}>
      <label>
        Your name (optional)
        <input
          type="text"
          name="responderName"
          value={form.responderName}
          onChange={handleChange}
          placeholder="Helper"
        />
      </label>
      <label>
        Answer
        <textarea
          name="body"
          value={form.body}
          onChange={handleChange}
          rows={3}
          placeholder="Share what you know…"
          required
        />
      </label>
      <button type="submit" disabled={disabled}>
        {busy ? 'Sending…' : 'Submit answer'}
      </button>
    </form>
  );
}

