import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        await dbConnect();

        const body = await request.json();
        const email = String(body.email || '');

        if (!email) {
            return NextResponse.json(
                { error: 'Email harus diisi' },
                { status: 400 }
            );
        }

        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            return NextResponse.json({
                success: true,
                message: 'Jika email terdaftar, link reset password telah dikirim'
            }, { status: 200 });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
        await user.save();

        const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

        try {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: 'nonameanonim543@gmail.com',
                    pass: process.env.EMAIL_PASSWORD || ''
                }
            });

            await transporter.sendMail({
                from: 'JURNALISTIK MEDIA <noreply@jurnalistik.id>',
                to: email,
                subject: 'Reset Password - JURNALISTIK MEDIA',
                html: `
                    <h2>Reset Password</h2>
                    <p>Anda menerima email ini karena ada permintaan reset password untuk akun Anda.</p>
                    <p>Klik link berikut untuk membuat password baru:</p>
                    <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #15803d; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
                    <p>Link ini akan kadaluarsa dalam 1 jam.</p>
                `
            });
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
        }

        return NextResponse.json({
            success: true,
            message: 'Jika email terdaftar, link reset password telah dikirim'
        }, { status: 200 });

    } catch (error: any) {
        console.error('Forgot password error:', error);
        return NextResponse.json(
            { error: 'Terjadi kesalahan sistem' },
            { status: 500 }
        );
    }
}
