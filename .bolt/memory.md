# Project memory

## Product intent & audience

- Goal: pixel-perfect recreation of specific website sections from uploaded reference screenshots, built in Next.js + React + TypeScript.
- The uploaded screenshot is the single source of truth; accuracy is prioritized over creative interpretation.
- Current implementation covers a beauty/wellness-brand style page: FAQ/help panel, commitments strip, blog cards, dark newsletter footer, payment details, social links, floating offers tab.
- Audience expects production-quality, responsive output across desktop, laptop, tablet, mobile.

## Brand personality & voice

- Inferred clean, calm, premium lifestyle/wellness aesthetic (lavender tones, perfume still life, skincare imagery, soft product photography).
- Voice of the output UI: helpful and transactional (FAQ answers, newsletter signup confirmation).

## Visual design & UX direction

- Layout: section-based recreation only — no invented headers/footers beyond what the reference shows.
- Palette: lavender FAQ section, dark newsletter footer, light content strips.
- Components: expandable FAQ (accordion), four-value commitments strip, blog card grid, newsletter form with success confirmation, fixed offer tab pinned to right edge, social links, payment method details.
- Responsive: desktop-first fidelity, then adapted for smaller breakpoints without breaking typography, spacing, or image proportions.
- Accessibility & semantics: semantic HTML, working interactive elements, no horizontal overflow.
- Prefer: Lucide React icons, Tailwind utility classes, reusable components.
- Avoid: adding sections/elements not visible in the reference, random placeholder imagery, extra dependencies.

## Decisions, constraints & rationale

- Original assets from the reference were unavailable; licensed stock photography was used as closest visual matches (perfume still life, bathroom skincare, portrait, product flat lay).
- Existing project had a blank starter page and no bundled images; page implemented in a single clean pass after resolving a formatting error on first write.
- Cleanup pass removed an unused icon import; production build verified passing after final edit.
- Interactive behaviors implemented: FAQ expand/collapse, newsletter signup confirmation.

## Open questions & assumptions

- Exact original brand assets/fonts remain unknown; stock substitutes may need replacement if real assets are provided.
- No further sections requested yet; whether the recreated page will expand into a full site is undetermined.
- Assumed Tailwind + shadcn/ui setup is already present in the project template.