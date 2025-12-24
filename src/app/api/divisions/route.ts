import { NextResponse } from 'next/server';
import { divisions } from '@/data/divisions';

export async function GET() {
    // Simulate network delay for realistic loading skeleton demonstration
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json(divisions);
}
