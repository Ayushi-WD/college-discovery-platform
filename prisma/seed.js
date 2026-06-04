const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing existing data...');
  
  await prisma.savedCollege.deleteMany();
  await prisma.placement.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();
  
  console.log('Creating demo user...');
  
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@example.com',
      password: hashedPassword,
      name: 'Demo User',
    }
  });
  console.log(`Created user: ${demoUser.email} (password: password123)`);
  
  console.log('Adding colleges...');
  
  // IIT Bombay
  const iitBombay = await prisma.college.create({
    data: {
      name: "IIT Bombay",
      location: "Powai, Mumbai",
      city: "Mumbai",
      state: "Maharashtra",
      fees: 230000,
      rating: 4.8,
      established: 1958,
      type: "Government",
      courses: {
        create: [
          { name: "B.Tech Computer Science", duration: "4 Years", fees: 230000, seats: 120 },
          { name: "B.Tech Mechanical", duration: "4 Years", fees: 230000, seats: 120 },
          { name: "B.Tech Electrical", duration: "4 Years", fees: 230000, seats: 120 },
        ]
      },
      placements: {
        create: {
          averagePackage: 2500000,
          highestPackage: 8000000,
          placementRate: 95,
          topRecruiters: JSON.stringify(["Google", "Microsoft", "Amazon", "Goldman Sachs"])
        }
      }
    }
  });
  console.log(`Added: ${iitBombay.name}`);
  
  // IIT Delhi
  const iitDelhi = await prisma.college.create({
    data: {
      name: "IIT Delhi",
      location: "Hauz Khas, Delhi",
      city: "Delhi",
      state: "Delhi",
      fees: 228000,
      rating: 4.7,
      established: 1961,
      type: "Government",
      courses: {
        create: [
          { name: "B.Tech Computer Science", duration: "4 Years", fees: 228000, seats: 110 },
          { name: "B.Tech Electronics", duration: "4 Years", fees: 228000, seats: 110 },
        ]
      },
      placements: {
        create: {
          averagePackage: 2400000,
          highestPackage: 7500000,
          placementRate: 94,
          topRecruiters: JSON.stringify(["Google", "Microsoft", "Apple", "Adobe"])
        }
      }
    }
  });
  console.log(`Added: ${iitDelhi.name}`);
  
  // BITS Pilani
  const bitsPilani = await prisma.college.create({
    data: {
      name: "BITS Pilani",
      location: "Pilani, Rajasthan",
      city: "Pilani",
      state: "Rajasthan",
      fees: 420000,
      rating: 4.6,
      established: 1964,
      type: "Private",
      courses: {
        create: [
          { name: "B.E. Computer Science", duration: "4 Years", fees: 420000, seats: 150 },
          { name: "B.E. Electronics", duration: "4 Years", fees: 420000, seats: 150 },
        ]
      },
      placements: {
        create: {
          averagePackage: 2800000,
          highestPackage: 7500000,
          placementRate: 92,
          topRecruiters: JSON.stringify(["Google", "Microsoft", "Amazon", "Qualcomm"])
        }
      }
    }
  });
  console.log(`Added: ${bitsPilani.name}`);
  
  // NIT Trichy
  const nitTrichy = await prisma.college.create({
    data: {
      name: "NIT Trichy",
      location: "Tiruchirappalli, Tamil Nadu",
      city: "Tiruchirappalli",
      state: "Tamil Nadu",
      fees: 180000,
      rating: 4.5,
      established: 1964,
      type: "Government",
      courses: {
        create: [
          { name: "B.Tech Computer Science", duration: "4 Years", fees: 180000, seats: 120 },
          { name: "B.Tech Mechanical", duration: "4 Years", fees: 180000, seats: 120 },
        ]
      },
      placements: {
        create: {
          averagePackage: 2000000,
          highestPackage: 6200000,
          placementRate: 93,
          topRecruiters: JSON.stringify(["Amazon", "Microsoft", "Qualcomm"])
        }
      }
    }
  });
  console.log(`Added: ${nitTrichy.name}`);
  
  // DTU Delhi
  const dtu = await prisma.college.create({
    data: {
      name: "DTU Delhi",
      location: "Bawana Road, Delhi",
      city: "Delhi",
      state: "Delhi",
      fees: 190000,
      rating: 4.4,
      established: 1941,
      type: "Government",
      courses: {
        create: [
          { name: "B.Tech Computer Engineering", duration: "4 Years", fees: 190000, seats: 180 },
          { name: "B.Tech Information Technology", duration: "4 Years", fees: 190000, seats: 120 },
        ]
      },
      placements: {
        create: {
          averagePackage: 1800000,
          highestPackage: 5500000,
          placementRate: 90,
          topRecruiters: JSON.stringify(["Amazon", "Microsoft", "Adobe"])
        }
      }
    }
  });
  console.log(`Added: ${dtu.name}`);
  
  // VIT Vellore
  const vit = await prisma.college.create({
    data: {
      name: "VIT Vellore",
      location: "Vellore, Tamil Nadu",
      city: "Vellore",
      state: "Tamil Nadu",
      fees: 350000,
      rating: 4.3,
      established: 1984,
      type: "Private",
      courses: {
        create: [
          { name: "B.Tech Computer Science", duration: "4 Years", fees: 350000, seats: 500 },
          { name: "B.Tech Information Technology", duration: "4 Years", fees: 350000, seats: 300 },
        ]
      },
      placements: {
        create: {
          averagePackage: 1500000,
          highestPackage: 4500000,
          placementRate: 85,
          topRecruiters: JSON.stringify(["Amazon", "Infosys", "TCS", "Cognizant"])
        }
      }
    }
  });
  console.log(`Added: ${vit.name}`);
  
  // Manipal University
  const manipal = await prisma.college.create({
    data: {
      name: "Manipal University",
      location: "Manipal, Karnataka",
      city: "Manipal",
      state: "Karnataka",
      fees: 400000,
      rating: 4.2,
      established: 1957,
      type: "Private",
      courses: {
        create: [
          { name: "B.Tech Computer Science", duration: "4 Years", fees: 400000, seats: 200 },
          { name: "B.Tech Electronics", duration: "4 Years", fees: 400000, seats: 150 },
        ]
      },
      placements: {
        create: {
          averagePackage: 1600000,
          highestPackage: 4800000,
          placementRate: 88,
          topRecruiters: JSON.stringify(["Microsoft", "Dell", "Cisco", "IBM"])
        }
      }
    }
  });
  console.log(`Added: ${manipal.name}`);
  
  // IIT Madras
  const iitMadras = await prisma.college.create({
    data: {
      name: "IIT Madras",
      location: "Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      fees: 225000,
      rating: 4.8,
      established: 1959,
      type: "Government",
      courses: {
        create: [
          { name: "B.Tech Computer Science", duration: "4 Years", fees: 225000, seats: 120 },
          { name: "B.Tech Mechanical", duration: "4 Years", fees: 225000, seats: 120 },
        ]
      },
      placements: {
        create: {
          averagePackage: 2600000,
          highestPackage: 8200000,
          placementRate: 96,
          topRecruiters: JSON.stringify(["Google", "Microsoft", "Amazon", "Apple"])
        }
      }
    }
  });
  console.log(`Added: ${iitMadras.name}`);
  
  console.log(`\n✅ Seeding complete!`);
  console.log(`   Colleges: ${await prisma.college.count()}`);
  console.log(`   Courses: ${await prisma.course.count()}`);
  console.log(`   Placements: ${await prisma.placement.count()}`);
  console.log(`   Users: ${await prisma.user.count()}`);
  console.log(`\n📝 Demo login: demo@example.com / password123`);
}

main()
  .catch((e) => {
    console.error('Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });