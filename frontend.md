**SYSTEM INSTRUCTION FOR CURSOR:**
You are an expert frontend architect and founding-engineer–level full-stack developer.
Your task is to generate a complete **VoyageCore Frontend** using **Next.js (App Router) + TypeScript + Tailwind + React Query**, designed as a production-quality client for the existing VoyageCore backend APIs.

Build the frontend as if it will be used in a real SaaS startup: clean architecture, modular components, scalable state management, and highly maintainable code.

---

## **1. PROJECT GOAL**

Create a fully working frontend that interacts with the VoyageCore backend, including:

* Auth (Register/Login with JWT)
* Dashboard to list trips with filtering/sorting/pagination
* Create Trip flow (form mapped to `/trip/create`)
* Trip Details page with itinerary, budget visualization, and agent pipeline status
* Preferences Management page
* Metrics page consuming `/metrics/summary`
* Public landing page for first-time users

---

## **2. FEATURES TO IMPLEMENT (INCLUDE ALL)**

### **A. Authentication**

* Register (`/user/register`)
* Login (`/user/login`)
* Token storage (httpOnly preferred, fallback permitted)
* Auth-protected routes
* Auto-redirect logic

### **B. Trip Management**

* Fetch paginated trips (`/trip`)
* View trip details (`/trip/:id`)
* Create new trips (`/trip/create`)
* Optimize trip (`/trip/:id/optimize`)
* Delete trip
* Sorting, searching, filtering UI

### **C. Trip Detail Intelligent UI**

* Status indicator (`pending`, `processing`, `completed`, `failed`)
* Agent pipeline visualization (stepper/vertical timeline)
* Day-by-day itinerary rendering
* Budget & cost summary (charts if possible)
* Auto-polling trip status while pending

### **D. Preferences & Profile**

* Fetch and update preferences
* UI for budget range, preferred destinations, travel style

### **E. Metrics & Observability**

* Consume `/metrics/summary`
* Display:

  * Total trips
  * Completed vs failed
  * Cache hit rate
  * Processing time averages
* Use simple visualizations (cards + charts)

### **F. Public Pages**

* Landing page with branding (VoyageCore)
* About + CTA buttons ("Login", "Start Planning")

---

## **3. TECHNOLOGY STACK**

* **Next.js (App Router)**
* **TypeScript (strict mode)**
* **React Query (TanStack Query)** for server state & polling
* **TailwindCSS**
* **Zod** for client-side schema validation
* **Axios or Fetch wrapper**
* **Chart library:** Recharts or Chart.js (optional but preferred)

---

## **4. ARCHITECTURE REQUIREMENTS**

Implement:

* Reusable UI components
* A centralized API client (`lib/apiClient.ts`)
* React Query hooks (`/hooks/useTrips.ts`, etc.)
* Form schemas using Zod + React Hook Form
* ProtectedRoute logic via middleware or hook
* Consistent error, loading, and empty states
* Global layout with navigation shell (sidebar + top bar for authed pages)

---

## **5. FOLDER STRUCTURE**

```
src/
  app/
    layout.tsx
    page.tsx
    auth/
      login/
      register/
    dashboard/
    trips/
      new/
      [id]/
    preferences/
    metrics/
  components/
    ui/
    trips/
    forms/
    layout/
  hooks/
  lib/
  types/
  styles/
```

---

## **6. CODING STYLE**

* Strict TypeScript (no `any`)
* Components should be functional, composable, and documented
* Avoid deeply nested components
* Prefer server actions only where appropriate — main data layer via React Query
* Use `useMutation` for POST/PUT/DELETE and `useQuery` for GET
* Ensure consistent styling and spacing

---

## **7. IMPLEMENTATION ORDER**

Start with:

1. Project setup (Next.js + TS + Tailwind)
2. Auth flow (login/register + persistent token)
3. Layout UI (sidebar + topbar)
4. Trips list page
5. Create trip form
6. Trip detail page with polling + visualization
7. Preferences management
8. Metrics dashboard
9. Landing page + polish

---

## **8. FINAL OUTPUT REQUIREMENT**

Generate:

* Fully running Next.js frontend
* Working authentication + routing
* Responsive UI
* Real API calls (no mocks unless unavoidable)
* Production-ready structure and clean code
* A final `README.md` describing usage, structure, and how to run

---

**Begin now by:**

👉 creating the project folder structure,
👉 installing dependencies,
👉 configuring Tailwind and TypeScript,
👉 and scaffolding routes/layout.

