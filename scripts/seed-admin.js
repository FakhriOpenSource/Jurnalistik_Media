const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

const admins = [
    { username: 'admin_F1', email: 'admin_f1@journalism.sch.id', password: 'rendang321' },
    { username: 'admin_i2', email: 'admin_i2@journalism.sch.id', password: 'sotoayam123' },
    { username: 'admin_M3', email: 'admin_m3@journalism.sch.id', password: 'satemaranggi987' }
];

async function seedAdmins() {
    // Priority: .env.local URI, then User-defined URI, then fallback
    const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/school-journalism";

    try {
        console.log('--- Connecting to MongoDB ---');
        await mongoose.connect(uri);
        console.log('✅ Connected successfully.');

        for (const adminData of admins) {
            const existing = await User.findOne({ username: adminData.username });

            if (existing) {
                console.warn(`⚠️ [SKIP] Admin "${adminData.username}" already exists.`);
                continue;
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminData.password, salt);

            await User.create({
                username: adminData.username,
                email: adminData.email,
                password: hashedPassword,
                role: 'admin',
                createdAt: new Date()
            });

            console.log(`🚀 [CREATED] Admin "${adminData.username}" added to database.`);
        }

        console.log('--- Seeding Done ---');
    } catch (error) {
        console.error('❌ [ERROR] Seeding failed:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed.');
        process.exit(0);
    }
}

seedAdmins();
