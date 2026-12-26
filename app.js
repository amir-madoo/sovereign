(() => {
  "use strict";

  const STORAGE_KEY = "sovereignGM_v1_state";
  const BACKUP_KEY = "sovereignGM_v1_backup";
  const SCHEMA_VERSION = 1;

  const LESSONS = [{"day": 1, "pillar": "Leadership", "title": "The Two Axes of Presence: Calm Warmth + Quiet Competence", "body": "Humans evaluate every person they meet within seconds on two dimensions: Warmth ('Is he safe, grounded, respectful?') and Competence ('Can he deliver and handle pressure?'). Arrogant people fake competence and kill warmth; nervous people over-smile and lose competence. Magnetic leaders radiate relaxed warmth while speaking with crisp, unhurried certainty.", "rep": "In your next 3 interactions, relax your shoulders, smile slightly with your eyes (not an eager grin), and speak 15% slower than usual.", "source": "Fiske/Cuddy Warmth-Competence Model · Dale Carnegie"}, {"day": 2, "pillar": "Speaking", "title": "The 2-Second Pause & Downward Inflection", "body": "Rushing to answer signals anxiety; ending statements with an upward pitch makes statements sound like you are asking permission. Grandmaster communicators pause 1–2 full seconds after a question (showing thoughtfulness), then finish every key sentence on a calm downward vocal tone.", "rep": "Before answering any question today, inhale silently for 2 seconds, then deliver your answer ending cleanly on a downward tone.", "source": "Aristotle's Rhetoric · Matt Abrahams (Stanford GSB)"}, {"day": 3, "pillar": "Style", "title": "Fit Beats Price: The Four Non-Negotiable Tailoring Points", "body": "A ₹1,500 shirt tailored cleanly to your frame beats a ₹15,000 designer shirt that hangs off your shoulders. Check 4 points on every top and trouser: (1) Shoulder seam sits right on the shoulder bone, (2) Fabric skims the torso without pulling buttons or billowing like a tent, (3) Sleeves hit right at the wrist bone, (4) Trousers have a clean single/no break with zero bunching at the shoes.", "rep": "Audit 3 shirts and 2 pairs of trousers in your closet tonight; note which ones pass all 4 fit points and set aside oversized/sloppy ones.", "source": "Alan Flusser — Dressing the Man"}, {"day": 4, "pillar": "Business", "title": "The Income Statement in 5 Lines (How Value Actually Flows)", "body": "Ignore buzzwords — every business on earth reduces to Revenue minus Cost of Goods Sold = Gross Profit (your raw product power), minus Operating Expenses (salaries, marketing, rent) = Operating Profit (EBITDA/EBIT), minus Interest & Taxes = Net Income. High Gross Margin (60–80% in software/AI vs. 15–25% in retail) determines how much cash a company has to reinvest and dominate.", "rep": "Pick one company you use daily (e.g., Zomato, Apple, Accenture) and look up its Revenue, Gross Margin, and Operating Margin.", "source": "Karen Berman — Financial Intelligence"}, {"day": 5, "pillar": "Markets", "title": "How the Economic Machine Works: Credit, Debt & Productivity", "body": "Economies move in three overlapping forces: long-term productivity growth (real innovation like electricity or AI), the short-term debt cycle (5–8 years of credit expansion, inflation, rate hikes, and cooling), and the long-term debt cycle (75–100 years). One person's spending is always another person's income — credit accelerates spending today by borrowing from tomorrow.", "rep": "Watch Ray Dalio's 30-minute 'How The Economic Machine Works' video and write down the difference between money and credit.", "source": "Ray Dalio — How the Economic Machine Works"}, {"day": 6, "pillar": "Geopolitics", "title": "Geography Is Destiny: The 6 Maritime Chokepoints", "body": "Over 80% of global trade moves by sea, forced through narrow bottlenecks: Strait of Hormuz (~20% of global oil/LNG), Suez Canal & Bab el-Mandeb (Europe–Asia artery), Strait of Malacca (China/East Asia energy lifeline), Turkish Straits (Black Sea), and Panama Canal. Whenever conflict hits a chokepoint, shipping insurance, energy prices, and inflation ripple worldwide within days.", "rep": "Open a world map and trace the maritime route from the Persian Gulf through Hormuz and Bab el-Mandeb to Europe, and east through Malacca to East Asia.", "source": "Tim Marshall — Prisoners of Geography"}, {"day": 7, "pillar": "Leadership", "title": "Second-Order Thinking: Seeing Three Moves Ahead", "body": "First-order thinkers ask only 'What happens right now?' ('This shortcut saves 10 minutes' or 'This cheap job pays today'). Grandmasters ask 'And then what?' two and three steps ahead. First-order decisions feel good immediately and hurt later; second-order decisions often demand discipline today and compound dramatically over 3–10 years.", "rep": "On one decision you face this week (career, money, or social), write down the 1st-order effect (today), 2nd-order effect (6 months), and 3rd-order effect (3 years).", "source": "Howard Marks · Charlie Munger"}, {"day": 8, "pillar": "Speaking", "title": "Executive Clarity: BLUF & The PREP Framework", "body": "Most people ramble chronologically before getting to their point, losing busy executives in 15 seconds. Lead with BLUF (Bottom Line Up Front) or PREP: Point (your conclusion in 1 sentence) -> Reason (why it matters) -> Example (1 concrete fact/number) -> Point (crisp wrap-up). Clarity is instantly perceived as authority.", "rep": "Use PREP in one real conversation or voice note today: state your conclusion in sentence 1 before giving any background.", "source": "Barbara Minto — The Pyramid Principle"}, {"day": 9, "pillar": "Style", "title": "The Timeless Capsule Palette (Wealthy Taste, Zero Loud Logos)", "body": "Loud brand logos signal insecurity; rich restraint signals confidence. Build 90% of your wardrobe around 6 timeless neutrals that combine effortlessly in any order: Deep Navy, Charcoal Grey, Crisp White / Off-White, Olive Green, Earth Brown, and Matte Black. Every top matches every trouser, eliminating decision fatigue.", "rep": "Plan tomorrow's outfit using only two of those neutral tones with zero visible graphic prints or oversized logos.", "source": "Alan Flusser — Dressing the Man"}, {"day": 10, "pillar": "Business", "title": "Cash Flow vs. Paper Profit (Why 'Profitable' Firms Die)", "body": "Accounting profit is an opinion; Free Cash Flow is reality. A company can book ₹10 Cr in sales on paper (Accounts Receivable) yet go bankrupt if customers pay in 120 days while salaries and servers must be paid in 30 days. Always check Operating Cash Flow minus Capital Expenditures (CapEx) to know whether a business truly prints cash.", "rep": "Compare a business that collects cash upfront (subscriptions/SaaS) against one that waits 90 days (agencies/B2B services) — note why SaaS valuations are higher.", "source": "Warren Buffett Shareholder Letters"}, {"day": 11, "pillar": "Markets", "title": "Central Banks, Interest Rates & Gravity on Asset Prices", "body": "Interest rates set by the US Federal Reserve and RBI act as gravity on every asset on earth. When rates fall, borrowing is cheap, liquidity floods markets, and growth/tech assets surge. When inflation forces central banks to hike rates, safe yields rise, speculative startups starve for capital, and only real cash-flowing businesses survive.", "rep": "Check today's US Fed Funds rate and India RBI Repo rate, and note whether monetary policy is currently tightening, holding, or easing.", "source": "Ray Dalio · Howard Marks Memos"}, {"day": 12, "pillar": "Geopolitics", "title": "Energy Geopolitics: OPEC+, LNG & Gulf Transformation", "body": "Modern civilization runs on dense energy. Saudi Arabia and the UAE sit at the intersection of legacy hydrocarbon leverage (OPEC+ swing capacity) and massive sovereign diversification (Vision 2030, tourism, logistics, finance, and AI infrastructure). Understanding who controls cheap, reliable energy explains both inflation spikes and geopolitical alliances.", "rep": "Read a brief overview of how Saudi PIF and UAE's Mubadala/ADIA deploy oil surplus into global tech, logistics, and infrastructure.", "source": "Daniel Yergin — The New Map"}, {"day": 13, "pillar": "Leadership", "title": "Reading Incentives: The Master Key to Human Behavior", "body": "Charlie Munger's rule: 'Show me the incentive and I'll show you the outcome.' Never get angry or confused by why a manager, recruiter, vendor, or politician acts strangely — simply map what gets them promoted, paid, praised, or blamed. Once you see someone's real incentive, their next move becomes predictable like chess.", "rep": "Before your next work or personal conversation, quietly ask yourself: 'What does this person actually win or fear losing here?'", "source": "Charlie Munger — Poor Charlie's Almanack"}, {"day": 14, "pillar": "Speaking", "title": "Zero Filler Words & Vocal Resonance", "body": "Words like 'um, uh, like, actually, basically, honestly' leak confidence and dilute strong ideas. Whenever your brain searches for the next word, close your mouth and leave clean silence instead of filling the gap with noise. Breathe from your belly (diaphragm) rather than your shallow chest to add calm vocal weight.", "rep": "Open the Voice Studio tab today and speak for 2 minutes straight on any prompt with strict silence instead of 'um' or 'like'.", "source": "Julian Treasure · Chris Anderson (TED)"}, {"day": 15, "pillar": "Style", "title": "Dressing Sharply While Rebuilding Your Physique", "body": "Never wait until your goal weight to look sharp, and never wear baggy tents that make you look heavier or thin stretchy tees that cling. Choose structured, medium-to-heavyweight fabrics (oxford shirts, heavyweight cotton polos, dark straight-tapered chinos, structured overshirts) that create clean vertical lines and frame your shoulders. Buy 3–4 sharp staples per size step rather than overbuying.", "rep": "Try a dark structured overshirt or heavyweight dark polo over clean straight-tapered trousers and notice how clean vertical lines transform your silhouette.", "source": "Menswear Proportion Principles"}, {"day": 16, "pillar": "Business", "title": "Unit Economics: CAC, LTV & Payback Period", "body": "Before scaling any product or side venture, calculate one customer's math: Customer Acquisition Cost (CAC: total sales/marketing spend to win 1 buyer) vs. Lifetime Value (LTV: total gross profit from that buyer). Healthy businesses achieve LTV >= 3× CAC and recover CAC within 12 months. Scaling broken unit economics only burns money faster.", "rep": "Estimate the CAC and LTV of a neighborhood gym or a SaaS app you use — see why retention beats constant new ads.", "source": "Josh Kaufman — The Personal MBA"}, {"day": 17, "pillar": "Markets", "title": "Inflation vs. Purchasing Power (Why Cash Alone Shrinks)", "body": "Holding excess idle cash feels safe, yet at 6% annual inflation your purchasing power gets cut in half every ~12 years. Cash belongs strictly in your 6-month emergency fund and near-term goals; long-term wealth must own productive assets (profitable businesses/equities, real skills, or real assets) that raise prices alongside inflation.", "rep": "Apply the Rule of 72 (72 / rate): at 6% inflation, money halves in 12 years; at 12% compounding, invested capital doubles in 6 years.", "source": "Morgan Housel — The Psychology of Money"}, {"day": 18, "pillar": "Geopolitics", "title": "Semiconductors: The Most Fragile Supply Chain on Earth", "body": "Advanced AI chips depend on a razor-thin global chain: US design (Nvidia, AMD, Apple) + Dutch extreme ultraviolet lithography machines (ASML — sole maker on earth) + Taiwanese fabrication (TSMC produces >90% of leading-edge logic chips) + South Korean HBM memory (SK Hynix, Samsung). Export controls on chips and lithography tools are now the centerpiece of 21st-century power politics.", "rep": "Trace the 4 countries required to manufacture a single cutting-edge AI GPU (US, Netherlands, Taiwan, South Korea) so you can explain it fluently in 60 seconds.", "source": "Chris Miller — Chip War"}, {"day": 19, "pillar": "Leadership", "title": "Stoic Self-Command: Stimulus -> Space -> Response", "body": "A man who can be easily angered, flattered, or rushed can be controlled by anyone. Between an insult, bad news, or pressure and your reaction sits a tiny gap. Expanding that gap by 3 seconds lets you respond from strategy instead of ego. Marcus Aurelius ruled the Roman Empire while reminding himself daily: 'You have power over your mind — not outside events.'", "rep": "The very next time traffic, a colleague, or an inconvenience irritates you today, silently note 'Stimulus' and choose a calm, detached response.", "source": "Marcus Aurelius — Meditations · Viktor Frankl"}, {"day": 20, "pillar": "Speaking", "title": "High-Status Listening: Making People Feel Understood", "body": "Charm is 70% how you make the other person feel about themselves. Put your phone completely away, maintain relaxed eye contact (about 60–70% of the time), remember their name and one detail they care about, and ask sharp open follow-ups ('What made you choose that path?'). People walk away calling great listeners the most fascinating people in the room.", "rep": "In one conversation today, talk less than 40% of the time and ask two genuine 'What / How' follow-up questions based on what they just said.", "source": "Dale Carnegie · Chris Voss"}, {"day": 21, "pillar": "Style", "title": "Shoes, Watch & Leather Discipline (The Details People Notice)", "body": "People subconsciously scan three spots first: your face/hair, your shoes, and your hands/wrists. Keep two clean shoe anchors (minimalist leather sneakers in white/dark brown + clean dark brown/black leather derbies or loafers — never scuffed running shoes with nice trousers). Match belt leather to shoe leather, keep nails clean, and wear one clean, well-proportioned watch.", "rep": "Wipe down and clean your everyday shoes tonight — clean footwear instantly elevates even a basic tee and trousers.", "source": "Classic Menswear Standards"}, {"day": 22, "pillar": "Business", "title": "The 7 Powers: What Makes a Real Competitive Moat", "body": "Without a moat, high profits attract copycats until margins collapse to zero. Hamilton Helmer proved only 7 durable moats exist: Scale Economies, Network Effects (more users = better product), Counter-Positioning (incumbent can't copy without hurting itself), Switching Costs, Branding, Cornered Resource (unique talent/IP/data), and Process Power.", "rep": "Name the primary moat protecting Google Search, WhatsApp, Nvidia, and TSMC using the 7 Powers list.", "source": "Hamilton Helmer — 7 Powers"}, {"day": 23, "pillar": "Markets", "title": "Currencies & Sovereign Pegs (USD, INR, SAR & AED)", "body": "Global trade, oil, and sovereign debt are still heavily invoiced in US Dollars. Both the Saudi Riyal (SAR ~3.75/USD) and UAE Dirham (AED ~3.67/USD) are pegged tightly to the USD — meaning earning tax-free in Riyadh or Dubai effectively pays you in hard dollar-linked purchasing power while Indian Rupee depreciation historically boosts remittance value back home.", "rep": "Check live USD/INR and SAR/INR exchange rates and understand how currency pegs protect expat savings.", "source": "Macroeconomics & FX Fundamentals"}, {"day": 24, "pillar": "Geopolitics", "title": "Sovereign AI & The Middle East Compute Hub (2026–2030)", "body": "AI has shifted from software into national strategic infrastructure. Nations now build 'Sovereign AI' — domestic data centers, local models, and trusted-region hosting governed by local data laws. Middle East data-center capacity is projected to surge from ~1 GW in 2025 to ~3.3 GW by 2030 (led by KSA and UAE), leveraging abundant energy, subsea cables bridging Europe-Asia-Africa, and sovereign wealth capital.", "rep": "Connect the dots for your own career: why Applied AI & Data Engineers who understand data sovereignty and on-prem/cloud systems are in high demand across KSA, UAE, and India.", "source": "PwC Middle East AI Infrastructure Report (Dec 2026)"}, {"day": 25, "pillar": "Leadership", "title": "Inversion: How Grandmasters Avoid Catastrophic Mistakes", "body": "Instead of only asking 'How do I succeed?', invert the problem: 'What would guarantee I fail miserably over the next 5 years?' (Skipping sleep, chasing shiny objects, burning bridges, taking toxic debt, never shipping real work). Systematically eliminating stupidity beats chasing brilliance every single time.", "rep": "List 3 habits that would guarantee failure in your career or health over the next 12 months, and put one hard boundary against the top one today.", "source": "Carl Jacobi · Charlie Munger"}, {"day": 26, "pillar": "Speaking", "title": "Tactical Empathy, Mirroring & Labeling", "body": "When someone is defensive or negotiating hard, arguing logic makes them dig in deeper. Use FBI negotiator Chris Voss's tools: Mirror their last 2–3 critical words as a calm question ('Tight timeline?'), then Label their emotion without agreeing ('It sounds like you're under pressure to keep budget predictable'). Once people feel heard, resistance melts.", "rep": "Use one clean Mirror or Label ('It seems like...') in a conversation today and stay silent right after so they open up.", "source": "Chris Voss — Never Split the Difference"}, {"day": 27, "pillar": "Style", "title": "Entering a Room, Posture & The Handshake", "body": "Own the threshold: pause half a second as you enter a room instead of rushing in with your head down. Keep shoulders dropped and wide, chin level (not tilted up arrogantly or tucked nervously), walk at a steady unhurried pace, and give a dry, web-to-web firm handshake matching the other person's pressure while holding calm eye contact.", "rep": "Practice the 'doorway reset' every time you walk through a door today: drop shoulders, straighten spine, calm breath.", "source": "Executive Presence & Kinesics"}, {"day": 28, "pillar": "Business", "title": "AI & Data Moats: Why Thin Wrappers Die & Systems Win", "body": "In the AI era, calling an LLM API is a commodity anyone can clone in a weekend. Durable AI businesses win through 4 real moats: (1) Proprietary, continuously refreshed domain data, (2) Deep workflow integration inside messy enterprise systems (ERPs, CRMs, SQL), (3) High-trust evaluation & compliance layers, and (4) Distribution & switching costs.", "rep": "Evaluate one popular AI startup you've heard of: is it a thin UI wrapper, or does it own proprietary data and deep workflow lock-in?", "source": "AI Systems Strategy · 7 Powers Applied"}, {"day": 29, "pillar": "Markets", "title": "The AI Capex Supercycle: Compute, Cloud & Power Markets", "body": "Every major tech wave first enriches the 'picks and shovels' infrastructure layer before the application layer matures. In 2026–2030, hundreds of billions in capital expenditure flow into GPUs/custom ASICs, hyperscale data centers, high-bandwidth networking, cooling, and electric grid upgrades. Follow CapEx flows to see where jobs and market returns concentrate.", "rep": "Trace the 4 layers of the AI market stack: Energy/Grid -> Chips/Hardware -> Cloud/Data Centers -> Applied Enterprise Software.", "source": "Global Tech CapEx & Infrastructure Analysis"}, {"day": 30, "pillar": "Geopolitics", "title": "Electricity & Power Grids: The New Oil of the AI Age", "body": "Training and serving frontier AI consumes unprecedented megawatts of 24/7 baseload electricity. In Western markets, multi-year grid interconnection queues now bottleneck data-center expansion more than chips do. Countries with fast energy permitting, gas/nuclear/solar baseload capacity, and coordinated infrastructure gain a massive structural advantage in the AI century.", "rep": "Notice how energy policy, nuclear restarts, and grid investments now show up directly in tech news — because compute = converted electricity.", "source": "IEA & Global Energy-Compute Geopolitics"}, {"day": 31, "pillar": "Leadership", "title": "Asymmetric Risk: Small Downside, Massive Upside", "body": "Strategists avoid bets where a single mistake ruins them (reputation, debt, health) and aggressively seek asymmetric bets where failure costs almost nothing while success changes their life: sending a thoughtful message to a hiring manager, shipping a public GitHub project, asking for a higher offer, or learning a rare skill.", "rep": "Identify and take one asymmetric-upside action this week where the worst-case scenario is merely a polite 'no'.", "source": "Nassim Taleb — Antifragile"}, {"day": 32, "pillar": "Speaking", "title": "Calibrated Questions & Negotiation Leverage (BATNA)", "body": "Never negotiate without knowing your BATNA (Best Alternative To a Negotiated Agreement — your real walk-away option). Replace weak 'Yes/No' questions with calibrated 'How' and 'What' questions that force the other side to solve your problem: 'How am I supposed to make that work?' or 'What would it take to reach ₹15 LPA given the production systems I'm bringing?'", "rep": "Draft two calibrated 'How/What' questions for a future salary or client negotiation and say them aloud calmly.", "source": "Fisher & Ury — Getting to Yes · Chris Voss"}, {"day": 33, "pillar": "Style", "title": "The 4-Occasion Dress Matrix (Always Calibrated to the Room)", "body": "Being wildly underdressed looks careless; being awkwardly overdressed looks try-hard. Master 4 clean templates: (1) Office/Tech Sharp: crisp navy/white oxford or dark knit polo + charcoal chinos + clean leather sneakers/loafers; (2) Smart Dinner: structured overshirt or unstructured navy blazer over clean tee + dark trousers; (3) Formal: tailored charcoal/navy suit + white shirt; (4) Gym/Errands: clean monochrome athletic wear, zero faded slogans.", "rep": "Check the Playbooks & Style tab and map out your exact go-to outfit for Office/Interviews and Smart Casual dinners.", "source": "Alan Flusser · Modern Executive Style"}, {"day": 34, "pillar": "Business", "title": "Pricing Power: The Single Best Test of Business Quality", "body": "Warren Buffett says if you have to hold a prayer session before raising prices by 10%, you have a terrible business. Pricing power comes from solving an urgent, expensive problem where switching is painful and your brand is trusted. The same rule applies to your career: specialize in painful high-value problems (production AI & data reliability) instead of commoditized tasks.", "rep": "Ask: what specific business problem can my engineering skill solve that saves a company 10× my salary?", "source": "Warren Buffett · Michael Porter"}, {"day": 35, "pillar": "Markets", "title": "Compounding, Valuation & Margin of Safety", "body": "A great company bought at an absurd hype price can still be a terrible investment. Value investing rests on three timeless ideas: (1) A stock is a fractional ownership piece of a real business, (2) Market mood swings wildly in the short term (Mr. Market), and (3) Always demand a Margin of Safety — never chase euphoric crowds at peak hype.", "rep": "Remind yourself of this whenever you see social media hype around any hot stock, coin, or overnight scheme.", "source": "Benjamin Graham — The Intelligent Investor"}, {"day": 36, "pillar": "Geopolitics", "title": "Data Sovereignty, Digital Borders & Subsea Cables", "body": "99% of intercontinental internet and financial traffic travels through underwater fiber-optic cables — not satellites. Meanwhile, governments across Europe, India (DPDP Act), Saudi Arabia, and the UAE enforce strict data localization laws requiring sensitive healthcare, banking, and government data to stay inside national borders. Data is now treated like strategic territory.", "rep": "Look up a map of global submarine cables landing in Mumbai and the Arabian Peninsula to see why India–Gulf digital corridors are exploding.", "source": "Global Digital Infrastructure & Data Sovereignty"}, {"day": 37, "pillar": "Leadership", "title": "Extreme Ownership & Zero Victim Mentality", "body": "Blaming the economy, past managers, or bad luck feels temporarily comforting and permanently steals your power. Leaders take total ownership of everything inside their perimeter — if communication broke down, ask 'How could I have made it clearer?'; if a skill is missing, build it relentlessly. Responsibility is the exact price of freedom.", "rep": "Catch any excuse you feel tempted to make today and rewrite it as one concrete action under your direct control.", "source": "Jocko Willink — Extreme Ownership · Peter Drucker"}, {"day": 38, "pillar": "Speaking", "title": "Crisp Storytelling: Context -> Tension -> Turn -> Takeaway", "body": "Facts inform, stories persuade and stick in memory. Whether answering 'Tell me about a tough project' in an interview or sharing an experience at dinner, compress into 4 beats under 90 seconds: Context (1 sentence setting the scene) -> Tension (the exact obstacle/stakes) -> Turn (the key decision/action) -> Takeaway (measurable result/lesson).", "rep": "Outline one real story from your career transition or fitness discipline using the 4-beat arc and practice delivering it in 60 seconds.", "source": "Executive Storytelling & Rhetoric"}, {"day": 39, "pillar": "Style", "title": "Seated Authority, Dining & Social Etiquette", "body": "Quiet class shows in small habits: sit tall with back supported and forearms resting comfortably (never hunched over your phone); chew with mouth closed and set utensils neatly; treat waiters, security guards, and drivers with genuine respect and eye contact; arrive 5 minutes early; put your phone face-down on silent when eating with anyone.", "rep": "During your next meal with family or friends, keep your phone completely out of sight and give them your full calm presence.", "source": "Classic Etiquette & Leadership Presence"}, {"day": 40, "pillar": "Business", "title": "Capital Allocation: The CEO's True Job", "body": "Every rupee of profit a company earns has only 5 possible destinations: reinvest in core growth, acquire another company, pay down debt, buy back shares, or pay dividends. Great leaders (and high-earning individuals) treat capital allocation with mathematical discipline — putting every surplus rupee into the highest long-term return on invested capital (ROIC).", "rep": "Review your own personal capital allocation plan (parents, essentials, emergency buffer, skill investment, halal long-term savings).", "source": "William Thorndike — The Outsiders"}, {"day": 41, "pillar": "Markets", "title": "Shariah-Compliant Wealth Architecture (Clean, Debt-Free Growth)", "body": "Building serious halal wealth requires zero interest (Riba), zero gambling/leverage traps, and high discipline: (1) Build a 6-month liquid emergency fund, (2) Avoid consumer debt completely, (3) Allocate consistent surplus into Shariah-screened broad equities/ETFs (real business ownership without prohibited sectors or heavy debt), gold/real assets, and your own high-income earning power, plus regular Zakah & Sadaqah.", "rep": "Write down your exact percentage split for every future paycheck before the money even arrives.", "source": "Halal Personal Finance & Index Investing Principles"}, {"day": 42, "pillar": "Geopolitics", "title": "Demographics: Why Young Nations & Talent Corridors Win", "body": "Demographics is the slowest, most unstoppable force in geopolitics. Europe, Japan, South Korea, and China face steep workforce aging and shrinking consumer bases over 2026–2050. Meanwhile, India holds the world's largest young technical workforce, while Gulf nations act as global capital-and-talent magnets. Skilled bilingual/global builders sit at the exact intersection of capital and talent.", "rep": "Think 10 years ahead: position your technical reputation and network across both India's GCC/product hubs and the Riyadh/UAE ecosystem.", "source": "Peter Zeihan / UN Demographic Projections"}, {"day": 43, "pillar": "Leadership", "title": "Lee Kuan Yew's Pragmatism: 50-Year Thinking Over Noise", "body": "When Singapore became independent in 1965 with zero natural resources, Lee Kuan Yew focused ruthlessly on fundamentals that compound over decades: rule of law, incorruptible execution, world-class human capital, clean infrastructure, and pragmatic neutrality. Apply nation-state discipline to your own life: ignore daily internet noise and obsess over 10-year fundamentals.", "rep": "Ask yourself: 'What single 10-year skill or relationship am I compounding today while others chase 10-minute distractions?'", "source": "Lee Kuan Yew — From Third World to First"}, {"day": 44, "pillar": "Speaking", "title": "Handling Disrespect, Interruptions & Tough Rooms Calmly", "body": "Never wrestle in the mud with a loud or disrespectful person — losing your temper hands them the win. Use three crisp moves: (1) Hold calm, silent eye contact for 3 seconds (forces them to hear their own words echo), (2) Ask calmly: 'What did you mean by that?' or 'Let's stay focused on the numbers,' (3) If interrupted mid-sentence, hold a relaxed palm gesture and continue calmly: 'Let me finish this point, then I'd love your view.'", "rep": "Rehearse those two exact boundary phrases aloud once so they sit ready on your tongue under pressure.", "source": "Executive Composure & Diplomatic Communication"}, {"day": 45, "pillar": "Style", "title": "Grooming Consistency, Subtle Scent & Visual Congruence", "body": "True attractiveness is congruence: fit body + clean haircut/beard neckline + clear skin + crisp breath + well-fitted clothes + calm voice. One missing link breaks the illusion; when all six align quietly without trying too hard, people notice before you even speak. Keep fragrance strictly subtle (1–2 sprays max) — discovered, never announced.", "rep": "Do a 60-second mirror & grooming check before stepping out tomorrow: collar, neckline, nails, shoes, posture.", "source": "Holistic Executive Presentation"}, {"day": 46, "pillar": "Business", "title": "How to Analyze Any Company in 10 Minutes", "body": "Before any interview, investment, or partnership, run the 5-Question Teardown: (1) How exactly do they make money (and who pays)? (2) Are revenues growing and are margins healthy? (3) What is their real moat (7 Powers)? (4) Does AI accelerate them or threaten to replace them? (5) What is their #1 bottleneck right now (so you can pitch yourself as its solution)?", "rep": "Run this exact 10-minute teardown on one company you'd love to work for in India, Riyadh, or Dubai.", "source": "Competitive Strategy & Interview Teardown Method"}, {"day": 47, "pillar": "Markets", "title": "Risk Management: Survival First, Returns Second", "body": "All great investors and chess grandmasters share one obsession: protect the downside first. Avoid leverage that can wipe you out, diversify across uncorrelated income and asset streams, keep fixed living costs far below your earning power, and never bet money you need within 3 years on volatile markets. You only get rich once — never risk what you need for what you don't need.", "rep": "Calculate your exact bare-minimum monthly survival cost so you always know how many months of pure runway you hold.", "source": "Howard Marks — The Most Important Thing"}, {"day": 48, "pillar": "Geopolitics", "title": "The 100-Year Cycle: Rise & Transition of Great Powers", "body": "Across 500 years of history (Dutch, British, American, and rising multipolar powers), empires rise through education, hard work, innovation, trade competitiveness, and sound money — and decline through excessive debt, internal polarization, and overextension. Studying this 100-year arc strips away panic and lets you adapt calmly across borders, currencies, and technologies.", "rep": "Reflect on your 48-day foundation: keep cycling these principles while applying them in real rooms, real careers, and real decisions.", "source": "Ray Dalio — The Changing World Order · Peter Frankopan"}];
  const VOICE_PROMPTS = [{"cat": "Executive", "prompt": "Explain in 90 seconds why a company should hire an Applied AI Systems Engineer instead of just buying off-the-shelf AI chat subscriptions.", "constraint": "Use BLUF (conclusion in sentence 1), 2-second pause before starting, zero filler words."}, {"cat": "Executive", "prompt": "Walk a non-technical VP through why their AI chatbot keeps hallucinating and your 3-step engineering plan to fix it.", "constraint": "Use PREP (Point -> Reason -> Example -> Point) and finish every sentence on a calm downward tone."}, {"cat": "Geopolitics", "prompt": "Explain why semiconductors and electric power grids matter more to geopolitics in 2027 than almost any other resource.", "constraint": "Speak at a slow, deliberate pace (~130 wpm) with clear pauses between your 3 points."}, {"cat": "Geopolitics", "prompt": "Explain how maritime chokepoints like Hormuz and Bab el-Mandeb directly impact global inflation and everyday prices.", "constraint": "Zero 'um/uh/like'. Use clean silence whenever thinking."}, {"cat": "Business", "prompt": "Explain the difference between paper profit and Free Cash Flow, and why a fast-growing business can still run out of cash.", "constraint": "Use one crisp real-world example and keep it under 2 minutes."}, {"cat": "Negotiation", "prompt": "A recruiter offers you 20% less than your target compensation and says 'that's the top of our band.' Respond calmly without getting defensive.", "constraint": "Use a 2-second pause, one Label ('It sounds like...'), and one Calibrated Question ('How can we...')."}, {"cat": "Tough Room", "prompt": "A senior teammate interrupts you sharply in a meeting and dismisses your architecture proposal as 'over-engineered.' Respond with high-status composure.", "constraint": "Calm voice, zero defensiveness, acknowledge their concern, then anchor back to data/tradeoffs."}, {"cat": "Social & Charm", "prompt": "You're at a dinner or networking event and someone asks, 'So what do you do, and what are you excited about right now?' Answer warmly and memorably.", "constraint": "Keep it conversational, confident, under 45 seconds, and end by turning a sharp question back to them."}, {"cat": "Storytelling", "prompt": "Tell the story of a difficult turning point where you decided to completely rebuild your discipline and direction.", "constraint": "Use the 4-beat arc: Context -> Tension -> Turn -> Takeaway in under 90 seconds."}];
  const PLAYBOOKS = [{"title": "1. Salary & Offer Negotiation Playbook", "steps": ["Never accept or reject on the spot — say warmly: 'Thank you, I'm excited about the team. Let me review the full details and come back to you tomorrow.'", "Know your real BATNA (walk-away floor) and anchor to market value + specific systems you will ship in your first 90 days — never to your personal bills.", "Use Tactical Empathy + Calibrated Questions: 'It sounds like base salary bands are tight right now. How can we bridge the gap between ₹X and ₹Y through base, signing bonus, or an early 6-month review?'", "After stating your number, STOP TALKING. Let silence sit cleanly until they speak first."]}, {"title": "2. High-Stakes Executive & Tech Interview Playbook", "steps": ["First 60 seconds: Deliver a crisp 3-part narrative (Where I started -> What systems I build now -> Why I'm focused on your team's exact bottleneck).", "Pause 2 seconds before answering hard questions; think out loud in structured buckets ('There are 3 tradeoffs here: latency, accuracy, and cost...').", "Never bluff on something you don't know. Calm honesty signals seniority: 'I haven't deployed X in production yet, though conceptually it works like Y — here's how I'd validate it.'", "Ask two sharp strategic questions at the end: 'What is the biggest bottleneck stopping your AI/data systems from scaling right now?' and 'What separates a top 10% performer in this role after 6 months?'"]}, {"title": "3. First Impressions & High-Value Networking", "steps": ["Enter slowly with relaxed shoulders, open posture, and your phone pocketed.", "Give a dry, firm handshake, repeat their name once naturally ('Good to meet you, Tariq'), and maintain warm, unhurried eye contact.", "Skip boring interrogations ('Where are you from? What do you do?'). Ask energizing questions: 'What's the most interesting problem you're working on lately?'", "Follow up within 24 hours with a 2-sentence message referencing one specific detail you discussed — zero needy pitch."]}, {"title": "4. Handling Disrespect or Provocation Calmly", "steps": ["Rule #1: Never match their emotional speed or volume. Slowing down instantly makes them look erratic and you look in command.", "Hold calm, neutral eye contact for 2–3 seconds in complete silence after a rude remark — most people immediately backtrack when their words hang in the air.", "Use a calm, surgical question: 'What did you mean by that?' or 'Let's keep this constructive and focus on the facts.'", "If someone repeatedly crosses boundaries, exit cleanly without drama. Your absence is louder than an argument."]}, {"title": "5. Leading a Meeting or Disagreeing with a Senior", "steps": ["Never blindside a decision-maker publicly if you can align privately beforehand.", "When disagreeing in a room, validate their goal first ('I completely agree we need to ship cleanly by Q2...'), then frame your critique around shared risk ('...my concern is that skipping evals creates a hidden failure risk; if we add a 2-day check, we protect the launch').", "Close meetings with crisp ownership: Who owns what, by what date, and what defines done."]}, {"title": "6. 10-Minute Company & Market Teardown", "steps": ["1. Business Model: Who is the buyer, what painful job do they pay to solve, and is revenue recurring or one-off?", "2. Financial Health: Check revenue trend, gross margin, operating cash flow, and debt load.", "3. Moat (7 Powers): Why can't a well-funded competitor copy them tomorrow?", "4. AI & Macro Exposure: Does AI lower their costs/strengthen their data moat, or commoditize their core service? How do interest rates or geopolitics hit them?"]}];
  const STYLE_GUIDE = [{"title": "Golden Fit Rules (Every Body Type)", "text": "Shoulder seam directly on the shoulder bone · Medium-to-heavyweight structured fabrics (oxford cotton, pique polo, merino, crisp twill) that drape vertically instead of clinging · Tapered straight trousers (not skin-tight, not baggy) hitting cleanly at the top of the shoe with zero ankle bunching."}, {"title": "6-Color Capsule Palette", "text": "Deep Navy · Charcoal Grey · Crisp White / Off-White · Olive Green · Rich Earth Brown · Matte Black. Avoid loud logos, neon colors, and graphic slogans. Pair dark trousers with lighter structured tops, or go monochrome dark for an instant slim, sharp silhouette."}, {"title": "Occasion Templates", "text": "Office / Interviews: Navy or white tailored oxford shirt (or fine knit dark polo) + charcoal or navy chinos + clean dark brown/black leather loafers or derbies. · Smart Casual / Dinner: Structured dark overshirt or unstructured navy blazer over heavyweight white/black crew tee + dark trousers + clean minimalist leather sneakers. · Formal: Charcoal or deep navy tailored suit + crisp white shirt + conservative tie + polished oxford shoes."}, {"title": "Details That Separate Top 5% Presentation", "text": "Clean, unscuffed shoes · Belt leather matches shoe leather · One clean analog/minimalist watch proportioned to your wrist · Crisp beard neckline (2 fingers above Adam's apple) & haircut every 3–4 weeks · Clean trimmed nails · Subtle fragrance (1–2 sprays max, never overpowering)."}];
  const LIBRARY_VAULT = [{"tier": "Leadership & Mental Models", "books": "Meditations (Marcus Aurelius) · Poor Charlie's Almanack (Charlie Munger) · The Effective Executive (Peter Drucker) · From Third World to First (Lee Kuan Yew) · Thinking, Fast and Slow (Daniel Kahneman) · The Art of War (Sun Tzu)"}, {"tier": "Voice, Rhetoric & Negotiation", "books": "Never Split the Difference (Chris Voss) · Getting to Yes (Fisher & Ury) · The Pyramid Principle (Barbara Minto) · How to Win Friends and Influence People (Dale Carnegie) · Rhetoric (Aristotle) · Think Fast, Talk Smart (Matt Abrahams)"}, {"tier": "Menswear & Physical Presence", "books": "Dressing the Man (Alan Flusser) · The Suit (Nicholas Antongiavanni) · Classic Menswear Proportion & Tailoring Fundamentals"}, {"tier": "Business & Competitive Strategy", "books": "7 Powers (Hamilton Helmer) · Financial Intelligence (Karen Berman) · Competitive Strategy (Michael Porter) · The Personal MBA (Josh Kaufman) · The Outsiders (William Thorndike) · Warren Buffett Annual Letters (Free)"}, {"tier": "Markets, Macro & Wealth", "books": "How the Economic Machine Works (Ray Dalio, 30-min video) · The Psychology of Money (Morgan Housel) · The Most Important Thing (Howard Marks) · The Intelligent Investor (Benjamin Graham) · The Little Book of Common Sense Investing (John Bogle)"}, {"tier": "Geopolitics & The AI/Data Century", "books": "Prisoners of Geography & The Power of Geography (Tim Marshall) · Chip War (Chris Miller) · The New Map (Daniel Yergin) · The Silk Roads (Peter Frankopan) · Principles for Dealing with the Changing World Order (Ray Dalio) · The Tragedy of Great Power Politics (John Mearsheimer)"}];

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function escapeHTML(str) {
    return String(str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function buildDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      activeDay: 1,
      completed: {}, // day -> { date, ts, note }
      draftNote: "",
      voiceDrillsDone: 0,
      voicePromptIdx: 0
    };
  }

  function sanitizeState(raw) {
    const base = buildDefaultState();
    if (!raw || typeof raw !== "object") return base;
    const clean = { ...base };
    if (Number.isInteger(raw.activeDay) && raw.activeDay >= 1 && raw.activeDay <= LESSONS.length) {
      clean.activeDay = raw.activeDay;
    }
    if (raw.completed && typeof raw.completed === "object") clean.completed = raw.completed;
    if (typeof raw.draftNote === "string") clean.draftNote = raw.draftNote;
    if (Number.isInteger(raw.voiceDrillsDone) && raw.voiceDrillsDone >= 0) clean.voiceDrillsDone = raw.voiceDrillsDone;
    if (Number.isInteger(raw.voicePromptIdx) && raw.voicePromptIdx >= 0) clean.voicePromptIdx = raw.voicePromptIdx % VOICE_PROMPTS.length;
    return clean;
  }

  let storageOk = true;
  function loadState() {
    try {
      const p = localStorage.getItem(STORAGE_KEY);
      if (p) return sanitizeState(JSON.parse(p));
      const b = localStorage.getItem(BACKUP_KEY);
      if (b) return sanitizeState(JSON.parse(b));
    } catch (_) {
      try {
        const b = localStorage.getItem(BACKUP_KEY);
        if (b) return sanitizeState(JSON.parse(b));
      } catch (__) {
        storageOk = false;
      }
    }
    return buildDefaultState();
  }

  function saveState() {
    if (!storageOk) return;
    try {
      const payload = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, payload);
      if (localStorage.getItem(STORAGE_KEY) === payload) localStorage.setItem(BACKUP_KEY, payload);
    } catch (_) {
      storageOk = false;
      document.getElementById("storage-warning")?.classList.remove("hidden");
    }
  }

  let state = loadState();
  let selectedPillar = "All";
  let toastTimer = null;

  // Voice Studio Timer (wall-clock safe)
  let drillEndAt = null;
  let drillInterval = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function getNextUnreadDay(afterDay = 0) {
    for (let i = afterDay; i < LESSONS.length; i++) {
      if (!state.completed[LESSONS[i].day]) return LESSONS[i].day;
    }
    for (let i = 0; i < LESSONS.length; i++) {
      if (!state.completed[LESSONS[i].day]) return LESSONS[i].day;
    }
    return (afterDay % LESSONS.length) + 1;
  }

  function renderHeader() {
    const doneCount = Object.keys(state.completed).length;
    const pct = Math.round((doneCount / LESSONS.length) * 100);
    const cur = LESSONS.find((l) => l.day === state.activeDay) || LESSONS[0];
    document.getElementById("header-pillar-label").textContent = `Day ${cur.day} · ${cur.pillar}`;
    document.getElementById("header-done-label").textContent = `${doneCount} / ${LESSONS.length}`;
    document.getElementById("mastery-progress-fill").style.width = `${pct}%`;
  }

  function renderBriefTab() {
    renderHeader();
    const cur = LESSONS.find((l) => l.day === state.activeDay) || LESSONS[0];
    const isDone = Boolean(state.completed[cur.day]);

    document.getElementById("lesson-pillar-pill").textContent = cur.pillar;
    document.getElementById("lesson-day-label").textContent = `Day ${cur.day} of ${LESSONS.length}${isDone ? " · Completed" : ""}`;
    document.getElementById("lesson-title").textContent = cur.title;
    document.getElementById("lesson-body").textContent = cur.body;
    document.getElementById("lesson-rep").textContent = cur.rep;
    document.getElementById("lesson-source").textContent = `Lineage / Source: ${cur.source}`;

    const noteInp = document.getElementById("input-field-note");
    noteInp.value = isDone ? (state.completed[cur.day].note || "") : (state.draftNote || "");

    const entries = Object.entries(state.completed)
      .map(([d, info]) => ({ day: Number(d), ...info }))
      .sort((a, b) => (b.ts || 0) - (a.ts || 0));

    const listEl = document.getElementById("recent-reps");
    if (entries.length === 0) {
      listEl.innerHTML = `<p class="muted">Execute Day 1's micro-rep in a real interaction today, then tap Complete Rep to advance your queue.</p>`;
    } else {
      listEl.innerHTML = entries.slice(0, 6).map((e) => {
        const l = LESSONS.find((x) => x.day === e.day);
        return `
          <div class="rep-item">
            <div class="rep-item-top">
              <span>Day ${e.day} · ${escapeHTML(l ? l.pillar : "")}</span>
              <span class="muted-inline">${escapeHTML(e.date)}</span>
            </div>
            <div class="rep-item-note">${escapeHTML(l ? l.title : "")}${e.note ? " — " + escapeHTML(e.note) : ""}</div>
          </div>
        `;
      }).join("");
    }
  }

  function renderVoiceTab() {
    const p = VOICE_PROMPTS[state.voicePromptIdx % VOICE_PROMPTS.length];
    document.getElementById("voice-cat-pill").textContent = p.cat;
    document.getElementById("voice-reps-count").textContent = `${state.voiceDrillsDone} drills completed`;
    document.getElementById("voice-prompt-text").textContent = p.prompt;
    document.getElementById("voice-constraint-text").textContent = `Constraint: ${p.constraint}`;
    updateVoiceTimerUI();
  }

  function updateVoiceTimerUI() {
    const disp = document.getElementById("voice-timer-display");
    const btn = document.getElementById("btn-voice-toggle");
    if (!drillEndAt) {
      disp.textContent = "02:00";
      btn.textContent = "Start 2:00 Drill";
      return;
    }
    const rem = drillEndAt - Date.now();
    if (rem <= 0) {
      stopVoiceDrill(true);
      return;
    }
    const sec = Math.ceil(rem / 1000);
    disp.textContent = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
    btn.textContent = "Stop Drill";
  }

  function stopVoiceDrill(completed = false) {
    drillEndAt = null;
    if (drillInterval) {
      clearInterval(drillInterval);
      drillInterval = null;
    }
    if (completed) {
      state.voiceDrillsDone += 1;
      saveState();
      if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
      showToast("2-minute vocal drill complete! Well spoken.");
    }
    renderVoiceTab();
  }

  function renderPlaybooksTab() {
    document.getElementById("playbook-list").innerHTML = PLAYBOOKS.map((pb, idx) => `
      <details class="pb-item" ${idx === 0 ? "open" : ""}>
        <summary>${pb.title}</summary>
        <div class="pb-body">
          ${pb.steps.map((s) => `<div class="pb-step">${s}</div>`).join("")}
        </div>
      </details>
    `).join("");

    document.getElementById("style-guide-list").innerHTML = STYLE_GUIDE.map((sg) => `
      <div class="vault-block">
        <strong>${sg.title}</strong>
        <p>${sg.text}</p>
      </div>
    `).join("");
  }

  function renderVaultTab() {
    const pillars = ["All", "Leadership", "Speaking", "Style", "Business", "Markets", "Geopolitics"];
    document.getElementById("pillar-filters").innerHTML = pillars.map((p) => `
      <button type="button" class="chip-btn ${selectedPillar === p ? "active" : ""}" data-pillar="${p}">${p}</button>
    `).join("");

    const filtered = selectedPillar === "All" ? LESSONS : LESSONS.filter((l) => l.pillar === selectedPillar);
    document.getElementById("lesson-directory").innerHTML = filtered.map((l) => {
      const isDone = Boolean(state.completed[l.day]);
      const isCur = l.day === state.activeDay;
      return `
        <div class="dir-row ${isDone ? "done" : ""} ${isCur ? "active" : ""}">
          <div class="dir-left">
            <span class="dir-title">Day ${l.day} · ${l.title}</span>
            <span class="dir-sub">${l.pillar} · ${l.source}</span>
          </div>
          <button type="button" class="btn-mini" data-jump-day="${l.day}">
            ${isDone ? "Done ✓" : (isCur ? "Active" : "Open")}
          </button>
        </div>
      `;
    }).join("");

    document.getElementById("library-vault-list").innerHTML = LIBRARY_VAULT.map((v) => `
      <div class="vault-block">
        <strong>${v.tier}</strong>
        <p>${v.books}</p>
      </div>
    `).join("");
  }

  function switchTab(tab) {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${tab}`));
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("input-field-note").addEventListener("input", (e) => {
      state.draftNote = e.target.value;
      saveState();
    });

    document.getElementById("btn-peek-next").addEventListener("click", () => {
      state.activeDay = (state.activeDay % LESSONS.length) + 1;
      saveState();
      renderBriefTab();
      renderVaultTab();
    });

    document.getElementById("btn-complete-lesson").addEventListener("click", () => {
      const cur = LESSONS.find((l) => l.day === state.activeDay) || LESSONS[0];
      const note = document.getElementById("input-field-note").value.trim();
      state.completed[cur.day] = { date: todayISO(), ts: Date.now(), note };
      state.draftNote = "";
      state.activeDay = getNextUnreadDay(cur.day);
      saveState();
      renderAll();
      if (navigator.vibrate) navigator.vibrate(30);
      showToast(`Day ${cur.day} logged! Up next: Day ${state.activeDay}.`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Voice Studio
    document.getElementById("btn-voice-toggle").addEventListener("click", () => {
      if (drillEndAt) {
        stopVoiceDrill(false);
        return;
      }
      drillEndAt = Date.now() + 120000;
      updateVoiceTimerUI();
      drillInterval = setInterval(updateVoiceTimerUI, 500);
    });

    document.getElementById("btn-voice-new").addEventListener("click", () => {
      stopVoiceDrill(false);
      state.voicePromptIdx = (state.voicePromptIdx + 1) % VOICE_PROMPTS.length;
      saveState();
      renderVoiceTab();
    });

    // Vault delegation
    document.getElementById("pillar-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pillar]");
      if (!btn) return;
      selectedPillar = btn.dataset.pillar;
      renderVaultTab();
    });

    document.getElementById("lesson-directory").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-day]");
      if (!btn) return;
      state.activeDay = Number(btn.dataset.jumpDay);
      saveState();
      renderBriefTab();
      renderVaultTab();
      switchTab("brief");
    });

    // Export / Import JSON
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sovereign-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("JSON backup downloaded.");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.schemaVersion === SCHEMA_VERSION) {
            state = sanitizeState(parsed);
            saveState();
            renderAll();
            showToast("Backup restored safely!");
          } else {
            showToast("Unrecognized Sovereign backup file.");
          }
        } catch (_) {
          showToast("Invalid JSON file.");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && drillEndAt) updateVoiceTimerUI();
    });
  }

  function renderAll() {
    renderBriefTab();
    renderVoiceTab();
    renderPlaybooksTab();
    renderVaultTab();
  }

  bindEvents();
  renderAll();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
