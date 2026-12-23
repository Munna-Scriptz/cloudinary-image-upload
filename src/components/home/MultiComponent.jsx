import { useState } from "react";
import { ArrowUpRight, Check, Plus, SendHorizontal } from "lucide-react";

/* =========================================================================
   ASSETS  (free CDN placeholders, swap the URLs for your own files later)
   ========================================================================= */

const brandLogo = (file) =>
    `https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/${file}.svg`;

const duotoneIcon = (name, color = "C15F3C") =>
    `https://api.iconify.design/solar/${name}-bold-duotone.svg?color=%23${color}`;

const HERO_BG = "/hero-bg.jpg";
const SITE_LOGO = "/logo.png";

/* =========================================================================
   CONTENT
   ========================================================================= */

const MODELS = [
    {
        id: "claude",
        name: "Claude",
        logo: brandLogo("claude-color"),
        strength: "Long documents, careful writing and coding",
        prompt: "Review this Express route and tell me what could break in production.",
        reply: "Three things to fix first: the input is never validated, async errors are not caught, and the query has no limit.",
    },
    {
        id: "chatgpt",
        name: "ChatGPT",
        logo: brandLogo("openai"),
        strength: "Everyday questions, brainstorming and drafts",
        prompt: "Give me five launch ideas for a small online course.",
        reply: "Start with a free mini lesson, then a founding student price, a live Q&A, a referral reward and a public build log.",
    },
    {
        id: "gemini",
        name: "Gemini",
        logo: brandLogo("gemini-color"),
        strength: "Images, long context and research",
        prompt: "Summarise this product screenshot and suggest a clearer layout.",
        reply: "The main action is competing with two banners. Move it up, keep one banner and group the settings below.",
    },
    {
        id: "deepseek",
        name: "DeepSeek",
        logo: brandLogo("deepseek-color"),
        strength: "Step by step reasoning, maths and code",
        prompt: "Why does my pagination skip records when new rows are added?",
        reply: "Offset pagination shifts when rows are inserted. Page by the last seen id or timestamp instead.",
    },
    {
        id: "perplexity",
        name: "Perplexity",
        logo: brandLogo("perplexity-color"),
        strength: "Web answers with sources",
        prompt: "What should I check before choosing a payment gateway?",
        reply: "Compare supported countries, payout time, fees, recurring billing and dispute handling, using each provider's docs.",
    },
    {
        id: "grok",
        name: "Grok",
        logo: brandLogo("grok"),
        strength: "Fast, conversational takes on current topics",
        prompt: "Explain today's tech buzzword like I am busy.",
        reply: "Short version: what it is, who is using it, and whether you need to care this week.",
    },
];

const FEATURES = [
    {
        icon: "transfer-horizontal",
        title: "Switch models mid-chat",
        text: "Start a draft with one model and ask another to check it. Your conversation stays in place, so you never copy and paste between tabs.",
        wide: true,
    },
    {
        icon: "wallet-money",
        title: "One bill",
        text: "A single monthly payment replaces a pile of separate subscriptions.",
    },
    {
        icon: "history",
        title: "Shared history",
        text: "Every chat is saved in one searchable place, whichever model answered it.",
    },
    {
        icon: "folder-with-files",
        title: "File uploads",
        text: "Attach PDFs, code and images, then ask questions about them.",
    },
    {
        icon: "tuning-2",
        title: "Clear usage meter",
        text: "See how many credits you have left before you run out, not after.",
    },
    {
        icon: "magic-stick-3",
        title: "Reusable prompts",
        text: "Save the prompts that work and run them again with any model in one click.",
        wide: true,
    },
];

const STEPS = [
    {
        icon: "user-plus",
        title: "Create your account",
        text: "Sign up once with your email. No separate accounts for each AI.",
    },
    {
        icon: "card",
        title: "Choose a plan",
        text: "Pick the monthly credits that match how much you work.",
    },
    {
        icon: "chat-round-dots",
        title: "Start chatting",
        text: "Select a model from the menu and switch whenever the task changes.",
    },
];

// Placeholder limits: set them from your real API cost per credit before launch.
const PLANS = [
    {
        id: "starter",
        name: "Starter",
        monthly: 19,
        yearly: 190,
        note: "2,000 message credits/mo",
        cta: "Get Starter",
        features: [
            "Access to standard AI models",
            "Saved chat history",
            "File uploads up to 10 MB",
            "Reusable prompt library",
            "Email support",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        monthly: 39,
        yearly: 390,
        note: "6,000 message credits/mo",
        cta: "Get Pro",
        badge: "Most Popular",
        features: [
            "Everything in Starter",
            "Access to advanced AI models",
            "Side by side model comparison",
            "File uploads up to 50 MB",
            "Priority response queue",
            "Priority email support",
        ],
    },
    {
        id: "max",
        name: "Max",
        monthly: 79,
        yearly: 790,
        note: "15,000 message credits/mo",
        cta: "Get Max",
        features: [
            "Everything in Pro",
            "Highest usage limits",
            "Early access to new models",
            "File uploads up to 100 MB",
            "Usage analytics dashboard",
        ],
    },
];

const FAQS = [
    {
        question: "Do I need my own ChatGPT or Claude subscription?",
        answer: "No. You use your account here, and model access is included in your plan.",
    },
    {
        question: "What is a message credit?",
        answer: "Credits measure usage. A short message to a standard model costs less than a long one to an advanced model. Your dashboard shows the balance.",
    },
    {
        question: "Can I change or cancel my plan?",
        answer: "Yes. You can upgrade, downgrade or cancel from your billing settings. Changes apply from the next billing cycle.",
    },
    {
        question: "Is this the same as the official apps?",
        answer: "No. We are an independent service that connects to these models. Some features found in the official apps may not be available here.",
    },
];

const FOOTER_LINKS = [
    {
        title: "Product",
        links: [
            { label: "AI Models", href: "#models" },
            { label: "Features", href: "#about" },
            { label: "Pricing", href: "#pricing" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About Us", href: "#about" },
            { label: "Contact Us", href: "#contact" },
            { label: "Support", href: "#support" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
            { label: "Refund Policy", href: "/refunds" },
        ],
    },
];

/* =========================================================================
   SHARED UI
   ========================================================================= */

const SectionHeading = ({ label, title, highlight, description }) => (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <div className="mb-3 flex items-center justify-center gap-2 sm:gap-3">
            <span className="h-px w-5 bg-black/20 sm:w-8" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {label}
            </span>
            <span className="h-px w-5 bg-black/20 sm:w-8" />
        </div>

        <h2 className="text-[clamp(1.8rem,6vw,2.75rem)] font-black leading-[1.1] tracking-[-0.04em] text-txtBlack">
            {title}{" "}
            <span className="bg-text-gradient bg-clip-text text-transparent">
                {highlight}
            </span>
        </h2>

        {description && (
            <p className="mt-4 text-sm font-medium leading-[1.75] text-subTxt sm:text-base">
                {description}
            </p>
        )}
    </div>
);

const PrimaryButton = ({ children, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary-gradient pl-5 pr-1.5 text-sm font-extrabold text-white transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
        <span>{children}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
        </span>
    </button>
);

const IconTile = ({ name }) => (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-colWhite90">
        <img src={duotoneIcon(name)} alt="" loading="lazy" className="h-6 w-6" />
    </span>
);

/* =========================================================================
   1. MODEL SHOWCASE
   ========================================================================= */

export const ModelShowcase = () => {
    const [activeId, setActiveId] = useState(MODELS[0].id);
    const activeModel = MODELS.find((model) => model.id === activeId);

    return (
        <section id="models" className="scroll-mt-24 py-16 sm:py-24">
            <div className="container">
                <SectionHeading
                    label="One account"
                    title="Every leading AI,"
                    highlight="one workspace."
                    description="Pick the model that suits the task. No extra logins, no juggling browser tabs."
                />

                <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[300px_1fr]">
                    {/* MODEL PICKER */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col">
                        {MODELS.map((model) => {
                            const isActive = model.id === activeId;

                            return (
                                <button
                                    key={model.id}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setActiveId(model.id)}
                                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 ${isActive
                                        ? "border-primary/40 bg-colWhite shadow-lg shadow-primary/10"
                                        : "border-border bg-colWhite/50 hover:bg-colWhite"
                                        }`}
                                >
                                    <img src={model.logo} alt="" className="h-7 w-7 shrink-0" />
                                    <span className="text-sm font-bold text-txtBlack">{model.name}</span>
                                    {isActive && (
                                        <span className="ml-auto hidden h-2 w-2 rounded-full bg-primary lg:block" />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* CHAT PREVIEW */}
                    <div className="flex min-h-[380px] flex-col overflow-hidden rounded-3xl border border-border bg-colWhite shadow-xl shadow-secondary/5">
                        <div className="flex items-center gap-3 border-b border-border bg-colWhite90 px-5 py-4">
                            <img src={activeModel.logo} alt="" className="h-6 w-6" />
                            <div className="min-w-0">
                                <p className="text-sm font-extrabold text-txtBlack">{activeModel.name}</p>
                                <p className="text-xs font-medium text-subTxt">{activeModel.strength}</p>
                            </div>
                            <span className="ml-auto shrink-0 rounded-full border border-border bg-colWhite px-2.5 py-1 text-[10px] font-semibold text-subTxt">
                                Example chat
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col gap-4 p-5 text-sm leading-relaxed sm:p-6">
                            <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-primary-gradient px-4 py-3 font-semibold text-white">
                                {activeModel.prompt}
                            </p>
                            <p className="max-w-[85%] self-start rounded-2xl rounded-bl-sm border border-border bg-bg px-4 py-3 font-medium text-txtBlack">
                                {activeModel.reply}
                            </p>
                        </div>

                        <div className="mx-4 mb-4 flex items-center gap-3 rounded-full border border-border bg-bg py-1.5 pl-5 pr-1.5">
                            <span className="truncate text-xs font-medium text-subTxt">
                                Message {activeModel.name}...
                            </span>
                            <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                                <SendHorizontal className="h-4 w-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

/* =========================================================================
   2. FEATURES (bento grid)
   ========================================================================= */

export const Features = () => (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-cream-gradient py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-glow-gradient" />

        <div className="container relative">
            <SectionHeading
                label="Why switch"
                title="Less tab hopping,"
                highlight="more finished work."
                description="Everything you need to use several AI models as if they were one tool."
            />

            <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {FEATURES.map((feature) => (
                    <article
                        key={feature.title}
                        className={`rounded-3xl border border-border bg-colWhite p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${feature.wide ? "lg:col-span-2" : ""}`}
                    >
                        <IconTile name={feature.icon} />
                        <h3 className="mt-5 text-lg font-extrabold tracking-[-0.02em] text-txtBlack">
                            {feature.title}
                        </h3>
                        <p className="mt-2 text-sm font-medium leading-[1.7] text-subTxt">
                            {feature.text}
                        </p>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

/* =========================================================================
   3. HOW IT WORKS
   ========================================================================= */

export const HowItWorks = () => (
    <section id="how-it-works" className="scroll-mt-24 py-16 sm:py-24">
        <div className="container">
            <SectionHeading
                label="Getting started"
                title="Up and running in"
                highlight="three steps."
            />

            <ol className="relative mx-auto grid max-w-5xl gap-10 md:grid-cols-3 md:gap-6">
                <li aria-hidden="true" className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-primary/25 md:block" />

                {STEPS.map((step, index) => (
                    <li key={step.title} className="relative flex flex-col items-center text-center">
                        <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-border bg-colWhite shadow-lg shadow-secondary/5">
                            <img src={duotoneIcon(step.icon)} alt="" loading="lazy" className="h-9 w-9" />
                            <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-xs font-extrabold text-white">
                                {index + 1}
                            </span>
                        </span>
                        <h3 className="mt-5 text-lg font-extrabold text-txtBlack">{step.title}</h3>
                        <p className="mt-2 max-w-xs text-sm font-medium leading-[1.7] text-subTxt">
                            {step.text}
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

/* =========================================================================
   4. PRICING
   ========================================================================= */

const PlanCard = ({ plan, isYearly, onSelect }) => {
    const isFeatured = Boolean(plan.badge);

    return (
        <article
            className={`relative flex flex-col rounded-3xl border-2 p-7 ${isFeatured
                ? "border-primary bg-colWhite shadow-2xl shadow-primary/15"
                : "border-border bg-colWhite/70"
                }`}
        >
            {/* Legend pill sitting on the top border */}
            {isFeatured && (
                <span className="absolute left-6 top-0 -translate-y-1/2 rounded-full bg-primary-gradient px-3.5 py-1 text-xs font-extrabold text-white">
                    {plan.badge}
                </span>
            )}

            <h3 className="text-xl font-extrabold text-txtBlack">{plan.name}</h3>

            <p className="mt-4 flex items-baseline gap-1.5">
                <span className="text-5xl font-black tracking-[-0.045em] text-txtBlack">
                    ${isYearly ? plan.yearly : plan.monthly}
                </span>
                <span className="text-sm font-semibold text-subTxt">
                    {isYearly ? "/yr" : "/mo"}
                </span>
            </p>
            <p className="mt-2 text-sm font-bold text-txtBlack/80">{plan.note}</p>

            <ul className="mb-8 mt-6 space-y-3 border-t border-border pt-6">
                {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-txtBlack/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5] text-primary" />
                        {feature}
                    </li>
                ))}
            </ul>

            <button
                type="button"
                onClick={() => onSelect?.(plan.id, isYearly ? "yearly" : "monthly")}
                className={`mt-auto h-12 w-full rounded-full text-sm font-extrabold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isFeatured
                    ? "bg-primary-gradient text-white hover:brightness-105"
                    : "border border-secondary/20 bg-colWhite text-txtBlack hover:border-secondary hover:bg-secondary hover:text-white"
                    }`}
            >
                {plan.cta}
            </button>
        </article>
    );
};

export const Pricing = ({ onSelectPlan }) => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="scroll-mt-24 bg-colWhite90 py-16 sm:py-24">
            <div className="container">
                <SectionHeading
                    label="Pricing"
                    title="Simple plans,"
                    highlight="one bill."
                    description="Start small and move up when your work does."
                />

                <div className="mb-12 flex justify-center">
                    <div className="flex items-center gap-1 rounded-full border border-border bg-colWhite p-1">
                        {[
                            { label: "Monthly", value: false },
                            { label: "Yearly, 2 months free", value: true },
                        ].map((option) => (
                            <button
                                key={option.label}
                                type="button"
                                aria-pressed={isYearly === option.value}
                                onClick={() => setIsYearly(option.value)}
                                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${isYearly === option.value
                                    ? "bg-secondary text-white"
                                    : "text-subTxt hover:text-txtBlack"
                                    }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mx-auto grid max-w-md gap-7 lg:max-w-5xl lg:grid-cols-3 lg:gap-5">
                    {PLANS.map((plan) => (
                        <PlanCard key={plan.id} plan={plan} isYearly={isYearly} onSelect={onSelectPlan} />
                    ))}
                </div>
            </div>
        </section>
    );
};

/* =========================================================================
   5. FAQ
   ========================================================================= */

export const Faq = () => (
    <section id="support" className="scroll-mt-24 py-16 sm:py-24">
        <div className="container">
            <SectionHeading label="Support" title="Questions," highlight="answered." />

            <div className="mx-auto max-w-3xl space-y-3">
                {FAQS.map((faq) => (
                    <details
                        key={faq.question}
                        name="faq"
                        className="group rounded-2xl border border-border bg-colWhite px-5 open:shadow-lg open:shadow-secondary/5 sm:px-6"
                    >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-extrabold text-txtBlack sm:text-base [&::-webkit-details-marker]:hidden">
                            {faq.question}
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-open:rotate-45">
                                <Plus className="h-4 w-4" />
                            </span>
                        </summary>
                        <p className="pb-5 text-sm font-medium leading-[1.75] text-subTxt">
                            {faq.answer}
                        </p>
                    </details>
                ))}
            </div>
        </div>
    </section>
);

/* =========================================================================
   6. CTA + FOOTER
   ========================================================================= */

export const CtaFooter = ({ onGetStarted }) => (
    <footer id="contact" className="scroll-mt-24">
        <div className="container">
            <div className="relative overflow-hidden rounded-[2rem] border border-border px-6 py-20 text-center sm:py-28">
                <img src={HERO_BG} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />

                <div className="relative mx-auto max-w-2xl">
                    <h2 className="text-[clamp(1.9rem,6vw,3rem)] font-black leading-[1.1] tracking-[-0.04em] text-txtBlack">
                        Your next idea deserves
                        <span className="block bg-text-gradient bg-clip-text text-transparent">
                            a second opinion.
                        </span>
                    </h2>
                    <p className="mx-auto mb-8 mt-4 max-w-md text-sm font-medium leading-[1.75] text-subTxt sm:text-base">
                        Ask several models from one account. Plans start at ${PLANS[0].monthly} per month.
                    </p>
                    <PrimaryButton
                        onClick={onGetStarted ?? (() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" }))}
                    >
                        Get Started
                    </PrimaryButton>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 py-14 md:grid-cols-[2fr_1fr_1fr_1fr]">
                <div className="col-span-2 md:col-span-1">
                    <img src={SITE_LOGO} alt="Start Uniquely" className="h-8" />
                    <p className="mt-4 max-w-xs text-sm font-medium leading-[1.7] text-subTxt">
                        One account for the AI models you use every day.
                    </p>
                </div>

                {FOOTER_LINKS.map((group) => (
                    <nav key={group.title} aria-label={group.title}>
                        <h3 className="text-sm font-extrabold text-txtBlack">{group.title}</h3>
                        <ul className="mt-4 space-y-2.5">
                            {group.links.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="text-sm font-medium text-subTxt transition-colors hover:text-primary">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            <div className="space-y-2 border-t border-border py-6 text-xs font-medium text-subTxt">
                <p>&copy; {new Date().getFullYear()} Start Uniquely. All rights reserved.</p>
                <p>
                    All product names and logos belong to their owners. Start Uniquely is not affiliated with or endorsed by them.
                </p>
            </div>
        </div>
    </footer>
);

/* =========================================================================
   ALL SECTIONS
   ========================================================================= */

const MultiComponents = () => (
    <>
        <ModelShowcase />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <CtaFooter />
    </>
);

export default MultiComponents;