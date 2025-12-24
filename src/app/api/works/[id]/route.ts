import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Work from '@/models/Work';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        await dbConnect();
        const work = await Work.findById(params.id).select('-__v');

        if (!work) {
            return NextResponse.json({ error: 'Work not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, work });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
