const Article = require('../models/Article');
const { summarizeWithLLM } = require('../services/llmService');

const createArticle = async (req, res) => {
    const { title, content, tags } = req.body;

    const article = new Article({
        title,
        content,
        tags,
        createdBy: req.user._id,
    });

    const createdArticle = await article.save();
    res.status(201).json(createdArticle);
};

const getArticles = async (req, res) => {
    const articles = await Article.find({}).populate('createdBy', 'name');
    res.json(articles);
};

const getArticleById = async (req, res) => {
    const article = await Article.findById(req.params.id).populate('createdBy', 'name');

    if (article) {
        res.json(article);
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

const updateArticle = async (req, res) => {
    const { title, content, tags } = req.body;

    const article = await Article.findById(req.params.id);

    if (article) {
        // Check if user is owner or admin
        if (article.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized to edit this article' });
        }

        article.title = title || article.title;
        article.content = content || article.content;
        article.tags = tags || article.tags;

        const updatedArticle = await article.save();
        res.json(updatedArticle);
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

const deleteArticle = async (req, res) => {
    const article = await Article.findById(req.params.id);

    if (article) {
        await article.deleteOne();
        res.json({ message: 'Article removed' });
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

const summarizeArticle = async (req, res) => {
    const article = await Article.findById(req.params.id);

    if (article) {
        try {
            const summary = await summarizeWithLLM(article.content);
            article.summary = summary;
            await article.save();
            res.json({ summary });
        } catch (error) {
            res.status(500).json({ message: 'LLM Error: ' + error.message });
        }
    } else {
        res.status(404).json({ message: 'Article not found' });
    }
};

module.exports = {
    createArticle,
    getArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    summarizeArticle,
};
