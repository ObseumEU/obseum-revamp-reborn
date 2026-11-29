// English translations of the AI solutions catalog, keyed by the Czech slugs in useCases.ts.
export type CategoryEn = { title: string; subtitle: string; description: string };
export type SolutionEn = { title: string; tagline: string; description: string[]; benefits: string[]; tags: string[] };
export const categoriesEn: Record<string, CategoryEn> = {
  "automatizace-procesu": {
    "title": "Process automation",
    "subtitle": "AI-powered business process automation",
    "description": "Eliminate routine tasks, speed up operations and free your team for strategic work."
  },
  "analyza-dat": {
    "title": "Data analysis",
    "subtitle": "Advanced data analysis and predictive modelling",
    "description": "We turn the data you already have into concrete decisions and forecasts."
  },
  "zakaznicka-podpora": {
    "title": "Customer support",
    "subtitle": "AI solutions for better customer support",
    "description": "Handle more requests with a smaller team and happier customers."
  },
  "dokumenty-obsah": {
    "title": "Documents & content",
    "subtitle": "Document processing and content generation",
    "description": "Automate heavy paperwork and content creation at scale."
  },
  "bezpecnost": {
    "title": "Security",
    "subtitle": "AI for cybersecurity and threat detection",
    "description": "Detect and stop threats in real time without round-the-clock human supervision."
  },
  "personalistika": {
    "title": "HR",
    "subtitle": "Transforming human resources and talent management",
    "description": "Find, develop and keep the right people using data, not Excel sheets."
  },
  "vyroba-logistika": {
    "title": "Manufacturing & logistics",
    "subtitle": "Digital transformation of production and the supply chain",
    "description": "Less downtime, fewer defects, more predictable deliveries."
  },
  "finance": {
    "title": "Finance",
    "subtitle": "Transforming financial operations for the digital era",
    "description": "Forecasting, automation and risk management at the level of multinational corporations."
  },
  "marketing": {
    "title": "Marketing",
    "subtitle": "Personalised communication and predictive targeting",
    "description": "Reach the right person at the right time with the right message."
  },
  "vyzkum-vyvoj": {
    "title": "Research & development",
    "subtitle": "Accelerating innovation and transforming product development",
    "description": "Shorten development cycles and take research a step further."
  },
  "prodej-obchod": {
    "title": "Sales",
    "subtitle": "Transforming sales strategies and client relationship management",
    "description": "Your sales team focuses on closing deals, not on paperwork."
  },
  "pravni-sluzby": {
    "title": "Legal services",
    "subtitle": "Digital transformation of legal processes",
    "description": "Less routine research, more strategy and advice."
  },
  "sprava-majetku": {
    "title": "Asset management",
    "subtitle": "Transforming corporate asset management for smarter use of resources",
    "description": "Prevent failures and keep your inventory under control in real time."
  },
  "rizeni-projektu": {
    "title": "Project management",
    "subtitle": "Transforming project management for the agile era",
    "description": "Forecasting, coordination and early risk warnings."
  },
  "zakaznicka-zkusenost": {
    "title": "Customer experience",
    "subtitle": "Personalised services and customer journey innovation",
    "description": "Loyalty and revenue growth built on a consistently great experience."
  }
};
export const solutionsEn: Record<string, SolutionEn> = {
  "automatizace-procesu/prediktivni-analyza-chovani-zakazniku": {
    "title": "Predictive analysis of consumer behaviour",
    "tagline": "Forecasts buying behaviour before it shows up in the numbers.",
    "description": [
      "Machine learning evaluates historical data on purchases, interactions and campaigns and uncovers patterns the human eye easily misses.",
      "For every customer segment it delivers concrete recommendations — when to reach out, which product to offer and what price to set.",
      "Marketing and sales stop guessing and start deciding based on data. The result is higher conversion and lower customer acquisition cost."
    ],
    "benefits": [
      "Higher conversion",
      "More precise segmentation",
      "Data-driven decisions",
      "Lower CAC"
    ],
    "tags": [
      "Machine Learning",
      "Predictive analytics",
      "CRM"
    ]
  },
  "automatizace-procesu/predikce-fluktuace-zamestnancu": {
    "title": "Employee turnover prediction",
    "tagline": "Alerts HR before a key person hands in their notice.",
    "description": [
      "The model continuously evaluates risk signals — changes in activity, performance, attendance and tone of communication.",
      "For specific people it identifies the likely causes of dissatisfaction and suggests targeted retention measures.",
      "Instead of reacting to departures, you get a preventive tool that saves hiring costs and keeps know-how in the company."
    ],
    "benefits": [
      "Lower turnover",
      "Retained know-how",
      "Targeted measures",
      "Lower hiring costs"
    ],
    "tags": [
      "HR Analytics",
      "Prediction",
      "People Ops"
    ]
  },
  "automatizace-procesu/optimalizace-energetickych-siti": {
    "title": "Real-time energy grid optimisation",
    "tagline": "Intelligent control of energy flows and outage prevention.",
    "description": [
      "The system continuously analyses sensor data, detects anomalies and optimises distribution in real time.",
      "Predictive models prevent outages before they happen and cut operating costs by tens of percent.",
      "Integrates into existing infrastructure without a complete hardware replacement."
    ],
    "benefits": [
      "Outage prevention",
      "Cost savings",
      "No HW replacement",
      "Real-time control"
    ],
    "tags": [
      "IoT",
      "Energy",
      "Edge AI"
    ]
  },
  "automatizace-procesu/detekce-vzorcu-big-data": {
    "title": "Hidden pattern detection in Big Data",
    "tagline": "Reveals connections that manual analysis misses.",
    "description": [
      "Automated AI analysis goes through large data sets and identifies patterns, trends and anomalies across sources.",
      "The system flags relevant connections in real time and delivers ready-made inputs for decision-making.",
      "It saves managers dozens of hours and dramatically shortens the path from data to action."
    ],
    "benefits": [
      "Hidden insights",
      "Real-time alerts",
      "Faster decisions",
      "Multi-source analysis"
    ],
    "tags": [
      "Big Data",
      "Anomaly Detection",
      "Analytics"
    ]
  },
  "automatizace-procesu/robotic-process-automation": {
    "title": "Automation of repetitive back-office tasks",
    "tagline": "AI agents take over routine admin work.",
    "description": [
      "RPA with an AI layer takes over copying data between systems, invoice checks, order matching and other routine processes.",
      "Agents work 24/7, make no typos and handle peaks without temporary staff.",
      "Your team is freed up for work that truly requires human judgement."
    ],
    "benefits": [
      "24/7 operation",
      "Zero careless errors",
      "Scale without hiring",
      "Measurable ROI"
    ],
    "tags": [
      "RPA",
      "AI Agents",
      "Back Office"
    ]
  },
  "analyza-dat/prediktivni-modelovani-poptavky": {
    "title": "Predictive demand modelling",
    "tagline": "Accurate forecasts of sales, stock and capacity weeks ahead.",
    "description": [
      "The model combines historical sales data with seasonal trends, the marketing calendar and external factors.",
      "Planning of stock, production and staffing relies on concrete numbers, not gut feeling.",
      "The result is lower inventory and fewer stock-outs."
    ],
    "benefits": [
      "Lower inventory",
      "Fewer stock-outs",
      "Better planning",
      "Higher margins"
    ],
    "tags": [
      "Forecasting",
      "ML",
      "Supply Chain"
    ]
  },
  "analyza-dat/real-time-business-intelligence": {
    "title": "Real-time business intelligence",
    "tagline": "A live overview of key metrics across the company.",
    "description": [
      "We unify data flows from different systems into a single dashboard that updates in real time.",
      "Management sees where the company stands — without waiting for monthly reports.",
      "The system actively flags anomalies and deviations, so you never react too late."
    ],
    "benefits": [
      "Live metrics",
      "Single view",
      "Proactive alerts",
      "Faster decisions"
    ],
    "tags": [
      "BI",
      "Dashboards",
      "Real-time"
    ]
  },
  "analyza-dat/customer-segmentace-ai": {
    "title": "AI customer segmentation",
    "tagline": "Micro-segments built on real behaviour, not demographics.",
    "description": [
      "Clustering and deep learning algorithms split your customer base into segments with similar behaviour and value.",
      "For each segment you get a description, a recommended strategy and the expected benefit.",
      "Marketing gets precise targets, sales prioritises the accounts with the highest potential."
    ],
    "benefits": [
      "Behavioural segments",
      "Higher relevance",
      "Better campaign ROI",
      "Account prioritisation"
    ],
    "tags": [
      "Clustering",
      "Customer Data",
      "Personalisation"
    ]
  },
  "analyza-dat/anomalie-v-provoznich-datech": {
    "title": "Anomaly detection in operational data",
    "tagline": "We find the problem before it turns into an outage.",
    "description": [
      "The models learn what normal operation looks like in your systems and report deviations instantly.",
      "Works across sources — application logs, IoT sensors, financial flows, telemetry.",
      "Reduces false alarms and directs attention where the risk is real."
    ],
    "benefits": [
      "Incident prevention",
      "Fewer false alarms",
      "Multi-source",
      "Higher availability"
    ],
    "tags": [
      "Anomaly Detection",
      "Observability",
      "MLOps"
    ]
  },
  "zakaznicka-podpora/prioritizace-pozadavku": {
    "title": "AI prioritisation of customer requests",
    "tagline": "Urgent cases never get lost in the queue.",
    "description": [
      "An intelligent system sorts incoming requests by urgency, context and business value.",
      "Critical cases go to the front of the queue, recurring questions are handled automatically.",
      "Measurably shortens response time and increases satisfaction of key accounts."
    ],
    "benefits": [
      "Shorter response time",
      "Better NPS",
      "Smart routing",
      "Fewer escalations"
    ],
    "tags": [
      "NLP",
      "Routing",
      "Support Ops"
    ]
  },
  "zakaznicka-podpora/ai-chatbot-24-7": {
    "title": "AI chatbot for proactive support",
    "tagline": "Answers customers 24/7 and escalates only what matters.",
    "description": [
      "A chatbot trained on your data automates customer support around the clock.",
      "It handles recurring questions, gathers context and hands complex cases over to operators.",
      "Cuts average response time by tens of percent and frees up the support team."
    ],
    "benefits": [
      "24/7 availability",
      "Faster answers",
      "Lighter team workload",
      "Higher CSAT"
    ],
    "tags": [
      "Chatbot",
      "LLM",
      "Customer Support"
    ]
  },
  "zakaznicka-podpora/optimalizace-zakaznicke-zkusenosti": {
    "title": "AI consultant for CX optimisation",
    "tagline": "We find the exact point where customers drop off.",
    "description": [
      "The system analyses customer data across touchpoints and identifies weak spots in the journey.",
      "Based on measurable patterns it proposes concrete measures, not generic advice.",
      "CX improvements rely on data, not intuition, and can be measured campaign by campaign."
    ],
    "benefits": [
      "Measurable improvements",
      "Drop-off identification",
      "Concrete measures",
      "Higher retention"
    ],
    "tags": [
      "CX Analytics",
      "Customer Journey",
      "Conversion"
    ]
  },
  "dokumenty-obsah/extrakce-a-klasifikace-dokumentu": {
    "title": "Document extraction and classification",
    "tagline": "Structured data from scanned paper with no manual retyping.",
    "description": [
      "AI with an OCR layer extracts, sorts and processes documents without manual intervention.",
      "Invoices, contracts, forms — the system recognises the type and pulls out exactly what you need.",
      "Significantly shortens processing time, reduces errors and frees capacity for more valuable work."
    ],
    "benefits": [
      "Zero retyping",
      "Fewer errors",
      "Faster processing",
      "Scalable"
    ],
    "tags": [
      "OCR",
      "Document AI",
      "NLP"
    ]
  },
  "dokumenty-obsah/spravce-znalostni-baze": {
    "title": "AI knowledge base manager",
    "tagline": "Company knowledge finally available to anyone in seconds.",
    "description": [
      "The system sorts, categorises and makes company documents accessible through natural language.",
      "Instead of searching through folders, you type a question — AI finds the answer along with a link to the source.",
      "New colleagues get up to speed faster, and experienced ones no longer spend days explaining the same things."
    ],
    "benefits": [
      "Faster onboarding",
      "No lost information",
      "Semantic search",
      "Source citations"
    ],
    "tags": [
      "RAG",
      "Knowledge Management",
      "LLM"
    ]
  },
  "dokumenty-obsah/generator-obchodnich-nabidek": {
    "title": "Personalised sales proposal generator",
    "tagline": "A professional, client-tailored proposal in minutes.",
    "description": [
      "AI creates a complete sales proposal tailored to the specific client and the context of the negotiation.",
      "Templates, price lists and case studies are combined automatically — the sales rep fine-tunes instead of writing from scratch.",
      "Shorter preparation time and higher conversion thanks to relevant content."
    ],
    "benefits": [
      "Faster preparation",
      "Higher conversion",
      "Consistent brand",
      "Less routine work"
    ],
    "tags": [
      "Sales Enablement",
      "LLM",
      "Personalisation"
    ]
  },
  "dokumenty-obsah/preklady-technicke-dokumentace": {
    "title": "Translation and validation of technical documentation",
    "tagline": "Consistent terminology across all languages and versions.",
    "description": [
      "The system translates technical documentation and keeps terminology consistent with your glossary.",
      "A validation layer flags inconsistencies between versions and missing parts before release.",
      "Instead of long proofreading rounds, you get finished documents ready for publication."
    ],
    "benefits": [
      "Consistent terms",
      "Less proofreading",
      "Faster releases",
      "Multi-language"
    ],
    "tags": [
      "MT",
      "QA",
      "Localization"
    ]
  },
  "bezpecnost/fyzicka-bezpecnost-prostor": {
    "title": "Detection and prevention of physical security risks",
    "tagline": "Intelligent real-time evaluation of cameras and sensors.",
    "description": [
      "AI continuously analyses camera footage, sensor data and historical patterns.",
      "It recognises security incidents before they happen and triggers preventive measures.",
      "The result is better protection of people and property with less load on security staff."
    ],
    "benefits": [
      "Incident prevention",
      "24/7 monitoring",
      "Lower security costs",
      "Better protection"
    ],
    "tags": [
      "Computer Vision",
      "Security",
      "Edge AI"
    ]
  },
  "bezpecnost/threat-detection-prevention": {
    "title": "AI Threat Detection & Prevention",
    "tagline": "Real-time detection of cyber threats.",
    "description": [
      "An advanced system identifies suspicious activity across the network and endpoints.",
      "It responds to incidents automatically and isolates compromised nodes before the threat spreads.",
      "Minimises risk without the need for constant manual supervision."
    ],
    "benefits": [
      "Real-time detection",
      "Automatic response",
      "Fewer false positives",
      "Better MTTR"
    ],
    "tags": [
      "Cybersecurity",
      "SOC",
      "EDR"
    ]
  },
  "bezpecnost/behavioralni-hrozby": {
    "title": "Behavioural threat recognition",
    "tagline": "Attack detection without relying on known signatures.",
    "description": [
      "The system analyses behaviour patterns of users, devices and network traffic.",
      "It instantly reports anomalies indicating a cyber attack, even for brand-new types of threats.",
      "You get proactive protection that catches what traditional tools let through."
    ],
    "benefits": [
      "Zero-day protection",
      "Behavioural analysis",
      "Proactive detection",
      "Lower breach risk"
    ],
    "tags": [
      "UEBA",
      "Anomaly Detection",
      "Security"
    ]
  },
  "bezpecnost/detekce-utoku-v-realnem-case": {
    "title": "Real-time cyber attack detection",
    "tagline": "24/7 network monitoring with automatic blocking.",
    "description": [
      "The system monitors network traffic non-stop and automatically detects and blocks threats.",
      "It removes dependence on manual analysis and cuts attack response time to seconds.",
      "Integrates into existing infrastructure without major changes."
    ],
    "benefits": [
      "Auto-blocking",
      "Fast response",
      "No HW replacement",
      "Network monitoring"
    ],
    "tags": [
      "NDR",
      "Network Security",
      "Automation"
    ]
  },
  "personalistika/ai-mentor-kariera": {
    "title": "AI mentor for career planning",
    "tagline": "A structured growth path tailored to every employee.",
    "description": [
      "AI analyses skills, experience and goals and builds a concrete development plan.",
      "It continuously evaluates progress and adapts recommendations to the current market.",
      "People get individual guidance, HR gets an overview of development needs."
    ],
    "benefits": [
      "Personalised plan",
      "Higher engagement",
      "Better retention",
      "Data overview"
    ],
    "tags": [
      "Talent Development",
      "Career",
      "L&D"
    ]
  },
  "personalistika/talent-match-nabor": {
    "title": "AI Talent Match: recruitment automation",
    "tagline": "Matches candidates to roles in a fraction of the time of manual screening.",
    "description": [
      "The system analyses skills, experience and role requirements and automatically recommends the best candidates.",
      "It learns from your decisions and keeps improving matching accuracy.",
      "The HR team has more time for interviews and less for sorting CVs."
    ],
    "benefits": [
      "Faster hiring",
      "Better candidates",
      "Lower cost-per-hire",
      "No bias"
    ],
    "tags": [
      "HR Tech",
      "ATS",
      "ML"
    ]
  },
  "personalistika/hodnoceni-kompetenci": {
    "title": "Competency assessment and development",
    "tagline": "Objective skills measurement across the organisation.",
    "description": [
      "AI measures employee competencies and identifies development opportunities based on data.",
      "Replaces subjective manager ratings with consistent metrics.",
      "The result is faster growth of people and more efficient HR processes."
    ],
    "benefits": [
      "Objective data",
      "Faster growth",
      "Less subjectivity",
      "Structured process"
    ],
    "tags": [
      "Skills",
      "Performance",
      "HR Analytics"
    ]
  },
  "personalistika/personalizace-vzdelavani": {
    "title": "Personalised learning plans",
    "tagline": "Learning adapted to individual pace and style.",
    "description": [
      "The system analyses a learner's results and pace and dynamically adjusts content and difficulty.",
      "The learning path adapts in real time according to progress.",
      "Measurably more effective learning and less admin work for trainers."
    ],
    "benefits": [
      "Personalised pace",
      "Higher efficiency",
      "Less admin",
      "Adaptive learning"
    ],
    "tags": [
      "EdTech",
      "Adaptive Learning",
      "LMS"
    ]
  },
  "vyroba-logistika/prediktivni-udrzba-stroju": {
    "title": "Fleet management and predictive maintenance",
    "tagline": "Prevent failures before they stop production.",
    "description": [
      "Machine learning analyses data from sensors, telematics and operational logs.",
      "Models detect anomalies before they cause an outage and schedule servicing at the right time.",
      "Reduces unplanned downtime, extends equipment life and saves operating costs."
    ],
    "benefits": [
      "Less downtime",
      "Longer HW life",
      "Lower costs",
      "Planned servicing"
    ],
    "tags": [
      "Predictive Maintenance",
      "IoT",
      "Industry 4.0"
    ]
  },
  "vyroba-logistika/optimalizace-vyrobnich-linek": {
    "title": "Production line and warehouse optimisation",
    "tagline": "Real-time bottleneck identification.",
    "description": [
      "The system uses ML and predictive analytics to optimise lines and warehouse operations.",
      "It identifies bottlenecks, predicts downtime and adjusts capacity planning.",
      "Measurably higher production throughput and more efficient inventory management."
    ],
    "benefits": [
      "Higher throughput",
      "Less downtime",
      "Better inventory",
      "Real-time control"
    ],
    "tags": [
      "Manufacturing",
      "Optimization",
      "MES"
    ]
  },
  "vyroba-logistika/automatizovana-kontrola-kvality": {
    "title": "Automated quality control",
    "tagline": "Real-time visual inspection of products.",
    "description": [
      "The AI Inspector performs visual checks and identifies defects directly on the production line.",
      "Replaces or complements manual inspection and reduces complaints.",
      "More consistent quality without depending on the human factor."
    ],
    "benefits": [
      "Fewer defects",
      "Consistent QA",
      "Fewer complaints",
      "100% inspection"
    ],
    "tags": [
      "Computer Vision",
      "QA",
      "Manufacturing"
    ]
  },
  "vyroba-logistika/dodavatelsky-retezec": {
    "title": "Supply chain optimisation",
    "tagline": "Leaner warehouse, shorter lead times, better availability.",
    "description": [
      "The system analyses historical data, seasonal patterns and external factors to predict demand.",
      "Automated order management reduces both excess stock and stock-outs.",
      "A leaner warehouse and measurably lower operating costs."
    ],
    "benefits": [
      "Lower inventory",
      "Fewer stock-outs",
      "Auto-ordering",
      "Demand forecasting"
    ],
    "tags": [
      "Supply Chain",
      "Forecasting",
      "Inventory"
    ]
  },
  "vyroba-logistika/robotizace-montaznich-linek": {
    "title": "Robotic automation of assembly lines",
    "tagline": "Industry 4.0 optimisation integrated with your existing infrastructure.",
    "description": [
      "The system optimises assembly lines in real time and increases productivity by up to 40%.",
      "It combines computer vision, predictive analytics and robotic control.",
      "Reduces errors to a minimum and integrates with existing production infrastructure."
    ],
    "benefits": [
      "Higher productivity",
      "Fewer errors",
      "Industry 4.0",
      "Easy integration"
    ],
    "tags": [
      "Robotics",
      "Industry 4.0",
      "Automation"
    ]
  },
  "finance/hedging-menova-rizika": {
    "title": "Hedging and currency risk management",
    "tagline": "Protects cash flow from exchange rate swings.",
    "description": [
      "Predictive models analyse market data and propose hedging strategies tailored to your portfolio.",
      "The system reacts in real time and automates recommendations for the trader.",
      "The result is lower currency losses and more predictable cash flow."
    ],
    "benefits": [
      "Lower FX losses",
      "Predictable cash flow",
      "Auto-recommendations",
      "Real-time"
    ],
    "tags": [
      "Treasury",
      "FX",
      "Risk Management"
    ]
  },
  "finance/portfoliovy-manazer": {
    "title": "AI portfolio manager",
    "tagline": "Portfolio optimisation according to your defined risk strategy.",
    "description": [
      "The system continuously analyses market data and automatically rebalances the portfolio.",
      "It processes hundreds of data sources in real time and reacts to changes faster than is manually possible.",
      "Consistent return optimisation with active risk management."
    ],
    "benefits": [
      "Auto-rebalancing",
      "Active risk control",
      "Multi-source data",
      "24/7 monitoring"
    ],
    "tags": [
      "Investment",
      "Portfolio",
      "Quant"
    ]
  },
  "finance/predikce-fuzi-akvizic": {
    "title": "Corporate M&A forecasting",
    "tagline": "Identifies M&A opportunities before they become public.",
    "description": [
      "AI analyses big data and predicts potential mergers and acquisitions with high accuracy.",
      "It processes hundreds of data sources in real time and delivers actionable outputs.",
      "You get ahead of the competition in spotting strategic opportunities."
    ],
    "benefits": [
      "Ahead of the market",
      "Actionable insights",
      "Multi-source",
      "Strategic edge"
    ],
    "tags": [
      "M&A",
      "Strategy",
      "Big Data"
    ]
  },
  "finance/predikce-financnich-trendu": {
    "title": "Financial trend and arbitrage prediction",
    "tagline": "Spots trading opportunities earlier than traditional tools.",
    "description": [
      "Machine learning processes historical and live data to predict trends.",
      "It identifies arbitrage situations and warns of increased risk.",
      "Systematically higher portfolio returns backed by data."
    ],
    "benefits": [
      "Trend prediction",
      "Arbitrage detection",
      "Risk alerts",
      "Higher returns"
    ],
    "tags": [
      "Trading",
      "ML",
      "Markets"
    ]
  },
  "finance/rizeni-derivatu": {
    "title": "Financial derivatives and options management",
    "tagline": "Automated trading with predictive analysis.",
    "description": [
      "The system evaluates market conditions, identifies opportunities and manages risk in real time.",
      "More accurate decisions and lower operational risk.",
      "Measurable improvement in derivatives portfolio performance."
    ],
    "benefits": [
      "Auto-trading",
      "Risk control",
      "Higher accuracy",
      "Real-time"
    ],
    "tags": [
      "Derivatives",
      "Options",
      "Algo Trading"
    ]
  },
  "finance/analyza-financnich-toku": {
    "title": "Cash flow analysis and management",
    "tagline": "Full control over cash flow without manual reports.",
    "description": [
      "An intelligent system automates cash flow analysis and optimises costs.",
      "It forecasts financial trends based on real-time data.",
      "Eliminates manual report processing and reduces the risk of wrong decisions."
    ],
    "benefits": [
      "Auto-reporting",
      "Cash flow forecasting",
      "Fewer errors",
      "Real-time"
    ],
    "tags": [
      "FP&A",
      "Cashflow",
      "Finance Ops"
    ]
  },
  "marketing/ai-copywriter": {
    "title": "AI copywriter for personalised campaigns",
    "tagline": "Targeted copy for every segment at a scale you couldn't manage by hand.",
    "description": [
      "AI generates marketing copy tailored to specific customer segments.",
      "Shortens campaign creation time and increases conversions through relevance.",
      "A consistent brand voice at scale."
    ],
    "benefits": [
      "Faster campaigns",
      "Higher conversion",
      "Brand voice",
      "Personalisation"
    ],
    "tags": [
      "Content",
      "LLM",
      "Personalization"
    ]
  },
  "marketing/influencer-marketing": {
    "title": "Influencer strategy optimisation",
    "tagline": "Data-driven recommendations instead of manual evaluation.",
    "description": [
      "The system analyses influencer performance, tracks trends and optimises campaigns for ROI.",
      "It delivers precise recommendations backed by real-time data.",
      "More efficient budget allocation and measurable results from every collaboration."
    ],
    "benefits": [
      "Higher ROI",
      "Data-driven recommendations",
      "Trend tracking",
      "Real-time"
    ],
    "tags": [
      "Influencer",
      "Marketing Analytics",
      "ROI"
    ]
  },
  "marketing/personalizace-strategii": {
    "title": "AI marketing strategy personaliser",
    "tagline": "Strategies tailored to every segment automatically.",
    "description": [
      "The system analyses customer data and adapts marketing strategies to each segment.",
      "Predictive behaviour models increase conversions.",
      "Measurably better ROI and more effective outreach."
    ],
    "benefits": [
      "Personalisation",
      "Higher ROI",
      "Behavioural data",
      "Auto-optimisation"
    ],
    "tags": [
      "Marketing Automation",
      "Personalization",
      "CDP"
    ]
  },
  "marketing/navigator-influencer": {
    "title": "Influencer personalisation navigator",
    "tagline": "Every collaboration hits a precisely defined segment.",
    "description": [
      "AI analyses influencers by relevance, audience and performance data.",
      "It matches campaigns with influencers who will deliver maximum impact.",
      "No more blind choices based on follower counts."
    ],
    "benefits": [
      "Precise match",
      "Higher impact",
      "Data-driven choice",
      "Measurable ROI"
    ],
    "tags": [
      "Influencer",
      "Audience",
      "Matching"
    ]
  },
  "vyzkum-vyvoj/materialovy-vyzkum": {
    "title": "Materials research accelerator",
    "tagline": "Identifies promising materials before you enter the lab.",
    "description": [
      "Predictive models evaluate thousands of experiments and optimise material properties.",
      "The development cycle gets shorter and the cost of the whole process drops.",
      "The research team focuses on real work, not routine testing."
    ],
    "benefits": [
      "Shorter cycle",
      "Lower costs",
      "More iterations",
      "Data-led guidance"
    ],
    "tags": [
      "Materials",
      "R&D",
      "Simulation"
    ]
  },
  "vyzkum-vyvoj/kvantove-technologie": {
    "title": "Quantum research accelerator",
    "tagline": "Advanced simulations and automated experiment optimisation.",
    "description": [
      "A specialised AI platform processes large scientific data sets and identifies key patterns.",
      "The team focuses on interpreting results instead of routine data work.",
      "Multiplies the speed from hypothesis to result."
    ],
    "benefits": [
      "Faster research",
      "More insights",
      "Less routine",
      "Better focus"
    ],
    "tags": [
      "Quantum",
      "Scientific Computing",
      "Research"
    ]
  },
  "vyzkum-vyvoj/biokompatibilni-materialy": {
    "title": "Biocompatible materials research",
    "tagline": "Identifies promising material combinations before physical testing.",
    "description": [
      "The platform accelerates research of biocompatible materials using predictive analysis.",
      "It optimises experimental processes and shortens development time.",
      "Higher project success rates and lower lab testing costs."
    ],
    "benefits": [
      "Fewer tests",
      "Higher success rate",
      "Shorter development",
      "Lower costs"
    ],
    "tags": [
      "Biomaterials",
      "MedTech",
      "Simulation"
    ]
  },
  "vyzkum-vyvoj/simulace-vyrobnich-materialu": {
    "title": "Simulation and optimisation of production materials",
    "tagline": "Know how a material behaves in advance, without costly prototypes.",
    "description": [
      "AI combines predictive analysis and ML to simulate materials before production starts.",
      "Shortens development cycles, reduces defects and optimises consumption.",
      "Measurably lower costs and shorter time-to-market."
    ],
    "benefits": [
      "Fewer prototypes",
      "Fewer defects",
      "Time-to-market",
      "Optimised consumption"
    ],
    "tags": [
      "Simulation",
      "Manufacturing",
      "Materials"
    ]
  },
  "vyzkum-vyvoj/genomicka-data": {
    "title": "Genomic data exploration and modelling",
    "tagline": "Efficient DNA research and prediction of genetic diseases.",
    "description": [
      "The system automates processing of large genomic data sets.",
      "It identifies patterns and correlates that manual analysis misses.",
      "Speeds up research and opens new diagnostic possibilities."
    ],
    "benefits": [
      "Faster research",
      "Deep insights",
      "Auto-processing",
      "New diagnostics"
    ],
    "tags": [
      "Genomics",
      "Bioinformatics",
      "Health AI"
    ]
  },
  "prodej-obchod/predikce-cen": {
    "title": "Price prediction and pricing strategy",
    "tagline": "Automated pricing that reacts to the market in real time.",
    "description": [
      "Predictive algorithms analyse market data and propose optimal pricing strategies.",
      "Pricing reacts to changes in demand, competition and seasonal patterns without manual intervention.",
      "Higher margins, better conversion and a competitive advantage built on data."
    ],
    "benefits": [
      "Higher margins",
      "Auto-pricing",
      "Trend reaction",
      "Competitive advantage"
    ],
    "tags": [
      "Pricing",
      "Revenue",
      "Dynamic Pricing"
    ]
  },
  "prodej-obchod/prodejni-teritoria": {
    "title": "Sales territory prediction and optimisation",
    "tagline": "Data-backed territory allocation across your team.",
    "description": [
      "The system analyses historical data, market potential and sales rep performance.",
      "It proposes the optimal territory assignment based on real opportunities.",
      "Higher team efficiency, lower operating costs and measurable revenue growth."
    ],
    "benefits": [
      "Higher efficiency",
      "Revenue growth",
      "Data-driven allocation",
      "Lower costs"
    ],
    "tags": [
      "Sales Ops",
      "Territory",
      "Planning"
    ]
  },
  "prodej-obchod/b2b-strategie": {
    "title": "B2B sales strategy personaliser",
    "tagline": "Strategies tailored to the segment and to each individual contact.",
    "description": [
      "The system analyses customer behaviour in real time and adapts sales strategies.",
      "Higher conversion rates and a shorter sales cycle without manual work.",
      "Integrates into your existing CRM and sales tools."
    ],
    "benefits": [
      "Higher conversion",
      "Shorter cycle",
      "CRM integration",
      "Real-time"
    ],
    "tags": [
      "B2B Sales",
      "CRM",
      "Personalization"
    ]
  },
  "prodej-obchod/lead-scoring": {
    "title": "Sales opportunity predictor and lead scoring",
    "tagline": "Your sales team focuses on the leads most likely to convert.",
    "description": [
      "Machine learning automatically scores leads and predicts sales opportunities.",
      "It identifies promising contacts using data from your CRM, website and external sources.",
      "Higher sales productivity and better use of the pipeline."
    ],
    "benefits": [
      "Better prioritisation",
      "Higher productivity",
      "Multi-source data",
      "Higher win rate"
    ],
    "tags": [
      "Lead Scoring",
      "Sales Ops",
      "ML"
    ]
  },
  "prodej-obchod/cross-sell-up-sell": {
    "title": "AI assistant for cross-selling and up-selling",
    "tagline": "Product recommendations right during the sales interaction.",
    "description": [
      "AI identifies cross-sell and up-sell opportunities while you're in contact with the customer.",
      "Based on purchase behaviour analysis, it recommends relevant products at the right moment.",
      "Higher average order value and better use of your customer base."
    ],
    "benefits": [
      "Higher AOV",
      "Real-time tips",
      "Better use of customer base",
      "Consistent pitch"
    ],
    "tags": [
      "Sales Enablement",
      "Recommendations",
      "AI Assistant"
    ]
  },
  "pravni-sluzby/predikce-soudnich-rozhodnuti": {
    "title": "Court decision prediction",
    "tagline": "A data foundation for strategic decisions in disputes.",
    "description": [
      "The system analyses legal precedents and predicts the likely outcomes of disputes.",
      "It processes thousands of rulings and identifies decision patterns of individual judges.",
      "An objective risk estimate before a dispute begins."
    ],
    "benefits": [
      "Data-based risk estimate",
      "Strategic decisions",
      "Precedent analysis",
      "Better preparation"
    ],
    "tags": [
      "LegalTech",
      "NLP",
      "Litigation"
    ]
  },
  "pravni-sluzby/analyza-smluv": {
    "title": "Legal assistant for contract analysis",
    "tagline": "Automated identification of risks in contracts.",
    "description": [
      "AI quickly identifies risky clauses and unusual terms in contracts.",
      "Saves time for lawyers and companies and lowers the chance of overlooking critical provisions.",
      "Deployable on its own or as part of internal systems."
    ],
    "benefits": [
      "Faster review",
      "Fewer oversights",
      "Consistent checks",
      "Audit trail"
    ],
    "tags": [
      "Contract Review",
      "LegalTech",
      "NLP"
    ]
  },
  "pravni-sluzby/pravni-precedenty": {
    "title": "Automated processing of legal precedents",
    "tagline": "Structured case-law overviews ready to use.",
    "description": [
      "The system analyses and categorises rulings from available databases.",
      "Saves dozens of hours of manual research and lowers legal research costs.",
      "The output is structured overviews of relevant precedents."
    ],
    "benefits": [
      "Time savings",
      "Lower costs",
      "Structured outputs",
      "Database coverage"
    ],
    "tags": [
      "LegalTech",
      "Research",
      "NLP"
    ]
  },
  "pravni-sluzby/due-diligence": {
    "title": "Due diligence and M&A analysis",
    "tagline": "Hundreds of documents and key risks in a fraction of the time.",
    "description": [
      "Automate document processing in M&A and uncover risks quickly.",
      "AI delivers precise financial insights for better-informed decisions.",
      "Due diligence shortened from weeks to days."
    ],
    "benefits": [
      "Faster DD",
      "Risk identification",
      "Financial insight",
      "Better decisions"
    ],
    "tags": [
      "M&A",
      "Due Diligence",
      "Document AI"
    ]
  },
  "sprava-majetku/udrzba-inventarizace": {
    "title": "Maintenance and asset inventory optimisation",
    "tagline": "AI predicts failures before they happen.",
    "description": [
      "Automate corporate asset management, optimise maintenance planning and reduce operating costs.",
      "Smart records eliminate manual errors and save hundreds of hours a year.",
      "Inventory under control in real time."
    ],
    "benefits": [
      "Failure prediction",
      "Lower costs",
      "Automatic records",
      "Fewer errors"
    ],
    "tags": [
      "Asset Management",
      "Predictive Maintenance",
      "IoT"
    ]
  },
  "sprava-majetku/digitalni-inspekce": {
    "title": "Digital asset management and optimisation",
    "tagline": "Prevents failures and optimises maintenance plans.",
    "description": [
      "The Inspector automates asset inspection and management using ML and data analysis.",
      "Clear digital records with measurable savings.",
      "Higher operational reliability without higher staff costs."
    ],
    "benefits": [
      "Digital twin",
      "Higher reliability",
      "Time savings",
      "Better overview"
    ],
    "tags": [
      "Digital Twin",
      "Asset",
      "ML"
    ]
  },
  "sprava-majetku/revize-technologii": {
    "title": "Maintenance and inspection management for equipment",
    "tagline": "Regulatory compliance and no unplanned downtime.",
    "description": [
      "Automate inspection scheduling using AI and sensor data.",
      "Predictive analysis extends equipment life and improves utilisation of service teams.",
      "Compliance with legal requirements without manual admin."
    ],
    "benefits": [
      "Compliance",
      "Less downtime",
      "Longer equipment life",
      "Optimal scheduling"
    ],
    "tags": [
      "Maintenance",
      "Compliance",
      "IoT"
    ]
  },
  "rizeni-projektu/orchestrator-zdroju": {
    "title": "Project resource and deadline orchestrator",
    "tagline": "No more manual planning and capacity clashes.",
    "description": [
      "The system coordinates team capacity allocation, deadlines and budget spending across projects.",
      "It detects resource conflicts before they cause delays.",
      "More predictable delivery and lower operating costs."
    ],
    "benefits": [
      "No conflicts",
      "Predictable delivery",
      "Auto-planning",
      "Lower costs"
    ],
    "tags": [
      "PPM",
      "Resource Planning",
      "Automation"
    ]
  },
  "rizeni-projektu/milniky-rezerv": {
    "title": "Milestone and resource buffer coordinator",
    "tagline": "Predicts risks before they affect the schedule.",
    "description": [
      "The system coordinates milestones and optimises resource allocation.",
      "It predicts risks and reduces the operational load on project managers.",
      "Higher project success rates and demonstrably lower costs."
    ],
    "benefits": [
      "Risk prediction",
      "Higher success rate",
      "Less admin",
      "Better margins"
    ],
    "tags": [
      "Project Management",
      "Risk",
      "PMO"
    ]
  },
  "rizeni-projektu/agilni-rizeni": {
    "title": "Agile project management and impact prediction",
    "tagline": "Better decisions based on data.",
    "description": [
      "The platform predicts the impact of decisions, optimises processes and reduces risk.",
      "It adapts to the specific needs of your organisation and integrates with existing tools.",
      "Higher delivery success and shorter time to results."
    ],
    "benefits": [
      "Data-driven decisions",
      "Auto-optimisation",
      "Higher success rate",
      "Integration"
    ],
    "tags": [
      "Agile",
      "PM Tools",
      "Decision Support"
    ]
  },
  "zakaznicka-zkusenost/predikce-retence": {
    "title": "Churn prediction and reduction",
    "tagline": "Spots warning signs of customers leaving before it happens.",
    "description": [
      "AI analyses customer behaviour in real time and flags risk patterns.",
      "It proposes concrete retention steps for every customer.",
      "Demonstrably higher loyalty and churn rate reduced by tens of percent."
    ],
    "benefits": [
      "Lower churn",
      "Higher loyalty",
      "Targeted retention",
      "Real-time signals"
    ],
    "tags": [
      "Retention",
      "Churn",
      "CX Analytics"
    ]
  },
  "zakaznicka-zkusenost/virtualni-ambasador": {
    "title": "Virtual brand ambassador",
    "tagline": "Authentic 24/7 communication in your brand's voice.",
    "description": [
      "The virtual ambassador provides personalised communication around the clock.",
      "Consistent, context-aware interactions deepen loyalty.",
      "Reflects your brand's unique voice and values, with no generic answers."
    ],
    "benefits": [
      "24/7 communication",
      "Brand voice",
      "Personalisation",
      "Higher loyalty"
    ],
    "tags": [
      "Brand",
      "Conversational AI",
      "CX"
    ]
  }
};
