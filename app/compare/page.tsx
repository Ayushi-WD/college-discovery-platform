'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Plus, Trophy, ArrowLeft, Check } from 'lucide-react';

interface College {
  id: string;
  name: string;
  location: string;
  city: string;
  fees: number;
  rating: number;
  placements: { averagePackage: number; placementRate: number } | null;
}

export default function ComparePage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedColleges, setSelectedColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedToAdd, setSelectedToAdd] = useState('');

  useEffect(() => {
    fetch('/api/colleges')
      .then(res => res.json())
      .then(data => {
        setColleges(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const filtered = colleges.filter(c => selectedIds.includes(c.id));
    setSelectedColleges(filtered);
  }, [selectedIds, colleges]);

  const availableColleges = colleges.filter(c => !selectedIds.includes(c.id));

  const addCollege = () => {
    if (selectedToAdd && selectedIds.length < 3) {
      setSelectedIds([...selectedIds, selectedToAdd]);
      setSelectedToAdd('');
      setShowDropdown(false);
    }
  };

  const removeCollege = (id: string) => {
    setSelectedIds(selectedIds.filter(i => i !== id));
  };

  const getWinner = (key: string) => {
    if (selectedColleges.length === 0) return null;
    
    if (key === 'fees') {
      return selectedColleges.reduce((min, c) => c.fees < min.fees ? c : min, selectedColleges[0]);
    }
    if (key === 'rating') {
      return selectedColleges.reduce((max, c) => c.rating > max.rating ? c : max, selectedColleges[0]);
    }
    if (key === 'package') {
      return selectedColleges.reduce((max, c) => 
        (c.placements?.averagePackage || 0) > (max.placements?.averagePackage || 0) ? c : max, selectedColleges[0]);
    }
    if (key === 'placementRate') {
      return selectedColleges.reduce((max, c) => 
        (c.placements?.placementRate || 0) > (max.placements?.placementRate || 0) ? c : max, selectedColleges[0]);
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex justify-center items-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/" className="text-gray-400 hover:text-purple-400">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold text-white">Compare Colleges</h1>
        </div>
        
        {/* Selected Colleges Display */}
        <div className="bg-gray-800 rounded-xl p-4 mb-8">
          <div className="flex flex-wrap gap-3 items-center">
            {selectedIds.map(id => {
              const college = colleges.find(c => c.id === id);
              return (
                <div key={id} className="bg-gray-700 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-white text-sm">{college?.name}</span>
                  <button onClick={() => removeCollege(id)} className="text-gray-400 hover:text-red-400">
                    <X size={14} />
                  </button>
                </div>
              );
            })}
            
            {/* Add College Button with Dropdown */}
            {selectedIds.length < 3 && availableColleges.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-purple-700 transition"
                >
                  <Plus size={14} />
                  Add College ({3 - selectedIds.length} left)
                </button>
                
                {showDropdown && (
                  <div className="absolute top-full left-0 mt-2 bg-gray-800 rounded-lg border border-gray-700 w-64 z-10">
                    {availableColleges.map(college => (
                      <div
                        key={college.id}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-700 flex items-center justify-between ${
                          selectedToAdd === college.id ? 'bg-purple-600/20' : ''
                        }`}
                        onClick={() => setSelectedToAdd(college.id)}
                      >
                        <div>
                          <div className="text-white text-sm">{college.name}</div>
                          <div className="text-gray-400 text-xs">⭐ {college.rating} | ₹{college.fees.toLocaleString()}</div>
                        </div>
                        {selectedToAdd === college.id && <Check size={16} className="text-purple-400" />}
                      </div>
                    ))}
                    <div className="border-t border-gray-700 p-2">
                      <button
                        onClick={addCollege}
                        disabled={!selectedToAdd}
                        className="w-full bg-purple-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Add Selected
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {selectedIds.length === 0 && (
            <p className="text-gray-500 text-sm mt-3">Click "Add College" to select colleges to compare</p>
          )}
          {selectedIds.length === 3 && (
            <p className="text-green-400 text-sm mt-3">✓ Maximum 3 colleges selected</p>
          )}
        </div>
        
        {/* Comparison Table */}
        {selectedColleges.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-700">
                  <th className="p-4 text-left text-gray-300 w-32">Parameter</th>
                  {selectedColleges.map(college => (
                    <th key={college.id} className="p-4 text-left text-white min-w-[200px]">
                      <div className="flex justify-between items-center">
                        <span>{college.name}</span>
                        <button onClick={() => removeCollege(college.id)} className="text-gray-400 hover:text-red-400">
                          <X size={14} />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Location Row */}
                <tr className="border-b border-gray-700">
                  <td className="p-4 text-gray-300 font-medium">Location</td>
                  {selectedColleges.map(college => (
                    <td key={college.id} className="p-4 text-gray-300">
                      {college.location}
                    </td>
                  ))}
                </tr>
                
                {/* Fees Row */}
                <tr className="border-b border-gray-700">
                  <td className="p-4 text-gray-300 font-medium">Annual Fees</td>
                  {selectedColleges.map(college => {
                    const isWinner = getWinner('fees')?.id === college.id;
                    return (
                      <td key={college.id} className={`p-4 ${isWinner ? 'bg-green-500/10' : ''}`}>
                        <div className="flex items-center gap-2">
                          ₹{college.fees.toLocaleString()}
                          {isWinner && <Trophy size={14} className="text-yellow-500" />}
                        </div>
                        {isWinner && <span className="text-xs text-green-400">Lowest Fees</span>}
                      </td>
                    );
                  })}
                </tr>
                
                {/* Rating Row */}
                <tr className="border-b border-gray-700">
                  <td className="p-4 text-gray-300 font-medium">Rating</td>
                  {selectedColleges.map(college => {
                    const isWinner = getWinner('rating')?.id === college.id;
                    return (
                      <td key={college.id} className={`p-4 ${isWinner ? 'bg-yellow-500/10' : ''}`}>
                        <div className="flex items-center gap-2">
                          ⭐ {college.rating}/5
                          {isWinner && <Trophy size={14} className="text-yellow-500" />}
                        </div>
                        {isWinner && <span className="text-xs text-yellow-400">Highest Rated</span>}
                      </td>
                    );
                  })}
                </tr>
                
                {/* Average Package Row */}
                <tr className="border-b border-gray-700">
                  <td className="p-4 text-gray-300 font-medium">Average Package</td>
                  {selectedColleges.map(college => {
                    const avgPackage = college.placements?.averagePackage || 0;
                    const isWinner = getWinner('package')?.id === college.id;
                    return (
                      <td key={college.id} className={`p-4 ${isWinner ? 'bg-blue-500/10' : ''}`}>
                        <div className="flex items-center gap-2">
                          {avgPackage > 0 ? `₹${(avgPackage / 100000).toFixed(1)} LPA` : 'N/A'}
                          {isWinner && <Trophy size={14} className="text-yellow-500" />}
                        </div>
                        {isWinner && <span className="text-xs text-blue-400">Highest Package</span>}
                      </td>
                    );
                  })}
                </tr>
                
                {/* Placement Rate Row */}
                <tr className="border-b border-gray-700">
                  <td className="p-4 text-gray-300 font-medium">Placement Rate</td>
                  {selectedColleges.map(college => {
                    const rate = college.placements?.placementRate || 0;
                    const isWinner = getWinner('placementRate')?.id === college.id;
                    return (
                      <td key={college.id} className={`p-4 ${isWinner ? 'bg-green-500/10' : ''}`}>
                        <div className="flex items-center gap-2">
                          {rate > 0 ? `${rate}%` : 'N/A'}
                          {isWinner && <Trophy size={14} className="text-yellow-500" />}
                        </div>
                        {isWinner && <span className="text-xs text-green-400">Best Placement</span>}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
        
        {/* No Colleges Selected */}
        {selectedColleges.length === 0 && (
          <div className="text-center py-16 bg-gray-800 rounded-xl">
            <p className="text-gray-400 text-lg">Click "Add College" to select colleges to compare</p>
            <p className="text-gray-500 text-sm mt-2">You can compare up to 3 colleges side by side</p>
          </div>
        )}
      </div>
    </div>
  );
}