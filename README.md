# Wuami Fita

A simple web application for taking surveys on "who am I for you". Built with Next.js, shadcn/ui, and Prisma.

## Features

- Simple survey form with a single text input
- View all submitted responses
- Clean, modern UI with Tailwind CSS
- SQLite database for storing responses
- Responsive design

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   npm run db:push
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Prisma Studio for database management

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── submit/route.ts    # API endpoint for submitting responses
│   │   └── responses/route.ts # API endpoint for fetching responses
│   ├── responses/
│   │   └── page.tsx           # Page to view all responses
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Main survey page
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── survey-form.tsx        # Survey form component
│   └── responses-list.tsx     # Responses display component
└── lib/
    └── utils.ts               # Utility functions
```

## Database Schema

The application uses a simple SQLite database with one table:

- `SurveyResponse`: Stores survey responses with id, response text, and creation timestamp

## Contributing

Feel free to submit issues and enhancement requests!
