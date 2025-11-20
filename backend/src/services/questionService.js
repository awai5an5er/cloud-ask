const Question = require('../models/Question');

const listQuestions = async () => {
  const docs = await Question.find().sort({ createdAt: -1 }).lean();
  return docs;
};

const createQuestion = async (payload) => {
  const { authorName, title, body } = payload;
  const doc = await Question.create({ authorName, title, body });
  return doc.toObject();
};

const addAnswer = async (questionId, payload) => {
  const question = await Question.findById(questionId);
  if (!question) return null;

  question.answers.unshift({
    responderName: payload.responderName || 'Anonymous',
    body: payload.body,
  });

  await question.save();
  return question.toObject();
};

const resolveQuestion = async (questionId) => {
  const question = await Question.findById(questionId);
  if (!question) return null;

  question.resolved = true;
  await question.save();
  return question.toObject();
};

module.exports = {
  listQuestions,
  createQuestion,
  addAnswer,
  resolveQuestion,
};

