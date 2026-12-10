# Master Sustainability — Website

React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router v7.

## Pages
| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About the Simulations |
| `/simulations` | Simulation Lite & Demo — Enterprise Level (with interactive mini scenario) |
| `/contact` | Contact Us (`?plan=lite` / `?plan=enterprise` pre-selects the enquiry type) |

## Colour palette — "Education & Coaching"
| Colour | Hex | Use | Share |
| --- | --- | --- | --- |
| White | `#FFFFFF` | Background | 60% |
| Scholar Navy | `#1F2A44` | Text & headings | 25% |
| Bright Amber | `#F59E0B` | Accent & buttons | 10% |
| Button text | `#111111` | Text on amber buttons | — |

One primary (navy) and one accent (amber). Section backgrounds, borders and muted text are
neutral tints of the navy. Defined as Tailwind theme tokens in `src/index.css`
(`navy`, `navy-muted`, `navy-subtle`, `surface`, `line`, `accent`, `ink`).

## Design rules
- **Type:** Newsreader (serif) for `h1`/`h2`, Hanken Grotesk for everything else. Loaded in `index.html`.
- **Radius:** `rounded-xl` (12px) on every card, button and input.
- **No shadows, gradients or icon tiles.** Icons are Lucide line icons in navy, with no background.
- **Amber is for buttons and small marks only**, never text on white (it fails contrast).
- The interactive scenario on the home and simulations pages shares one model: `src/lib/scenario.ts`.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Notes
- The contact form uses React 19 `useActionState` / `useFormStatus`; submission is simulated —
  connect `submitContact` in `src/pages/Contact.tsx` to a real endpoint.
- Placeholder contact details live in `src/data/site.ts`.
- When deploying as a SPA, configure your host to rewrite all routes to `index.html`.
