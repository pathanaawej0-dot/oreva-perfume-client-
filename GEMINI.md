# GEMINI.md - Orevaperfumes Reconstruction

## Project Overview
This project is a high-fidelity reconstruction of the [Orevaperfumes](https://orevaperfumes.myshopify.com/) Shopify store, built as a modern Next.js application. The goal is to replicate the brand's minimalist, luxury aesthetic while providing a performant and responsive user experience.

### Brand Identity
- **Logo:** OREVAPERFUMES (All caps, minimalist)
- **Typography:** Heavy use of Uppercase for headings and CTAs.
- **Tone:** Sophisticated, artistic, emotive.
- **Visual Style:** High contrast (Black/White/Grey), clean layouts, luxury boutique feel.

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Vanilla CSS (CSS Modules & Global CSS)
- **State Management:** React Context / Zustand (for Cart)
- **Images:** Next.js Image component with high-quality placeholders.

## Building and Running
- **Development:** `npm run dev`
- **Build:** `npm run build`
- **Production Start:** `npm run start`
- **Linting:** `npm run lint`

## Development Conventions
- **Styling:** Avoid TailwindCSS. Use Vanilla CSS. Maintain a consistent spacing and high-contrast palette.
- **Typography:** Ensure all headings and product titles are uppercase to match brand identity.
- **Components:** Modularize UI elements (Header, Hero, ProductGrid, ProductCard, Footer).
- **Mock Data:** Use the provided product list (Arvielle, Calyor, Orinox, Vion) with sale pricing (Rs. 799.00).

## Project Structure
- `src/app/`: App router pages and layouts.
- `src/components/`: Reusable UI components.
- `src/styles/`: Global styles and CSS modules.
- `public/`: Static assets and placeholder images.

## Core Features to Implement
- [ ] Responsive Header with Navigation and Cart Drawer.
- [ ] Hero section with "FEATURED PRODUCTS" and "COD AVAILABLE" badge.
- [ ] Product Grid showcasing the perfume collection.
- [ ] "Buy 2 Get 3" promotional logic.
- [ ] Newsletter subscription footer.
