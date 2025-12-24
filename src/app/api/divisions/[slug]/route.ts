import { NextResponse } from 'next/server';
import { divisions } from '@/data/divisions';

export async function GET(
    request: Request,
    { params }: { params: { slug: string } }
) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const division = divisions.find(d => d.slug === params.slug);

    if (!division) {
        return new NextResponse('Division not found', { status: 404 });
    }

    return NextResponse.json(division);
}
