import { 
  type User, 
  type InsertUser, 
  type Medicine, 
  type InsertMedicine,
  type MedicineLog,
  type InsertMedicineLog,
  type Appointment,
  type InsertAppointment,
  type EmergencyCall,
  type InsertEmergencyCall,
  type HealthTip,
  type PatientCaretaker,
  type InsertPatientCaretaker
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Medicines
  getMedicinesByPatient(patientId: string): Promise<Medicine[]>;
  getMedicinesByCaretaker(caretakerId: string): Promise<Medicine[]>;
  createMedicine(medicine: InsertMedicine): Promise<Medicine>;
  updateMedicine(id: string, medicine: Partial<Medicine>): Promise<Medicine | undefined>;
  
  // Medicine Logs
  getMedicineLogsByPatient(patientId: string, date?: string): Promise<MedicineLog[]>;
  createMedicineLog(log: InsertMedicineLog): Promise<MedicineLog>;
  updateMedicineLog(id: string, log: Partial<MedicineLog>): Promise<MedicineLog | undefined>;
  
  // Appointments
  getAppointmentsByPatient(patientId: string): Promise<Appointment[]>;
  getAppointmentsByCaretaker(caretakerId: string): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, appointment: Partial<Appointment>): Promise<Appointment | undefined>;
  
  // Emergency Calls
  getEmergencyCallsByPatient(patientId: string): Promise<EmergencyCall[]>;
  createEmergencyCall(call: InsertEmergencyCall): Promise<EmergencyCall>;
  
  // Health Tips
  getHealthTips(): Promise<HealthTip[]>;
  
  // Patient-Caretaker relationships
  getPatientsByCaretaker(caretakerId: string): Promise<PatientCaretaker[]>;
  getCaretakersByPatient(patientId: string): Promise<PatientCaretaker[]>;
  createPatientCaretaker(relationship: InsertPatientCaretaker): Promise<PatientCaretaker>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private medicines: Map<string, Medicine>;
  private medicineLogs: Map<string, MedicineLog>;
  private appointments: Map<string, Appointment>;
  private emergencyCalls: Map<string, EmergencyCall>;
  private healthTips: Map<string, HealthTip>;
  private patientCaretakers: Map<string, PatientCaretaker>;

  constructor() {
    this.users = new Map();
    this.medicines = new Map();
    this.medicineLogs = new Map();
    this.appointments = new Map();
    this.emergencyCalls = new Map();
    this.healthTips = new Map();
    this.patientCaretakers = new Map();
    
    // Initialize with some health tips
    this.initializeHealthTips();
  }

  private initializeHealthTips() {
    const tips: HealthTip[] = [
      {
        id: "1",
        category: "exercise",
        title: "Morning Stretch",
        content: "Stretch for 5 minutes after waking up to improve flexibility and reduce stiffness.",
        icon: "dumbbell",
        isActive: true
      },
      {
        id: "2",
        category: "nutrition",
        title: "Morning Fruit",
        content: "Eat a fruit before 10 AM for better energy throughout the day and improved digestion.",
        icon: "apple-alt",
        isActive: true
      },
      {
        id: "3",
        category: "hydration",
        title: "Daily Water Intake",
        content: "Drink 8 glasses of water today to stay hydrated and maintain healthy kidney function.",
        icon: "tint",
        isActive: true
      },
      {
        id: "4",
        category: "activity",
        title: "Evening Walk",
        content: "Walk for 15 minutes in the evening to improve circulation and maintain cardiovascular health.",
        icon: "walking",
        isActive: true
      }
    ];
    
    tips.forEach(tip => this.healthTips.set(tip.id, tip));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      phone: insertUser.phone || null
    };
    this.users.set(id, user);
    return user;
  }

  async getMedicinesByPatient(patientId: string): Promise<Medicine[]> {
    return Array.from(this.medicines.values()).filter(med => med.patientId === patientId && med.isActive);
  }

  async getMedicinesByCaretaker(caretakerId: string): Promise<Medicine[]> {
    return Array.from(this.medicines.values()).filter(med => med.caretakerId === caretakerId && med.isActive);
  }

  async createMedicine(insertMedicine: InsertMedicine): Promise<Medicine> {
    const id = randomUUID();
    const medicine: Medicine = { 
      ...insertMedicine, 
      id, 
      createdAt: new Date(),
      expiryDate: insertMedicine.expiryDate || null,
      isActive: insertMedicine.isActive ?? true
    };
    this.medicines.set(id, medicine);
    return medicine;
  }

  async updateMedicine(id: string, medicine: Partial<Medicine>): Promise<Medicine | undefined> {
    const existing = this.medicines.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...medicine };
    this.medicines.set(id, updated);
    return updated;
  }

  async getMedicineLogsByPatient(patientId: string, date?: string): Promise<MedicineLog[]> {
    return Array.from(this.medicineLogs.values()).filter(log => {
      if (log.patientId !== patientId) return false;
      if (date && log.date !== date) return false;
      return true;
    });
  }

  async createMedicineLog(insertLog: InsertMedicineLog): Promise<MedicineLog> {
    const id = randomUUID();
    const log: MedicineLog = { 
      ...insertLog, 
      id, 
      createdAt: new Date(),
      actualTime: insertLog.actualTime || null
    };
    this.medicineLogs.set(id, log);
    return log;
  }

  async updateMedicineLog(id: string, log: Partial<MedicineLog>): Promise<MedicineLog | undefined> {
    const existing = this.medicineLogs.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...log };
    this.medicineLogs.set(id, updated);
    return updated;
  }

  async getAppointmentsByPatient(patientId: string): Promise<Appointment[]> {
    return Array.from(this.appointments.values()).filter(apt => apt.patientId === patientId);
  }

  async getAppointmentsByCaretaker(caretakerId: string): Promise<Appointment[]> {
    return Array.from(this.appointments.values()).filter(apt => apt.caretakerId === caretakerId);
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const id = randomUUID();
    const appointment: Appointment = { 
      ...insertAppointment, 
      id, 
      createdAt: new Date(),
      status: insertAppointment.status || "upcoming"
    };
    this.appointments.set(id, appointment);
    return appointment;
  }

  async updateAppointment(id: string, appointment: Partial<Appointment>): Promise<Appointment | undefined> {
    const existing = this.appointments.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...appointment };
    this.appointments.set(id, updated);
    return updated;
  }

  async getEmergencyCallsByPatient(patientId: string): Promise<EmergencyCall[]> {
    return Array.from(this.emergencyCalls.values()).filter(call => call.patientId === patientId);
  }

  async createEmergencyCall(insertCall: InsertEmergencyCall): Promise<EmergencyCall> {
    const id = randomUUID();
    const call: EmergencyCall = { 
      ...insertCall, 
      id, 
      timestamp: new Date(),
      resolved: insertCall.resolved ?? false
    };
    this.emergencyCalls.set(id, call);
    return call;
  }

  async getHealthTips(): Promise<HealthTip[]> {
    return Array.from(this.healthTips.values()).filter(tip => tip.isActive);
  }

  async getPatientsByCaretaker(caretakerId: string): Promise<PatientCaretaker[]> {
    return Array.from(this.patientCaretakers.values()).filter(rel => rel.caretakerId === caretakerId);
  }

  async getCaretakersByPatient(patientId: string): Promise<PatientCaretaker[]> {
    return Array.from(this.patientCaretakers.values()).filter(rel => rel.patientId === patientId);
  }

  async createPatientCaretaker(insertRel: InsertPatientCaretaker): Promise<PatientCaretaker> {
    const id = randomUUID();
    const relationship: PatientCaretaker = { 
      ...insertRel, 
      id, 
      createdAt: new Date(),
      relationshipType: insertRel.relationshipType || null
    };
    this.patientCaretakers.set(id, relationship);
    return relationship;
  }
}

export const storage = new MemStorage();
