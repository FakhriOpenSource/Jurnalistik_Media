import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { OFFICIAL_DIVISIONS } from '@/constants/divisions';

export async function POST(request: Request) {
    try {
        await dbConnect();

        const body = await request.json();
        const { email, username, password, phone, reason, division } = body;

        // Validation
        if (!email || !username || !password || !division) {
            return NextResponse.json(
                { error: 'Email, username, password, dan divisi wajib diisi' },
                { status: 400 }
            );
        }

        const allowedDivisions = [...OFFICIAL_DIVISIONS];
        if (!allowedDivisions.includes(division)) {
            return NextResponse.json(
                { error: 'Divisi tidak valid. Silakan pilih dari divisi resmi.' },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [{ email: email.toLowerCase() }, { username }]
        });

        if (existingUser) {
            const field = existingUser.email === email.toLowerCase() ? 'Email' : 'Username';
            return NextResponse.json(
                { error: `${field} sudah terdaftar` },
                { status: 400 }
            );
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user (Always member role for public registration)
        const user = await User.create({
            email: email.toLowerCase(),
            username,
            password: hashedPassword,
            phone,
            reason,
            division,
            role: 'member'
        });

        return NextResponse.json({
            success: true,
            message: 'Registrasi berhasil. Silakan login.',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        }, { status: 201 });

    } catch (error: any) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Terjadi kesalahan sistem' },
            { status: 500 }
        );
    }
}
