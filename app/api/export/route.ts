import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const colleges = await prisma.college.findMany({
      include: {
        placements: true,
      },
    });

    // Create CSV headers
    const headers = ['Name', 'Location', 'City', 'State', 'Fees', 'Rating', 'Avg Package', 'Placement Rate'];
    
    // Create CSV rows
    const rows = colleges.map(c => [
      c.name,
      c.location,
      c.city,
      c.state,
      c.fees,
      c.rating,
      c.placements?.averagePackage || 'N/A',
      c.placements?.placementRate ? `${c.placements.placementRate}%` : 'N/A',
    ]);

    // Combine headers and rows
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');

    // Return as downloadable file
    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="colleges.csv"',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}