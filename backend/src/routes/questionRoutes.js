const router = require('express').Router();
const controller = require('../controllers/questionController');

router.get('/', controller.getQuestions);
router.post('/', controller.createQuestion);
router.post('/:id/answers', controller.addAnswer);
router.post('/:id/resolve', controller.resolveQuestion);

module.exports = router;

