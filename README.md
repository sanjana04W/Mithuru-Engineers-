# Mithuru Engineers — Business Website & Admin Management System ⚙️

A full-stack Next.js (App Router) + TypeScript + Tailwind CSS + Firebase application for **Mithuru Engineers**, a Sri Lankan industrial machinery manufacturer specializing in machinery for the coir dust and fibre industry, hydraulic pressing solutions, and machinery repair services.

## Features

### Public Business Website
- **Homepage (`/`)**: Hero banner, About preview, dynamic Featured Products showcase, dynamic Engineering Services, Why Choose Us, dynamic Gallery preview, Call-to-Action, and corporate footer.
- **About Us (`/about`)**: Company profile, manufacturing capabilities, coir industry solutions, mission, and vision (editable via CMS).
- **Machinery Catalog (`/products` & `/products/[slug]`)**: Category filtering, keyword search, multi-image galleries, technical specifications (when provided), related machinery, direct quotation links, and prefilled WhatsApp inquiry links.
- **Engineering Services (`/services`)**: Dynamic services managed from the admin dashboard with direct inquiry and WhatsApp options.
- **Gallery (`/gallery`)**: Category-filtered image portfolio with full-screen lightbox preview.
- **Contact Us (`/contact`)**: Direct phone (`tel:`), WhatsApp (`+94703333191`), email, Facebook link, Google Maps location view, and validated customer inquiry form saved to Cloud Firestore.
- **Get a Quote (`/quote`)**: Dynamic product selector, quantity input, Zod validation, reference ID generation (`QUO-...`), and Firestore persistence.

### Secure Admin Dashboard & CMS (`/admin`)
- **Authentication (`/admin/login`)**: Firebase Authentication email/password sign-in verified server-side via HttpOnly session cookies and Firestore `admins` collection role checks (no public registration).
- **Dashboard Overview (`/admin/dashboard`)**: Real-time statistics from Firestore, Recharts monthly inquiry/quotation bar chart, inquiry status breakdown, recent inquiries/quotations/products, and quick actions.
- **Product Management (`/admin/products`)**: Full CRUD, multi-image uploads to Firebase Storage (`/products/`), status toggles, featured toggles, specifications builder, and features builder.
- **Services Management (`/admin/services`)**: Full CRUD, image upload (`/services/`), display ordering, and status toggles.
- **Gallery Management (`/admin/gallery`)**: Single and bulk multi-image uploads to Firebase Storage (`/gallery/`), file validation (JPEG/PNG/WebP up to 5 MB), category management, and safe Storage deletion.
- **Inquiries & Quotations (`/admin/inquiries`, `/admin/quotations`)**: Search, status & date filtering, detail view, status updates, internal admin notes, and one-click `tel:` and WhatsApp follow-up.
- **Website Content CMS (`/admin/content`)**: Edit Homepage, About Us, Footer, and SEO settings without code changes.
- **Settings (`/admin/settings`)**: Manage company contact details, upload the official company logo (`/branding/`), and manage admin profile/password reset.

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your Firebase Client and Firebase Admin SDK credentials.

3. **Create the initial administrator account**:
   ```bash
   npm run create-admin
   ```

4. **Seed initial website settings, products, services, and gallery items**:
   ```bash
   npm run seed
   ```

5. **Add the official Mithuru Engineers logo**:
   - Place the logo file in `public/images/logo/mithuru-logo.png`, **or**
   - Upload it in the Admin Dashboard at `/admin/settings` -> Company Logo.

6. **Run the development server**:
   ```bash
   npm run dev
   ```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete Firebase setup, security rules deployment, and Vercel deployment instructions.
