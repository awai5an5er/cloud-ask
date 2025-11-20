const questionService = require('../services/questionService');

const asyncHandler =
  (fn) =>
  (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const getQuestions = asyncHandler(async (_req, res) => {
  const questions = await questionService.listQuestions();
  res.json({ data: questions });
});

const createQuestion = asyncHandler(async (req, res) => {
  const { authorName, title, body } = req.body;
  if (!authorName || !title || !body) {
    return res.status(400).json({
      error: 'authorName, title and body are required fields.',
    });
  }

  const question = await questionService.createQuestion({
    authorName: authorName.trim(),
    title: title.trim(),
    body: body.trim(),
  });

  res.status(201).json({ data: question });
});

const addAnswer = asyncHandler(async (req, res) => {
  const { body, responderName } = req.body;
  if (!body) {
    return res.status(400).json({ error: 'Answer body is required.' });
  }

  const updated = await questionService.addAnswer(req.params.id, {
    body: body.trim(),
    responderName: responderName?.trim(),
  });

  if (!updated) {
    return res.status(404).json({ error: 'Question not found.' });
  }

  res.json({ data: updated });
});

const resolveQuestion = asyncHandler(async (req, res) => {
  const updated = await questionService.resolveQuestion(req.params.id);
  if (!updated) {
    return res.status(404).json({ error: 'Question not found.' });
  }
  res.json({ data: updated });
});

module.exports = {
  getQuestions,
  createQuestion,
  addAnswer,
  resolveQuestion,
};

