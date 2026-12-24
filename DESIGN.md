# Design — everyday strength

Off-white paper (#f4f4f1), graphite ink (#242623), muted neutral (#60635d), and a dark coaching section (#242823). Bebas Neue headlines and Poppins body type. Strong editorial hierarchy, generous space, fine rules and restrained athletic texture.

One responsive document supports phone, tablet and desktop. Consultation leads the hierarchy. Trainer credentials support an approachable message; posing remains a specialty rather than the main audience.

Preserve the approved small silver intro with muted playback, skip, first-visit-only behavior (localStorage) and reduced-motion handling. No surrounding shadow.

Hero: client-supplied `4EverFitMain.jpg`, showing a coach guiding a client through a dumbbell exercise in the gym. Cropped to a 4:5 portrait composition and retouched with imagegen on 2026-10-22 to balance color and lighting and reduce excess ceiling space. Responsive WebP variants at 480, 800 and 1120 pixels wide plus a JPEG fallback; preserve the portrait frame on phone, tablet and desktop.

Client results: before-and-after pairs at 4:5 (or three tall 8:15 photos, same overall shape) beside a short quote, sides alternating, between "Real life. Real support." and the FAQs. Under them, "See more Before & After Results" opens a dark full-screen carousel (`ResultsGallery.astro`, 3:5 pairs in `site/public/img/gallery/`). Photos get cropping, color balance and background cleanup only; never alter anyone’s body. Text lives in `site/src/config/testimonials.ts`.
