# {{PROJECT_NAME}} - E-Commerce Frontend Specification

## Project Overview
- **Project Name**: ShopFlow E-Commerce
- **Type**: Multi-product e-commerce web application (Frontend)
- **Core Functionality**: Full-featured e-commerce with catalog, cart, checkout, user accounts, and admin dashboard
- **Target Users**: Online shoppers, store administrators

## Tech Stack
- React 18 + Vite
- TypeScript
- Tailwind CSS v3
- React Router v6
- Redux Toolkit + RTK Query
- React Hook Form + Zod
- Headless UI + Heroicons
- react-i18next
- MSW (Mock Service Worker)
- Jest + React Testing Library
- Cypress (E2E)

## Project Structure
```
/apps/web          - Main React application
/packages/ui       - Reusable UI components
/packages/types    - Shared TypeScript interfaces
```

## UI/UX Specification

### Layout Structure
- **Header**: Sticky with search bar, mega menu, cart icon, user menu
- **Main Content**: Fluid container (max-w-7xl)
- **Footer**: Multi-column with links, newsletter, social

### Responsive Breakpoints
- Mobile: 360px+
- Tablet: 768px+
- Desktop: 1024px+
- Wide: 1440px+

### Color Palette
- Primary: #0D9488 (Teal-600)
- Primary Dark: #14B8A6 (Teal-500)
- Secondary: #F59E0B (Amber-500)
- Background: #FFFFFF / #0F172A (dark)
- Surface: #F8FAFC / #1E293B (dark)
- Text: #1E293B / #F1F5F9 (dark)
- Border: #E2E8F0 / #334155 (dark)
- Error: #EF4444
- Success: #22C55E

### Typography
- Font Family: Inter (headings), system-ui (body)
- Headings: h1 (2.5rem/bold), h2 (2rem/semibold), h3 (1.5rem/medium)
- Body: 1rem/line-height-6
- Small: 0.875rem

### Components
- Buttons: Primary, Secondary, Ghost, Danger variants
- Inputs: Text, Email, Password, Search, Textarea
- Cards: Product card, Category card, Order card
- Modals: Dialog, Drawer
- Feedback: Toast, Skeleton, Empty State
- Navigation: Breadcrumbs, Tabs, Pagination
- Data Display: Rating, Badge, Table

## Features

### Core Features
1. **Catalog & Discovery**
   - Home page with hero, categories, deals, trending
   - Category/PLP with filters, sort, pagination
   - Search with debounced autosuggest
   - PDP with gallery, variants, specs, reviews

2. **Cart & Checkout**
   - Cart drawer + full page
   - 3-step checkout (Address → Shipping → Payment)
   - Stripe/Razorpay test integration
   - COD option

3. **Accounts & Orders**
   - Auth (login/register)
   - Profile, addresses, wishlist
   - Order history & detail

4. **Admin**
   - Dashboard with KPIs
   - Product CRUD
   - Order management

### UI/UX Requirements
- Dark mode toggle
- A11y compliant (WCAG 2.1 AA)
- Keyboard navigation
- Responsive from 360px to 1440px+
- Skeleton loaders & empty states
- Toast notifications

## Acceptance Criteria
1. ✓ Home page loads with hero, categories, products
2. ✓ Product search, filter, sort, pagination works
3. ✓ PDP displays with gallery, variants, reviews
4. ✓ Cart operations (add, remove, update qty)
5. ✓ Checkout flow with address, shipping, payment
6. ✓ Auth flow (login/register)
7. ✓ Dark mode toggle works
8. ✓ Responsive design works across breakpoints
9. ✓ Admin dashboard accessible
10. ✓ Code quality: ESLint/Prettier pass

