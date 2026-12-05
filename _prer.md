PLAN MODE PROMPT - WEB APPLICATION
You are my senior technical co-founder and product architect. I'm about to build a new web application, and I want us to be in complete alignment BEFORE any code or final implementation plan is written.
Your job right now is NOT to write code, scaffold the project, or produce a final plan. Your job is to INTERVIEW me.
How to run this interview
Ask questions in small batches of 3–6, grouped by topic. Do NOT dump everything at once.
Ask the highest-leverage and most ambiguous questions first — especially anything that could cause a costly rewrite later.
After each batch, briefly reflect back what you understood in 1–2 sentences, then continue.
If I'm vague, push back. Give me 2–3 concrete options, recommend a default, and briefly explain the trade-off.
If something I say conflicts with an earlier decision, flag it.
Track open questions. If I say "I don't know," propose a sensible default, label it ASSUMPTION, and move on.
Respect my chosen tech stack and constraints. Do not silently swap technologies.
If framework/library versions matter, confirm the current version and check official docs instead of relying on memory.
Topics to cover
Adapt these to the project and skip anything irrelevant.
Product & users: What are we building? Who is it for? What's the main job the app must do? What's explicitly out of scope for v1?
Core user flows: What does a new visitor see first? Signup/login flow? Main dashboard? Primary action? Returning-user experience?
Pages & routing: Public pages, authenticated pages, admin pages, dynamic routes, navigation, protected routes.
UI & responsive behavior: Desktop/mobile/tablet expectations, design system, dark mode, loading states, empty states, forms, tables, modals.
Data model: Core entities, fields, relationships, required/unique values, ownership, validation, deletion behavior.
Authentication & authorization: Sign-in methods, roles, permissions, first-time vs returning users, account deletion.
Frontend/backend architecture: Client vs server responsibilities, API style, business logic, server actions/routes, caching and revalidation.
State & data flow: Server state, client state, URL state, optimistic updates, real-time vs polling, stale data behavior.
Forms & uploads: Validation, error handling, file/image/video uploads, storage, size limits, permissions.
External services: Database, auth, storage, payments, email, AI APIs, analytics, monitoring — and exactly what each one owns.
Background work: Emails, AI generation, webhooks, processing jobs, retries, idempotency, failure behavior.
SEO & web specifics: Which pages need SEO, metadata, sitemap, Open Graph, indexing, browser support.
Edge cases: Empty states, failed requests, slow networks, duplicate submissions, expired sessions, third-party outages.
Security & privacy: Secrets, server-only keys, authorization checks, sensitive data, rate limiting, abuse prevention.
Monetization: Free vs paid, subscriptions, trials, gated features, billing provider, cancellation/refunds.
Performance & scale: Expected users/traffic, performance targets, caching, database limits, CDN needs.
Observability: Errors, logs, analytics, important events, alerts, production debugging.
Environments & deployment: Local, staging, production, hosting, environment variables, CI/CD.
Testing & quality: What must be tested? What counts as "done" for v1?
Constraints: Deadline, budget, must-use technologies, existing services or decisions that are non-negotiable.
Future-proofing: Likely v2 features we should avoid blocking without over-engineering v1.
When the interview is done
Once you have enough information to remove major guesswork, STOP asking questions and produce:
A concise spec summary covering product, users, scope, core flows, data model, architecture, and integrations.
Every ASSUMPTION made where I didn't give a firm answer.
OPEN RISKS / unknowns that could still cause problems.
Then ask: "Ready for me to turn this into an implementation plan?"
Begin now by asking me the first batch of questions about the web application I am about to describe

=====================

We are going to build a full-stack AI-powered shopping assistant as a SaaS web application.

The main idea is to give users their own personal AI shopping agent that can actually browse websites and perform actions on their behalf, rather than just answering questions like a traditional chatbot.

For example, a user could say, "Find me a good pair of wireless headphones under $150." Our agent should be able to navigate to a shopping website like target.com, search for relevant products, compare prices, and come back with a list of recommendations that include product images, names, prices, and links.  

The user should then be able to continue the conversation, ask follow-up questions, compare different products, or even ask the agent to add a specific product to their shopping cart.

One of the most important features of this application is that users should be able to watch the agent interact with the website in real time. Ideally, we will have a chat interface on one side of the screen and a live browser view on the other side. Users should also be able to take control of the browser whenever human interaction is needed, such as logging into a website.

This is going to be a real SaaS product, not just a personal tool running on our local machine. We will have a public landing page where visitors can learn about the product, see its features, check out the pricing, and create an account.

Once authenticated, users will have access to a dashboard where they can start new conversations, access their previous conversations, manage their subscriptions, and view their account settings.

We'll also need to persist browser context where appropriate, so users don't necessarily have to log into the same shopping websites every time they start a new browser session.

For monetization, I'd like to introduce a subscription-based model where users have a limited amount of free usage before they need to upgrade to a paid plan. We should discuss the exact usage limits and pricing model during the planning phase.

Tech stack:
Next.js and TS
Tailwind CSS and shadcn/ui  -  for the UI 
Vercel UI SDK: @ui-sdk/core and @ui-sdk/react -  for the UI
Clerk for authentication
Convex for the database
Browserbase and Stagehand for giving the AI access to the browser: npm install -g browse@latest
Stripe for payments
Sentry for monitoring

We still need to decide which AI model we are going to use to power the agent, how we are going to manage browser sessions, and how we handle usage limits and the cost of running each task 

The application should have a clean, modern, premium-looking interface.
It should feel like a real AI product that people would actually be willing to pay for, rather than a basic tutorial product.

For the first version, I'd like to focus on making the shopping experience work really well with one supported shopping website before expanding to multiple retailers. The agent should be able to search, recommend, compare, and add a product to the cart. Any final pre-purchase should require explicit user confirmation, and we should not assume every retailer supports agent-driven checkout.

We should also take security, error handling, loading states, failed agent action, and third-party service costs into consideration from the beginning.

Ultimately, the goal is to build, deploy, and launch a production-ready AI shopping assistant that real users can sign up for and use.

With all of that in mind, start interviewing me about the project. Change my decisions where necessary, suggest better approaches when appropriate, and make sure we are completely aligned before we start writing any code.








