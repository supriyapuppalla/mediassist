# MediAssist - Voice-Based Medicine Reminder

## Overview

MediAssist is a voice-based medicine reminder web application designed specifically for elderly users and their caretakers. The system provides medicine tracking, appointment management, emergency contact features, and health tips through an elderly-friendly interface with voice prompts and large buttons. The application separates user roles into patients (who receive reminders) and caretakers (who manage medicines and appointments), creating a comprehensive healthcare management system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom elderly-friendly design tokens (larger text sizes, high contrast colors)
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Authentication**: Context-based authentication system with localStorage persistence

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Authentication**: BCrypt for password hashing
- **Session Management**: Session-based authentication with potential for PostgreSQL session storage (connect-pg-simple)

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon Database
- **Schema Design**: 
  - Users table with role-based access (patient/caretaker)
  - Medicines table with scheduling and expiry tracking
  - Medicine logs for compliance tracking
  - Appointments table for doctor visit management
  - Emergency calls logging
  - Health tips content management
  - Patient-caretaker relationship mapping

### Authentication and Authorization
- **User Types**: Two distinct roles - patients and caretakers
- **Password Security**: BCrypt hashing with salt rounds
- **Session Persistence**: localStorage for client-side session management
- **Role-based Navigation**: Automatic redirection based on user type after login

### Voice Integration System
- **Primary Method**: Browser's Web Speech Synthesis API
- **Fallback**: Backend text-to-speech API endpoint for enhanced voice capabilities
- **Accessibility Features**: Slower speech rate for elderly users, high volume output
- **Voice Prompts**: Welcome messages, medicine reminders, appointment notifications

### External Dependencies

- **Database**: Neon Database (PostgreSQL-compatible serverless database)
- **Voice Services**: Browser Web Speech API with planned Google Text-to-Speech integration
- **UI Components**: Radix UI primitives for accessible component foundation
- **Form Handling**: React Hook Form with Zod validation
- **Development Tools**: Replit-specific plugins for development environment integration
- **Build System**: Vite with ESBuild for production bundling