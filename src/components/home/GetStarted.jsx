import { useEffect, useRef, useState } from "react";

/* ---------- Chart geometry (SVG units) ---------- */
const WIDTH = 560;
const HEIGHT = 420;
const HEAD_X = 270; // x position of the live point
const PLOT_TOP = 80; // chart area is auto-scaled between these two y values
const PLOT_BOTTOM = 300;
const PX_PER_SECOND = 18; // scroll speed of the chart
const LABEL_WIDTH = 86;
const PILL_WIDTH = 132;
const PILL_HEIGHT = 34;

/* ---------- Simulated organic traffic ---------- */
const BASE_VISITS = 1200; // organic visits per day before optimization
const STIFFNESS = 6; // how strongly traffic follows its target trend
const DAMPING = 4; // smooths the movement
const VOLATILITY = 240; // higher = more nervous chart
const MAX_OFFSET = 300; // hard limit around the trend, in visits
const SAMPLE_INTERVAL = 0.05; // seconds between stored points
const HISTORY_SECONDS = HEAD_X / PX_PER_SECOND + 1;
const MAX_FRAME_DELTA = 0.1;

/* ---------- Demo script ---------- */
const KEYWORDS = ["Local SEO", "Shopify SEO", "AI Search", "E-commerce"];
const STRATEGIES = ["On-page", "Backlinks", "Technical", "AEO & GEO"];
const STRATEGY_BOOST = {
    "On-page": 0.55,
    Backlinks: 0.8,
    Technical: 0.65,
    "AEO & GEO": 1.0,
};
const DEFAULT_KEYWORD = "Local SEO";
const DEFAULT_STRATEGY = "On-page";
const CAMPAIGN_SECONDS = 7; // how long one optimization run plays

// All values in milliseconds
const TIMING = {
    menuOpen: 700, // menu appears before the highlight starts moving
    hoverStep: 320, // time spent on each option while scanning
    settle: 500, // pause on the chosen option before confirming
    betweenSteps: 450,
    resultVisible: 2800,
    cooldown: 900,
};

const GREEN = "#10B981";
const GREEN_DARK = "#059669";
const RED = "#EF4444";

const CANCELLED = Symbol("cancelled");

/* ---------- Helpers ---------- */
const gaussianRandom = () => {
    const u = 1 - Math.random(); // avoid log(0)
    const v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

// Spring motion toward a moving target: smooth, wave-like growth curves
const stepMarket = (market, dt) => {
    market.target += (market.goal - market.target) * (1 - Math.exp(-dt / market.tau));

    const noise = gaussianRandom() * VOLATILITY * Math.sqrt(dt);
    const displacement = market.value - market.target;

    market.velocity += (-DAMPING * market.velocity - STIFFNESS * displacement) * dt + noise;
    market.value += market.velocity * dt;

    if (Math.abs(market.value - market.target) > MAX_OFFSET) {
        market.value = market.target + Math.sign(market.value - market.target) * MAX_OFFSET;
        market.velocity = 0;
    }
};

// Pre-fills the history so the chart is full on the very first frame
const createMarket = (now) => {
    const market = {
        value: BASE_VISITS,
        velocity: 0,
        target: BASE_VISITS,
        goal: BASE_VISITS,
        tau: 1,
        time: now,
        lastSampleTime: now,
        history: [],
        viewMin: BASE_VISITS - 150,
        viewMax: BASE_VISITS + 150,
    };
    const steps = Math.ceil(HISTORY_SECONDS / SAMPLE_INTERVAL);

    for (let step = steps - 1; step >= 0; step -= 1) {
        stepMarket(market, SAMPLE_INTERVAL);
        market.history.push({
            time: now - step * SAMPLE_INTERVAL,
            value: market.value,
        });
    }

    return market;
};

const pickRandom = (options, exclude) => {
    const candidates = options.filter((option) => option !== exclude);
    return candidates[Math.floor(Math.random() * candidates.length)];
};

const setAttributes = (element, attributes) => {
    if (!element) return;
    Object.entries(attributes).forEach(([name, value]) =>
        element.setAttribute(name, value)
    );
};

const formatOption = (value) => value;
const formatRank = (value) => `#${value}`;
const formatVisits = (value) => Math.round(value).toLocaleString("en-US");
const formatResult = (value) =>
    `${value >= 0 ? "+" : "-"}${Math.abs(value)}% traffic`;

/* ---------- In-view hook (IntersectionObserver) ---------- */
const useInView = (ref, { amount = 0 } = {}) => {
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: amount }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [ref, amount]);
    return inView;
};

/* ---------- Small UI pieces ---------- */
const OptionMenu = ({ options, highlightedIndex, format }) => (
    <ul className="absolute inset-x-0 bottom-full z-10 mb-2 rounded-2xl border border-slate-900/10 bg-white/95 p-1.5 text-slate-900 shadow-2xl backdrop-blur">
        {options.map((option, index) => (
            <li
                key={option}
                className={`rounded-xl px-3 py-1 text-center text-[13px] font-medium transition-colors duration-150 ${
                    index === highlightedIndex
                        ? "bg-slate-900/10 text-slate-900"
                        : "text-slate-500"
                }`}
            >
                {format(option)}
            </li>
        ))}
    </ul>
);

const ControlChip = ({ label, value, isActive, accent, children }) => (
    <div className="relative">
        <div
            className={`w-32 rounded-2xl border px-4 py-2.5 text-center backdrop-blur transition-colors duration-300 ${
                isActive
                    ? "border-slate-900/20 bg-slate-900/10"
                    : "border-slate-900/10 bg-slate-900/5"
            }`}
        >
            <p className="text-[11px] text-slate-500">{label}</p>
            <p
                className="whitespace-nowrap text-[15px] font-semibold tabular-nums text-slate-900"
                style={accent ? { color: accent } : undefined}
            >
                {value}
            </p>
        </div>
        {children}
    </div>
);

/* ---------- Main component ---------- */
const GetStarted = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { amount: 0.3 });

    // SVG nodes updated every frame directly (no React re-render at 60fps)
    const lineRef = useRef(null);
    const glowRef = useRef(null);
    const priceLineRef = useRef(null);
    const dotRef = useRef(null);
    const labelRef = useRef(null);
    const labelTextRef = useRef(null);
    const tradeLayerRef = useRef(null);
    const entryLineRef = useRef(null);
    const entryDotRef = useRef(null);
    const expiryLineRef = useRef(null);
    const pillRef = useRef(null);

    // Mutable data shared by the render loop and the demo script
    const marketRef = useRef(null);
    const campaignRef = useRef(null);

    const [phase, setPhase] = useState("idle"); // idle | keyword | strategy | live | result
    const [keyword, setKeyword] = useState(DEFAULT_KEYWORD);
    const [strategy, setStrategy] = useState(DEFAULT_STRATEGY);
    const [highlightedIndex, setHighlightedIndex] = useState(null);
    // Not cleared after the run, so the pill doesn't repaint while the loop hides it
    const [campaign, setCampaign] = useState(null);
    const [result, setResult] = useState(null);
    const [rank, setRank] = useState(15);

    /* Chart loop: traffic simulation + drawing */
    useEffect(() => {
        if (!isInView) return undefined;

        const market = createMarket(performance.now() / 1000);
        marketRef.current = market;

        const toX = (time, now) => HEAD_X - (now - time) * PX_PER_SECOND;
        const toY = (value) =>
            PLOT_BOTTOM -
            ((value - market.viewMin) / (market.viewMax - market.viewMin)) *
                (PLOT_BOTTOM - PLOT_TOP);

        let frameId;
        let lastRank = null;

        const render = () => {
            const now = performance.now() / 1000;
            const dt = Math.min(Math.max(now - market.time, 0), MAX_FRAME_DELTA);

            market.time = now;
            stepMarket(market, dt);

            if (now - market.lastSampleTime >= SAMPLE_INTERVAL) {
                market.history.push({ time: now, value: market.value });
                market.lastSampleTime = now;
            }

            while (
                market.history.length &&
                now - market.history[0].time > HISTORY_SECONDS
            ) {
                market.history.shift();
            }

            // Auto-scale: keep the whole curve inside the plot area
            let min = market.value;
            let max = market.value;
            for (let i = 0; i < market.history.length; i += 1) {
                const v = market.history[i].value;
                if (v < min) min = v;
                if (v > max) max = v;
            }
            let low = min - 40;
            let high = max + 40;
            if (high - low < 260) {
                const middle = (high + low) / 2;
                low = middle - 130;
                high = middle + 130;
            }
            const ease = Math.min(1, dt * 2.5);
            market.viewMin += (low - market.viewMin) * ease;
            market.viewMax += (high - market.viewMax) * ease;

            // Traffic line
            const headY = toY(market.value);
            const points = market.history.map(
                ({ time, value }) =>
                    `${toX(time, now).toFixed(1)},${toY(value).toFixed(1)}`
            );
            points.push(`${HEAD_X},${headY.toFixed(1)}`);
            const path = points.join(" ");

            setAttributes(lineRef.current, { points: path });
            setAttributes(glowRef.current, { points: path });
            setAttributes(priceLineRef.current, { y1: headY, y2: headY });
            setAttributes(dotRef.current, { cy: headY });
            setAttributes(labelRef.current, {
                transform: `translate(0 ${headY})`,
            });

            if (labelTextRef.current) {
                labelTextRef.current.textContent = formatVisits(market.value);
            }

            // Active campaign: launch point, baseline, end line, pill
            const active = campaignRef.current;

            if (active) {
                const entryX = toX(active.entryTime, now);
                const entryY = toY(active.entryValue);
                const endX = toX(active.expiryTime, now);
                const pillX = Math.max(entryX + 14 - PILL_WIDTH, 8);
                const pillY = Math.min(Math.max(entryY - 46, 40), HEIGHT - 140);

                setAttributes(tradeLayerRef.current, { visibility: "visible" });
                setAttributes(expiryLineRef.current, { x1: endX, x2: endX });
                setAttributes(entryLineRef.current, {
                    x1: Math.max(entryX, 0),
                    x2: endX,
                    y1: entryY,
                    y2: entryY,
                });
                setAttributes(entryDotRef.current, {
                    cx: entryX,
                    cy: entryY,
                    visibility: entryX < 0 ? "hidden" : "visible",
                });
                setAttributes(pillRef.current, {
                    transform: `translate(${pillX} ${pillY})`,
                });

                // Google rank improves as the campaign progresses
                const progress = Math.min(
                    1,
                    Math.max(0, (now - active.entryTime) / CAMPAIGN_SECONDS)
                );
                const eased = 1 - (1 - progress) * (1 - progress);
                const currentRank = Math.round(
                    active.startRank + (active.endRank - active.startRank) * eased
                );

                if (currentRank !== lastRank) {
                    lastRank = currentRank;
                    setRank(currentRank);
                }
            } else {
                setAttributes(tradeLayerRef.current, { visibility: "hidden" });
                lastRank = null;
            }

            frameId = requestAnimationFrame(render);
        };

        frameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(frameId);
            marketRef.current = null;
        };
    }, [isInView]);

    /* Demo script: pick keyword -> pick strategy -> run campaign -> result -> repeat */
    useEffect(() => {
        if (!isInView) return undefined;

        let cancelled = false;

        const pause = (ms) =>
            new Promise((resolve, reject) => {
                setTimeout(
                    () => (cancelled ? reject(CANCELLED) : resolve()),
                    ms
                );
            });

        // Opens a dropdown, moves the highlight up to a random option, returns it
        const chooseOption = async (field, options, current) => {
            const choice = pickRandom(options, current);
            const choiceIndex = options.indexOf(choice);

            setHighlightedIndex(null);
            setPhase(field);
            await pause(TIMING.menuOpen);

            for (let index = options.length - 1; index >= choiceIndex; index -= 1) {
                setHighlightedIndex(index);
                await pause(TIMING.hoverStep);
            }

            await pause(TIMING.settle);
            return choice;
        };

        const runDemo = async () => {
            let currentKeyword = DEFAULT_KEYWORD;
            let currentStrategy = DEFAULT_STRATEGY;

            try {
                while (!cancelled) {
                    currentKeyword = await chooseOption(
                        "keyword",
                        KEYWORDS,
                        currentKeyword
                    );
                    setKeyword(currentKeyword);
                    setPhase("idle");
                    await pause(TIMING.betweenSteps);

                    currentStrategy = await chooseOption(
                        "strategy",
                        STRATEGIES,
                        currentStrategy
                    );
                    setStrategy(currentStrategy);
                    setPhase("idle");
                    await pause(TIMING.betweenSteps);

                    // Launch the campaign at the current traffic level
                    const market = marketRef.current;
                    const startRank = 11 + Math.floor(Math.random() * 9); // #11 - #19
                    const endRank = 1 + Math.floor(Math.random() * 3); // #1 - #3
                    const launched = {
                        strategy: currentStrategy,
                        keyword: currentKeyword,
                        entryTime: market.time,
                        entryValue: market.value,
                        expiryTime: market.time + CAMPAIGN_SECONDS,
                        startRank,
                        endRank,
                    };

                    market.tau = CAMPAIGN_SECONDS / 3;
                    market.goal = market.target * (1 + STRATEGY_BOOST[currentStrategy]);

                    campaignRef.current = launched;
                    setCampaign(launched);
                    setRank(startRank);
                    setPhase("live");

                    await pause(CAMPAIGN_SECONDS * 1000);

                    // Measure the real growth shown on the chart
                    const gain = Math.round(
                        ((marketRef.current.value - launched.entryValue) /
                            launched.entryValue) *
                            100
                    );

                    campaignRef.current = null;
                    marketRef.current.tau = 4;
                    marketRef.current.goal = BASE_VISITS * 1.15;
                    setResult({ value: gain });
                    setPhase("result");

                    await pause(TIMING.resultVisible);
                    setResult(null);
                    setPhase("idle");
                    await pause(TIMING.cooldown);
                }
            } catch (error) {
                if (error !== CANCELLED) throw error;
            }
        };

        runDemo();

        return () => {
            cancelled = true;
            campaignRef.current = null;
            setPhase("idle");
            setResult(null);
            setHighlightedIndex(null);
        };
    }, [isInView]);

    const resultColor = result && result.value >= 0 ? GREEN_DARK : RED;
    const isLive = phase === "live";

    return (
        <section ref={sectionRef} className="py-10 sm:py-14 lg:py-16">
            <div className="container">
                <div className="grid overflow-hidden rounded-[30px] border border-slate-900/10 bg-slate-50 md:grid-cols-2">
                    {/* CHART */}
                    <div className="relative aspect-[560/420] w-full overflow-hidden">
                        <svg
                            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                            role="img"
                            aria-label="Animated demo of organic traffic growing after SEO optimization"
                            className="absolute inset-0 h-full w-full"
                        >
                            {/* Chart title */}
                            <text
                                x="16"
                                y="28"
                                fontSize="12"
                                fontWeight="600"
                                fill="currentColor"
                                className="text-slate-400"
                            >
                                Organic visits / day
                            </text>

                            {/* Grid */}
                            {[105, 210, 315].map((y) => (
                                <line
                                    key={y}
                                    x1="0"
                                    x2={WIDTH}
                                    y1={y}
                                    y2={y}
                                    stroke="currentColor"
                                    className="text-slate-900"
                                    strokeOpacity="0.06"
                                />
                            ))}
                            {/* "Now" line */}
                            <line
                                x1={HEAD_X}
                                x2={HEAD_X}
                                y1="0"
                                y2={HEIGHT}
                                stroke="currentColor"
                                className="text-slate-900"
                                strokeOpacity="0.3"
                                strokeDasharray="2 6"
                            />
                            {/* Current traffic line */}
                            <line
                                ref={priceLineRef}
                                x1="0"
                                x2={WIDTH - LABEL_WIDTH - 8}
                                y1={PLOT_BOTTOM}
                                y2={PLOT_BOTTOM}
                                stroke="currentColor"
                                className="text-slate-900"
                                strokeOpacity="0.5"
                            />
                            {/* Traffic curve (the wide, faint copy fakes a glow without an SVG filter) */}
                            <polyline
                                ref={glowRef}
                                fill="none"
                                stroke={GREEN}
                                strokeOpacity="0.18"
                                strokeWidth="9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <polyline
                                ref={lineRef}
                                fill="none"
                                stroke={GREEN}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            {/* Active campaign. Attributes here are driven by the render loop. */}
                            <g ref={tradeLayerRef} visibility="hidden">
                                <line
                                    ref={expiryLineRef}
                                    y1="0"
                                    y2={HEIGHT}
                                    stroke="currentColor"
                                    className="text-slate-900"
                                    strokeOpacity="0.45"
                                />
                                <line
                                    ref={entryLineRef}
                                    stroke={GREEN_DARK}
                                    strokeWidth="1.5"
                                    strokeDasharray="4 4"
                                />
                                <circle
                                    ref={entryDotRef}
                                    r="4"
                                    fill="white"
                                    stroke={GREEN_DARK}
                                    strokeWidth="2"
                                />
                                <g ref={pillRef}>
                                    <rect
                                        width={PILL_WIDTH}
                                        height={PILL_HEIGHT}
                                        rx={PILL_HEIGHT / 2}
                                        fill={GREEN_DARK}
                                    />
                                    <text
                                        x="16"
                                        y="22"
                                        fontSize="13"
                                        fontWeight="600"
                                        fill="white"
                                    >
                                        {campaign ? campaign.strategy : ""}
                                    </text>
                                    <circle
                                        cx={PILL_WIDTH - 18}
                                        cy={PILL_HEIGHT / 2}
                                        r="13"
                                        fill="white"
                                    />
                                    <g
                                        transform={`translate(${PILL_WIDTH - 18} ${
                                            PILL_HEIGHT / 2
                                        })`}
                                    >
                                        <path
                                            d="M-4 4L4 -4M-2 -4H4V2"
                                            fill="none"
                                            stroke={GREEN_DARK}
                                            strokeWidth="2.4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </g>
                                </g>
                            </g>
                            {/* Live point */}
                            <circle
                                ref={dotRef}
                                cx={HEAD_X}
                                cy={PLOT_BOTTOM}
                                r="5"
                                fill="white"
                                stroke={GREEN}
                                strokeWidth="2.5"
                            />
                            {/* Visits label */}
                            <g ref={labelRef}>
                                <rect
                                    x={WIDTH - LABEL_WIDTH - 8}
                                    y="-14"
                                    width={LABEL_WIDTH}
                                    height="28"
                                    rx="14"
                                    fill="currentColor"
                                    className="text-slate-900"
                                />
                                <text
                                    ref={labelTextRef}
                                    x={WIDTH - LABEL_WIDTH / 2 - 8}
                                    y="5"
                                    textAnchor="middle"
                                    fill="currentColor"
                                    className="text-white"
                                    fontSize="13"
                                    fontWeight="600"
                                />
                            </g>
                        </svg>

                        {/* Traffic growth result */}
                        <div className="pointer-events-none absolute inset-x-0 top-12 flex justify-center">
                            {result && (
                                <div
                                    className="rounded-full border px-5 py-2 text-xl font-bold tabular-nums backdrop-blur sm:text-2xl"
                                    style={{
                                        color: resultColor,
                                        borderColor: resultColor,
                                        backgroundColor: `${resultColor}1F`,
                                    }}
                                >
                                    {formatResult(result.value)}
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-3 px-4">
                            <ControlChip
                                label="Keyword"
                                value={keyword}
                                isActive={phase === "keyword"}
                            >
                                {phase === "keyword" && (
                                    <OptionMenu
                                        key="keyword-menu"
                                        options={KEYWORDS}
                                        highlightedIndex={highlightedIndex}
                                        format={formatOption}
                                    />
                                )}
                            </ControlChip>
                            <ControlChip
                                label={isLive ? "Google rank" : "Strategy"}
                                value={isLive ? formatRank(rank) : strategy}
                                isActive={phase === "strategy"}
                                accent={isLive ? GREEN_DARK : undefined}
                            >
                                {phase === "strategy" && (
                                    <OptionMenu
                                        key="strategy-menu"
                                        options={STRATEGIES}
                                        highlightedIndex={highlightedIndex}
                                        format={formatOption}
                                    />
                                )}
                            </ControlChip>
                        </div>
                    </div>

                    {/* TEXT */}
                    <div className="flex items-center justify-center px-8 py-12 md:px-12">
                        <div className="max-w-sm text-center">
                            <h3 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-4xl">
                                Pick your{" "}
                                <span className="bg-primary-gradient bg-clip-text text-transparent">
                                    keyword and strategy
                                </span>{" "}
                                and watch rankings climb
                            </h3>
                            <p className="mt-5 text-base leading-relaxed text-slate-500">
                                From page two to page one. See how targeted SEO,
                                AEO and GEO work turns into higher rankings and
                                more organic traffic.
                            </p>
                            <p className="mt-3 text-xs text-slate-400">
                                Simulated data, for demonstration only.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GetStarted;