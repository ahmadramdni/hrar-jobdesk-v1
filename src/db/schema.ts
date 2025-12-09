import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Kandidat/Recruitment Schema
 * Biodata lengkap untuk proses rekrutmen
 */
export const candidates = sqliteTable("candidates", {
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Biodata Dasar
  noHp: text("no_hp").notNull(),
  nama: text("nama").notNull(),
  noKtp: text("no_ktp").unique(), // harus unik, tolak jika duplikat
  email: text("email"),
  pendidikanTerakhir: text("pendidikan_terakhir"),
  suku: text("suku"),

  // Info Jabatan
  dept: text("dept"), // validation sesuai jabatan
  jabatanDilamar: text("jabatan_dilamar").notNull(),
  jabatanAsli: text("jabatan_asli"),
  gol: text("gol"), // validation sesuai jabatan

  // Info Rekrutmen
  rec: text("rec"), // HO/Site
  sumberBerkas: text("sumber_berkas"),
  site: text("site"), // HO/HSM
  lokasiRekrutmen: text("lokasi_rekrutmen"), // Online/Offline/Lokasi
  versatilitySpesialis: text("versatility_spesialis"),

  // Proses Berkas
  penerimaBerkas: text("penerima_berkas"),
  tglFlkDiterima: text("tgl_flk_diterima"),

  // User Interview
  tglUserInterview: text("tgl_user_interview"),
  picUserInterview: text("pic_user_interview"),
  hasilUserInterview: text("hasil_user_interview"),

  // HR Interview
  tglHrInterview: text("tgl_hr_interview"),
  picHrInterview: text("pic_hr_interview"), // ada validation management
  hasilHrInterview: text("hasil_hr_interview"),
  hasilAkhirInterview: text("hasil_akhir_interview"),

  // Offering
  picOffering: text("pic_offering"),
  tglOffering: text("tgl_offering"),
  hasilOffering: text("hasil_offering"),
  pohc: text("pohc"),

  // Status & Notes
  status: text("status").default("screening"), // screening/interview/user/offering/onboarding
  catatanKandidat: text("catatan_kandidat"),

  // MP Existing Fields
  isExisting: integer("is_existing", { mode: "boolean" }).default(false),
  joinDate: text("join_date"), // tanggal bergabung sebagai karyawan
  exitDate: text("exit_date"), // tanggal keluar (nullable = masih aktif)
  exitReason: text("exit_reason"), // alasan keluar: resign/phk/kontrak habis/dll

  // Timestamps
  createdAt: text("created_at").default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at"),
});

/**
 * Tasks/Jobdesk Schema
 */
export const tasks = sqliteTable("tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  assignee: text("assignee"),
  status: text("status").default("todo"), // todo/in-progress/done
  dueDate: text("due_date"),
  createdAt: text("created_at").default("CURRENT_TIMESTAMP"),
});

/**
 * Users Schema untuk Login
 */
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  noHp: text("no_hp").unique().notNull(),
  nama: text("nama"),
  role: text("role").default("staff"), // admin/manager/staff
  isMasterAdmin: integer("is_master_admin", { mode: "boolean" }).default(false),
  isRegistered: integer("is_registered", { mode: "boolean" }).default(false), // hanya yg registered bisa request OTP
  otpCode: text("otp_code"),
  otpExpiry: text("otp_expiry"),
  lastLogin: text("last_login"),
  createdAt: text("created_at").default("CURRENT_TIMESTAMP"),
});

/**
 * Team Members Schema
 */
export const teamMembers = sqliteTable("team_members", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nama: text("nama").notNull(),
  role: text("role").notNull(),
  tasksAssigned: integer("tasks_assigned").default(0),
  tasksCompleted: integer("tasks_completed").default(0),
});

// Type exports
export type Candidate = typeof candidates.$inferSelect;
export type NewCandidate = typeof candidates.$inferInsert;
export type Task = typeof tasks.$inferSelect;
export type NewTask = typeof tasks.$inferInsert;
export type User = typeof users.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;

