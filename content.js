/* =========================================================
   CONTENT OF THE SITE
   This is the only file you need to touch to change the text.
   To add a session: copy a whole block { ... }, paste it at the end
   of the list, put a comma between blocks, and change the text.
   { ready: false } shows a session as "Coming soon".
   ========================================================= */

window.AUTHOR = "Héloïse Guerault";

window.SESSIONS = [
  /* ---------- Session 1 ---------- */
  {
    speaker: "Rishabh, Yibo and Nirvan",
    role: "",
    company: "Singapore American School",
    date: "09/10/2026",
    title: "Vibecoding",
    definition: "Vibecoding is a new way of creating websites and apps in which you describe the result you want in everyday language, and an AI tool turns that description into a working product. The creator's role shifts from writing code to directing the outcome: shaping the design, reviewing what the AI builds and refining it step by step, before tools such as GitHub and Vercel store it and publish it online.",
    learnings: [
      { t: "Marketers can now build without developers",
        d: "With tools like Claude Design, you describe the look and content of a page in words and the AI builds it. A landing page, a campaign microsite or a product prototype no longer has to wait for a developer, so the person who knows the customer can build the page directly." },
      { t: "From idea to a live link in minutes",
        d: "GitHub stores the code and every version of it; Vercel turns it into a public website and updates it in seconds after each change. Every proposed change also gets its own preview link, so a team can check a page before it goes live. For marketing, this means testing an idea with real people quickly and cheaply." },
      { t: "Knowing the three layers lets you brief the AI precisely",
        d: "index.html holds the words, styles.css holds the look, script.js holds the behaviour. In marketing terms: the copy, the brand identity, and what happens when someone clicks the call to action. Knowing which layer to change makes your instructions to the AI clear." }
    ],
    notes: [
      { h: "What surprised me",
        p: "How short the path is between an idea and a public website. You describe a design in words, the code goes to GitHub, and Vercel publishes it again after every change, with no manual uploading at all." },
      { h: "How it connects to my courses",
        p: "In marketing, the speed of testing matters. A landing page for a new product idea can now go live in an afternoon, which changes how fast a brand can try a concept with real people before investing in it." },
      { h: "What I will do with it",
        p: "This website is my first real project with these tools. I will add a page after each guest speaker session to keep track of the key ideas." }
    ]
  },

  /* ---------- Session 2 ---------- */
  {
    speaker: "Nick Goh",
    role: "CMO",
    company: "Yellow Pages Singapore",
    date: "30/10/2026",
    title: "Agentic AI",
    definition: "Agentic AI describes AI systems that do more than answer a single question: each one takes on a role, carries out a sequence of tasks towards a goal and passes its work to the next step, while a human sets the direction and checks the results. In marketing, a set of these AI agents can work like a small team, from the first brief to the evaluation of a campaign.",
    learnings: [
      { t: "A marketing team built from AI roles",
        d: "Nick split the work of an agency into six roles, each saved as a reusable Claude skill inside one Project: a Brief Writer, a Brief Validator and a Strategist for planning; an Art Director, a Copywriter and a Reviewer for production. The output of each role feeds the next, and a scheduled task can start the chain from an emailed request. The marketer's skill shifts from doing each task to designing the chain and approving what passes through it." },
      { t: "CRAFT: brief the AI the way you would brief an agency",
        d: "A prompt works best when it makes five things explicit: the Concept (the idea behind the request), the Role the AI should play, the Action it must carry out, the Format of the output and the Tone. In marketing terms, CRAFT is a creative brief. Nick then had a Brief Validator check the objective, audience, message and metric in a fresh chat before anything was produced, because every later step is only as good as the brief." },
      { t: "AI can judge the work, not only make it",
        d: "A Creative Review Scorer rated each execution of a fictional Louis Vuitton launch, the Terra handbag, through the lenses of three agencies (BBH, Ogilvy and McCann), with strengths, weaknesses and one concrete fix. The Instagram Story scored 5.7/10, the feed post 4.3/10, and a reworked visual reached 6.7/10. Another skill checks copy against the Singapore Code of Advertising Practice. Evaluation becomes a fast loop, while the decision about what to change stays human." }
    ],

    /* The reflection, written as an essay.
       chapters: each has a title (h) and blocks, shown in order:
         "text"            a paragraph. [[...]] inside it becomes a clickable side note.
         { quote: "..." }  a large pull quote (optional)
         { figure: "chain" } or { figure: "scores" }  an interactive figure (data below) */
    essay: {
      title: "REFLECTION",
      standfirst: "Agentic AI can organise marketing work into a chain of specialised tasks. This reflection looks at what that changes, what it does not change, and why human judgement should remain at the centre of every decision.",
      chapters: [
        { h: "From tools to workflows", blocks: [
          "The session presented agentic AI not as a single tool but as a workflow: a sequence of defined roles (brief writing, validation, strategy, design, copywriting and review), in which the output of each step becomes the input of the next. The example used was a fictional luxury product launch, prepared from the brief to the evaluation of the creative work within one environment.",
          "In my view, the main lesson concerns organisation rather than technology. Dividing the work into smaller tasks with explicit handoffs makes each output easier to check, and therefore easier to control. This logic is not new: it reflects the division of labour between planning, creative and review functions that agencies have relied on for decades.[[The industry context presented was consistent with this shift: large holding groups are consolidating their agencies, and some companies are reallocating budgets towards AI. These signals point to restructuring, but their long-term effect on marketing roles remains uncertain.]]",
          { figure: "chain" },
          "I remain cautious about how far this can go. A workflow that runs smoothly is not necessarily a workflow that produces sound decisions. Each step inherits the assumptions of the previous one, so a weak brief can travel through the entire chain and reappear at the end as a well presented but misguided campaign. The efficiency gains are real, yet they increase rather than reduce the need for careful supervision."
        ]},
        { h: "Keeping the human at the centre", blocks: [
          "In the workflow presented, the human intervenes at step four, after the strategy and before any production. This placement is significant: the person does not simply correct a finished output, but approves the strategic direction on which everything else depends. Responsibility for the brand stays with a person at the moment where it matters most.",
          "I would go further than this model. Human judgement should not be limited to a single checkpoint; it should be present throughout, from framing the problem and questioning the data used, to the final decision to publish. AI can propose options and point out weaknesses, but accountability towards consumers, the brand and the law cannot be delegated to a system.[[Advertising remains subject to codes of practice, such as the Singapore Code of Advertising Practice. Responsibility for compliance lies with the advertiser and its partners, not with the tool used to produce the content.]]",
          "The CRAFT framework (Concept, Role, Action, Format, Tone) supports this view. It is less a technical technique than a reminder that the quality of an output depends on the quality of the brief. Writing a clear brief, whether for an agency or an AI system, requires the marketer to know precisely what they want before delegating anything."
        ]},
        { h: "Evaluation and its limits", blocks: [
          "The session also showed AI being used to evaluate creative work, scoring each execution through the lenses of three agencies. The feedback was concrete and, in several cases, relevant: it noted that the setting contradicted the research and that the product shown did not match the one described in the brief.",
          { figure: "scores" },
          "These scores should nevertheless be read with caution. They measure conformity to the criteria the system has been given, not the actual response of consumers. A rubric rewards what it can recognise, and the highest rated visual was itself judged more refined than surprising. If creative work is optimised mainly towards such scores, it risks converging on a competent but undistinctive average.",
          "This matters from a brand-building perspective. According to Byron Sharp, brands grow through mental and physical availability, supported by consistent and distinctive brand assets.[[Sharp, B. (2010). How Brands Grow: What Marketers Don't Know. Oxford University Press.]] Producing more content more quickly does not build distinctiveness on its own, and may even dilute it. Deciding which brand codes to protect over time is a strategic choice that, in my view, must remain with the people who understand the brand and its consumers.",
        ]},
        { h: "What I will do with it", blocks: [
          "In my group projects, I will use CRAFT to structure briefs, ask a separate chat to challenge a brief before relying on it, and always review AI outputs myself before they are shared.",
          "In fashion and beauty, where I hope to work, these tools could help small teams explore more ideas. I see them as support rather than replacement: the value of a marketer lies in judgement, understanding of the brand and responsibility for what is published."
        ]}
      ]
    },

    /* data for the interactive figures of the essay */
    chain: [
      { role: "Brief Writer", does: "Drafts the brief from the Project context: goal, audience, budget, timing.", note: "Starts automatically when a request arrives by email." },
      { role: "Brief Validator", does: "New chat, fresh eyes. Checks objective, audience, message and metric, then gives a verdict and the top fixes.", note: "The reviewer never wrote the brief it reviews." },
      { role: "Strategist", does: "Digests the validated brief and shapes the Big Idea into a one-page proposition.", note: "Research on the brand and product feeds this step." },
      { role: "You", does: "Approve the strategy and save it to the knowledge base.", note: "The only human step, placed before anything is produced.", human: true },
      { role: "Designer + Copywriter", does: "Key visuals through Higgsfield, plus a messaging hierarchy adapted to each channel.", note: "Output: “Nothing to explain. Terra. Louis Vuitton craft, since 1854.”" },
      { role: "Reviewer", does: "Checks the work against the brand voice, the brief and the Big Idea, then edits and signs off.", note: "Then the Creative Review Scorer rates each execution." }
    ],
    scores: {
      lenses: ["BBH", "Ogilvy", "McCann"],
      items: [
        { name: "Instagram Story, 3 frames", v: [5, 6, 6], verdict: "Strong craft close-up, but the desert setting works against the research and two frames are near duplicates." },
        { name: "Instagram feed post", v: [4, 4, 5], verdict: "Restrained caption, but a generic luxury-in-the-desert image: the Big Idea reads as a slogan, not something you see." },
        { name: "Reworked: hand on the clasp", v: [6, 7, 7], verdict: "The moment before she opens the bag carries desire and anticipation. Best idea of both rounds, though more refined than surprising.", best: true }
      ]
    }
  },

  /* ---------- Session 3 ---------- */
  {
    speaker: "Cindy Leong",
    role: "Head of Scaled Agency Growth, APAC",
    company: "LinkedIn Marketing Solutions",
    date: "13/11/2026",
    title: "LinkedIn",
    art: "word", artWord: "LinkedIn",
    definition: "LinkedIn is the world's largest professional network, with more than 1.3 billion members, including 427 million in Asia-Pacific and 5.5 million in Singapore. It has evolved from a job site into a full ecosystem where professionals connect, learn, hire and sell, which allows both B2B and B2C brands to reach people in a professional mindset.",
    learnings: [
      { t: "A large, verified audience in a professional mindset",
        d: "LinkedIn counts more than 1.3 billion members, 71 million companies, 130 million decision-makers and 14 million C-suite executives, with around 100 million verified profiles. Its value rests on first-party professional data (job title, seniority, industry, company size, skills) and on trust: the platform reports a brand safety score above 99%. People come to learn and progress, so content is judged on usefulness and credibility." },
      { t: "B2B: speak to the 95%, not only the 5% ready to buy",
        d: "Most business buyers are not in the market today (the 95:5 rule), yet 86% already have a \u201cDay One\u201d list of about three brands, and 92% end up buying from it. Buying journeys last around 10 months and involve groups of about 6 people in small businesses and 20 or more in large ones, and 40 to 60% of deals are lost to indecision rather than to a competitor. The lesson: be known by the whole buying group early, and \u201csell buyability, not capability\u201d by making the decision feel safe." },
      { t: "Best practices: useful, structured, credible content",
        d: "With 94% of B2B buying groups using AI assistants before talking to sales, LinkedIn is now one of the most cited sources in AI answers. To be visible: publish educational content 2 to 3 times a week, structure it with headings, lists and data, write long-form articles (800 to 1,200 words) that earn 6.5x more AI citations than standard posts, and activate credible voices such as employees and executives. For B2C, LinkedIn suits high-consideration purchases: members share their aspirations, and professionals are also premium consumers." }
    ],

    essay: {
      title: "REFLECTION",
      standfirst: "LinkedIn is often seen as a place to look for a job. This reflection considers it from three angles: the user building a professional identity, the B2B brand selling to groups rather than individuals, and the consumer brand trying to earn attention in a professional space.",
      chapters: [
        { h: "A platform built on professional identity", blocks: [
          "What distinguishes LinkedIn from other social platforms is that members appear under their real name, job and employer, and that many profiles are now verified. This makes the network more credible, but it also changes how people behave: they are not only consuming content, they are managing a professional reputation. Every like, comment or post is, to some extent, public and attached to a career.",
          "From the user's point of view, this creates real value. A consistent profile makes a person findable by recruiters and peers, and following companies and experts turns the feed into a source of learning about an industry. The platform itself has moved in this direction, from \u201cwho you know\u201d to \u201cwhat you know\u201d: from a job site to a feed, then to an ecosystem of creators, video and thought leadership.",
          "I would add a note of caution. The same reputational logic can encourage polished self-promotion, where posts are written to impress rather than to inform. Figures on audience and trust also come from the platform itself, which has an interest in presenting them favourably.[[Membership, decision-maker and brand safety figures are reported by LinkedIn. They are useful orders of magnitude, but should be compared with independent sources before being used to justify a media budget.]] Using LinkedIn well therefore means staying authentic and reading its numbers critically."
        ]},
        { h: "B2B: selling to groups, not individuals", blocks: [
          "The most useful idea for me concerned B2B buying. A business purchase is rarely the decision of one person: it involves a buying group, from about six people in a small company to more than twenty in a large one, over a journey of around ten months. And at any given moment, only a small minority of potential buyers are actively looking.",
          { figure: "split", caption: "The 95:5 rule. Out of 100 potential business buyers, how many are in the market today? Click each group." },
          "This connects directly to How Brands Grow. The 95:5 rule comes from the Ehrenberg-Bass Institute, the same research centre as Byron Sharp, and applies the logic of mental availability to B2B: since 92% of buyers purchase from a brand already on their \u201cDay One\u201d list, brands must be known before the need arises.[[Dawes, J. (2021). Advertising effectiveness and the 95-5 rule. Ehrenberg-Bass Institute, for the LinkedIn B2B Institute.]] A strategy focused only on lead generation reaches the 5% and ignores the rest.",
          "The data on indecision also struck me. If 40 to 60% of deals are lost because the group cannot agree, the role of marketing is not only to persuade but to reduce perceived risk. Buyers fear making a mistake more than they fear missing out, and several of their main decision drivers concern the group (feeling able to defend the choice, feeling aligned) rather than price or features. Peer recommendations also weigh heavily once a shortlist is made. This is, in my view, where credible and expert content matters more than volume of advertising."
        ]},
        { h: "From the customer's point of view", blocks: [
          "For B2C brands, LinkedIn is less obvious, but customers are also professionals. Members increasingly share life moments and aspirations on the platform, which makes it relevant for high-consideration purchases such as financial services, cars or luxury goods. In sectors such as beauty and luxury, it seems better suited to building reputation and long-term desirability than to selling products directly.",
          { figure: "chain", caption: "How to be visible on LinkedIn, and in AI answers, according to the session. Click a step, or play the sequence.", play: "Play the steps" },
          "What these practices have in common is that they reward useful, structured and credible content rather than hard selling. They also connect to the title of the talk, from SEO to GEO: 83% of AI-assisted searches now end without a single click, and buyers ask AI assistants for advice before contacting a company, so being cited in those answers matters. I see this as a reason for more rigour in what brands publish, rather than for producing more content, and I remain cautious: these citation studies are directional, and no brand controls how an AI summarises it."
        ]},
        { h: "What I will do with it", blocks: [
          "As a future marketer in fashion and beauty, I would use LinkedIn mainly for what it does best in these sectors: building reputation, showing the people and expertise behind a brand, and reaching professionals who are also premium consumers, rather than selling products directly.",
          "I also take away that LinkedIn should be judged over time, on trust and familiarity, and not only on immediate leads. For B2B partners such as retailers or suppliers, this means speaking to the whole buying group long before a decision is made. Choosing what a brand says there, and how honestly, remains a human responsibility."
        ]}
      ]
    },

    split: {
      parts: [
        { label: "in market now", pct: 5, d: "Buyers actively looking for a solution today. Lead generation and sales activity can capture this demand.", ex: "But 92% of them buy from a brand already on their \u201cDay One\u201d list." },
        { label: "in market later", pct: 95, d: "Future buyers who will not purchase for months. Brand building aims to be known and trusted by the whole buying group before the need arises.", ex: "Measured by reach, awareness and recall over time, not cost per lead." }
      ]
    },
    chain: [
      { role: "Own buyer questions", does: "Identify the high-intent questions buyers ask, and answer them with educational content.", note: "AI cites new knowledge and depth more than opinion pieces." },
      { role: "Structure the content", does: "Clear headings, bullet lists, comparisons, \u201chow to choose\u201d guides, hard data and named examples.", note: "Every top-cited article in the study used lists or numbered items." },
      { role: "Post regularly", does: "Publish 2 to 3 times a week, mixing posts of 200 to 300 words and articles of 800 to 1,200 words.", note: "Long-form articles earn 6.5x more AI citations than standard posts." },
      { role: "Activate trusted voices", does: "Executives, employees, analysts and industry experts, aiming for genuine discussion in the comments.", note: "75% of LinkedIn citations in AI answers come from individuals, 25% from Company Pages." },
      { role: "Use native video", does: "Post video directly on LinkedIn, paired with text and real human voices.", note: "Captions also help content to be indexed." },
      { role: "Amplify and judge", does: "Boost the best organic content with paid media, then decide what to keep, change or stop.", note: "Paid media does not buy citations; a human judges what deserves amplification.", human: true }
    ]
  },

  /* ---------- Session 4 ---------- */
  {
    speaker: "Vitaliy Nechaev",
    role: "Head of ASEAN",
    company: "Cape.io",
    date: "",
    title: "Cape.io",
    subtitle: "Career and networking",
    definition: "Vitaliy Nechaev leads the ASEAN expansion of Cape.io, a platform that automates the production, checking and delivery of advertising campaigns across channels. Before that, he founded his own VR agency in Singapore, which he later sold to Entropia (now part of Accenture Song). The session focused mainly on his career path and achievements, and on practical advice: how to network, how to be remembered and where to start a career. It ended with a short demo of Cape.io.",
    learnings: [
      { t: "Networking: give first, follow up, stay in touch",
        d: "A network is built before it is needed. Give before you ask (share an article, make an introduction), follow up after every meeting, stay in touch regularly, and ask for advice rather than favours. Acquaintances matter as much as close contacts: a LinkedIn experiment with 20 million users found that moderately weak ties were the most useful for finding new jobs." },
      { t: "Be remembered: a clear story backed by proof",
        d: "People remember a specific story, not a list of skills. A short, clear introduction (who you are, what you focus on, what you have achieved) makes it easy for others to recommend you. Visible proof reinforces it: awards, press coverage, public speaking. The speaker cites 5 creative and business awards, features in outlets such as Channel News Asia and The Straits Times, and around 50 talks across Southeast Asia and the Middle East." },
      { t: "Build a track record step by step",
        d: "His career shows how credibility accumulates: moving to Singapore in 2012, founding a VR agency in 2015, winning more than 100 pitches with major brands and agencies in ASEAN and the Middle East, selling the company to Entropia (now part of Accenture Song), then leading Cape.io's expansion in ASEAN. Each step builds on proof from the previous one." }
    ],

    essay: {
      title: "REFLECTION",
      standfirst: "This session was less about a product than about careers: where to start, how to build a network and how to stand out. Three simple ideas, each with its limits.",
      chapters: [
        { h: "Where to start", blocks: [
          "Starting a career in a regional hub such as Singapore offers early exposure to many markets, brands and cultures at once. For a marketer, this is valuable: campaigns here are often designed for several countries, which teaches adaptation from the very beginning.",
          "Location alone is not enough, however. The market is small and competitive, and many international graduates aim for the same roles. Being in the right place creates opportunities; making use of them still depends on the network and the skills a person builds there."
        ]},
        { h: "Standing out", blocks: [
          "The advice to stop trying to win crowded races applies directly to careers. Instead of competing on the same generic profile as everyone else, it is more effective to find a specific need that few people address, and to become credible on it.[[The idea echoes Blue Ocean Strategy, which contrasts crowded markets with uncontested ones. Kim, W.C. and Mauborgne, R. (2005). Harvard Business School Press.]]",
          "One caution: a pocket may be quiet simply because there is little demand. This is why proving value with real results matters as much as finding the niche."
        ]},
        { h: "What I will do with it", blocks: [
          "Fashion and beauty marketing is a crowded race. As a future marketer, I want to find a specific angle where I can bring proven value, such as Asian markets or digital campaign operations, and build relationships with the people working in it over time, starting from Singapore."
        ]}
      ]
    }
  },

  /* ---------- Session 5 ---------- */
  {
    speaker: "",
    role: "",
    company: "",
    date: "",
    title: "AI in marketing",
    art: 2,
    definition: "Artificial intelligence is not new to marketing. A first generation of AI has long been used to predict and optimise, for example in ad targeting and bidding; a second, generative AI, now writes text and creates images and video. The session looked at what both can do for marketers, and at the risk of producing the same ideas as everyone else.",
    learnings: [
      { t: "AI is not new: from AI 1.0 to AI 2.0",
        d: "AI 1.0 is predictive: it analyses data to target audiences, set bids, recommend products and optimise campaigns, and has been part of advertising platforms for years. AI 2.0 is generative: it produces content such as copy, visuals and video from a prompt. What changed is not the presence of AI in marketing, but who can use it and for what." },
      { t: "What AI does well: targeting, optimisation, time",
        d: "The main benefits are better targeting and optimisation (reaching the right people and adjusting campaigns in real time) and savings in time and resources on repetitive tasks such as drafting variations, resizing assets or summarising data. These gains free time for strategy and creative thinking, if marketers choose to use it that way." },
      { t: "Prompting is now a marketing skill",
        d: "The quality of an AI output depends on the quality of the instruction. A good prompt works like a good creative brief: it gives context, the brand, the audience, the objective and the constraints, and asks for several options rather than one answer. Without this, AI tends to return the most common, and therefore least distinctive, result." }
    ],

    essay: {
      title: "REFLECTION",
      standfirst: "A simple classroom exercise showed how AI works better than any definition: asked to pick a number between 1 and 10, it almost always chooses 7. This reflection looks at what that reveals for marketers.",
      chapters: [
        { h: "The number 7 effect", blocks: [
          "When people are asked to pick a number between 1 and 10, they do not choose at random: 7 comes up far more often than any other number. AI models, trained on what people have written, reproduce this preference and amplify it, answering 7 almost every time.[[In a YouGov survey, 33% of Britons picked 7. Studies of AI models find that they choose 7 for this question in a large majority of cases.]]",
          { figure: "split", caption: "Out of 100 people asked to pick a number between 1 and 10, how many choose 7? Click each group." },
          "The lesson goes beyond numbers. AI does not invent: it predicts the most likely answer from existing data. For a marketer, this means that an AI left to itself will tend to propose the most expected idea, the one that already dominates its training data."
        ]},
        { h: "Sameness as a brand risk", blocks: [
          "This explains a growing concern in the industry: 86% of marketers say they have seen AI-generated content that resembles their competitors' work.[[Smartly, 2026 Digital Advertising Trends Report.]] The example of Jyske Bank, a Danish bank, discussed in class, illustrates the paradox: a campaign built with AI around the idea of being different ended up looking average.",
          "This connects directly to How Brands Grow: distinctive brand assets are what make a brand recognisable, and sameness erodes them. AI can produce more content, faster, but if every brand uses the same tools with the same generic prompts, the result is a market where everything looks alike. Distinctiveness therefore depends more than ever on human choices: the brief, the brand's own codes, and the courage to reject the first, most obvious answer."
        ]},
        { h: "What I will do with it", blocks: [
          "As a future marketer, I will use AI for what it does well, targeting, optimisation and saving time, while treating its first answer as the most predictable one rather than the best. In fashion and beauty, where brands live from their distinctiveness, the creative direction should remain human."
        ]}
      ]
    },

    split: {
      parts: [
        { label: "pick 7", pct: 33, d: "A third of people choose 7 when asked for a number between 1 and 10 (YouGov). It feels the most \u201crandom\u201d: odd, prime, not at the edges, not in the middle.", ex: "AI models trained on human data pick 7 almost every time." },
        { label: "pick another number", pct: 67, d: "The other nine numbers share the remaining two thirds, with the edges (1, 2, 9, 10) chosen very rarely.", ex: "A truly random choice would give each number 10%." }
      ]
    }
  },

  /* ---------- Session 6 ---------- */
  {
    speaker: "",
    role: "",
    company: "TikTok",
    date: "",
    title: "TikTok",
    art: "word", artWord: "TikTok",
    definition: "TikTok is a short-video entertainment platform where content is discovered through a personalised feed rather than through followers. For brands, it combines advertising, creator partnerships and, through TikTok Shop, direct shopping inside the app, so that discovery and purchase can happen in the same place.",
    learnings: [
      { t: "The new growth equation: community, creators, businesses",
        d: "TikTok presents growth as three connected parts: a community built on trust, transparency and authentic signals; creators, equipped with insights and matched with the right brand partners; and businesses, enabled to take part in culture with more ease, safety and scale." },
      { t: "Choose the ad format for the objective",
        d: "For maximum awareness, TopView is \u201cthe biggest billboard on TikTok\u201d, the first ad seen when opening the app, and TopFeed secures the first in-feed placement. Brand Auction Reach is the most flexible way to reach people at scale, while Reach & Frequency Standard Feed pre-books ads for messages that need certainty. The Pulse suite places ads next to the top 4% of trending, brand-suitable content, by theme (such as Beauty Pulse), by cultural moment (such as Valentine's Day) or next to premium publishers, with a trade-off between available inventory and precise context." },
      { t: "TikTok Shop: build a hero product, then bundle it",
        d: "Once a product becomes a hero SKU, bundling it raises the average order value: first as a twin pack with samples as gifts, then with a new item that answers a related need, and finally as a complete routine sold through LIVE shopping. NIVEA Thailand's \u201cPick-My-Bundle\u201d test increased livestream sales (GMV) by 16% versus the previous month, and bundles made up 49% of product orders; twin packs of the same product drove 45% of main orders against 4% for mixed bundles." }
    ],

    essay: {
      title: "REFLECTION",
      standfirst: "TikTok asks brands to join a culture rather than interrupt it, and increasingly to sell inside it. This reflection considers what that means for brand building, and where caution is needed.",
      chapters: [
        { h: "Brands as participants in culture", blocks: [
          "On TikTok, the feed is driven by interest rather than by who you follow, which gives any brand a chance to be discovered but also makes attention very fragile. The platform's answer is to place brands within culture: next to trending content, around seasonal moments, with creators who already speak the community's language.",
          "I find this approach coherent with how people use the app, but it carries a risk for brands. Being close to trends means being close to content a brand does not control, which is why brand suitability and context matter so much. The Pulse offers make this trade-off explicit: the more precise the context, the less inventory is available.[[Pulse placements range from broad adjacency to the top 4% of trending content in a market, to themed lineups and premium publisher content with hyper-targeted context but limited inventory.]] For premium brands, a narrower but safer context may be worth more than reach."
        ]},
        { h: "Commerce inside the feed", blocks: [
          "The TikTok Shop examples showed how discovery and purchase are merging. The bundling strategy is essentially a product and pricing strategy run through content: identify the product people already want, then use it to introduce new ones.",
          { figure: "chain", caption: "The hero SKU bundling strategy over a year, from TikTok's skincare example. Click a step, or play the sequence.", play: "Play the steps" },
          "For beauty, this is highly relevant: routines lend themselves naturally to bundles, and LIVE shopping recreates the advice of a store assistant. I would still read the results with some caution. The figures come from the platform itself, and optimising for order value can encourage impulse buying and frequent promotions, which may weaken a premium brand's pricing over time. The NIVEA test also showed that customers preferred simple twin packs over mixed bundles, a reminder that what marketers find clever is not always what customers want."
        ]},
        { h: "What I will do with it", blocks: [
          "As a future marketer in fashion and beauty, I would use TikTok to build cultural relevance through creators and carefully chosen contexts, and test TikTok Shop with a clear hero product. Decisions on pricing, promotions and brand image should stay with people who weigh long-term brand value, not only short-term sales."
        ]}
      ]
    },

    chain: [
      { role: "Find the hero SKU", does: "Start from one product with proven demand, such as a salicylic acid serum.", note: "Month 1: let the product prove itself." },
      { role: "Twin pack", does: "Sell it as a 2-piece set, with mask samples as giveaways.", note: "Raises average order value (AOV)." },
      { role: "Hero + new item", does: "Bundle the hero with a new product that answers a related pain point, such as a mud mask.", note: "Incubates the next hero SKU." },
      { role: "Sell in LIVE", does: "Promote the bundles in livestream shopping, where hosts explain and demonstrate.", note: "LIVE completes the conversion and drives up GMV." },
      { role: "Full routine", does: "Offer a complete solution bundle covering the whole skincare process.", note: "From one product to a routine within a year." },
      { role: "Judge the balance", does: "Check that bundles and promotions serve customers and protect the brand's price image.", note: "A human decision, not only a sales metric.", human: true }
    ]
  }
];
