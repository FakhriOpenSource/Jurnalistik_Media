import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Work from '@/models/Work';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { logActivity } from '@/lib/logging';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = params;
        await dbConnect();

        const work = await Work.findById(id).populate('author', 'username email division');
        if (!work) {
            return NextResponse.json({ error: 'Work not found' }, { status: 404 });
        }

        return NextResponse.json({ work }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = params;
        const body = await request.json();

        await dbConnect();
        const work = await Work.findById(id);

        if (!work) {
            return NextResponse.json({ error: 'Work not found' }, { status: 404 });
        }

        // Apply admin edits
        const editableFields = ['title', 'type', 'thumbnail', 'content', 'fileUrl', 'videoUrl', 'contentUrl', 'startDate', 'endDate', 'status', 'adminNote'];

        let hasEdits = false;
        editableFields.forEach(field => {
            if (body[field] !== undefined) {
                if (work[field] !== body[field]) {
                    work[field] = body[field];
                    hasEdits = true;
                }
            }
        });

        if (hasEdits && body.status !== 'approved' && body.status !== 'rejected') {
            work.adminEdited = true;
        }

        if (body.status === 'reviewed') {
            work.reviewedAt = new Date();
        }

        if (body.status === 'approved') {
            // Validation
            if (!work.title || !work.type || !work.thumbnail || !work.contentUrl) {
                return NextResponse.json({ error: 'Data tidak lengkap. Judul, Tipe, Thumbnail, dan URL Konten wajib ada untuk publikasi.' }, { status: 400 });
            }
            work.approvedAt = new Date();
        }

        if (body.status === 'rejected' && (!body.adminNote && !work.adminNote)) {
            return NextResponse.json({ error: 'Alasan penolakan (Admin Note) wajib diisi' }, { status: 400 });
        }

        await work.save();

        // Logging
        let action = 'EDIT_WORK';
        if (body.status === 'reviewed') action = 'REVIEW_WORK';
        if (body.status === 'approved') action = 'APPROVE_WORK';
        if (body.status === 'rejected') action = 'REJECT_WORK';

        await logActivity({
            adminId: session.user.id,
            action,
            targetType: 'work',
            targetId: id,
            description: `Admin ${action.toLowerCase().replace('_', ' ')} work: "${work.title}"`
        });

        return NextResponse.json({
            success: true,
            message: `Work ${body.status || 'updated'} successfully`,
            work
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
