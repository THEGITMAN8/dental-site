# Lumen Dental Studio (demo site)

Design-forward marketing site for a dental practice: **Next.js 16**, **Tailwind CSS v4**, **shadcn/ui** (Base UI), **React Three Fiber** interactive tooth hero, **Framer Motion**, **Lenis** smooth scroll, and **mocked** booking + contact flows.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Swap copy & assets

- **All content**: edit [`lib/content.ts`](lib/content.ts) (hours, address, services, FAQ, map embed URL, team placeholders).
- **Optional GLB**: add `public/models/tooth.glb` and wire `useGLTF` in the tooth scene if you replace the procedural mesh later.
- **Team / gallery images**: currently `picsum.photos` seeds; replace with real photography and update `next.config.ts` `images.remotePatterns` if hosts change.

## Booking & contact

Server actions in [`app/actions/book.ts`](app/actions/book.ts) and [`app/actions/contact.ts`](app/actions/contact.ts) simulate latency only—**no email or database**. Connect Resend, NexHealth, etc., when you go live.

## Structure

- `app/` — routes (`/`, `/services`, `/about`, `/patients`, `/contact`)
- `components/tooth/` — R3F canvas, procedural tooth, hotspots
- `components/sections/` — home sections
- `components/providers/` — UI context + Lenis

## Pull request

This repo snapshot had **no `git remote`** configured, so no GitHub PR was opened automatically. After you add `origin`, push branch `feat/dental-practice-3d-site` and open a PR for review.

## License

Private demo for the `projects` workspace; adjust for your client engagement.
