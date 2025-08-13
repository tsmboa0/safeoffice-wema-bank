# Overview

This is a full-stack banking employee portal application called "SAFE OFFICE" built for internal banking operations. The application provides a secure multi-step authentication system and dashboard for banking employees to manage loan approvals, transfer requests, customer data, and other banking operations. It features a modern React frontend with shadcn/ui components and an Express.js backend with session-based authentication.

## Recent Updates (August 13, 2025)
- ✓ Added advanced document security features with read-only mode protection
- ✓ Implemented diagonal watermark system for secure documents with employee name, timestamp, and IP address
- ✓ Added mood-based trust level rating system (random over 100) displayed at top of dashboard
- ✓ Created comprehensive document viewer with security measures (right-click blocking, clipboard blocking, drag-save blocking, screenshot prevention)
- ✓ Enhanced dashboard with secure document access panel featuring confidential banking documents
- ✓ All security features working with real-time updates and authentic document content

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript, utilizing Vite for build tooling and development server. The application follows a component-based architecture with:

- **UI Framework**: React with shadcn/ui component library providing consistent design system
- **Styling**: Tailwind CSS with custom color scheme and variables for branding
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Authentication Flow**: Multi-step authentication (credentials → OTP → security question)

The frontend structure separates concerns with dedicated folders for components, pages, hooks, and utilities. The authentication system is implemented as a progressive multi-step flow with session-based state management.

## Backend Architecture
The backend uses Express.js with TypeScript, implementing a RESTful API design:

- **Framework**: Express.js with middleware for request logging and error handling
- **Session Management**: In-memory session storage for multi-step authentication state
- **Data Layer**: Abstract storage interface with in-memory implementation (designed to be swapped for database)
- **Authentication**: Multi-step verification process with session-based state tracking
- **API Routes**: RESTful endpoints for authentication, loans, transfers, activities, and dashboard statistics

The server architecture uses dependency injection patterns with an abstract storage interface, making it easy to switch between in-memory storage and database implementations.

## Database Schema
The application uses PostgreSQL with Drizzle ORM for type-safe database operations:

- **employees**: User accounts with credentials and role information
- **sessions**: Authentication session tracking with expiration
- **loanApplications**: Loan approval workflow data
- **transferRequests**: Transfer approval workflow data  
- **activities**: Audit trail for employee actions

All tables use UUIDs as primary keys and include created/updated timestamp tracking.

## Development Setup
The application uses a monorepo structure with shared TypeScript schemas and utilities:

- **Shared Code**: Common schemas, types, and validation logic in `/shared`
- **Build Process**: Vite for frontend, esbuild for backend production builds
- **Development**: Hot reload for both frontend and backend during development
- **Database Migrations**: Drizzle Kit for schema migrations and database management

## Security Considerations
The application implements several security measures:

- **Multi-step Authentication**: Three-tier verification (credentials, OTP, security question)
- **Session Management**: Server-side session storage with expiration
- **Input Validation**: Zod schemas for runtime type checking and validation
- **CORS Configuration**: Credentials included for secure cookie handling
- **Error Handling**: Structured error responses without sensitive information exposure

### Advanced Document Security Features
- **Read-Only Protection**: Comprehensive blocking of right-click, clipboard operations, drag-save, and keyboard shortcuts
- **Diagonal Watermarking**: Dynamic watermarks across documents displaying employee name, access timestamp, and IP address
- **Screenshot Prevention**: Browser developer tools detection and access revocation
- **Access Logging**: Full audit trail of document access with employee identification
- **Trust Level Monitoring**: Real-time mood-based trust level rating system for employee behavior assessment

## Deployment Architecture
The application is configured for production deployment with:

- **Static Asset Serving**: Express serves built React application in production
- **Environment Configuration**: Database URL and other secrets via environment variables
- **Build Optimization**: Separate build processes for frontend (Vite) and backend (esbuild)
- **Process Management**: Single Node.js process serving both API and static files

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **express**: Web application framework for Node.js
- **react**: Frontend UI library
- **@tanstack/react-query**: Server state management for React

## UI and Styling
- **@radix-ui/***: Comprehensive set of UI primitives for accessible components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Icon library with consistent design

## Development Tools
- **vite**: Build tool and development server
- **typescript**: Type system for JavaScript
- **drizzle-kit**: Database migration and introspection tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment

## Form and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolver for various schema libraries
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

## Additional Utilities
- **date-fns**: Date utility library for formatting and manipulation
- **clsx**: Utility for constructing className strings conditionally
- **nanoid**: Compact URL-safe unique string ID generator