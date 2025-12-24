import mongoose from 'mongoose';

const WorkSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
    },
    type: {
        type: String,
        enum: ['article', 'poster', 'paper', 'video'],
        required: [true, 'Work type is required'],
    },
    thumbnail: {
        type: String,
        required: [true, 'Thumbnail is required'],
    },
    // Dynamic content based on type
    content: {
        type: String, // For articles (markdown)
        required: function () { return this.type === 'article'; }
    },
    fileUrl: {
        type: String, // For posters/papers
        required: function () { return this.type === 'poster' || this.type === 'paper'; }
    },
    videoUrl: {
        type: String, // For videos (YouTube embed)
        required: function () { return this.type === 'video'; }
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    authorName: {
        type: String,
        required: true, // Denormalized for performance
    },
    division: {
        type: String,
        enum: ['Liputan', 'Editing', 'Design & Sosmed', 'Penulis'],
        required: false,
    },
    status: {
        type: String,
        enum: ['pending', 'reviewed', 'approved', 'rejected'],
        default: 'pending',
    },
    adminEdited: {
        type: Boolean,
        default: false,
    },
    adminNote: String,
    reviewedAt: Date,
    startDate: {
        type: Date,
        required: false,
    },
    endDate: {
        type: Date,
        required: false,
    },
    approvedAt: Date,
    contentUrl: {
        type: String,
        required: false, // Populated after creation or during approval
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
}, {
    strict: true,
    timestamps: true,
});

// Index for faster queries
WorkSchema.index({ status: 1, createdAt: -1 });
WorkSchema.index({ author: 1 });

export default mongoose.models.Work || mongoose.model('Work', WorkSchema);
