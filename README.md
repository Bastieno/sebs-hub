# Seb's Hub website

The site for Seb's Hub, a co-working space in Bodija, Ibadan. Built with Next.js and TypeScript.

## Things you may want to change

| What | Where |
| --- | --- |
| Which home page shows on which day | `src/settings.ts` |
| Prices, hours, plans, contact details, reviews | `src/content.ts` |
| Photos | `scripts/prepare-photos.mjs` makes the sizes in `public/photos` |
| The day and night photos on the power cut page | `node scripts/hero-photo.mjs day.jpg night.jpg` |

### The two home pages

- `/idea-1`, the power cut, shows on most days.
- `/idea-2`, the neon sign, shows on the days and dates listed in `src/settings.ts`.

Both addresses always work, so you can look at either page on any day. A change to the settings goes live when the site is next deployed.

## Inquiry emails

The contact form sends each inquiry by email through [Resend](https://resend.com). Set these in Vercel (Settings, then Environment Variables) and in `.env.local` for your own computer:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | A key from Resend, with sending access only |
| `INQUIRY_TO` | The address that should receive inquiries |
| `INQUIRY_FROM` | Optional. A sender on a domain verified in Resend, such as `Seb's Hub website <hub@example.com>` |

Without `INQUIRY_FROM`, Resend only delivers to the address that owns the Resend account.

This repository is public, so never put these values in the code.

## Running it

```bash
npm install
npm run dev
```

`npm test` checks the prices, the day schedule and the inquiry email. `npm run lint` and `npm run build` should pass before you deploy.
