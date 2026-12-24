# Changelog

## 2026-12-24 (larger project photos)
- Projects page: project photos now take almost half of each card (about 380px → 550px wide on desktop) and gallery photos are larger; higher-resolution image sizes generated.

## 2026-12-24 (My Skills redesign; new example dashboard)
- My Skills rebuilt as an interactive skills explorer: side menu (horizontal on phones) switching between seven skill panels, deep links (e.g. /skills/#driving), keyboard navigation, previous/next links; searchable and filterable technical toolkit.
- New example dashboard /skills/dashboards/health-services/ (maternal and child health services; fictional districts and facilities; simulated data from scripts/make-health-dashboard-data.py). Replaces the previous learning and coaching dashboard, which has been removed with its preview image.
- Dashboard example links now open in a new tab.

## 2026-12-24 (visitor counter)
- My Skills: removed the "Responsible use of AI" section; building systems renumbered to 7.
- My Skills: removed the "Publishing websites and dashboards" point from Use of GitHub.
- Footer visitor counter. Live site: real recorded visits from 24 December 2026, stored by the free Abacus counting service (abacus.jasoncameron.dev), counted once per browser session. Demo build (PUBLIC_COUNTER_DEMO=1): simulated count starting at 1,647, +1/3/8 per session, labelled as simulated.

## 2026-12-24 (Feedback page removed)
- Removed the Feedback page and its menu link at the owner's request (recoverable from git history, commit f95402e).

## 2026-12-24 (feedback cards; footer)
- Feedback page: client feedback cards (initials avatar, name, message); ten messages stored as drafts in src/data/feedback.ts and shown only once set to 'approved'. Old feedback form and empty notice removed; new "Leave Your Feedback" button opens a dialog that emails feedback for review.
- Footer: smaller bottom band for the copyright line.

## 2026-12-24 (GitHub link removed; Feedback restyle)
- Removed every link to the GitHub profile and repository (footer, social links, structured data, My Skills page, example dashboard). Restore by setting `links.github` in src/data/site.ts.
- Google Scholar, ORCID and LinkedIn links (footer and CV) now open in a new tab.
- Feedback page: rotating spotlight banner of the recommendations with dot controls, two-column cards with alternating teal and gold accents.

## 2026-12-24 (Experience justification)
- Experience page responsibilities justified (employment and field assignments).

## 2026-12-24 (Kafu NbS role correction)
- Kafu catchment nature-based solutions project: removed "Field data supervision in Hoima"; role now statistical analysis and reporting, manuscript collaboration and student research support. Hoima removed from the field-supervision lines on the Experience and CV pages; CV PDF regenerated.
- Kafu NbS project location updated to Hoima and Buhweju.
- Dissertation project: role now states first author of four manuscripts from the dissertation, in preparation.

## 2026-12-24 (compact page banners)
- Blue page banner on all inner pages made compact (desktop height about 350px → 225px): smaller heading and padding, smaller decorative ring (hidden on phones), thin gold line beneath.

## 2026-12-24 (feedback page, About justification)
- New Feedback page (/feedback/, in the menu): ten "Why work with me" reasons shown in a new random order on each visit; a section for client and collaborator feedback (empty until real, permitted feedback is added in src/data/feedback.ts); a feedback form that sends privately by email, then clears and hides.
- About page biography paragraphs justified.

## 2026-12-24 (home stats and biography)
- Home page headline numbers now count up when they come into view (static for reduced-motion users); modules taught updated from 5 to 8 to match the Teaching page.
- Academic biography on the publications page expanded to four justified paragraphs.
- Master of Biostatistics now stated in the opening lines of the home page, About page and publications biography, the site description and the structured data (hasCredential).

## 2026-12-24 (CV)
- CV page text justified (with hyphenation); CV strengthened with a two-paragraph professional profile, core competencies, a leadership and management section, selected research projects and additional skills; header adds "Research Team Leader".
- Public CV PDF regenerated (8 pages; still no phone number).

## 2026-12-24 (My Skills)
- New "My Skills" page (/skills/): dashboards, GitHub, graphic design, novel writing, scientific writing, Class B driving, responsible use of AI, building systems and applications, plus the technical toolkit.
- Example interactive dashboard (/skills/dashboards/survey-monitoring/, synthetic data) with a step-by-step guide, filters, drill-down, table views and CSV export; matching PDF snapshot in public/dashboards/ (regenerate with scripts/make-dashboard-pdf.py).
- Ribbon restyled: navy–teal band with gold stars to match the site.

## 2026-12-24 (later)
- Expanded responsibilities for every employment role and field assignment (field assignments now listed as bullet points).
- Teaching modules list updated to include Language Programming, Stochastic Modelling and Biostatistics and Epidemiology.
- Added WhatsApp contact (+256 767 866 360) to the Contact page and footer; the CV PDF still omits phone numbers.
- Added a scrolling announcement ribbon on every page inviting visitors to ask for support with projects, research and dissertations (links to Contact; pauses on hover; static for reduced-motion users).

## 2026-12-24
- Master of Biostatistics shown as completed (2024–2026); graduation added to milestones; biographies updated.
- Maternal and reproductive health project retitled as the Master of Biostatistics dissertation, with a new photo.
- New photos for the Kafu nature-based solutions and clinical-trials evidence synthesis projects.
- Removed the honours class from the BSc entry and the division from the UCE entry.
- Regenerated the public CV PDF.

## 2026-12-16
- Added project: Improving Freight Flow and Predictability on Uganda’s Northern Corridor (Nov 2026; statistician and field team lead, Elegu and Kamdini), with three weigh-station photos.
- Marked Kampala–Kasese floods and health, Kisoro heat wave, Urban Futures, Kafu nature-based solutions and maternal health projects as completed.
- Changed “Part-Time Lecturer” to “Lecturer – Statistics”; removed the Mustib Statistical Consultancy role.
- Regenerated the public CV PDF.

## 2026-12-05
- GDN Working Paper 119 links now open GDN’s new paper page (the DOI currently resolves to a GDN 404).

## 1.0.0 — 2026-11-19
- First version: Home, About (with education), Research & Publications (filterable, searchable), Projects, Experience, Services, Teaching, Skills, Achievements, CV (web + PDF), Contact, 404.
- Content drawn from the CV and research profile (November 2026); publication metadata verified against Crossref and journal pages.
- SEO: sitemap, robots.txt, canonical URLs, Open Graph image, Schema.org Person and ScholarlyArticle data.
- GitHub Actions workflow for build, link check and Pages deployment.
