'use client';
import { useState } from 'react';
import { Sparkles, Loader2, Star, MapPin, DollarSign, Briefcase } from 'lucide-react';

interface Recommendation {
  collegeName: string;
  matchScore: number;
  reason: string;
  estimatedFees: number;
  placementAvg: number;
}

export default function AIRecommender() {
  const [stream, setStream] = useState('');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [major, setMajor] = useState('');
  const [rank, setRank] = useState('');
  const [percentage, setPercentage] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [showForm, setShowForm] = useState(true);

  const getRecommendations = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stream, budget, location, major, rank, percentage }),
      });
      const data = await res.json();
      setRecommendations(data);
      setShowForm(false);
    } catch (error) {
      alert('Failed to get recommendations. Make sure OpenAI API key is set.');
    } finally {
      setLoading(false);
    }
  };

  if (showForm) {
    return (
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-2xl p-8 mx-4 mb-8">
        <div className="text-center mb-6">
          <Sparkles className="w-12 h-12 text-purple-300 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-white">AI College Recommender</h2>
          <p className="text-gray-300">Get personalized college recommendations based on your profile</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <input
            type="text"
            placeholder="Preferred Stream (e.g., Engineering, Medical)"
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="number"
            placeholder="Annual Budget (₹)"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
          />
          <input
            type="text"
            placeholder="Preferred Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
          />
          <input
            type="text"
            placeholder="Desired Major"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
          />
          <input
            type="number"
            placeholder="JEE Rank"
            value={rank}
            onChange={(e) => setRank(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
          />
          <input
            type="number"
            placeholder="12th Percentage"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
          />
        </div>
        
        <div className="text-center mt-6">
          <button
            onClick={getRecommendations}
            disabled={loading}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin inline mr-2" /> : <Sparkles className="inline mr-2" />}
            {loading ? 'Analyzing...' : 'Get AI Recommendations'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-4 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Your AI Recommendations</h2>
        <button
          onClick={() => setShowForm(true)}
          className="text-purple-400 hover:text-purple-300"
        >
          Start Over
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec, idx) => (
          <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-bold text-white">{rec.collegeName}</h3>
              <div className="bg-purple-500/20 px-2 py-1 rounded-lg">
                <span className="text-purple-400 font-bold">{rec.matchScore}%</span>
                <span className="text-gray-400 text-xs"> match</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-3">{rec.reason}</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-green-400">
                <DollarSign size={14} />
                ₹{rec.estimatedFees.toLocaleString()}/year
              </div>
              <div className="flex items-center gap-2 text-blue-400">
                <Briefcase size={14} />
                Avg Package: ₹{(rec.placementAvg / 100000).toFixed(1)} LPA
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}