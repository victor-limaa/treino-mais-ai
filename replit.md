# Overview

Treino+ AI is a Progressive Web Application (PWA) designed as a mobile-first fitness platform that combines personalized workout management with AI-powered training assistance. The application serves as an intelligent personal trainer, offering customized workout plans, exercise libraries, progress tracking, and AI-driven recommendations for both athletes and personal trainers.

## Recent Updates (Phase 2)
- **Exercise Library**: Integrated ExerciseDB API with local JSON fallback for 200+ exercises
- **Workout Creation**: Complete workout builder with exercise selection, sets, reps, and rest periods
- **Workout Execution**: Interactive workout sessions with progress tracking and logging
- **Enhanced Data Model**: Added workout templates, workout logs, and exercise data structures
- **Firestore Integration**: Comprehensive data persistence with security rules
- **IndexedDB Caching**: Local storage for exercise data and offline functionality

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application is built with React 18 and Vite as the build tool, emphasizing a mobile-first approach with responsive design. The UI framework leverages shadcn/ui components built on Radix UI primitives, providing a consistent and accessible component library. TailwindCSS handles styling with a custom design system featuring CSS variables for theming.

The navigation pattern follows a tab-based mobile interface with five main sections: Home, Workouts, Library, AI, and Profile. The application uses a single-page architecture with client-side routing managed through wouter for lightweight navigation.

## Authentication & User Management
Firebase Authentication provides the core authentication system, supporting email/password login, user registration, and password recovery. User profiles are stored in Firestore with support for two account types: athletes and personal trainers. The authentication flow includes proper error handling and form validation using react-hook-form with Zod schemas.

## Data Management
The application employs a hybrid data management approach:
- **Firebase Firestore**: Primary database for user profiles, workout data, and user statistics
- **Drizzle ORM with PostgreSQL**: Server-side data modeling and schema management for structured data operations
- **TanStack Query**: Client-side state management and caching for API interactions
- **Local Storage**: PWA capabilities and offline data caching

## PWA Implementation
The application is configured as a Progressive Web App with:
- Service worker for offline functionality and caching
- Web app manifest for native app-like installation
- Responsive design optimized for mobile devices
- Icon sets for various device resolutions

## Server Architecture
Express.js server with TypeScript provides API endpoints and serves the static application. The server includes:
- RESTful API structure with `/api` prefix
- Middleware for request logging and error handling
- Development mode integration with Vite's dev server
- Production build serving capabilities

## Component Architecture
The UI follows a component-driven approach with:
- **Atomic Design**: Reusable UI components in `/components/ui`
- **Feature Components**: Specialized components for authentication, profile management
- **Page Components**: Route-level components for each main section
- **Custom Hooks**: Shared logic for authentication, mobile detection, and toast notifications

## Form Handling & Validation
Forms throughout the application use react-hook-form for form state management combined with Zod for schema validation. This provides type-safe form handling with comprehensive error management and user feedback.

## Styling & Design System
TailwindCSS provides utility-first styling with a custom configuration that includes:
- CSS custom properties for theming
- Responsive breakpoints optimized for mobile-first design
- Component variants using class-variance-authority
- Consistent spacing, typography, and color schemes

# External Dependencies

## Core Framework & Build Tools
- **React 18**: Frontend framework with hooks and modern patterns
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application

## UI & Design
- **TailwindCSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality React component library
- **Radix UI**: Accessible, unstyled UI primitives
- **Lucide React**: Icon library for consistent iconography

## Firebase Services
- **Firebase Authentication**: User authentication and session management
- **Firestore**: NoSQL database for user data and application content
- **Firebase Storage**: File storage for user photos and assets

## Database & ORM
- **Drizzle ORM**: TypeScript ORM for database operations
- **PostgreSQL**: Primary relational database (configured via Drizzle)
- **Neon Database**: Serverless PostgreSQL provider

## State Management & Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation and schema definition

## Development & Quality Tools
- **ESLint & TypeScript**: Code quality and type checking
- **PostCSS**: CSS processing and optimization
- **date-fns**: Date manipulation utilities

## PWA & Performance
- **Service Workers**: Offline functionality and caching
- **Workbox**: PWA optimization tools (configured in service worker)
- **Web App Manifest**: Native app-like installation experience