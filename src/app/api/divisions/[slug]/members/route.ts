import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { divisions } from '@/data/divisions';

export async function GET(
    request: Request,
    { params }: { params: { slug: string } }
) {
    try {
        await dbConnect();

        // Find the division name by slug from our static data mapping
        const divisionData = divisions.find(d => d.slug === params.slug);

        if (!divisionData) {
            return NextResponse.json({ error: 'Division not found' }, { status: 404 });
        }

        // Fetch members belonging to this division from the database
        // We match by the division name (case-sensitive as per our enum)
        const members = await User.find({
            role: 'member',
            division: divisionData.name,
            isActive: true
        }).select('username name avatar roleInDivision division').sort({ name: 1 });

        return NextResponse.json({
            success: true,
            members: members.map(m => ({
                id: m._id,
                name: m.name || m.username,
                role: m.roleInDivision || 'Anggota',
                image: m.avatar || '/image/placeholder.jpg',
                division: m.division
            }))
        });
    } catch (error: any) {
        console.error('Fetch division members error:', error);
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
