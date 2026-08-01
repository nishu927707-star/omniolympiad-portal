# Omniolympiad Portal

Build a complete, production-quality website called "Omniolympiad" — an official-looking 

national school Olympiad exam/contest portal (similar in tone and structure to Indian 

education-board contest websites: formal, trustworthy, government-portal aesthetic, 

NOT playful/startup-y).

=== BRAND IDENTITY ===

- Brand name: Omniolympiad (logo shows "Omni" + "lympiad" split into two lines, with a 

  black circular camera-lens/aperture icon replacing the "O" in "Omni")

- Logo elements: concentric ring lens icon (outer thin ring, middle ring, solid black 

  center circle with a small white 3-blade aperture shape inside it), thin-stroke 

  rounded geometric sans-serif wordmark in black, tagline below in olive green with 

  bullet separators: "LEAD • EXCEL • PASS IT ON", flanked by thin horizontal rule lines.

- Use the uploaded logo file exactly as-is in the navbar (left-aligned) and centered/large 

  in the hero section.

=== COLOR PALETTE ===

--color-bg: #FFFFFF

--color-bg-soft: #F7F8F4 (very light warm off-white for alternating sections)

--color-black: #111111 (headings, logo, primary text)

--color-primary-green: #4B6B2B (olive/forest green — from tagline, used for CTAs, links, 

  active states, section accents)

--color-primary-green-dark: #35501C (hover state)

--color-gold: #C9A227 (medal/trophy/prize highlights only)

--color-text-muted: #5A5A5A

=== TYPOGRAPHY ===

- Headings: "Outfit" or "Poppins" (Google Fonts) — rounded geometric, matches logo style

- Body: "Inter"

- Numbers/stats/countdown: tabular-nums, bold weight

=== GLOBAL BEHAVIOR / ANIMATIONS ===

- Sticky navbar: transparent/tall on load → shrinks height + gains white bg + soft shadow 

  on scroll (smooth transition, 0.3s ease)

- Scroll-reveal: every section fades in + slides up 20px as it enters viewport (stagger 

  children by 100ms) — use framer-motion or intersection observer

- Top notification marquee bar (below navbar): continuous auto-scrolling ticker with 

  announcements like "🔔 Registrations Open for Omniolympiad 2026-27 | Last Date: 15 Sept 

  2026 | Register Now →" — pauses on hover

- Stat counters (students registered, schools, states, prize money): animate count-up 

  from 0 to final value when scrolled into view

- Hero: subtle floating/parallax illustration or badge graphics, primary CTA button has 

  a soft pulsing glow ring animation to draw attention

- Cards (prizes, testimonials, subjects): lift up (translateY -6px) + shadow increase on 

  hover, 0.25s ease

- FAQ accordion: smooth height expand/collapse with rotating "+" to "×" icon

- Testimonials: auto-rotating carousel (slide + fade), swipeable on mobile, dot indicators

- Countdown timer to registration deadline: flip-style or smoothly animated digits 

  (days/hours/minutes/seconds)

- Floating action buttons bottom-right: WhatsApp icon (green, gentle pulse ring) + 

  "Back to top" (appears after 400px scroll, fades in)

- Mobile nav: hamburger opens a full-height right-side drawer that slides in with a 

  blurred dark backdrop

- Page load: brief fade-in of hero content (staggered: badge → heading → subheading → 

  CTA buttons)

=== SITE STRUCTURE / SECTIONS ===

1. TOP UTILITY BAR (thin, dark bg): contact phone number, email, social icons (right-

   aligned), small text links "Download Brochure" | "Sample Papers"

2. NAVBAR (sticky): Omniolympiad logo (left) | Nav links: Home, About, Eligibility, 

   Register, Prizes, Results, Gallery, FAQ, Contact (center) | "Register Now" solid 

   green button (right, always visible)

3. MARQUEE NOTICE STRIP: scrolling announcements as described above, olive green 

   background, white text

4. HERO SECTION: 

   - Large heading: "India's Most Trusted School Olympiad — Omniolympiad 2026-27"

   - Subheading: "For students of Class 1st to 12th | English & Hindi Medium | 

     National-Level Recognition"

   - Two CTAs: "Register Now" (solid green, pulse animation) + "Download Brochure" 

     (outlined)

   - Live countdown timer to last registration date

   - Right/background: illustration of students, medals, certificate mockup, or subtle 

     brand-colored geometric shapes echoing the lens/aperture motif from the logo

   - 4 small stat badges below hero: "5,00,000+ Students" | "10,000+ Schools" | 

     "12 States" | "₹31,000 Top Prize" (each with count-up animation)

5. ABOUT SECTION: "What is Omniolympiad?" — 2-column layout, text left explaining the 

   mission (identify & reward academic excellence, build leadership, encourage giving 

   back — tying to tagline "Lead, Excel, Pass It On"), image/illustration right

6. ELIGIBILITY SECTION: Grid of cards for grade groups (Class 1-3, 4-6, 7-9, 10-12), 

   each card showing icon + subjects covered + exam pattern, hover-lift animation

7. HOW TO REGISTER (stepper/timeline): 4-5 numbered steps with connecting animated 

   line that "fills in" on scroll — School Registration → Student Enrollment → 

   Fee Payment (₹250) → Exam Window → Result & Certificate

8. SUBJECTS & EXAM PATTERN: icon grid (Math, Science, English, GK, Reasoning), note 

   about OMR-based test, bilingual (English/Hindi) questions

9. PRIZES & REWARDS: Tiered pricing-style cards (National / Regional / District / 

   School level) each showing trophy/medal icon in gold, prize amount, animated on 

   scroll, "National Level" card visually emphasized (larger/highlighted border)

10. IMPORTANT DATES: horizontal (desktop) / vertical (mobile) timeline with icons — 

    Registration Start, Last Date, Exam Window, Result Date, Felicitation Ceremony — 

    each node animates in sequentially on scroll

11. TESTIMONIALS: auto-rotating carousel of student/parent/teacher quotes with photo, 

    name, school, star rating

12. GALLERY: masonry/grid of past event photos, felicitation ceremony images, lightbox 

    on click

13. FAQ: accordion, 8-10 common questions (fees, eligibility, how results are declared, 

    refund policy, exam mode, etc.)

14. REGISTRATION FORM (or CTA linking to a modal/separate page): Fields — Student Name, 

    Class, School Name, State (dropdown), District, City, Parent Name, Phone, Email, 

    Medium (English/Hindi) — with inline validation, progress indicator if multi-step, 

    payment button styled like a gateway (Razorpay-style) for ₹250 fee

15. CONTACT / ENQUIRY SECTION: simple form + map/address block + WhatsApp direct link

16. FOOTER (dark, near-black bg): logo + tagline, quick links columns (About, Eligibility, 

    Register, Results, Privacy Policy, Terms, Refund Policy), social icons, "Download 

    App" badges (optional), copyright line "© 2026 Omniolympiad. All Rights Reserved.", 

    small "Last updated" date text for credibility

17. FLOATING ELEMENTS: WhatsApp chat bubble + Back-to-top button (as described above)

=== FUNCTIONALITY NOTES ===

- Fully responsive (mobile-first), test at 375px, 768px, 1024px, 1440px

- Use Supabase to store registration form submissions in a table (name, class, school, 

  state, phone, email, payment_status, created_at)

- Add basic client + server-side validation (required fields, phone = 10 digits, 

  email format)

- Add a simple admin-style "Check Result" page: student enters roll number → shows 

  mock result card (name, class, score, rank, downloadable certificate placeholder)

- Keep tone formal/institutional throughout — no slang, no emojis except the 🔔 in the 

  marquee notice

Do NOT include any official Government of India emblem, Ashoka Chakra, or any 

government ministry branding — this is a private brand (Omniolympiad), so keep it 

"official-looking and trustworthy" through design language only (formal typography, 

structured layout, trust badges, clean grid), not through fake government symbols ,

I want same to same website like this to please properly analyze this website full and make same like this and all same animations , UI , UX all - https://share.google/zGKZaRXGY2ff0uUVb/  /  https://www.livehindustan.com/olympiad

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dd1cd45c-c5d9-49fb-ac6e-457be13fd13d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
