# Autoflow Studio

## Overview

Autoflow Studio is a no-code web platform that transforms n8n JSON workflows into interactive web applications with monetization capabilities. Users can import workflows, auto-generate dynamic forms, create shareable apps, and publish them in a community marketplace. The platform features a dual monetization model: $29/month subscription for creators plus 20% commission on app sales, with secure payment processing and automatic revenue sharing for published applications.

## User Preferences

Preferred communication style: Simple, everyday language.
Navigation structure: Introduction page first, then create app page, then app store.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing with structured page flow (Home → Create → Store)
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: React Query (@tanstack/react-query) for server state and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Page Structure**: Landing page introduction, dedicated create app page, centralized app store dashboard, comprehensive pricing page

### Client-Side Data Storage
- **Primary Storage**: Browser localStorage for persisting imported workflows and application data
- **Demo Data**: Pre-loaded demo applications showcasing platform capabilities
- **Data Structure**: Structured app objects containing workflow metadata, input schemas, and execution history

### Component Architecture
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Layout System**: Responsive navigation with theme switching (light/dark mode)
- **Form Generation**: Dynamic form rendering based on workflow input schemas
- **Card-Based Interface**: Grid layout for application dashboard with filtering capabilities

### Workflow Processing
- **Parser System**: Custom n8n workflow JSON parser that extracts webhook URLs and generates input field suggestions
- **Input Schema Generation**: Automatic inference of form fields from workflow structure
- **Field Types**: Support for text, email, number, textarea, select, and checkbox input types
- **Validation**: Client-side form validation with error handling

### Application Execution
- **Webhook Integration**: Direct HTTP POST requests to n8n webhook URLs
- **Real-time Feedback**: Loading states and success/error handling for workflow execution
- **Result Display**: Formatted response presentation with JSON output

### Monetization System
- **Dual Pricing Model**: $29/month subscription for platform access plus 20% commission on app sales
- **Revenue Sharing**: Automatic payment processing with 80% creator retention, 20% platform commission
- **Marketplace Integration**: Community app store with pricing, ratings, and download metrics
- **Payment Processing**: Stripe integration ready for subscription and transaction handling

### Development Infrastructure
- **Build System**: Vite for fast development and optimized production builds
- **Code Quality**: TypeScript strict mode with comprehensive type definitions
- **Development Tools**: Hot module replacement and error overlay for development experience

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React 18+ with React DOM and React Router (Wouter)
- **UI Framework**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS for utility-first styling approach
- **State Management**: TanStack Query for efficient data fetching and caching

### Database Integration (Prepared)
- **ORM**: Drizzle ORM configured for PostgreSQL integration
- **Database**: Neon Database serverless PostgreSQL (configured but not actively used in MVP)
- **Schema Management**: Drizzle migrations with shared schema definitions

### Backend Foundation (Minimal)
- **Server**: Express.js server setup for potential API endpoints
- **Development**: Vite development server with middleware integration
- **Storage Interface**: Abstracted storage layer supporting both memory and database backends

### Build and Development Tools
- **Build Tool**: Vite with React plugin and TypeScript support
- **Package Manager**: npm with lockfile for dependency consistency
- **Development Server**: Express with Vite middleware for full-stack development
- **Code Generation**: Automatic TypeScript type generation from schemas

### Third-Party Services
- **n8n Webhooks**: External workflow execution via HTTP POST requests
- **Theme System**: CSS custom properties for dynamic theme switching
- **Date Handling**: date-fns for consistent date formatting and manipulation