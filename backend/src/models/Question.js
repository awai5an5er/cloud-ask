const { Schema, model } = require('mongoose');

const AnswerSchema = new Schema(
  {
    responderName: {
      type: String,
      trim: true,
      default: 'Anonymous',
    },
    body: {
      type: String,
      required: true,
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const QuestionSchema = new Schema(
  {
    authorName: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    body: {
      type: String,
      required: true,
      trim: true,
    },
    resolved: {
      type: Boolean,
      default: false,
    },
    answers: {
      type: [AnswerSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = model('Question', QuestionSchema, 'questions');

