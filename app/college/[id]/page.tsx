'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MapPin, Star, DollarSign, GraduationCap, Briefcase } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  duration: string;
  fees: number | null;
}

interface Placement {
  averagePackage: number;
  highestPackage: number;
  placementRate: number;
  topRecruiters: string;
}

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  established: number | null;
  type: string | null;
  courses: Course[];
  placements: Placement | null;
}

export default function CollegeDetailPage() {
  const params = useParams();
  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/college?id=${params.id}`)
      .then(res => res.json())
      .then(data => {
        setCollege(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="bg-gray-900 min-h-screen flex justify-center items-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="bg-gray-900 min-h-screen flex flex-col items-center justify-center">
        <p className="text-gray-400 mb-4">College not found</p>
        <Link href="/" className="text-purple-400 hover:underline">Go Back</Link>
      </div>
    );
  }

  const topRecruiters = college.placements ? JSON.parse(college.placements.topRecruiters) : [];

  return (
    <div className="bg-gray-900 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 mb-6">
          <ArrowLeft size={20} />
          Back to Colleges
        </Link>

        {/* College Info */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-white mb-3">{college.name}</h1>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <MapPin size={18} />
            <span>{college.location}</span>
          </div>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1 bg-yellow-500/10 px-3 py-1 rounded">
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <span className="text-yellow-500">{college.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-green-400">
              <DollarSign size={16} />
              <span>₹{college.fees.toLocaleString()}/year</span>
            </div>
          </div>
        </div>

        {/* Courses */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <GraduationCap size={20} />
            Courses Offered
          </h2>
          <div className="space-y-3">
            {college.courses.map((course) => (
              <div key={course.id} className="border-b border-gray-700 pb-3 last:border-0">
                <div className="font-semibold text-white">{course.name}</div>
                <div className="text-sm text-gray-400">{course.duration}</div>
                <div className="text-sm text-green-400">₹{course.fees?.toLocaleString()}/year</div>
              </div>
            ))}
          </div>
        </div>

        {/* Placements */}
        {college.placements && (
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Briefcase size={20} />
              Placement Highlights
            </h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-700 rounded-lg p-3 text-center">
                <div className="text-sm text-gray-400">Avg Package</div>
                <div className="text-lg font-bold text-purple-400">
                  ₹{(college.placements.averagePackage / 100000).toFixed(1)} LPA
                </div>
              </div>
              <div className="bg-gray-700 rounded-lg p-3 text-center">
                <div className="text-sm text-gray-400">Placement Rate</div>
                <div className="text-lg font-bold text-purple-400">{college.placements.placementRate}%</div>
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-2">Top Recruiters</div>
              <div className="flex flex-wrap gap-2">
                {topRecruiters.map((rec: string, idx: number) => (
                  <span key={idx} className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}