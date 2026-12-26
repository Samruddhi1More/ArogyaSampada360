# Arogya Sampada 360°

English marketing website for Arogya Sampada 360°, a Pune-based registered trust and wellness community.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vercel

## Local setup

```bash
npm install
cp .env.example .env.local
```

Add your Unsplash access key to `.env.local`:

```bash
UNSPLASH_ACCESS_KEY=your_access_key
```

The Unsplash key is used only on the server for temporary photography. If the key is missing or the API fails, the site uses local placeholders.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — run the production server
- `npm run lint` — lint the project

## Deploy on Vercel

1. Import the GitHub repository `Samruddhi1More/ArogyaSampada360`.
2. Add `UNSPLASH_ACCESS_KEY` in the Vercel project environment variables.
3. Deploy.

Do not commit `.env.local` or any API keys.

## Content notes

- Public contact currently uses Instagram `@aarogyasampada360`.
- No street address or phone number is published until the trust confirms them.
- Health pages include an educational disclaimer.
- Temporary photos come from Unsplash and should be replaced with real community photography.
