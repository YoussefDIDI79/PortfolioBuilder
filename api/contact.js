// API endpoint for contact form submissions
// This is a Vercel serverless function

import { z } from 'zod';

// Simple in-memory storage for demo (use database in production)
const contactSubmissions = new Map();

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  budgetRange: z.string().optional(),
  services: z.array(z.string()).optional(),
  projectDetails: z.string().min(10, "Please provide more details about your project"),
});

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'POST') {
    try {
      const validatedData = contactSchema.parse(req.body);
      
      // Create submission with random ID
      const id = Math.random().toString(36).substring(2, 15);
      const submission = {
        ...validatedData,
        id,
        createdAt: new Date().toISOString(),
        isRead: false,
      };
      
      // Store submission (in production, save to database)
      contactSubmissions.set(id, submission);
      
      res.status(200).json({
        success: true,
        message: "Thank you for your message! We'll get back to you within 24 hours.",
        id: submission.id
      });
    } catch (error) {
      if (error.name === "ZodError") {
        return res.status(400).json({
          success: false,
          message: error.errors.map(e => e.message).join(', ')
        });
      }
      res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again later."
      });
    }
  } else if (req.method === 'GET') {
    // Get all submissions (admin endpoint)
    const submissions = Array.from(contactSubmissions.values())
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.status(200).json(submissions);
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}