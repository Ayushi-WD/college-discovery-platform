import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'College ID required' }, { status: 400 });
    }
    
    const college = await prisma.college.findUnique({
      where: { id: id },
      include: {
        courses: true,
        placements: true,
      },
    });
    
    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 });
    }
    
    return NextResponse.json(college);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch college details' }, { status: 500 });
  }
}