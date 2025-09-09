# Overview

This is a professional client e-commerce web application built with a React frontend and Express.js backend. The application serves as a modern company website showcasing products and services across multiple platforms including Amazon, eBay, and Etsy. It features a sophisticated, fully responsive design with multiple sections including home, mission, blog with input functionality, history timeline, and interactive contact forms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 19.1.1 with Create React App
- **Routing**: React Router DOM v7.8.2 for client-side navigation
- **Styling**: Tailwind CSS imported via CDN for responsive design
- **Build System**: Create React App with standard webpack configuration
- **Development Server**: Configured to run on port 5000 with host 0.0.0.0

## Backend Architecture
- **Framework**: Express.js with comprehensive REST API structure
- **Authentication**: JWT-based admin authentication with bcrypt password hashing
- **Security**: Rate limiting, CORS protection, and secure API key storage
- **Server Configuration**: Primary server in `index.js` with full feature set
- **Static File Serving**: Express serves built React application from `/client/build`
- **API Endpoints**: 
  - `/api/test` - Basic health check endpoint
  - `/api/admin/login` - Admin authentication endpoint
  - `/api/admin/settings` - Admin settings management (AI provider, API keys, theme customization, layout selection, mail server settings)
  - `/api/admin/analytics` - Usage analytics and monitoring
  - `/api/chat` - AI chat endpoint with rate limiting and provider switching
- **Cost Controls**: Request rate limiting (10 requests/15 minutes), token limits, usage tracking
- **Fallback Routing**: All non-API routes serve the React SPA

## Application Structure
- **Monorepo Setup**: Backend and frontend in same repository
- **Component Architecture**: Modular React components for each page (Home, Mission, Blog, History, Contact, AI Chat, Admin Dashboard with tabbed interface)
- **Professional Design**: Gradient backgrounds, shadow effects, hover animations, and modern card layouts
- **Interactive Features**: Admin-only blog post creation, contact form with validation, timeline components, AI chat interface
- **Admin System**: Secure admin backend with JWT authentication, API key management, theme customization, layout selection, backend settings, and usage analytics
- **AI Integration**: Configurable AI providers (OpenAI, Anthropic, Grok, DeepSeek) with cost controls and rate limiting
- **State Management**: Local component state with useState hooks for form handling and interactive features
- **Data Flow**: Mock data implementation with structured content for professional presentation

## Build and Deployment
- **Production Build**: React build outputs to `/client/build` directory
- **Asset Optimization**: Production builds include CSS/JS minification and source maps
- **Environment Configuration**: Uses dotenv for environment variable management
- **Port Configuration**: Flexible port assignment with PORT environment variable

# External Dependencies

## Core Technologies
- **React Ecosystem**: React, React DOM, React Router DOM
- **Backend**: Express.js with standard middleware (body parsing, static file serving)
- **HTTP Client**: Axios for potential API calls
- **Testing**: React Testing Library and Jest DOM for component testing

## Styling and UI
- **Tailwind CSS**: Loaded via CDN for utility-first styling approach
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

## Development Tools
- **Build Tools**: React Scripts for development and production builds
- **Performance Monitoring**: Web Vitals for performance tracking
- **Environment Management**: dotenv for configuration management

## Potential Integrations
- **E-commerce Platforms**: References to Amazon, eBay, Etsy integration capabilities
- **Blog System**: Placeholder implementation for content management
- **Contact Forms**: Form handling ready for backend email integration
- **Analytics**: Structure in place for performance monitoring

Note: The application currently uses mock data and placeholder endpoints, indicating readiness for database integration and external API connections in future development phases.