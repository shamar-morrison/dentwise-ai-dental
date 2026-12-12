# DentWise AI

DentWise AI is a modern, AI-powered dental practice management application designed to streamline patient interactions and administrative tasks. It features a comprehensive patient dashboard, appointment management system, and an advanced AI voice assistant powered by Vapi AI for natural language interactions.

## Features

- **Patient Dashboard**: A centralized hub for patients to view their appointments, history, and profile.
- **Appointment Management**: Easy scheduling and management of dental appointments.
- **Admin Portal**: Dedicated interface for practice administrators to manage the system.
- **AI Voice Assistant**: Integrated voice assistant (Vapi AI) that allows patients to interact with the system using natural language for advice and guidance.
- **Secure Authentication**: Robust user authentication and management using Clerk.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS and Shadcn UI components.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router), built with [vinext](https://github.com/cloudflare/vinext)
- **Hosting**: [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Database**: [Neon](https://neon.com/) (via [Prisma ORM](https://www.prisma.io/))
- **Authentication**: [Clerk](https://clerk.com/)
- **AI & Voice**: [Vapi AI](https://vapi.ai/)
- **Email**: [Resend](https://resend.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) / [Shadcn UI](https://ui.shadcn.com/)

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, pnpm, or bun

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd dentwise-ai-dental
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root directory and add the following variables. You will need to obtain API keys from the respective services.

    ```env
    # Database
    DATABASE_URL="postgresql://..."

    # Clerk Authentication
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
    CLERK_SECRET_KEY="sk_test_..."

    # Vapi AI
    NEXT_PUBLIC_VAPI_API_KEY="your-vapi-public-key"
    NEXT_PUBLIC_VAPI_ASSISTANT_ID="your-vapi-assistant-id"

    # Resend Email
    RESEND_API_KEY="re_..."

    # App
    NEXT_PUBLIC_SITE_URL="http://localhost:3001"
    ADMIN_EMAIL="you@example.com"
    ```

4.  **Setup the database:**

    Generate the Prisma client and push the schema to your database.

    ```bash
    npx prisma generate
    npx prisma db push
    ```

5.  **Run the development server:**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3001](http://localhost:3001) with your browser to see the result. The dev server runs the app in workerd, the same runtime as production.

## Deploying to Cloudflare Workers

The app runs on Cloudflare Workers via [vinext](https://github.com/cloudflare/vinext). Worker settings live in `cloudflare.config.ts`.

1.  **Sign in** (once per machine):

    ```bash
    npx cf auth login
    ```

2.  **First deploy only, upload the server secrets.** Put `DATABASE_URL`, `CLERK_SECRET_KEY`, `RESEND_API_KEY` and `ADMIN_EMAIL` in a dotenv file outside the repo, then:

    ```bash
    npm run build
    npx cf deploy --prebuilt --secrets-file /path/to/worker-secrets.env
    ```

    Secrets persist across deploys. To change one later, run the same command with the new value.

3.  **Every deploy after that:**

    ```bash
    npm run deploy
    ```

`NEXT_PUBLIC_*` variables are baked in at build time from `.env`, so rebuild and redeploy after changing them.

To preview the production build locally: `npm run build && npm start`.

## Learn More

To learn more about the technologies used in this project, check out the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Vapi Documentation](https://docs.vapi.ai/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
