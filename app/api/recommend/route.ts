import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { stream, budget, location, major, rank, percentage } = await request.json();
    
    console.log('Received request:', { stream, budget, location, major, rank, percentage });
    
    // Get all colleges from database
    const colleges = await prisma.college.findMany({
      include: {
        courses: true,
        placements: true,
      },
    });
    
    console.log(`Found ${colleges.length} colleges`);
    
    // Simple rule-based recommendations (no OpenAI API needed)
    const recommendations = [];
    const rankNum = parseInt(rank) || 999999;
    const percentNum = parseInt(percentage) || 0;
    const budgetNum = parseInt(budget) || 0;
    
    for (const college of colleges) {
      let matchScore = 0;
      let reasons = [];
      
      // Budget matching
      if (budgetNum >= college.fees) {
        matchScore += 30;
        reasons.push(`Within your budget of ₹${budgetNum.toLocaleString()}`);
      } else {
        reasons.push(`Fees ₹${college.fees.toLocaleString()} exceeds budget`);
      }
      
      // Location matching
      if (location && college.city.toLowerCase().includes(location.toLowerCase())) {
        matchScore += 20;
        reasons.push(`Located in ${college.city}`);
      }
      
      // Stream matching (check courses)
      const hasStream = college.courses.some(c => 
        c.name.toLowerCase().includes(stream?.toLowerCase() || '')
      );
      if (hasStream) {
        matchScore += 20;
        reasons.push(`Offers ${stream} courses`);
      }
      
      // Rank based eligibility
      if (college.name.includes('IIT') && rankNum < 10000 && percentNum > 85) {
        matchScore += 15;
        reasons.push('Good JEE rank for IIT');
      } else if (college.name.includes('NIT') && rankNum < 50000 && percentNum > 75) {
        matchScore += 15;
        reasons.push('Eligible for NIT');
      } else if (!college.name.includes('IIT') && !college.name.includes('NIT')) {
        matchScore += 10;
        reasons.push('Private college - easier admission');
      }
      
      // Rating bonus
      if (college.rating >= 4.5) {
        matchScore += 10;
        reasons.push('Top rated college');
      }
      
      if (matchScore > 0) {
        recommendations.push({
          collegeName: college.name,
          matchScore: Math.min(matchScore, 100),
          reason: reasons.slice(0, 2).join(', '),
          estimatedFees: college.fees,
          placementAvg: college.placements?.averagePackage || 0,
          rating: college.rating,
        });
      }
    }
    
    // Sort by match score and take top 5
    recommendations.sort((a, b) => b.matchScore - a.matchScore);
    const topRecommendations = recommendations.slice(0, 5);
    
    console.log(`Returning ${topRecommendations.length} recommendations`);
    
    return NextResponse.json(topRecommendations);
    
  } catch (error) {
    console.error('Recommendation Error:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations', details: String(error) },
      { status: 500 }
    );
  }
}
