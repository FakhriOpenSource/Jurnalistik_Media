import mongoose from 'mongoose';

const ActivityLogSchema = new mongoose.Schema({
    adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    action: {
        type: String,
        required: true,
    },
    targetType: {
        type: String,
        enum: ['user', 'work', 'auth'],
        required: true,
    },
    targetId: {
        type: mongoose.Schema.Types.ObjectId,
        required: false,
    },
    description: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
}, {
    timestamps: false
});

export default mongoose.models.ActivityLog || mongoose.model('ActivityLog', ActivityLogSchema);
