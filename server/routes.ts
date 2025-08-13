import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { loginSchema, otpSchema, securityAnswerSchema } from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { employeeId, password } = loginSchema.parse(req.body);
      
      const employee = await storage.getEmployeeByEmployeeId(employeeId);
      if (!employee || employee.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      if (!employee.isActive) {
        return res.status(401).json({ message: "Account is inactive" });
      }

      // Store employee info in session for multi-step auth
      req.session.pendingAuth = {
        employeeId: employee.id,
        step: 1
      };

      res.json({ 
        message: "Credentials validated",
        nextStep: "otp"
      });
    } catch (error) {
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  app.post("/api/auth/verify-otp", async (req, res) => {
    try {
      const { otp } = otpSchema.parse(req.body);
      
      if (!req.session.pendingAuth || req.session.pendingAuth.step !== 1) {
        return res.status(400).json({ message: "Invalid authentication state" });
      }

      // Simple OTP validation (in real app, this would verify against sent OTP)
      if (otp !== "123456") {
        return res.status(401).json({ message: "Invalid OTP" });
      }

      req.session.pendingAuth.step = 2;
      res.json({ 
        message: "OTP verified",
        nextStep: "security"
      });
    } catch (error) {
      res.status(400).json({ message: "Invalid OTP format" });
    }
  });

  app.post("/api/auth/verify-security", async (req, res) => {
    try {
      const { answer } = securityAnswerSchema.parse(req.body);
      
      if (!req.session.pendingAuth || req.session.pendingAuth.step !== 2) {
        return res.status(400).json({ message: "Invalid authentication state" });
      }

      // Simple security answer validation
      if (answer.toLowerCase().trim() !== "sarah johnson") {
        return res.status(401).json({ message: "Incorrect security answer" });
      }

      const employee = await storage.getEmployee(req.session.pendingAuth.employeeId);
      if (!employee) {
        return res.status(401).json({ message: "Employee not found" });
      }

      // Create session token
      const token = randomUUID();
      await storage.createSession(employee.id, token);

      // Log activity
      await storage.createActivity(employee.id, "login", "Employee logged in successfully");

      // Clear pending auth and set authenticated session
      delete req.session.pendingAuth;
      req.session.authToken = token;

      res.json({ 
        message: "Authentication complete",
        employee: {
          id: employee.id,
          name: employee.name,
          role: employee.role
        },
        token
      });
    } catch (error) {
      res.status(400).json({ message: "Invalid security answer format" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    if (req.session.authToken) {
      await storage.deleteSession(req.session.authToken);
    }
    req.session.destroy(() => {
      res.json({ message: "Logged out successfully" });
    });
  });

  // Dashboard routes
  app.get("/api/dashboard/stats", async (req, res) => {
    const stats = await storage.getDashboardStats();
    res.json(stats);
  });

  app.get("/api/loans", async (req, res) => {
    const loans = await storage.getLoanApplications();
    res.json(loans.filter(loan => loan.status === 'pending'));
  });

  app.get("/api/transfers", async (req, res) => {
    const transfers = await storage.getTransferRequests();
    res.json(transfers.filter(transfer => transfer.status === 'pending'));
  });

  app.post("/api/loans/:id/approve", async (req, res) => {
    try {
      await storage.updateLoanStatus(req.params.id, 'approved');
      
      if (req.session.authToken) {
        const session = await storage.getSessionByToken(req.session.authToken);
        if (session) {
          await storage.createActivity(
            session.employeeId, 
            "loan_approved", 
            `Loan application ${req.params.id} approved`
          );
        }
      }
      
      res.json({ message: "Loan approved successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to approve loan" });
    }
  });

  app.post("/api/loans/:id/reject", async (req, res) => {
    try {
      await storage.updateLoanStatus(req.params.id, 'rejected');
      
      if (req.session.authToken) {
        const session = await storage.getSessionByToken(req.session.authToken);
        if (session) {
          await storage.createActivity(
            session.employeeId, 
            "loan_rejected", 
            `Loan application ${req.params.id} rejected`
          );
        }
      }
      
      res.json({ message: "Loan rejected successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to reject loan" });
    }
  });

  app.post("/api/transfers/:id/approve", async (req, res) => {
    try {
      await storage.updateTransferStatus(req.params.id, 'approved');
      
      if (req.session.authToken) {
        const session = await storage.getSessionByToken(req.session.authToken);
        if (session) {
          await storage.createActivity(
            session.employeeId, 
            "transfer_approved", 
            `Transfer request ${req.params.id} approved`
          );
        }
      }
      
      res.json({ message: "Transfer approved successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to approve transfer" });
    }
  });

  app.post("/api/transfers/:id/reject", async (req, res) => {
    try {
      await storage.updateTransferStatus(req.params.id, 'rejected');
      
      if (req.session.authToken) {
        const session = await storage.getSessionByToken(req.session.authToken);
        if (session) {
          await storage.createActivity(
            session.employeeId, 
            "transfer_rejected", 
            `Transfer request ${req.params.id} rejected`
          );
        }
      }
      
      res.json({ message: "Transfer rejected successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to reject transfer" });
    }
  });

  app.get("/api/activities", async (req, res) => {
    if (!req.session.authToken) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const session = await storage.getSessionByToken(req.session.authToken);
    if (!session) {
      return res.status(401).json({ message: "Invalid session" });
    }

    const activities = await storage.getActivitiesByEmployee(session.employeeId);
    res.json(activities.slice(0, 10)); // Return latest 10 activities
  });

  const httpServer = createServer(app);
  return httpServer;
}
