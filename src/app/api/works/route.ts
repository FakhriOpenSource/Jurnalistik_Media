import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Work from '@/models/Work';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// GET /api/works - List works (filtered by role and status)
export async function GET(request: Request) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status'); // 'draft' | 'published'
        const type = searchParams.get('type'); // 'article' | 'poster' | 'paper' | 'video'

        // Check authentication (optional for public published works)
        const session = await getServerSession(authOptions);

        // Build query
        const query: any = {};
        const now = new Date();

        // If not authenticated or member role, only show approved and active works
        if (!session || session.user.role !== 'admin') {
            query.status = 'approved';
            query.$and = [
                { $or: [{ startDate: { $exists: false } }, { startDate: { $lte: now } }] },
                { $or: [{ endDate: { $exists: false } }, { endDate: { $gte: now } }] }
            ];
        } else if (status) {
            // Admin can filter by status
            query.status = status;
        }

        if (type) {
            query.type = type;
        }

        // Fetch works
        const works = await Work.find(query)
            .sort({ createdAt: -1 })
            .limit(100)
            .select('-__v');

        return NextResponse.json({
            success: true,
            works
        }, { status: 200 });

    } catch (error: any) {
        console.error('Get works error:', error);
        return NextResponse.json(
            { error: 'Terjadi kesalahan sistem' },
            { status: 500 }
        );
    }
}

import { writeFile } from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// POST /api/works - Create new work (authenticated only)
export async function POST(request: Request) {
    try {
        await dbConnect();

        // Verify authentication
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
        }

        const formData = await request.formData();

        const title = String(formData.get('title') || '').trim();
        const type = String(formData.get('type') || '');
        const content = formData.get('content') ? String(formData.get('content')) : undefined;
        const fileUrl = formData.get('fileUrl') ? String(formData.get('fileUrl')) : undefined;
        const videoUrl = formData.get('videoUrl') ? String(formData.get('videoUrl')) : undefined;
        const division = formData.get('division') ? String(formData.get('division')) : undefined;
        const thumbnailFile = formData.get('thumbnail') as File | null;

        // Validation
        if (!title || !type || !thumbnailFile) {
            return NextResponse.json({ error: 'Title, type, and thumbnail are required' }, { status: 400 });
        }

        // Validate File Type & Size
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(thumbnailFile.type)) {
            return NextResponse.json({ error: 'Hanya file JPG, JPEG, atau PNG yang diperbolehkan' }, { status: 400 });
        }

        if (thumbnailFile.size > 2 * 1024 * 1024) { // 2MB
            return NextResponse.json({ error: 'Ukuran file maksimal adalah 2MB' }, { status: 400 });
        }

        // Process File Saving
        const bytes = await thumbnailFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const fileExt = path.extname(thumbnailFile.name) || (thumbnailFile.type === 'image/png' ? '.png' : '.jpg');
        const filename = `thumbnail-${Date.now()}-${uuidv4().slice(0, 8)}${fileExt}`;
        const relativePath = `/uploads/thumbnails/${filename}`;
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'thumbnails');
        const fullPath = path.join(uploadDir, filename);

        await writeFile(fullPath, buffer);

        // Create work in DB
        const work = await Work.create({
            title,
            type,
            thumbnail: relativePath,
            content,
            fileUrl,
            videoUrl,
            author: session.user.id,
            authorName: session.user.name || session.user.email,
            division,
            status: 'pending',
            contentUrl: type === 'article' ? undefined : (fileUrl || videoUrl)
        });

        // If it's an article, set the contentUrl with the ID
        if (type === 'article') {
            work.contentUrl = `/works/${work._id}`;
            await work.save();
        }

        return NextResponse.json({
            success: true,
            work
        }, { status: 201 });

    } catch (error: any) {
        console.error('Create work error:', error);
        return NextResponse.json(
            { error: error.message || 'Terjadi kesalahan sistem' },
            { status: 500 }
        );
    }
}
