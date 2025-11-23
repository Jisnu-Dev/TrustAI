# Trust AI - Ethical Banking AI Platform

## Project Overview
Trust AI is a Next.js 16 frontend application (App Router) demonstrating ethical AI principles for banking: transparent AI decisions, granular consent management, immutable audit trails, and Personal AI Agent (PAI) automation. Built with TypeScript, React 19, Tailwind CSS 4, and shadcn/ui.

## Architecture

### Tech Stack
- **Framework**: Next.js 16 with App Router (React Server Components enabled)
- **Language**: TypeScript (strict mode, `ignoreBuildErrors: true` in prod)
- **Styling**: Tailwind CSS 4 with inline `@theme` + shadcn/ui "new-york" style
- **UI Components**: shadcn/ui (Radix UI primitives + custom styling)
- **Charts**: Recharts for dashboards and governance metrics
- **Icons**: lucide-react (consistent across all components)

### Directory Structure
```
frontend/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout with <Navigation /> + Inter font
│   ├── page.tsx                 # Marketing landing page
│   ├── dashboard/               # User dashboard (risk score, consents, activity)
│   ├── consent/                 # Consent center with PAI mediation
│   ├── explain-decision/        # AI explainability queries
│   ├── governance/              # Admin: KPIs, model registry, ledger explorer
│   └── [profile|alerts|support] # Additional pages
├── components/                   # React components
│   ├── ui/                      # shadcn/ui primitives (40+ components)
│   ├── navigation.tsx           # Fixed top nav with mobile menu
│   ├── explainable-ai-queries.tsx     # Expandable Q&A cards
│   ├── consent-impact-modal.tsx       # Impact preview before consent toggle
│   ├── pai-mediation-panel.tsx        # PAI agent status & automation
│   └── decision-ledger.tsx            # Immutable audit trail display
├── lib/utils.ts                 # cn() helper (clsx + tailwind-merge)
└── hooks/                       # React hooks (use-toast, use-mobile)
```

## Key Development Patterns

### 1. Component Architecture
- **All pages are client components** (`'use client'` directive) - no SSR optimization yet
- Use `@/` path alias for imports: `import { cn } from '@/lib/utils'`
- Components follow shadcn/ui composition: `<Card>`, `<Button>`, `<Toggle>`, etc.
- Custom business components in `components/` (not `ui/`)

### 2. Styling Conventions
```tsx
// Tailwind with custom color system (globals.css)
--color-primary: #0F766E        // Deep teal (main brand)
--color-primary-light: #14B8A6  // Bright teal (accents)
--color-primary-dark: #115E59   // Dark teal (hover states)
--color-success: #059669        // Green (verified, active)
--color-warning: #D97706        // Orange (medium risk)
--color-error: #DC2626          // Red (high risk, blocked)

// Use cn() utility for conditional classes
className={cn(
  "base classes",
  isActive && "active-classes"
)}
```

### 3. State Management
- **Local state only** (useState) - no global state management
- Modal state passed as props with callbacks
- Toggle/switch patterns: `<button>` with conditional styling (not native `<Toggle>` from Radix)

### 4. Data Visualization
```tsx
// Recharts pattern (see dashboard/page.tsx, governance/page.tsx)
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={riskData}>
    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
    <XAxis dataKey="name" stroke="#9ca3af" />
    <YAxis stroke="#9ca3af" />
    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }} />
    <Bar dataKey="value" fill="#0f766e" radius={8} />
  </BarChart>
</ResponsiveContainer>
```

### 5. Domain-Specific Components

#### Consent Management (`consent/page.tsx`)
- Toggle switches trigger `ConsentImpactModal` before state change
- Show risk levels: `'low' | 'medium' | 'high'` with color-coded badges
- PAI automation panel shows recent mediations (allowed/blocked/prompted)

#### Explainability (`explainable-ai-queries.tsx`)
- Expandable Q&A cards with importance scores
- Pattern: `{ feature, importance, question, answer }[]`

#### Governance (`governance/page.tsx`)
- KPI cards (trust score, disputes, latency)
- Model registry table (version, accuracy, status)
- Ledger explorer with search (immutable audit trail)
- Fairness metrics (false positive/negative by cohort)
- Model drift detection with thresholds

#### Decision Ledger (`decision-ledger.tsx`)
- Immutable records with: `id`, `timestamp`, `actor`, `details`, `ledgerId`, `status`
- Copy ledger ID to clipboard + verify on blockchain link

## Development Workflow

### Running the App
```bash
cd frontend
pnpm install          # Install dependencies
pnpm dev              # Start dev server (http://localhost:3000)
pnpm build            # Production build (ignores TS errors)
pnpm lint             # ESLint
```

### Adding shadcn/ui Components
```bash
# Components already configured via components.json
# Add new components from shadcn/ui:
npx shadcn@latest add [component-name]
```

### Creating New Pages
1. Add folder in `app/[page-name]/page.tsx`
2. Use `'use client'` directive (all pages are client-side)
3. Add route to `components/navigation.tsx` navLinks array
4. Follow layout pattern:
   ```tsx
   <div className="min-h-screen bg-neutral-50">
     <div className="bg-white border-b border-neutral-200">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <h1 className="text-4xl font-bold text-neutral-900 mb-2">Title</h1>
         <p className="text-neutral-600">Description</p>
       </div>
     </div>
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
       {/* Content */}
     </div>
   </div>
   ```

## Domain Terminology

- **PAI (Personal AI Agent)**: User's autonomous agent managing consent and mediating AI actions
- **DCA (Decision Chain Audit)**: Immutable blockchain-style ledger for all AI decisions
- **Consent Impact**: Preview of service degradation when disabling data usage
- **Explainability**: Counterfactual reasoning ("What if income was higher?")
- **Model Registry**: Version tracking with accuracy/fairness metrics
- **Trust Score**: System-wide confidence metric (percentage)
- **Risk Levels**: low/medium/high for data sensitivity and decision risk
- **Ledger ID**: Cryptographic hash for immutable audit trail verification

## Common Tasks

### Adding a New Consent Type
1. Update `ConsentItem` interface in `consent/page.tsx`
2. Add to `consents` state array
3. Ensure risk level badge colors match

### Creating Custom Charts
- Use Recharts components (BarChart, LineChart, PieChart)
- Match color palette: `fill="#0f766e"` (primary), `stroke="#9ca3af"` (neutral)
- Keep height at 300px for consistency

### Implementing Modals
- Use conditional render with backdrop: `{isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-50">...`
- Include X button with `<X size={24} />` from lucide-react
- Use max-w-md for standard modals, max-w-2xl for wide content

### Working with Ledger Data
- All ledger entries must have: `id`, `timestamp`, `actor`, `ledgerId`, `status: 'verified' | 'pending'`
- Show "Immutable Record" badge on verified entries
- Provide "Copy ID" and "Verify on Ledger" actions

## Known Configuration

- TypeScript errors ignored in production builds (`ignoreBuildErrors: true`)
- Images unoptimized (`unoptimized: true` in next.config.mjs)
- No environment variables configured (all data is mocked)
- No backend integration (pure frontend demo)
- React 19.2.0 with new JSX transform (`jsx: "react-jsx"`)

## Best Practices

1. **Always use `cn()` for conditional styling** - never concatenate strings manually
2. **Icons from lucide-react only** - use size={20} or size={24} consistently
3. **Responsive grids**: `grid md:grid-cols-2 lg:grid-cols-3` pattern
4. **White cards on neutral-50 background**: `bg-white rounded-2xl p-8 border border-neutral-200`
5. **Font hierarchy**: text-4xl (h1), text-2xl (h2), text-xl (h3), base (body)
6. **Loading states**: Use `<Skeleton />` from shadcn/ui (already available)
7. **Empty states**: Use `<Empty />` component from ui/ (available in components.json)
8. **Toast notifications**: Use `useToast()` hook for alerts

## AI-Specific Notes

- This is a **demo/prototype** - no real AI models or blockchain
- Focus on UX patterns for explainability, consent, and governance
- Mock data in page components (arrays/objects at top of files)
- All "AI decisions" are hardcoded scenarios
- Ledger IDs are fake hashes (e.g., "LEG-001")
