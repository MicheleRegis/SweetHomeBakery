
Introduction

This report describes the most appropriate development approach to build a complete commercial version of the prototype website delivered. Considering a small-to-medium-sized project with marketing requirements, online ordering (without complex initial integration), and a strong need for customer interaction, the Agile (iterative) approach is the most suitable.

Methodology Selection: Agile (Hybrid Scrum/Kanban)

Justification:
The business requires rapid delivery of valuable features (product pages, order form, production calendar) and flexibility to adjust prices, texts, and workflows based on customer feedback and local testing. Agile methods allow iterative deliveries, stakeholder evaluation (the confectionery owner), and quick adjustments without having to recreate the entire plan.

Agile Development Cycle Phases and Relevant Activities

Initiation / Discovery (Sprint 0 — 1 week)

Gather requirements with the client: target audience, initial catalog, delivery policies, legal restrictions (allergens).

Create an initial backlog with user stories (e.g., "As a customer, I want to choose the flavor and size of the cake to place an order").

Define deployment environment (hosting, domain, professional email).

Iteration Planning (Sprints — 1 to 2 weeks each)

Prioritize backlog (MVP first: home, menu, contact with validation).

Estimate tasks (hours or story points).

Define acceptance criteria for each story (e.g., form validates name and phone; site is responsive on mobile).

Development (each sprint)

HTML/CSS/JS: reusable components (header, footer, product cards).

Accessibility: alt text for images, proper labels, visible focus, and keyboard navigation.

Implement manual testing per story (cross-browser and responsiveness).

Integrate a simple order system: form submission via email service (third-party) or simple API if available.

Testing / QA (continuous during the sprint)

Functional testing of the form (client-side validation and submission simulation).

Quick usability testing with 3–5 users (feedback on order flow).

Bug fixing and UI/UX refinement.

Client Review / Demonstration (end of each sprint)

Demonstrate delivered features; gather feedback and adjust backlog priorities.

Deployment (continuous delivery)

Automate deployment to staging (e.g., Netlify, Vercel) and production after approval.

Basic monitoring (uptime, form submissions).

Maintenance and Evolution

Plan new features: online payment, order management panel, authentication for returning customers.

Fix emerging issues and perform security updates.

Specific Technical Activities (examples)

Create modular components (CSS with reusable classes; modular JS).

Prepare optimized images (webP versions when possible) and SEO descriptions.

Define privacy and consent policies if personal data is stored.

Implement version control (Git) and simple CI for builds and tests.

Alternative: Plan-Based (Waterfall) Approach — Key Differences

If a plan-based approach were chosen, the project would follow sequential phases: detailed requirements → full design → implementation → testing → delivery. Key practical differences include:

Extensive upfront planning: detailed documentation of requirements and design before any coding. This reduces later changes but makes the project less flexible if the market demands quick adjustments.

Higher risk of client mismatch: features may not align with real user needs discovered only after launch.

Better for stable requirements: if the client already knew the catalog, policies, and payment integrations from the start, waterfall could reduce change management overhead.

Predictable schedule and budget: facilitates fixed-price contracts but may lead to less customer-tailored results.

The images on the website were created using Gemini, with specific prompts designed for the SweetHome Bakery website.

Conclusion and Recommendation

For SweetHome Bakery, the Agile approach is recommended: it allows validation of hypotheses which cake types sell best and which customizations are most popular and delivers value quickly a functional order page. The report delivered with the prototype demonstrates a functional MVP that can evolve through sprints to include payments, an admin panel, and SEO and digital marketing optimizations.