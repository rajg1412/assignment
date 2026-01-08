const express = require('express');
const router = express.Router();
const {
    createArticle,
    getArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    summarizeArticle,
} = require('../controllers/articleController');
const { protect, admin } = require('../middleware/auth');

router.route('/').get(protect, getArticles).post(protect, createArticle);

router
    .route('/:id')
    .get(protect, getArticleById)
    .put(protect, updateArticle)
    .delete(protect, admin, deleteArticle);

router.post('/:id/summarize', protect, summarizeArticle);

module.exports = router;
