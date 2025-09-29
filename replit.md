# AccountingPro - Comprehensive Accounting System

## Overview

AccountingPro is a comprehensive accounting and financial management system built with modern web technologies. The application provides a complete suite of accounting tools including chart of accounts management, transaction recording, financial reporting, inventory management, payroll processing, and treasury operations. The system is designed with Persian/Farsi language support and RTL (right-to-left) layout, making it suitable for Persian-speaking businesses.

The project follows a full-stack architecture with a React TypeScript frontend and Express TypeScript backend, utilizing PostgreSQL as the primary database with Drizzle ORM for type-safe database operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using React 18 with TypeScript, implementing a modern component-based architecture:

- **UI Framework**: Utilizes shadcn/ui components with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom theming and RTL support for Persian language
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Charts**: Chart.js integration for financial visualizations and dashboards
- **Form Handling**: React Hook Form with Zod validation schemas

The frontend follows a modular structure with dedicated directories for components (charts, layout, modals, forms, UI), hooks for business logic, and utilities for common functions like Persian number formatting and date handling.

### Backend Architecture
The server-side implements a RESTful API using Express.js with TypeScript:

- **Framework**: Express.js with TypeScript for type safety
- **Database Layer**: Drizzle ORM with Neon PostgreSQL for serverless database operations
- **API Design**: RESTful endpoints organized by business domains (accounting, inventory, payroll, etc.)
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple
- **Development Tools**: Vite integration for hot module replacement during development

### Database Design
The system uses a comprehensive relational database schema with proper normalization:

- **Core Entities**: Users, companies, fiscal years, chart of accounts
- **Accounting**: Transactions, transaction items, account types with proper double-entry bookkeeping
- **Inventory**: Products, warehouses, inventory movements with stock tracking
- **Sales/Purchase**: Customers, suppliers, invoices, purchase orders
- **Payroll**: Employees, payroll items, salary calculations
- **Treasury**: Bank accounts, cash flow management

### Authentication & Authorization
- Role-based access control with customizable permissions
- Session-based authentication for secure state management
- Protected routes with permission-based access control

### Data Validation
- Shared validation schemas using Zod for both client and server
- Type-safe data transfer objects between frontend and backend
- Business rule validation for accounting principles (balanced journal entries, etc.)

### Internationalization
- Complete Persian/Farsi language support with RTL layout
- Persian number formatting and date handling utilities
- Cultural considerations for Persian business practices

## External Dependencies

### Database
- **Neon PostgreSQL**: Serverless PostgreSQL database for scalable data storage
- **Drizzle ORM**: Type-safe database queries and migrations

### UI & Styling
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom theming
- **Lucide React**: Icon library for consistent visual elements
- **Chart.js**: Canvas-based charting library for financial visualizations

### Development & Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking for both frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds

### Form & Validation
- **React Hook Form**: Performant form handling with minimal re-renders
- **Zod**: Schema validation library for type-safe data validation

### State Management
- **TanStack React Query**: Server state management with caching and synchronization

### Utilities
- **date-fns**: Date manipulation and formatting utilities
- **clsx & tailwind-merge**: Conditional CSS class management

The architecture emphasizes type safety, maintainability, and scalability while providing a rich user experience for comprehensive accounting and business management operations.