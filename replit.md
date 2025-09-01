# SparkBubble Digital Agency Platform

## Overview

SparkBubble is a modern digital agency platform built as a full-stack web application showcasing the team's expertise in AI, machine learning, and web development. The platform serves as both a portfolio website and a client engagement tool, featuring service offerings, team profiles, project showcases, and a contact management system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using React with TypeScript, utilizing a component-based architecture with modern UI patterns:

- **React Router**: Uses Wouter for lightweight client-side routing
- **UI Components**: Implements Radix UI primitives with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with CSS variables for theming support (dark/light modes)
- **State Management**: React Query (TanStack Query) for server state management and API data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Animations**: AOS (Animate On Scroll) library for scroll-triggered animations

### Backend Architecture
The backend follows a RESTful API design pattern built on Node.js:

- **Server Framework**: Express.js with TypeScript for type safety
- **API Structure**: Modular route handlers with centralized error handling middleware
- **Data Storage**: In-memory storage implementation with interface abstraction for future database integration
- **Schema Validation**: Zod schemas for request/response validation with shared types between frontend and backend
- **Development Setup**: Vite integration for hot module replacement in development

### Data Management
The application uses a flexible data storage approach:

- **Schema Definition**: Drizzle ORM schemas defined in shared directory for type consistency
- **Database Setup**: PostgreSQL configuration with Neon serverless database support
- **Type Safety**: Shared TypeScript types between client and server via Drizzle schema inference
- **Storage Interface**: Abstract storage interface allowing easy migration from in-memory to persistent storage

### Authentication & Session Management
While not fully implemented, the foundation is prepared for:

- **Session Storage**: PostgreSQL session store configuration with connect-pg-simple
- **User Management**: User schema and basic CRUD operations defined
- **Security**: Prepared for secure session handling and user authentication

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL hosting platform for production data storage
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect configuration
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI & Styling
- **Radix UI**: Headless UI component library providing accessible primitives
- **shadcn/ui**: Pre-built component library built on Radix UI with Tailwind styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **AOS Library**: Animate On Scroll library for scroll-triggered animations

### Development & Build Tools
- **Vite**: Modern build tool and development server with React plugin
- **TypeScript**: Static type checking across the entire application stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins for runtime error handling and cartographer

### Form & Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Resolvers for integrating Zod with React Hook Form

### Data Fetching & State
- **TanStack React Query**: Powerful data synchronization for server state management
- **date-fns**: Modern JavaScript date utility library for date manipulation