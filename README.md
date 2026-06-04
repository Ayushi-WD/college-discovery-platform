# 🎓 College Discovery Platform

A production-grade college discovery and decision-making platform built with Next.js, TypeScript, and Prisma. Students can search, compare, save colleges, and get AI-powered personalized recommendations.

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
| Database | SQLite / PostgreSQL |
| ORM | Prisma |
| Authentication | NextAuth.js (Email + Google) |
| Icons | Lucide React |
| Deployment | Vercel Ready |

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
DATABASE_URL="file:./dev.db"  # SQLite for development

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
Deploy on Vercel:

bash
npm i -g vercel
vercel
Or connect your GitHub repository to Vercel for automatic deployments.

📝 License
MIT

👩‍💻 Author
Ayushi Aswal
