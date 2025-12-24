import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Work from '@/models/Work';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { logActivity } from '@/lib/logging';

export async function GET(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = 10;
        const skip = (page - 1) * limit;

        await dbConnect();

        let query: any = {};
        if (status === 'moderation') {
            query.status = { $in: ['pending', 'reviewed'] };
        } else if (status === 'expired') {
            query.status = 'approved';
            query.endDate = { $lt: new Date() };
        } else if (status) {
            if (status.includes(',')) {
                query.status = { $in: status.split(',') };
            } else {
                query.status = status;
            }
        }

        const [works, total] = await Promise.all([
            Work.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('author', 'username email'),
            Work.countDocuments(query)
        ]);

        return NextResponse.json({
            works,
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
        const { workId, status, adminNote, startDate, endDate, contentUrl } = body;

        if (!workId || !status) {
            return NextResponse.json({ error: 'Work ID and status are required' }, { status: 400 });
        }

        await dbConnect();
        const work = await Work.findById(workId);

        if (!work) {
            return NextResponse.json({ error: 'Work not found' }, { status: 404 });
        }

        work.status = status;
        work.adminNote = adminNote;

        if (status === 'approved') {
            // Ensure contentUrl exists or is provided
            const finalUrl = contentUrl || work.contentUrl;
            if (!finalUrl) {
                return NextResponse.json({ error: 'URL Konten wajib ada untuk karya yang disetujui' }, { status: 400 });
            }

            work.approvedAt = new Date();
            if (startDate) work.startDate = new Date(startDate);
            if (endDate) work.endDate = new Date(endDate);
        }

        if (contentUrl) work.contentUrl = contentUrl;

        await work.save();

        await logActivity({
            adminId: session.user.id,
            action: status === 'approved' ? 'APPROVE_WORK' : 'REJECT_WORK',
            targetType: 'work',
            targetId: workId,
            description: `${status === 'approved' ? 'Approved' : 'Rejected'} work: "${work.title}"${adminNote ? `. Note: ${adminNote}` : ''}`
        });

        return NextResponse.json({ success: true, message: `Work ${status} successfully` });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const workId = searchParams.get('id');

        if (!workId) {
            return NextResponse.json({ error: 'Work ID is required' }, { status: 400 });
        }

        await dbConnect();
        const work = await Work.findByIdAndDelete(workId);

        if (!work) {
            return NextResponse.json({ error: 'Work not found' }, { status: 404 });
        }

        await logActivity({
            adminId: session.user.id,
            action: 'DELETE_WORK',
            targetType: 'work',
            targetId: workId,
            description: `Deleted work: "${work.title}" by ${work.authorName || 'unknown'}`
        });

        return NextResponse.json({ success: true, message: 'Karya berhasil dihapus permanent' });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
