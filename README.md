# CommonGround

A secure, privacy-first SaaS application for connecting people through shared interests.

## Features

- **Authentication**: Supabase Auth with email/password, email verification, password reset
- **Protected Routes**: Middleware-based route protection with server-side authorization
- **Database Security**: Row Level Security (RLS) on all tables with explicit policies
- **Privacy Controls**: Granular profile visibility, opt-in discovery, consent management
- **AI Integration**: Secure conversation starter generation with fallback
- **Account Management**: Data export, account deletion, security settings
- **Legal Pages**: Privacy policy, terms of service, cookie policy

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Supabase (Auth + PostgreSQL)
- Zod validation
- Radix UI primitives
- Jest + pgTAP for testing

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase account
- OpenAI-compatible API key (for AI features)

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
AI_API_URL=https://api.openai.com/v1
AI_API_KEY=your_openai_key
AI_MODEL=gpt-4o-mini
```

### Database Setup

Run the migrations in your Supabase SQL editor:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_rls_policies.sql`
3. `supabase/migrations/003_seed_data.sql`

### Development

```bash
npm run dev
```

Open http://localhost:3000

### Testing

```bash
# Unit tests
npm test

# Type checking
npm run typecheck

# Linting
npm run lint

# Database tests (requires pgTAP)
npm run db:test
```

## Project Structure

```
app/
├── (auth)/           # Public auth pages
├── (protected)/      # Protected pages
├── api/              # API routes
├── privacy/          # Legal pages
├── terms/
├── cookies/
├── about/
├── contact/
├── layout.tsx
├── page.tsx
├── globals.css
components/
├── ui/               # Reusable UI components
├── auth/
├── profile/
├── discovery/
├── settings/
├── connections/
├── ai/
lib/
├── auth/             # Auth actions
├── profile/          # Profile actions
├── connections/      # Connection actions
├── ai/               # AI actions
├── privacy/          # Privacy actions
├── account/          # Account actions
├── supabase/         # Supabase clients
├── validation/       # Zod schemas
├── security/         # Security utilities
actions/              # Server actions
hooks/                # Custom hooks
types/                # TypeScript types
supabase/
├── migrations/       # SQL migrations
├── tests/            # pgTAP tests
```

## Security Features

- Server-side session management with `@supabase/ssr`
- Middleware route protection
- Server-side authorization on every protected route
- RLS policies on all tables
- Zod validation on all API endpoints
- Rate limiting structure
- CSP, HSTS, secure headers
- HttpOnly, Secure, SameSite cookies
- No secrets in client code
- Input sanitization

## Privacy Features

- Opt-in profile discovery
- Granular field visibility controls
- AI processing consent
- Analytics consent (opt-in)
- Consent audit trail
- Data export (JSON)
- Account deletion
- No tracking by default

## Deployment

1. Set production environment variables
2. Run migrations on production Supabase
3. Deploy to Vercel or similar
4. Configure custom domain with HTTPS

## License

MIT (for hackathon demonstration)