const mongoose = require('mongoose');

const articleSchema = mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        tags: [{ type: String }],
        summary: { type: String },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);
