import { useState } from 'react';

const initialState = {
  authorName: '',
  title: '',
  body: '',
};

export function QuestionForm({ onSubmit, busy }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialState);
  };

  const isDisabled =
    busy ||
    !form.authorName.trim() ||
    !form.title.trim() ||
    !form.body.trim();

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Ask a question</h2>
      <label>
        Your name
        <input
          type="text"
          name="authorName"
          value={form.authorName}
          onChange={handleChange}
          placeholder="Jane Doe"
          required
        />
      </label>
      <label>
        Title
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Describe your question in a sentence"
          required
        />
      </label>
      <label>
        Details
        <textarea
          name="body"
          value={form.body}
          onChange={handleChange}
          rows={3}
          placeholder="Provide enough context so someone can help"
          required
        />
      </label>
      <button type="submit" disabled={isDisabled}>
        {busy ? 'Posting…' : 'Post question'}
      </button>
    </form>
  );
}

