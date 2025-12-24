import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { logActivity } from '@/lib/logging';
import bcrypt from 'bcryptjs';

export async function GET(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const role = searchParams.get('role');
        const division = searchParams.get('division');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = 10;
        const skip = (page - 1) * limit;

        await dbConnect();

        let query: any = {};
        if (role) query.role = role;
        if (division) query.division = division;

        const [users, total] = await Promise.all([
            User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit),
            User.countDocuments(query)
        ]);

        return NextResponse.json({
            users,
            pagination: {
                total,
                page,
                pages: Math.ceil(total / limit)
            }
        }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { userId, action, role, isActive, newPassword } = body;

        if (!userId) {
            return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
        }

        // Prevent self-modifying important stuff like being disabled
        if (userId === session.user.id && action === 'toggleStatus') {
            return NextResponse.json({ error: 'You cannot disable yourself' }, { status: 400 });
        }

        await dbConnect();
        const targetUser = await User.findById(userId);

        if (!targetUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        let logDescription = '';

        switch (action) {
            case 'toggleStatus':
                targetUser.isActive = isActive;
                logDescription = `${isActive ? 'Enabled' : 'Disabled'} user ${targetUser.username}`;
                break;
            case 'updateRole':
                targetUser.role = role;
                logDescription = `Changed role of ${targetUser.username} to ${role}`;
                break;
            case 'resetPassword':
                const salt = await bcrypt.genSalt(10);
                targetUser.password = await bcrypt.hash(newPassword, salt);
                logDescription = `Reset password for user ${targetUser.username}`;
                break;
            default:
                return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
        }

        await targetUser.save();

        await logActivity({
            adminId: session.user.id,
            action: action.toUpperCase(),
            targetType: 'user',
            targetId: userId,
            description: logDescription
        });

        return NextResponse.json({ success: true, message: 'User updated successfully' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
