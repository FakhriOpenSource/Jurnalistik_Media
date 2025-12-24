import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Work from '@/models/Work';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

interface RouteParams {
    params: {
        id: string;
    }
}

// PATCH /api/works/[id]/publish - Publish work (admin only)
export async function PATCH(request: Request, { params }: RouteParams) {
    try {
        await dbConnect();

        // Verify authentication
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== 'admin') {
            return NextResponse.json(
                { error: 'Admin access required' },
                { status: 403 }
            );
        }

        const work = await Work.findById(params.id);

        if (!work) {
            return NextResponse.json(
                { error: 'Work not found' },
                { status: 404 }
            );
        }

        const body = await request.json().catch(() => ({}));
        const status = body.status || 'published';

        if (!['published', 'rejected', 'draft'].includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        work.status = status;
        work.updatedAt = new Date();
        await work.save();

        return NextResponse.json({
            success: true,
            work
        }, { status: 200 });

    } catch (error: any) {
        console.error('Publish work error:', error);
        return NextResponse.json(
            { error: 'Terjadi kesalahan sistem' },
            { status: 500 }
        );
    }
}
