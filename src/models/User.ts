import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        minlength: [3, 'Username must be at least 3 characters'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
    },
    name: String,
    role: {
        type: String,
        enum: ['admin', 'member'],
        default: 'member',
    },
    phone: String,
    division: {
        type: String,
        enum: ['Liputan', 'Editing', 'Design & Sosmed', 'Penulis'],
        required: [true, 'Division is required'],
    },
    avatar: {
        type: String,
        default: '/image/ashar.jpeg'
    },
    roleInDivision: {
        type: String,
        default: 'Anggota'
    },
    reason: String,
    isActive: {
        type: Boolean,
        default: true
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
}, {
    timestamps: true,
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
