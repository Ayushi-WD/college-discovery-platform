import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const city = searchParams.get('city') || '';
    
    const colleges = await prisma.college.findMany({
      where: {
        AND: [
          search ? {
            OR: [
              { name: { contains: search } },
              { location: { contains: search } },
            ]
          } : {},
          city ? { city: { contains: city } } : {},
        ]
      },
      include: {
        courses: true,
        placements: true,
      },
      orderBy: { rating: 'desc' },
    });
    
    return NextResponse.json(colleges);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch colleges' }, { status: 500 });
  }
}