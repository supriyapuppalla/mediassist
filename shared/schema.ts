import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  phone: text("phone"),
  userType: text("user_type").notNull(), // 'patient' or 'caretaker'
  createdAt: timestamp("created_at").defaultNow(),
});

export const medicines = pgTable("medicines", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  patientId: text("patient_id").notNull(),
  caretakerId: text("caretaker_id").notNull(),
  name: text("name").notNull(),
  color: text("color").notNull(),
  colorName: text("color_name").notNull(),
  dosage: text("dosage").notNull(),
  time: text("time").notNull(),
  expiryDate: text("expiry_date"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const medicineLog = pgTable("medicine_log", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  medicineId: text("medicine_id").notNull(),
  patientId: text("patient_id").notNull(),
  scheduledTime: text("scheduled_time").notNull(),
  actualTime: text("actual_time"),
  status: text("status").notNull(), // 'taken', 'skipped', 'pending'
  date: text("date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  patientId: text("patient_id").notNull(),
  caretakerId: text("caretaker_id").notNull(),
  doctorName: text("doctor_name").notNull(),
  specialty: text("specialty").notNull(),
  hospital: text("hospital").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  status: text("status").default("upcoming"), // 'upcoming', 'completed', 'missed'
  createdAt: timestamp("created_at").defaultNow(),
});

export const emergencyCalls = pgTable("emergency_calls", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  patientId: text("patient_id").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
  resolved: boolean("resolved").default(false),
});

export const healthTips = pgTable("health_tips", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(), // 'exercise', 'nutrition', 'hydration', 'activity'
  title: text("title").notNull(),
  content: text("content").notNull(),
  icon: text("icon").notNull(),
  isActive: boolean("is_active").default(true),
});

export const patientCaretaker = pgTable("patient_caretaker", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  patientId: text("patient_id").notNull(),
  caretakerId: text("caretaker_id").notNull(),
  relationshipType: text("relationship_type"), // 'family', 'professional', etc.
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertMedicineSchema = createInsertSchema(medicines).omit({
  id: true,
  createdAt: true,
});

export const insertMedicineLogSchema = createInsertSchema(medicineLog).omit({
  id: true,
  createdAt: true,
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
});

export const insertEmergencyCallSchema = createInsertSchema(emergencyCalls).omit({
  id: true,
});

export const insertPatientCaretakerSchema = createInsertSchema(patientCaretaker).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Medicine = typeof medicines.$inferSelect;
export type InsertMedicine = z.infer<typeof insertMedicineSchema>;
export type MedicineLog = typeof medicineLog.$inferSelect;
export type InsertMedicineLog = z.infer<typeof insertMedicineLogSchema>;
export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type EmergencyCall = typeof emergencyCalls.$inferSelect;
export type InsertEmergencyCall = z.infer<typeof insertEmergencyCallSchema>;
export type HealthTip = typeof healthTips.$inferSelect;
export type PatientCaretaker = typeof patientCaretaker.$inferSelect;
export type InsertPatientCaretaker = z.infer<typeof insertPatientCaretakerSchema>;
