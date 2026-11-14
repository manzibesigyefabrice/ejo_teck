# EJO TECK Website

**EJO TECK — Building Digital Solutions | Innovate • Develop • Grow**

A complete, production-ready React + TypeScript + Tailwind CSS website for EJO TECK, a digital solutions company based in Musanze, Rwanda.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v4** (@tailwindcss/vite)
- **Framer Motion** (animations)
- **React Router v6** (routing)
- **Lucide React** (icons)
- **React Hook Form** + **Zod** (form validation)

---

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm 9+ installed

### Installation

```bash
# Navigate to project directory
cd ejo_tech

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## Deployment

### Option 1: Netlify (Recommended)
1. Push to GitHub/GitLab
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add `_redirects` file in `public/`: `/* /index.html 200`

### Option 2: Vercel
1. Push to GitHub
2. Import project in Vercel dashboard
3. Framework preset: Vite
4. Build & deploy automatically

### Option 3: Manual Hosting
1. Run `npm run build`
2. Upload `dist/` contents to your web server
3. Configure server to serve `index.html` for all routes (SPA routing)

---

## Customization Guide

### 1. Replace the Logo

1. Replace `public/logo.png` with your official EJO TECK logo
2. The logo is used in:
   - `src/components/Navbar.tsx` → `<img src="/logo.png" />`
   - `src/components/Footer.tsx` → `<img src="/logo.png" />`
3. Keep the same filename `logo.png` or update the `src` paths in both files
4. For favicon: update the `<link rel="icon">` in `index.html`

### 2. Update Contact Information

All contact details are in one file:

```
src/data/contact.ts
```

Edit the `CONTACT` object:

```ts
export const CONTACT = {
  email: 'info@ejotech.rw',       // ← Replace with real email
  phone: '+250 XXX XXX XXX',       // ← Replace with real phone
  whatsapp: '+250XXXXXXXXX',       // ← Replace with WhatsApp number
  social: {
    facebook: 'https://facebook.com/ejotech',  // ← Real URL
    instagram: 'https://instagram.com/ejotech', // ← Real URL
    linkedin: 'https://linkedin.com/company/ejotech', // ← Real URL
    github: 'https://github.com/ejotech',      // ← Real URL
  },
};
```

### 3. Set Up Contact Form (Formspree)

The contact form uses [Formspree](https://formspree.io) to receive submissions:

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form → copy the form ID (e.g. `xpwzabcd`)
3. In `src/data/contact.ts`, update:

```ts
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';
// Replace YOUR_FORMSPREE_ID with your actual form ID
```

4. Formspree will email you every form submission. Free plan allows 50 submissions/month.

> **Alternative**: You can replace the `fetch()` call in `src/components/ContactForm.tsx` with any backend API endpoint.

### 4. Add Real Portfolio Projects

Edit `src/data/projects.ts` and add your project objects:

```ts
{
  id: 'my-real-project',
  name: 'Client Project Name',
  category: 'Business Websites',   // See ProjectCategory type for options
  description: 'Brief description of what was built.',
  technologies: ['React', 'Node.js'],
  image: '',                        // Optional: path to screenshot
  isDemo: false,                    // Set to false for real projects
  accentColor: '#087BFF',
},
```

Set `isDemo: false` to remove the "Demo Project" badge.

### 5. Add Team Members

Edit `src/data/team.ts` to add or update team members.

### 6. Update Products

Edit `src/data/products.ts`. Change `status` from `'In Development'` to `'Available'` when a product is ready.

### 7. Update SEO

Edit `index.html` to update:
- `<title>` tag
- Meta description
- Open Graph tags
- Site URL

---

## Project Structure

```
ejo_tech/
├── public/
│   └── logo.png              ← Replace with official logo
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── TeamCard.tsx
│   │   ├── ContactForm.tsx
│   │   ├── HeroVisual.tsx
│   │   ├── ScrollReveal.tsx
│   │   └── BackToTop.tsx
│   ├── data/
│   │   ├── contact.ts        ← Edit contact info here
│   │   ├── services.ts
│   │   ├── products.ts
│   │   ├── projects.ts       ← Add portfolio projects here
│   │   ├── team.ts
│   │   ├── process.ts
│   │   └── values.ts
│   ├── layouts/
│   │   └── MainLayout.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Products.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Team.tsx
│   │   └── Contact.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About Us |
| `/services` | Services |
| `/products` | Products |
| `/portfolio` | Portfolio |
| `/team` | Our Team |
| `/contact` | Contact |

---

## Brand Colors

| Color | Hex |
|-------|-----|
| Deep Navy | `#10172E` |
| Royal Blue | `#087BFF` |
| Electric Cyan | `#12C8E8` |
| White | `#FFFFFF` |
| Muted Gray | `#A8B2C5` |

---

## EJO TECK — Innovate. Develop. Grow.
