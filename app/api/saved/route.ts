import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    const { collegeId } = await request.json();
    
    if (!collegeId) {
      return NextResponse.json({ error: 'College ID required' }, { status: 400 });
    }
    
    const saved = await prisma.savedCollege.create({
      data: {
        userId: user.id,
        collegeId: collegeId,
      },
    });
    
    return NextResponse.json(saved);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save college' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    const { searchParams } = new URL(request.url);
    const collegeId = searchParams.get('collegeId');
    
    if (!collegeId) {
      return NextResponse.json({ error: 'College ID required' }, { status: 400 });
    }
    
    await prisma.savedCollege.deleteMany({
      where: {
        userId: user.id,
        collegeId: collegeId,
      },
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to remove saved college' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        savedColleges: {
          include: {
            college: {
              include: {
                courses: true,
                placements: true,
              },
            },
          },
        },
      },
    });
    
    const savedColleges = user?.savedColleges.map(sc => sc.college) || [];
    
    return NextResponse.json(savedColleges);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch saved colleges' }, { status: 500 });
  }
}