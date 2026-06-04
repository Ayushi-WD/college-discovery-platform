# 🎓 College Discovery Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-purple?style=for-the-badge&logo=vercel)](https://college-discovery-platform-3zyl.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/Ayushi-WD/college-discovery-platform)

A production-grade college discovery and decision-making platform built with Next.js, TypeScript, and Prisma. Students can search, compare, save colleges, and get AI-powered personalized recommendations.

**Live Website:** [https://college-discovery-platform-3zyl.vercel.app/](https://college-discovery-platform-3zyl.vercel.app/)

## ✨ Features

### Core Features
- **College Listing & Search** - Browse colleges with search and city filters
- **College Detail Pages** - View courses, placements, fees, and top recruiters
- **Compare Colleges** - Side-by-side comparison of up to 3 colleges with winner highlights
- **AI College Recommender** - Get personalized college matches based on profile (budget, location, stream, JEE rank)
- **Authentication** - Login with email/password or Google OAuth
- **Saved Colleges** - Save favorite colleges to your personal dashboard
- **CSV Export** - Download college data as CSV file
- **PWA Support** - Install as native app on mobile devices

### Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS |
| Database | PostgreSQL (Neon) |
| ORM | Prisma |
| Authentication | NextAuth.js (Email + Google) |
| Icons | Lucide React |
| Deployment | Vercel |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Ayushi-WD/college-discovery-platform.git
cd college-discovery-platform

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# Initialize database
npx prisma db push

# Seed sample data
npx prisma db seed

# Run development server
npm run dev
Open http://localhost:3000 to see the application.

🔐 Environment Variables
Create a .env file with the following:

env
# Database
DATABASE_URL="postgresql://..."

# Authentication
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
📁 Project Structure
text
college-app/
├── app/
│   ├── api/              # API routes
│   ├── college/[id]/     # College detail page
│   ├── compare/          # Compare colleges page
│   ├── components/       # Reusable components
│   ├── login/            # Login page
│   ├── register/         # Register page
│   ├── saved/            # Saved colleges page
│   └── page.tsx          # Homepage
├── lib/                  # Utilities (Prisma client)
├── prisma/               # Database schema and seed
├── public/               # Static assets
└── package.json
🎯 API Endpoints
Endpoint	Method	Description
/api/colleges	GET	Get all colleges (with search/filter)
/api/college?id=...	GET	Get single college details
/api/saved	GET/POST/DELETE	Manage saved colleges
/api/recommend	POST	AI college recommendations
/api/export	GET	Download CSV of colleges
/api/auth/[...nextauth]	POST	Authentication
🧪 Demo Account
Email: demo@example.com

Password: password123

📦 Build for Production
bash
npm run build
npm start
🌐 Deployment
This project is deployed on Vercel.

https://img.shields.io/badge/Deployed%2520on-Vercel-black?style=for-the-badge&logo=vercel

📸 Screenshots
Homepage	College Details	Compare Colleges
AI Recommender	Saved Colleges	Login Page
📝 License
MIT

👩‍💻 Author
Ayushi Aswal

GitHub: @Ayushi-WD
