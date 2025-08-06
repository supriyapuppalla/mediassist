import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertMedicineSchema, insertMedicineLogSchema, insertAppointmentSchema, insertEmergencyCallSchema } from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });
      
      // Remove password from response
      const { password, ...userResponse } = user;
      res.json(userResponse);
    } catch (error) {
      res.status(400).json({ message: "Invalid user data" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      // Remove password from response
      const { password: _, ...userResponse } = user;
      res.json(userResponse);
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Medicine routes
  app.get("/api/medicines/patient/:patientId", async (req, res) => {
    try {
      const medicines = await storage.getMedicinesByPatient(req.params.patientId);
      res.json(medicines);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch medicines" });
    }
  });

  app.get("/api/medicines/caretaker/:caretakerId", async (req, res) => {
    try {
      const medicines = await storage.getMedicinesByCaretaker(req.params.caretakerId);
      res.json(medicines);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch medicines" });
    }
  });

  app.post("/api/medicines", async (req, res) => {
    try {
      const medicineData = insertMedicineSchema.parse(req.body);
      const medicine = await storage.createMedicine(medicineData);
      res.json(medicine);
    } catch (error) {
      res.status(400).json({ message: "Invalid medicine data" });
    }
  });

  // Medicine log routes
  app.get("/api/medicine-logs/patient/:patientId", async (req, res) => {
    try {
      const { date } = req.query;
      const logs = await storage.getMedicineLogsByPatient(req.params.patientId, date as string);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch medicine logs" });
    }
  });

  app.post("/api/medicine-logs", async (req, res) => {
    try {
      const logData = insertMedicineLogSchema.parse(req.body);
      const log = await storage.createMedicineLog(logData);
      res.json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid log data" });
    }
  });

  app.patch("/api/medicine-logs/:id", async (req, res) => {
    try {
      const log = await storage.updateMedicineLog(req.params.id, req.body);
      if (!log) {
        return res.status(404).json({ message: "Log not found" });
      }
      res.json(log);
    } catch (error) {
      res.status(500).json({ message: "Failed to update log" });
    }
  });

  // Appointment routes
  app.get("/api/appointments/patient/:patientId", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByPatient(req.params.patientId);
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  app.get("/api/appointments/caretaker/:caretakerId", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByCaretaker(req.params.caretakerId);
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  app.post("/api/appointments", async (req, res) => {
    try {
      const appointmentData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(appointmentData);
      res.json(appointment);
    } catch (error) {
      res.status(400).json({ message: "Invalid appointment data" });
    }
  });

  // Emergency call routes
  app.get("/api/emergency-calls/patient/:patientId", async (req, res) => {
    try {
      const calls = await storage.getEmergencyCallsByPatient(req.params.patientId);
      res.json(calls);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch emergency calls" });
    }
  });

  app.post("/api/emergency-calls", async (req, res) => {
    try {
      const callData = insertEmergencyCallSchema.parse(req.body);
      const call = await storage.createEmergencyCall(callData);
      res.json(call);
    } catch (error) {
      res.status(400).json({ message: "Invalid emergency call data" });
    }
  });

  // Health tips routes
  app.get("/api/health-tips", async (req, res) => {
    try {
      const tips = await storage.getHealthTips();
      res.json(tips);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch health tips" });
    }
  });

  // Text-to-speech route
  app.post("/api/text-to-speech", async (req, res) => {
    try {
      const { text } = req.body;
      
      // This would integrate with Google Text-to-Speech API
      // For now, return success response
      const apiKey = process.env.GOOGLE_TTS_API_KEY || process.env.TTS_API_KEY || "default_key";
      
      // Placeholder for Google TTS integration
      res.json({ 
        success: true, 
        message: "Voice message would be played",
        text: text
      });
    } catch (error) {
      res.status(500).json({ message: "Text-to-speech failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
