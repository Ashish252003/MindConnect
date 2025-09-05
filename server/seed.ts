import { PrismaClient } from "@prisma/client";
import { generateSlots } from "../client/data/doctors";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");
  // Clean
  await prisma.booking.deleteMany();
  await prisma.freeSlot.deleteMany();
  await prisma.blog.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.user.deleteMany();

  // Create admin
  const admin = await prisma.user.create({ data: { name: "Admin", email: "admin@mindconnect.test", password: "adminpass", role: "ADMIN" } });

  // Users
  await prisma.user.createMany({ data: [
    { name: "Ashish Rawat", email: "ashish@example.com", password: "password", role: "PATIENT", city: "Delhi" },
    { name: "Priya Sharma", email: "priya@example.com", password: "password", role: "DOCTOR", city: "Delhi" },
  ]});

  // Doctors
  const d1 = await prisma.doctor.create({ data: {
    name: "Dr. Aisha Mehra",
    city: "Delhi",
    specialty: "Psychiatrist",
    experienceYears: 12,
    background: "MD Psychiatry, AIIMS. Specializes in mood disorders and medication management.",
    feesINR: 1500,
    languages: "English,Hindi",
    rating: 4.8,
  }});

  const d2 = await prisma.doctor.create({ data: {
    name: "Priya Sharma",
    city: "Delhi",
    specialty: "Psychologist",
    experienceYears: 6,
    background: "M.A. Counselling Psychology, DU. Works with trauma and grief.",
    feesINR: 900,
    languages: "English,Hindi",
    rating: 4.7,
  }});

  // Free slots from client util
  const slots1 = generateSlots(7, [10, 13, 16]);
  const slots2 = generateSlots(7, [11, 14, 17]);

  await prisma.freeSlot.createMany({ data: slots1.map(s => ({ doctorId: d1.id, start: new Date(s.start), end: new Date(s.end) })) });
  await prisma.freeSlot.createMany({ data: slots2.map(s => ({ doctorId: d2.id, start: new Date(s.start), end: new Date(s.end) })) });

  // Blogs
  await prisma.blog.createMany({ data: [
    { title: "Understanding Burnout", excerpt: "Burnout can look like laziness...", content: "Full content...", author: "Rahul Verma", role: "Psychologist" },
    { title: "My Journey with Therapy", excerpt: "Therapy helped me...", content: "Full content...", author: "A Patient", role: "Patient" },
  ]});

  console.log("Seed complete.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
