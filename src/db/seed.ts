import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { candidates, tasks, users, teamMembers } from "./schema";

// Create database client
const client = createClient({
  url: "file:./data/local.db",
});

const db = drizzle(client);

async function seed() {
  console.log("🌱 Starting database seed...");

  // Clear existing data
  await db.delete(candidates);
  await db.delete(tasks);
  await db.delete(users);
  await db.delete(teamMembers);

  // Seed Candidates (Recruitment Pipeline)
  const candidateData = [
    {
      noHp: "081234567801",
      nama: "Ahmad Fauzi",
      noKtp: "3271234567890001",
      email: "ahmad.fauzi@email.com",
      pendidikanTerakhir: "S1",
      dept: "Operation",
      jabatanDilamar: "Mining Engineer",
      rec: "Site",
      sumberBerkas: "LinkedIn",
      site: "HSM",
      lokasiRekrutmen: "Online",
      status: "Screening",
      createdAt: "2024-12-01",
    },
    {
      noHp: "081234567802",
      nama: "Siti Nurhaliza",
      noKtp: "3271234567890002",
      email: "siti.nur@email.com",
      pendidikanTerakhir: "S1",
      dept: "HRD",
      jabatanDilamar: "HR Staff",
      rec: "HO",
      sumberBerkas: "Referral",
      site: "HO",
      lokasiRekrutmen: "Offline",
      status: "Interview",
      createdAt: "2024-12-02",
    },
    {
      noHp: "081234567803",
      nama: "Budi Santoso",
      noKtp: "3271234567890003",
      email: "budi.s@email.com",
      pendidikanTerakhir: "SMA",
      dept: "Logistik",
      jabatanDilamar: "Driver",
      rec: "Site",
      sumberBerkas: "Walk-in",
      site: "HSM",
      lokasiRekrutmen: "Offline",
      status: "User Review",
      createdAt: "2024-12-03",
    },
    {
      noHp: "081234567804",
      nama: "Dewi Lestari",
      noKtp: "3271234567890004",
      email: "dewi.l@email.com",
      pendidikanTerakhir: "S1",
      dept: "Geology",
      jabatanDilamar: "Geologist",
      rec: "HO",
      sumberBerkas: "JobStreet",
      site: "HSM",
      lokasiRekrutmen: "Online",
      status: "Offering",
      createdAt: "2024-12-04",
    },
    {
      noHp: "081234567805",
      nama: "Rudi Hermawan",
      noKtp: "3271234567890005",
      email: "rudi.h@email.com",
      pendidikanTerakhir: "D3",
      dept: "HSE",
      jabatanDilamar: "Safety Officer",
      rec: "Site",
      sumberBerkas: "LinkedIn",
      site: "HSM",
      lokasiRekrutmen: "Online",
      status: "Proses MCU",
      createdAt: "2024-12-05",
    },
    {
      noHp: "081234567806",
      nama: "Rina Marlina",
      noKtp: "3271234567890006",
      email: "rina.m@email.com",
      pendidikanTerakhir: "S1",
      dept: "Finance",
      jabatanDilamar: "Accounting Staff",
      rec: "HO",
      sumberBerkas: "Referral",
      site: "HO",
      lokasiRekrutmen: "Offline",
      status: "Proses SPK & SKG",
      createdAt: "2024-12-06",
    },
  ];

  for (const c of candidateData) {
    await db.insert(candidates).values(c);
  }
  console.log(`✅ Inserted ${candidateData.length} candidates`);

  // Seed MP Existing (Employees)
  const employeeData = [
    {
      noHp: "081234567901",
      nama: "Andi Wijaya",
      noKtp: "3271234567891001",
      email: "andi.w@company.com",
      dept: "Operation",
      jabatanDilamar: "Mining Engineer",
      site: "HSM",
      status: "Aktif",
      isExisting: true,
      joinDate: "2024-01-15",
    },
    {
      noHp: "081234567902",
      nama: "Rina Sari",
      noKtp: "3271234567891002",
      email: "rina.s@company.com",
      dept: "HRD",
      jabatanDilamar: "HR Staff",
      site: "HO",
      status: "Aktif",
      isExisting: true,
      joinDate: "2024-02-20",
    },
    {
      noHp: "081234567903",
      nama: "Doni Pratama",
      noKtp: "3271234567891003",
      email: "doni.p@company.com",
      dept: "Logistik",
      jabatanDilamar: "Driver",
      site: "HSM",
      status: "Resign",
      isExisting: true,
      joinDate: "2024-03-01",
      exitDate: "2024-11-30",
      exitReason: "Resign",
    },
    {
      noHp: "081234567904",
      nama: "Mega Putri",
      noKtp: "3271234567891004",
      email: "mega.p@company.com",
      dept: "Geology",
      jabatanDilamar: "Geologist",
      site: "HSM",
      status: "Aktif",
      isExisting: true,
      joinDate: "2024-04-10",
    },
  ];

  for (const e of employeeData) {
    await db.insert(candidates).values(e);
  }
  console.log(`✅ Inserted ${employeeData.length} employees`);

  // Seed Tasks (Jobdesk)
  const taskData = [
    { title: "Review dokumen kandidat baru", assignee: "Sari Wulandari", status: "done" },
    { title: "Jadwalkan interview HR", assignee: "Agus Pratama", status: "done" },
    { title: "Update database rekrutmen", assignee: "Dewi Lestari", status: "in-progress" },
    { title: "Kirim offering letter", assignee: "Sari Wulandari", status: "in-progress" },
    { title: "Persiapan onboarding karyawan baru", assignee: "Agus Pratama", status: "todo" },
    { title: "Follow up MCU kandidat", assignee: "Dewi Lestari", status: "todo" },
    { title: "Update SOP recruitment", assignee: "Sari Wulandari", status: "todo" },
    { title: "Koordinasi dengan user dept", assignee: "Agus Pratama", status: "in-progress" },
  ];

  for (const t of taskData) {
    await db.insert(tasks).values(t);
  }
  console.log(`✅ Inserted ${taskData.length} tasks`);

  // Seed Users
  const userData = [
    { noHp: "081234500001", nama: "Master Admin", role: "admin", isMasterAdmin: true, isRegistered: true },
    { noHp: "081234500002", nama: "Sari Wulandari", role: "manager", isMasterAdmin: false, isRegistered: true },
    { noHp: "081234500003", nama: "Agus Pratama", role: "staff", isMasterAdmin: false, isRegistered: true },
  ];

  for (const u of userData) {
    await db.insert(users).values(u);
  }
  console.log(`✅ Inserted ${userData.length} users`);

  // Seed Team Members
  const teamData = [
    { nama: "Sari Wulandari", role: "HR Manager", tasksAssigned: 8, tasksCompleted: 6 },
    { nama: "Agus Pratama", role: "HR Staff", tasksAssigned: 12, tasksCompleted: 10 },
    { nama: "Dewi Lestari", role: "Admin Staff", tasksAssigned: 5, tasksCompleted: 4 },
    { nama: "Rudi Hartono", role: "Recruitment Officer", tasksAssigned: 10, tasksCompleted: 8 },
  ];

  for (const t of teamData) {
    await db.insert(teamMembers).values(t);
  }
  console.log(`✅ Inserted ${teamData.length} team members`);

  console.log("\n🎉 Database seeded successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
