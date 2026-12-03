# Mithuru Engineers — Firebase Setup & Vercel Deployment Guide

## 1. Firebase Project Setup

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project (e.g. `mithuru-engineers`).
2. **Authentication**:
   - Navigate to **Build -> Authentication -> Sign-in method**.
   - Enable **Email/Password**.
   - Do **not** enable anonymous or public self-registration in the app; admin accounts are provisioned via Firebase Admin SDK.
3. **Cloud Firestore**:
   - Navigate to **Build -> Firestore Database** and create the database in Production mode (choose `asia-south1` or `asia-southeast1` for low latency in Sri Lanka).
4. **Firebase Storage**:
   - Navigate to **Build -> Storage** and enable the default storage bucket.
5. **Client Web App Credentials**:
   - Go to **Project Settings -> General -> Your apps -> Add Web App**.
   - Copy `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, and `appId` into `.env.local` (or Vercel Environment Variables).
6. **Firebase Admin SDK Service Account**:
   - Go to **Project Settings -> Service accounts -> Generate new private key**.
   - Extract `project_id`, `client_email`, and `private_key` into:
     - `FIREBASE_ADMIN_PROJECT_ID`
     - `FIREBASE_ADMIN_CLIENT_EMAIL`
     - `FIREBASE_ADMIN_PRIVATE_KEY` (keep `\n` escaped in `.env.local` or paste cleanly into Vercel)
     - `FIREBASE_ADMIN_STORAGE_BUCKET`

## 2. Deploy Security Rules

Using the Firebase CLI (`npm install -g firebase-tools`):

```bash
firebase login
firebase use <your-project-id>
firebase deploy --only firestore:rules,storage
```

Security rules files included in the repository:
- `firestore.rules` — Public read-only access for `Active` products, services, gallery items, and `websiteSettings`; admin-only write access; server-only creation for `inquiries` and `quotations`.
- `storage.rules` — Public read access for `/products/**`, `/services/**`, `/gallery/**`, `/branding/**`; admin-only image uploads validated to JPEG/PNG/WebP under 5 MB.

## 3. Provision Admin User & Seed Initial Data

Ensure `.env.local` has your Firebase Admin credentials and `INITIAL_ADMIN_EMAIL` / `INITIAL_ADMIN_PASSWORD`:

```bash
npm run create-admin
npm run seed
```

- `npm run create-admin` creates or updates the Firebase Auth user and writes the corresponding `admins/{uid}` document with `role: "super_admin"`.
- `npm run seed` initializes `websiteSettings/main` and populates starter entries in `products`, `services`, and `gallery` if those collections are empty.

## 4. Official Company Logo

To preserve the official Mithuru Engineers logo artwork at its exact proportions and colors:
- Either place your logo image at `public/images/logo/mithuru-logo.png` before deploying, **or**
- Log into `/admin/settings`, upload the logo under **Official Company Logo**, and click **Save Company Settings**.

## 5. Deploying to Vercel

1. Push your repository to GitHub (confirm `.env.local` and any service-account JSON files are **not** tracked by git).
2. Import the repository in [Vercel](https://vercel.com/).
3. Add all environment variables from `.env.example` in **Vercel Project -> Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://mithuruengineers.lk`)
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `FIREBASE_ADMIN_PROJECT_ID`
   - `FIREBASE_ADMIN_CLIENT_EMAIL`
   - `FIREBASE_ADMIN_PRIVATE_KEY`
   - `FIREBASE_ADMIN_STORAGE_BUCKET`
4. Deploy! Vercel will run `next build` and serve the full Next.js App Router website and API routes.
5. After deployment, add your production domain to **Firebase Console -> Authentication -> Settings -> Authorized domains** so admin login and password reset emails work on your live domain.
