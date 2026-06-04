'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
}

export default function SavedPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch('/api/saved')
        .then(res => res.json())
        .then(data => {
          setColleges(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [session]);

  if (status === 'loading' || loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Saved Colleges</h1>
      
      {colleges.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">You haven't saved any colleges yet.</p>
          <Link href="/" className="text-blue-600 hover:underline">
            Browse Colleges →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colleges.map((college) => (
            <div key={college.id} className="border rounded-lg p-6 shadow hover:shadow-lg">
              <h2 className="text-xl font-semibold mb-2">{college.name}</h2>
              <p className="text-gray-600 mb-2">📍 {college.location}</p>
              <p className="text-gray-600 mb-2">💰 ₹{college.fees.toLocaleString()}/year</p>
              <p className="text-yellow-500 mb-4">⭐ {college.rating} / 5</p>
              <Link
                href={`/college/${college.id}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-center w-full"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}