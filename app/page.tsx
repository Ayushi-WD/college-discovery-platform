'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Search, Heart, Star, MapPin, DollarSign, Sparkles, GraduationCap, Download } from 'lucide-react';
import AIRecommender from './components/AIRecommender';

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  city: string;
  state: string;
}

export default function Home() {
  const { data: session } = useSession();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/colleges')
      .then(res => res.json())
      .then(data => {
        setColleges(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const cities = [...new Set(colleges.map(c => c.city))];

  const saveCollege = async (collegeId: string) => {
    if (!session) {
      alert('Please login to save colleges');
      return;
    }
    setSaving(collegeId);
    try {
      await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId }),
      });
      alert('College saved!');
    } catch (error) {
      alert('Failed to save');
    } finally {
      setSaving(null);
    }
  };

  const filteredColleges = colleges.filter(college => {
    const matchesSearch = college.name.toLowerCase().includes(search.toLowerCase()) ||
                          college.location.toLowerCase().includes(search.toLowerCase());
    const matchesCity = !selectedCity || college.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <GraduationCap className="w-20 h-20 text-purple-300 mx-auto mb-4" />
          <h1 className="text-5xl font-bold text-white mb-4">
            Find Your Perfect College
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Compare colleges, courses, placements, and make informed decisions for your future
          </p>
        </div>
      </div>

      {/* AI Recommender Section */}
      <AIRecommender />

      {/* Search Bar */}
      <div className="container mx-auto px-4 -mt-6">
        <div className="bg-gray-800 rounded-xl shadow-xl p-4 max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search colleges..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            {/* CSV Export Button */}
            <Link
              href="/api/export"
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition flex items-center gap-2 whitespace-nowrap"
            >
              <Download size={16} />
              Export CSV
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">{colleges.length}</div>
            <div className="text-gray-400 text-sm">Colleges</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">
              {colleges.length > 0 ? (colleges.reduce((a, c) => a + c.rating, 0) / colleges.length).toFixed(1) : '0'}
            </div>
            <div className="text-gray-400 text-sm">Avg Rating</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">{cities.length}</div>
            <div className="text-gray-400 text-sm">Cities</div>
          </div>
        </div>
      </div>

      {/* Colleges Grid */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Top Colleges</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColleges.map((college) => (
            <div key={college.id} className="bg-gray-800 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-purple-500/10 transition">
              <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-white">{college.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-yellow-500 text-sm">{college.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <MapPin size={14} />
                  <span>{college.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-green-400 text-sm mb-4">
                  <DollarSign size={14} />
                  <span>₹{college.fees.toLocaleString()}/year</span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    href={`/college/${college.id}`}
                    className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-center text-sm hover:bg-purple-700 transition"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => saveCollege(college.id)}
                    disabled={saving === college.id}
                    className="bg-gray-700 text-gray-400 px-3 py-2 rounded-lg hover:bg-gray-600 transition"
                  >
                    <Heart size={18} className={saving === college.id ? 'text-red-500 fill-red-500' : ''} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredColleges.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No colleges found. Try a different search.</p>
          </div>
        )}
      </div>
    </div>
  );
}