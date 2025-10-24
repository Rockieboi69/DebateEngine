# PolyMind - Multi-Agent Brainstorming Platform

## Overview

PolyMind is a multi-agent AI brainstorming platform that simulates think-tank debates by orchestrating conversations between four specialized AI personas: Engineer, Visionary, Economist, and Ethical Guardian. Users submit challenges, and the system coordinates multiple rounds of debate where each agent contributes their unique perspective, culminating in a synthesized solution that integrates all viewpoints.

The application enables users to explore complex problems through diverse analytical lenses, providing comprehensive solutions that balance technical feasibility, innovation, economic viability, and ethical considerations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript using Vite as the build tool
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching
- Tailwind CSS with custom design system based on Material Design 3 principles

**Component Strategy:**
- shadcn/ui component library (Radix UI primitives with custom styling)
- Component path aliasing configured for clean imports (@/components, @/lib, etc.)
- Design system follows Material Design 3 with inspiration from Linear and Slack UX patterns

**Key UI Components:**
- `AgentMessage`: Displays individual agent responses with persona-specific styling
- `SynthesisPanel`: Shows the final synthesized solution with export/share capabilities
- `DebateHistory`: Sidebar component for browsing past debates
- Four distinct agent color palettes (blue/Engineer, purple/Visionary, green/Economist, amber/Ethical Guardian)

**State Management:**
- Server state managed via TanStack Query with automatic refetching during active debates
- Local UI state using React hooks
- No global state management library (Redux, Zustand) - intentionally kept simple

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript running on Node.js
- Custom Vite middleware integration for development HMR
- RESTful API design pattern

**API Endpoints:**
- `POST /api/debates` - Creates new debate and initiates async orchestration
- `GET /api/debates/:id` - Retrieves specific debate with all messages
- `GET /api/debates` - Lists all debates with messages

**Debate Orchestration:**
- Asynchronous debate processing via `debate-orchestrator.ts`
- Sequential agent response generation (Engineer → Visionary → Economist → Ethical Guardian)
- Multi-round debate system (default 3 rounds configurable)
- Final synthesis generation after all rounds complete

**Agent System:**
- Four specialized AI agents with distinct system prompts
- OpenAI API integration (configured for GPT-5 model)
- Context-aware responses: agents receive all previous messages for each response
- Structured prompt engineering defines each agent's analytical focus

### Data Storage

**Current Implementation:**
- In-memory storage via `MemStorage` class
- Implements `IStorage` interface for future database migration
- UUID-based entity identification

**Schema Design:**
- `debates` table: stores challenge text, status, round tracking, and synthesis
- `messages` table: stores agent responses with debate reference, round number, and sequence order
- Drizzle ORM configured with PostgreSQL dialect for future database integration

**Database Preparation:**
- Drizzle Kit configured with migration directory
- Schema defined in `shared/schema.ts` using Drizzle's PostgreSQL column types
- Connection expects `DATABASE_URL` environment variable
- Ready for Neon serverless PostgreSQL (driver already installed)

**Migration Path:**
- Current: `MemStorage` (in-memory Map-based storage)
- Future: Switch to Drizzle ORM with PostgreSQL backend
- Interface pattern allows seamless storage layer replacement

### External Dependencies

**AI Service:**
- OpenAI API (primary dependency)
- Model: GPT-5 (as per code comments)
- API key required via `OPENAI_API_KEY` environment variable
- Used for: Agent response generation and final synthesis

**Database (Configured, Not Active):**
- Neon Serverless PostgreSQL (driver installed: `@neondatabase/serverless`)
- Drizzle ORM for type-safe database operations
- Connection string expected in `DATABASE_URL` environment variable
- Session storage: `connect-pg-simple` installed for future PostgreSQL session store

**UI Component Libraries:**
- Radix UI primitives (20+ component packages for accessibility)
- Tailwind CSS for styling
- Lucide React for icons
- date-fns for timestamp formatting

**Development Tools:**
- Replit-specific plugins for dev experience (cartographer, dev-banner, runtime error modal)
- TypeScript for type safety across frontend and backend
- ESBuild for production builds
- tsx for development server execution

**Form Handling:**
- React Hook Form with Zod validation (@hookform/resolvers, drizzle-zod)
- Type-safe form schemas derived from database schema

**Key Design Decisions:**

1. **Separation of Concerns**: Shared schema definitions in `/shared` allow both frontend and backend to reference the same types
2. **Async Debate Processing**: Debates run asynchronously to avoid blocking HTTP responses, with polling-based UI updates
3. **Modular Agent System**: Each agent is independently configurable with its own prompt, allowing easy addition of new perspectives
4. **Storage Abstraction**: Interface-based storage allows switching from in-memory to database without code changes
5. **Progressive Enhancement**: Application works without database, but is architected to easily add persistence later