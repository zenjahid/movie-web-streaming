# Project Context for Qwen Code

## Project Overview

This is a Next.js 15 application named "MovieApp" that serves as a movie browsing platform. It fetches data from The Movie Database (TMDB) API to display popular movies. Users can search for movies, view details, and manage a list of favorite films. The application also includes user authentication via Supabase and has an admin section for managing content.

Key technologies used:
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, shadcn/ui
- **State Management**: React Context API (for favorites)
- **Authentication**: Supabase Auth
- **Data Fetching**: Native `fetch` API for TMDB
- **Deployment**: Vercel (configured)

## Project Structure

- `src/app`: Main application pages and layouts using Next.js App Router
- `src/components`: Reusable UI components (e.g., MovieCard, Header, AuthModal)
- `src/context`: React context providers (e.g., FavoritesContext)
- `src/hooks`: Custom React hooks (e.g., useAuth)
- `src/lib`: Utility functions, types, and Supabase client setup
- `public`: Static assets
- `docs`: Documentation files

## Building and Running

### Prerequisites
- Node.js (version not specified, but compatible with Next.js 15)
- npm, yarn, pnpm, or bun
- TMDB API Key
- Supabase project (URL and Anon Key)

### Environment Variables
Create a `.env.local` file with the following variables:
```
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000 (for development)
GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key
```

### Development
To start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production
To build the application for production:
```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
```

To start the production server:
```bash
npm start
# or
yarn start
# or
pnpm start
# or
bun start
```

### Linting
To run the linter:
```bash
npm run lint
# or
yarn lint
# or
pnpm lint
# or
bun lint
```

## Development Conventions

- **Component Structure**: Components are typically placed in `src/components`. They use TypeScript interfaces for props and are styled with Tailwind CSS.
- **Data Fetching**: Movie data is fetched client-side from the TMDB API in components like `MovieList`.
- **State Management**: Application state like user favorites is managed using React Context (`FavoritesContext`).
- **Authentication**: Authentication is handled by Supabase Auth, with a custom `useAuth` hook and an `AuthModal` component.
- **Routing**: Uses Next.js App Router with files in `src/app` defining routes.
- **UI Library**: Uses shadcn/ui components built on Radix UI primitives.
- **Styling**: Uses Tailwind CSS for utility-first styling.
- **Icons**: Uses `lucide-react` for icons.
- **Fonts**: Uses `next/font` to optimize and load the Geist font.

## Key Features

- Browse popular movies from TMDB
- Search for movies
- View movie details
- User authentication (sign up, sign in, sign out)
- Favorite movies management
- Dark/light theme toggle
- Admin section for authorized users
- User profile management with avatar upload