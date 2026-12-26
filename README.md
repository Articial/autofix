# Autofix — Integrated Vehicle Repair Dashboard

An automotive workshop management prototype that brings customer records, vehicle service work, mechanics, inventory and supplier workflows into a role-based dashboard. It demonstrates how an independent repair business could coordinate work orders, parts procurement and service administration from a single interface.

## What it demonstrates
- Owner, mechanic, supplier and customer views with role-based navigation.
- Customer and vehicle records.
- Service job tracking, mechanic dashboard and inventory management.
- Procurement, contracts and activity log views.
- Customer portal with vehicle list, problem submission, service history and profile.

## Workflow architecture

```mermaid
flowchart TD
    A["Landing page / demo sign-in"] --> B["React application role state"]
    B --> O["Owner: workshop overview"]
    B --> M["Mechanic: assigned service work"]
    B --> S["Supplier: procurement"]
    B --> C["Customer: vehicles and service requests"]
    O --> W["Service, inventory, contracts and activity views"]
    M --> W
    S --> W
```

The role-based UI demonstrates how repair operations could be organized. It uses local prototype navigation and mock data, so the diagram describes UI capabilities rather than a production authorization model.

## Demo walkthrough

1. Start the application locally using the instructions below.
2. From the landing page, open sign-in and select the fictional owner account listed in the demo UI.
3. Explore the overview, customer and vehicle records, service jobs, inventory and procurement.
4. Sign out and use the fictional mechanic, supplier or customer account to compare role-specific screens.

Use only the built-in fictional examples for screenshots. Do not deploy the demo authentication as a real login system. Review the committed environment configuration before sharing or deploying; real secrets must be kept out of Git.

## Development
The application lives in `Manajemenproyek-main/`.

```sh
cd Manajemenproyek-main
npm install
npm run dev
```

Create a production build with `npm run build`.

**Stack:** React, TypeScript, Vite and Radix UI components; the dependency manifest also includes Supabase-related tooling. The current sign-in flow uses hard-coded fictional demo users in the frontend; this is not production authentication. Database persistence and deployment are not established by the prototype.

## Project website
[Autofix preview](https://autofix-coral.vercel.app) (repository metadata; current availability unverified).

## Design source
[Integrated Vehicle Repair Dashboard — Figma](https://www.figma.com/design/B5FHLpQGKjwhbDAQ6uVL71/Integrated-Vehicle-Repair-Dashboard).
