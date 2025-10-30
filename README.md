# React Advance Store Demo

Demo application for **Advanced React** presentation covering 5 main topics:

1. **Data Fetching & Caching** (React Query)
2. **State Management** (Zustand)  
3. **Performance Optimization** (Memo, Profiling, Lazy Loading)
4. **Authentication & Authorization**
5. **SSR & SEO** (Next.js App Router)

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query
- **Animation**: Framer Motion
- **Mock API**: MSW (Mock Service Worker)
- **TypeScript**: Full type safety

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Demo Flow for Presentation

### 1. **Topic 5: SSR & SEO** 
**Route**: `/` (Homepage Storefront)

- Server Component with async data fetching
- Product data rendered on server
- **Demo**: Right click → "View Page Source" to see full HTML with data
- **Route**: `/products/[id]` for product details with SSG

### 2. **Topic 2: State Management (Zustand)**
**Route**: `/login`

- Login form with demo credentials
- Zustand store for auth state
- Persistent state with localStorage
- **Demo Credentials**:
  - Admin: `admin@store.com` / `admin`
  - Customer: `customer@example.com` / `customer`

### 3. **Topic 4: Authentication & Authorization**
**Route**: `/dashboard` (Protected)

- Next.js Middleware for protected routes
- Axios interceptor for automatic token attachment
- Role-based UI (admin vs customer features)
- **Demo**: Try accessing `/dashboard` without login → redirect to `/login`

### 4. **Topic 1: Data Fetching & Caching (React Query)**
**Route**: `/dashboard` & `/dashboard/orders`

- `useQuery` for fetching orders with caching
- Automatic background refetch
- Loading & error states
- **Demo**: 
  1. Open Network tab
  2. Navigate between dashboard pages
  3. Show instant data from cache
  4. Manual refresh to see background refetch

### 5. **Topic 3: Performance Optimization**
**Route**: `/dashboard/orders`

**Part A: Profiling & Memoization**
- Intentionally heavy `HeavyOrderTable` component
- Filter input causing unnecessary re-renders
- **Demo**:
  1. Open React DevTools Profiler
  2. Type in search input → table re-renders (slow)
  3. Show code: `memo()` wrapper on HeavyOrderTable
  4. Re-profile → table doesn't re-render (gray in profiler)

**Part B: Lazy Loading**
**Route**: `/dashboard/reports`
- `HeavyChart` component with lazy loading
- **Demo**:
  1. Open Network tab
  2. Click "Load Chart" button
  3. Show new chunk being downloaded
  4. Loading state while component loads

### 6. **Bonus Features**

- **Framer Motion**: Smooth animations throughout
- **Self-contained Demo**: MSW for mock API (no backend needed)
- **Responsive Design**: Mobile-friendly with Tailwind
- **Type Safety**: Full TypeScript implementation

## 🔧 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/         # Protected dashboard pages
│   ├── login/             # Auth pages  
│   ├── products/[id]/     # SSG product pages
│   └── page.tsx           # SSR homepage
├── components/            # Reusable components
│   ├── providers.tsx      # React Query provider
│   └── heavy-chart.tsx    # Lazy-loaded component
├── store/                 # Zustand stores
│   └── auth-store.ts      # Authentication state
├── lib/                   # Utilities
│   ├── api.ts            # Axios + interceptors
│   ├── mock-data.ts      # Demo data
│   └── mock-handlers.ts   # MSW handlers
└── middleware.ts          # Route protection
```

## 💡 Key Learning Points

1. **Server Components** for SEO and performance
2. **Zustand** for simple, type-safe state management  
3. **React Query** for smart data fetching & caching
4. **Middleware** for route protection
5. **React.memo** for preventing unnecessary re-renders
6. **Dynamic imports** for code splitting
7. **MSW** for realistic API mocking

## 🎯 Demo Metrics

- **Bundle Size**: Optimized with lazy loading
- **Performance**: React DevTools Profiler ready
- **Type Safety**: 100% TypeScript coverage
- **SEO**: Perfect SSR implementation
- **UX**: Smooth animations + loading states
