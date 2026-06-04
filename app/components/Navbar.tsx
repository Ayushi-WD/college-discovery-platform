'use client';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import { Menu, X, GraduationCap, Heart, Home, LogIn, LogOut, User, GitCompare } from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900/95 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl group-hover:scale-110 transition">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              CollegeDiscovery
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition">
              <Home size={18} />
              Home
            </Link>
            <Link href="/compare" className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition">
              <GitCompare size={18} />
              Compare
            </Link>
            <Link href="/saved" className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition">
              <Heart size={18} />
              Saved
            </Link>
            
            {session ? (
              <div className="flex gap-3 items-center ml-4">
                <div className="flex items-center gap-2 bg-purple-500/20 px-3 py-1 rounded-full">
                  <User size={14} className="text-purple-400" />
                  <span className="text-sm text-gray-300">
                    {session.user?.email?.split('@')[0]}
                  </span>
                </div>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-full hover:bg-red-500 hover:text-white transition"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition"
              >
                <LogIn size={16} />
                Login
              </Link>
            )}
          </div>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition"
          >
            {isMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-300 hover:text-purple-400 px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home size={18} />
                Home
              </Link>
              <Link
                href="/compare"
                className="flex items-center gap-2 text-gray-300 hover:text-purple-400 px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <GitCompare size={18} />
                Compare
              </Link>
              <Link
                href="/saved"
                className="flex items-center gap-2 text-gray-300 hover:text-purple-400 px-2 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart size={18} />
                Saved
              </Link>
              {session ? (
                <>
                  <div className="flex items-center gap-2 text-gray-400 px-2 py-1">
                    <User size={14} />
                    <span className="text-sm">{session.user?.email}</span>
                  </div>
                  <button
                    onClick={() => {
                      signOut();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-red-400 px-2 py-2"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-purple-400 px-2 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LogIn size={18} />
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}