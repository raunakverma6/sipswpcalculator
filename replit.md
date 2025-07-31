# Investment Calculator Application

## Overview

This is a full-stack investment calculator application built with React, Express.js, and PostgreSQL. The application provides SIP (Systematic Investment Plan) and SWP (Systematic Withdrawal Plan) calculation tools with modern UI components and data visualization capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (Latest)

**Date: January 31, 2025**
- Built complete SIP & SWP calculator application as requested
- Implemented real-time calculations with instant results on input changes
- Added interactive charts (line charts, pie charts, area charts) using Recharts
- Created PDF export functionality using jsPDF with formatted reports
- Added CSV export capability for data analysis
- Implemented dark/light theme toggle with localStorage persistence
- Built responsive design optimized for mobile and desktop
- Added accessibility features including keyboard navigation and ARIA labels
- Created comprehensive error handling and input validation
- Added scenario comparison section with different risk profiles
- Included disclaimer section for financial advice compliance

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Radix UI primitives with shadcn/ui components
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React Query (TanStack Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Style**: REST endpoints for calculation operations
- **Development**: Hot reload with Vite integration in development

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM
- **Provider**: Neon Database (serverless PostgreSQL)
- **Schema**: Shared schema definitions between client and server
- **Development Storage**: In-memory storage for development/testing
- **Migrations**: Drizzle Kit for database schema management

## Key Components

### Calculation Engine
- **SIP Calculator**: Computes systematic investment plan projections with compound interest
- **SWP Calculator**: Computes systematic withdrawal plan depletion scenarios
- **Shared Logic**: Business logic shared between client and server for consistency

### UI Components
- **Form Components**: Input validation with real-time feedback
- **Chart Components**: Interactive visualizations using Recharts
- **Export Features**: PDF and CSV export capabilities using jsPDF
- **Theme System**: Dark/light mode with CSS custom properties

### API Endpoints
- `POST /api/calculate/sip` - SIP calculation with result storage
- `POST /api/calculate/swp` - SWP calculation with result storage
- Error handling with structured error responses

## Data Flow

1. **User Input**: Forms collect and validate investment parameters
2. **Client Calculation**: Real-time preview calculations on the frontend
3. **Server Calculation**: Final calculations performed on server for consistency
4. **Data Persistence**: Results stored in PostgreSQL with unique identifiers
5. **Visualization**: Charts and tables render calculation results
6. **Export**: PDF/CSV generation for offline use

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitives
- **recharts**: Chart library for data visualization
- **jspdf**: PDF generation for exports

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **Tailwind CSS**: Utility-first CSS framework
- **ESBuild**: Fast JavaScript bundler for production

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds optimized client bundle to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Assets**: Static assets served from built frontend

### Environment Configuration
- **Development**: Vite dev server with Express API proxy
- **Production**: Single Node.js server serving both API and static files
- **Database**: PostgreSQL connection via `DATABASE_URL` environment variable

### Scripts
- `npm run dev`: Development with hot reload
- `npm run build`: Production build for both client and server
- `npm start`: Production server startup
- `npm run db:push`: Database schema deployment

The application follows a monorepo structure with shared types and schemas, ensuring type safety across the full stack while maintaining clear separation between client and server concerns.