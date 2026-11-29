// Content transcribed from the supplied service PDFs. Document labels are structure only.
export type ServiceDetailItem = {
  title: string;
  description: string;
};

export type ServiceDetailSection = {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  layout: "prose" | "cards" | "steps" | "benefits";
  items?: readonly ServiceDetailItem[];
  bullets?: readonly string[];
  outro?: string;
};

export type ServiceDetails = {
  hero: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    ctaLabel: string;
  };
  sections: readonly ServiceDetailSection[];
  closing: {
    title: string;
    paragraphs: readonly string[];
    ctaLabel: string;
    afterCta?: string;
  };
};

const serviceDetails: Readonly<Partial<Record<string, ServiceDetails>>> = {
  "01": {
    "hero": {
      "eyebrow": "BRAND STRATEGY & IDENTITY",
      "title": "A GOOD BRAND DOESN'T JUST LOOK DIFFERENT. IT MEANS SOMETHING DIFFERENT.",
      "paragraphs": [
        "A strong brand is more than a logo, a colour palette or a clever tagline. It's the impression you leave, the story you tell, and why people choose you.",
        "At Bright Communications, we bring strategy and creativity together to build brands with a clear purpose, a distinctive personality and an identity people remember."
      ],
      "ctaLabel": "LET'S BUILD YOUR BRAND"
    },
    "sections": [
      {
        "eyebrow": "INTRODUCTION",
        "title": "BEFORE PEOPLE BUY WHAT YOU DO, THEY NEED TO BELIEVE IN WHO YOU ARE.",
        "paragraphs": [
          "Every successful brand starts with a clear understanding of itself.",
          "What do you stand for? What makes you different? Who are you speaking to? And why should anyone choose you over the alternatives?",
          "These questions shape a meaningful brand.",
          "We help businesses find the answers, turn them into a compelling brand strategy and bring that strategy to life through a distinctive identity. Whether you're building something new or giving an established brand a fresh direction, we help you create a foundation for lasting recognition and growth."
        ],
        "layout": "prose"
      },
      {
        "eyebrow": "WHAT WE DO",
        "title": "FROM A CLEAR IDEA TO A BRAND PEOPLE RECOGNISE.",
        "paragraphs": [
          "A brand needs consistency across every interaction. We help build the thinking, language and visual elements that make that possible."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Brand Discovery & Research",
            "description": "We get to know your business, audience, market and competitors to uncover what makes your brand relevant and different."
          },
          {
            "title": "Brand Positioning",
            "description": "We define where your brand belongs in the market, what makes it distinctive and the space it can confidently own."
          },
          {
            "title": "Brand Purpose & Personality",
            "description": "We identify what your brand stands for and shape a personality that feels authentic, relatable, and consistent."
          },
          {
            "title": "Brand Naming & Messaging",
            "description": "From finding the right name to developing a clear brand voice, we create language that communicates who you are and what you offer."
          },
          {
            "title": "Visual Identity Design",
            "description": "We translate your brand strategy into a visual identity, including logo design, colour systems, typography, and supporting graphic elements."
          },
          {
            "title": "Brand Guidelines",
            "description": "We create practical guidelines that help your team and partners maintain a consistent brand experience across platforms and communications."
          },
          {
            "title": "Brand Refresh & Repositioning",
            "description": "When your business evolves, your brand may need to evolve with it. We help refresh existing identities while retaining the recognition and value you've already built."
          }
        ]
      },
      {
        "eyebrow": "OUR APPROACH",
        "title": "GOOD BRANDS ARE BUILT WITH INTENTION. NOT GUESSWORK.",
        "paragraphs": [
          "We follow a thoughtful process that brings clarity to the big picture and attention to every detail."
        ],
        "layout": "steps",
        "items": [
          {
            "title": "DISCOVER",
            "description": "We listen, ask questions, and learn about your business, your audience, your ambitions, and the market you operate in."
          },
          {
            "title": "DEFINE",
            "description": "We identify your brand's purpose, positioning, personality and key messages. This is where the strategic direction takes shape."
          },
          {
            "title": "DESIGN",
            "description": "We bring the strategy to life through a distinctive visual identity and a clear, recognisable brand language."
          },
          {
            "title": "DEVELOP",
            "description": "We refine the identity, build the supporting elements and create guidelines for consistent use."
          },
          {
            "title": "DELIVER",
            "description": "We bring everything together in a practical brand identity system, ready to be used across your business and communications."
          }
        ]
      },
      {
        "eyebrow": "WHO WE WORK WITH",
        "title": "EVERY BRAND HAS A NEXT CHAPTER. LET'S MAKE YOURS A GOOD ONE.",
        "paragraphs": [
          "Whether you're starting from scratch or ready for a change, we help you build a brand that reflects where you are and where you want to go."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Start-ups & New Businesses",
            "description": "Build a strong foundation from day one with a clear strategy and an identity that makes an impression."
          },
          {
            "title": "Growing Businesses",
            "description": "Bring greater clarity and consistency to your brand as your business expands into new markets and opportunities."
          },
          {
            "title": "Established Brands",
            "description": "Revisit your positioning, refresh your identity, and stay relevant as audiences, markets and expectations change."
          }
        ]
      },
      {
        "eyebrow": "WHY BRAND STRATEGY MATTERS",
        "title": "A LOGO GETS YOU RECOGNISED. A STRONG BRAND GIVES PEOPLE A REASON TO CARE.",
        "paragraphs": [
          "A well-defined brand helps you:"
        ],
        "layout": "benefits",
        "bullets": [
          "Stand apart in a crowded market.",
          "Communicate your value more clearly.",
          "Build trust and recognition over time.",
          "Create a consistent experience across every touchpoint.",
          "Give your team a shared sense of direction.",
          "Build stronger connections with the people who matter to your business."
        ],
        "outro": "Because a brand shouldn't just look the part. It should mean something."
      }
    ],
    "closing": {
      "title": "READY TO GIVE YOUR BRAND A CLEARER IDENTITY?",
      "paragraphs": [
        "Let's get to the heart of what makes your business different and turn it into a brand people recognise, remember, and believe in."
      ],
      "ctaLabel": "LET'S BUILD SOMETHING BRIGHT"
    }
  },
  "02": {
    "hero": {
      "eyebrow": "ADVERTISING & CREATIVE CAMPAIGNS",
      "title": "DON'T JUST SHOW UP. MAKE AN IMPRESSION.",
      "paragraphs": [
        "The best advertising doesn't simply get noticed. It makes people think, feel, remember, and act.",
        "At Bright Communications, we turn business objectives into creative ideas and campaigns that connect with people. From a single powerful message to a fully integrated campaign, we bring strategy, storytelling, and execution together to make every communication count."
      ],
      "ctaLabel": "LET'S CREATE SOMETHING MEMORABLE"
    },
    "sections": [
      {
        "eyebrow": "INTRODUCTION",
        "title": "GOOD ADVERTISING STARTS WITH A GOOD IDEA. GREAT ADVERTISING KNOWS WHAT TO DO WITH IT.",
        "paragraphs": [
          "Every brand has something to say. The challenge is finding the right way to say it.",
          "A campaign needs more than attractive visuals or catchy words. It needs a clear purpose, a strong central idea, and an understanding of the people it's trying to reach.",
          "We work with brands to uncover that idea and turn it into creative communication that gets attention and builds connections. Whether it's a print advertisement, a digital campaign, a brand film, or a 360° campaign across multiple platforms, we make sure the message has a reason to be there."
        ],
        "layout": "prose"
      },
      {
        "eyebrow": "WHAT WE DO",
        "title": "ONE BIG IDEA. MANY WAYS TO MAKE IT COUNT.",
        "paragraphs": [
          "We develop advertising and creative campaigns that bring your brand message to life across the right channels."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Advertising Strategy & Planning",
            "description": "We understand your objectives, audience, and market before developing a campaign direction that gives your communication a clear purpose."
          },
          {
            "title": "Creative Concept Development",
            "description": "We find the central idea that gives your campaign its personality, makes the message memorable, and helps your brand stand apart."
          },
          {
            "title": "Copywriting & Art Direction",
            "description": "From headlines and scripts to visual concepts and campaign messaging, we bring words and visuals together to tell a compelling story."
          },
          {
            "title": "Print & Outdoor Advertising",
            "description": "We create impactful communication for print publications, billboards, transit media, and other outdoor formats that put your brand in the spotlight."
          },
          {
            "title": "Digital Advertising Creative",
            "description": "We develop platform-ready creative for digital campaigns, including display ads, social media advertising, and online promotional content."
          },
          {
            "title": "Integrated Campaigns",
            "description": "We connect your brand message across multiple channels, creating a consistent campaign experience wherever your audience encounters it."
          },
          {
            "title": "360° Campaigns",
            "description": "We bring different communication channels together under one campaign idea, from traditional advertising and digital media to activations and content."
          },
          {
            "title": "Advertising Content & Production",
            "description": "We help take creative ideas from concept to execution through the development and production of campaign assets."
          }
        ]
      },
      {
        "eyebrow": "OUR APPROACH",
        "title": "FROM THE FIRST QUESTION TO THE FINAL FRAME.",
        "paragraphs": [
          "Every campaign has a journey. We make sure each step has a purpose."
        ],
        "layout": "steps",
        "items": [
          {
            "title": "UNDERSTAND",
            "description": "We begin with your business objectives, audience, market, and communication challenge. Good creative work starts with knowing what needs to be achieved."
          },
          {
            "title": "FIND THE IDEA",
            "description": "We explore different directions, challenge the obvious, and develop a strong central concept that gives the campaign its voice."
          },
          {
            "title": "BUILD THE CAMPAIGN",
            "description": "We shape the messaging, visual language, formats, and channel plan to make sure the idea works as a complete campaign."
          },
          {
            "title": "BRING IT TO LIFE",
            "description": "From design and copy to production and adaptation, we develop the creative assets needed to take the campaign into the world."
          },
          {
            "title": "KEEP THE MESSAGE MOVING",
            "description": "We help maintain consistency across campaign touchpoints and adapt the communication to suit different audiences and platforms."
          }
        ]
      },
      {
        "eyebrow": "THE POWER OF A STRONG CAMPAIGN",
        "title": "MAKE YOUR MESSAGE HARDER TO MISS AND EASIER TO REMEMBER.",
        "paragraphs": [
          "A well-planned creative campaign can help your brand:"
        ],
        "layout": "benefits",
        "bullets": [
          "Build awareness and visibility.",
          "Introduce a new product, service, or offering.",
          "Communicate a clear point of difference.",
          "Create stronger emotional connections with audiences.",
          "Support launches, promotions, and business growth.",
          "Maintain a consistent message across multiple channels."
        ],
        "outro": "The goal isn't to be everywhere. It's to make the right impression wherever you show up."
      },
      {
        "eyebrow": "WHO WE WORK WITH",
        "title": "BIG AMBITIONS. NEW IDEAS. DIFFERENT CHALLENGES. SAME CREATIVE ENERGY.",
        "paragraphs": [
          "We work with businesses and brands at different stages, helping them communicate with clarity and confidence."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Brands Launching Something New",
            "description": "Build awareness and excitement around a new product, service, or business with a campaign that makes people take notice."
          },
          {
            "title": "Growing Businesses",
            "description": "Reach new audiences, strengthen your market presence and give people more reasons to choose your brand."
          },
          {
            "title": "Established Brands",
            "description": "Keep your communication fresh, connect with changing audiences and bring new energy to your brand story."
          }
        ]
      }
    ],
    "closing": {
      "title": "HAVE A MESSAGE WORTH SHARING?",
      "paragraphs": [
        "Let's turn it into a campaign worth remembering. Bring us your brief, your challenge, or even just the beginning of an idea."
      ],
      "ctaLabel": "LET'S BUILD SOMETHING BRIGHT"
    }
  },
  "03": {
    "hero": {
      "eyebrow": "DIGITAL MARKETING",
      "title": "YOUR AUDIENCE IS ONLINE. LET'S MAKE SURE THEY NOTICE YOU.",
      "paragraphs": [
        "Being online is easy. Getting noticed, earning attention, and turning that attention into action takes a little more thought.",
        "At Bright Communications, we bring strategy, creativity, and digital expertise together to help brands connect with the right people. From social media and search to paid campaigns and influencer collaborations, we make your digital presence work harder for your business."
      ],
      "ctaLabel": "LET'S GROW YOUR DIGITAL PRESENCE"
    },
    "sections": [
      {
        "eyebrow": "INTRODUCTION",
        "title": "IT'S NOT ABOUT BEING EVERYWHERE. IT'S ABOUT BEING WHERE IT MATTERS.",
        "paragraphs": [
          "Your customers are searching, scrolling, watching, comparing, and making decisions online every day.",
          "For brands, that creates opportunities. But simply posting regularly or running a few advertisements isn't enough. Effective digital marketing needs a clear understanding of your audience, a relevant message, and a strategy that connects every activity to a business goal.",
          "We help businesses build a stronger digital presence through thoughtful planning, engaging content and campaigns that reach the right audiences at the right time.",
          "Whether you're looking to build awareness, generate enquiries, grow your community or increase sales, we help make your digital communication more purposeful."
        ],
        "layout": "prose"
      },
      {
        "eyebrow": "WHAT WE DO",
        "title": "FROM THE FIRST SCROLL TO THE NEXT CUSTOMER.",
        "paragraphs": [
          "We bring together the right digital services to help your brand get discovered, build relationships and move people to action."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Digital Strategy & Planning",
            "description": "We develop a digital roadmap based on your business goals, audience behaviour, market, and the platforms that make the most sense for your brand."
          },
          {
            "title": "Social Media Marketing",
            "description": "We help brands build meaningful social media presence through content planning, creative development, platform management and audience engagement."
          },
          {
            "title": "Search Engine Optimisation (SEO)",
            "description": "We improve your website's visibility in search results through keyword research, on-page optimisation, technical SEO foundations and relevant content."
          },
          {
            "title": "Paid Digital Advertising",
            "description": "We plan and develop paid campaigns across relevant digital platforms to help brands reach targeted audiences and achieve specific marketing objectives."
          },
          {
            "title": "Content Marketing",
            "description": "We create useful, relevant, and engaging content that helps your brand communicate its expertise, answer audience needs, and build trust over time."
          },
          {
            "title": "Influencer Marketing",
            "description": "We help brands identify relevant creators and explore collaborations that connect products and services with engaged audiences."
          },
          {
            "title": "Digital Creative & Content",
            "description": "From campaign visuals and social media creatives to digital copy and promotional content, we develop assets that make your brand stand out online."
          },
          {
            "title": "Integrated Digital Campaigns",
            "description": "We connect different digital channels and campaign activities under one strategy, creating a consistent brand experience across the customer journey."
          }
        ]
      },
      {
        "eyebrow": "OUR APPROACH",
        "title": "LESS RANDOM POSTING. MORE PURPOSEFUL MARKETING.",
        "paragraphs": [
          "Every digital activity should have a reason behind it. Our approach keeps the strategy, creative, and execution connected."
        ],
        "layout": "steps",
        "items": [
          {
            "title": "UNDERSTAND",
            "description": "We learn about your business, audience, competition, and objectives to identify where digital marketing can make a difference."
          },
          {
            "title": "PLAN",
            "description": "We choose the right channels, define the messaging and build a practical plan around your goals and audience behaviour."
          },
          {
            "title": "CREATE",
            "description": "We develop content, campaign ideas and creative assets that communicate your brand clearly and give people a reason to engage."
          },
          {
            "title": "ACTIVATE",
            "description": "We put the plan into action across the selected platforms, bringing your digital communication together."
          },
          {
            "title": "OPTIMISE",
            "description": "We review performance, understand what is working, and identify opportunities to improve the results over time."
          }
        ]
      },
      {
        "eyebrow": "WHAT DIGITAL MARKETING CAN DO",
        "title": "MORE THAN LIKES. MORE THAN IMPRESSIONS. REAL BUSINESS VALUE.",
        "paragraphs": [
          "A thoughtful digital marketing strategy can help your business:"
        ],
        "layout": "benefits",
        "bullets": [
          "Build awareness among relevant audiences.",
          "Improve online visibility and discoverability.",
          "Attract visitors to your website and digital platforms.",
          "Generate enquiries and potential customers.",
          "Build stronger relationships with existing audiences.",
          "Support product launches and promotional campaigns.",
          "Create a more consistent brand experience online."
        ],
        "outro": "The right mix of channels depends on your audience, your objectives and the kind of growth you're working towards."
      },
      {
        "eyebrow": "WHO WE WORK WITH",
        "title": "WHETHER YOU'RE BUILDING AN AUDIENCE OR GROWING A BUSINESS, LET'S GET CONNECTED.",
        "paragraphs": [],
        "layout": "cards",
        "items": [
          {
            "title": "Start-ups & New Businesses",
            "description": "Build your digital presence from the ground up and help the right people discover your brand."
          },
          {
            "title": "Growing Businesses",
            "description": "Reach new audiences, strengthen engagement, and turn your digital channels into more effective business tools."
          },
          {
            "title": "Established Brands",
            "description": "Keep your communication relevant, explore new opportunities, and create stronger connections with changing audiences."
          }
        ]
      }
    ],
    "closing": {
      "title": "READY TO MAKE YOUR DIGITAL PRESENCE COUNT?",
      "paragraphs": [
        "Let's build a digital marketing strategy that brings your brand closer to the people who matter."
      ],
      "ctaLabel": "LET'S BUILD SOMETHING BRIGHT"
    }
  },
  "04": {
    "hero": {
      "eyebrow": "PERFORMANCE MARKETING",
      "title": "EVERY CLICK HAS A PURPOSE. MAKE SURE IT'S THE RIGHT ONE.",
      "paragraphs": [
        "Getting attention is one thing. Turning it into action is what really counts.",
        "At Bright Communications, we combine strategic planning, creative thinking, and data-led optimisation to make your digital campaigns work harder. From paid advertising and lead generation to conversion optimisation, we focus on reaching the right people and helping your business get more from every marketing effort."
      ],
      "ctaLabel": "LET'S MAKE YOUR MARKETING COUNT"
    },
    "sections": [
      {
        "eyebrow": "INTRODUCTION",
        "title": "DON'T JUST SPEND ON MARKETING. KNOW WHAT IT'S WORKING TOWARDS.",
        "paragraphs": [
          "Every marketing investment should have a clear objective.",
          "Whether it's generating enquiries, increasing sales, driving website traffic or improving customer acquisition, performance marketing helps connect your advertising activity to measurable business outcomes.",
          "But results don't come from simply switching on an advertisement. They come from understanding your audience, choosing the right platforms, creating relevant campaigns, and continuously improving what happens after someone clicks.",
          "We bring these elements together to help businesses make smarter marketing decisions and build campaigns with measurable goals."
        ],
        "layout": "prose"
      },
      {
        "eyebrow": "WHAT WE DO",
        "title": "BETTER TARGETING. SMARTER CAMPAIGNS. MORE MEANINGFUL RESULTS.",
        "paragraphs": [
          "We plan, manage and optimise performance-focused campaigns around your business objectives."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Performance Marketing Strategy",
            "description": "We define campaign objectives, identify relevant audiences, select platforms and establish the metrics that will help measure success."
          },
          {
            "title": "Paid Search Advertising",
            "description": "We create and manage search campaigns that help your business reach people actively looking for relevant products or services."
          },
          {
            "title": "Paid Social Media Advertising",
            "description": "We develop targeted advertising campaigns across suitable social platforms to build awareness, generate leads and encourage conversions."
          },
          {
            "title": "Display & Video Advertising",
            "description": "We use visual advertising formats to reach relevant audiences, communicate brand messages and support campaign objectives."
          },
          {
            "title": "Lead Generation Campaigns",
            "description": "We plan campaigns designed to attract potential customers and encourage them to take the next step, whether that's making an enquiry, requesting a callback or submitting a form."
          },
          {
            "title": "Audience Targeting & Segmentation",
            "description": "We use audience insights and campaign data to reach people based on relevant interests, behaviours and other available targeting signals."
          },
          {
            "title": "Conversion Rate Optimisation",
            "description": "We identify opportunities to improve the experience between the first click and the desired action, helping more visitors take meaningful steps."
          },
          {
            "title": "Analytics & Campaign Optimisation",
            "description": "We monitor campaign performance, interpret the data and make informed adjustments to improve targeting, creative, budgets and results."
          },
          {
            "title": "Customer Acquisition & Retention",
            "description": "We support campaigns that help businesses attract new customers and maintain meaningful connections with existing ones."
          }
        ]
      },
      {
        "eyebrow": "OUR APPROACH",
        "title": "LAUNCHING A CAMPAIGN IS JUST THE START. THE REAL WORK IS MAKING IT BETTER.",
        "paragraphs": [
          "Performance marketing is an ongoing process of learning, measuring, and improving."
        ],
        "layout": "steps",
        "items": [
          {
            "title": "SET THE OBJECTIVE",
            "description": "We start by understanding what success looks like for your business. More leads, more sales, better conversions, or greater reach? Every campaign needs a clear goal."
          },
          {
            "title": "BUILD THE STRATEGY",
            "description": "We identify the right audiences, platforms, campaign formats and budgets to support the objective."
          },
          {
            "title": "CREATE & LAUNCH",
            "description": "We develop the campaign messaging and creative assets, set up the campaigns and get them ready to reach the intended audience."
          },
          {
            "title": "MEASURE",
            "description": "We track relevant performance indicators to understand how the campaign is performing and where opportunities exist."
          },
          {
            "title": "OPTIMISE",
            "description": "We use the insights to refine targeting, creative, placements and budgets, improving the campaign as it progresses."
          }
        ]
      },
      {
        "eyebrow": "WHAT WE MEASURE",
        "title": "GOOD RESULTS AREN'T JUST ABOUT BIG NUMBERS. THEY'RE ABOUT THE RIGHT NUMBERS.",
        "paragraphs": [
          "The metrics we track depend on your campaign objectives. These may include:"
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Reach & Impressions",
            "description": "How many people your campaigns reach and how often your message is seen."
          },
          {
            "title": "Click-Through Rate (CTR)",
            "description": "How effectively your advertising encourages people to click."
          },
          {
            "title": "Cost Per Click (CPC)",
            "description": "How much you're spending to bring visitors to your website or landing page."
          },
          {
            "title": "Cost Per Lead (CPL)",
            "description": "How much it costs to generate a potential customer enquiry."
          },
          {
            "title": "Conversion Rate",
            "description": "The percentage of visitors who complete a desired action."
          },
          {
            "title": "Lead Quality",
            "description": "How relevant and valuable the enquiries generated by your campaigns are."
          },
          {
            "title": "Return on Ad Spend (ROAS)",
            "description": "The revenue generated in relation to the advertising spend, where reliable revenue tracking is available."
          }
        ],
        "outro": "The important thing is to look beyond individual numbers and understand what they mean for your business."
      },
      {
        "eyebrow": "WHO WE WORK WITH",
        "title": "WHETHER YOU'RE CHASING YOUR FIRST LEAD OR YOUR NEXT BIG GROWTH TARGET.",
        "paragraphs": [],
        "layout": "cards",
        "items": [
          {
            "title": "Businesses Looking to Generate Leads",
            "description": "Reach relevant prospects and create more opportunities for meaningful enquiries."
          },
          {
            "title": "Brands Driving Online Sales",
            "description": "Build campaigns that support product discovery, purchase decisions and measurable sales activity."
          },
          {
            "title": "Growing Businesses",
            "description": "Make better use of marketing budgets, understand campaign performance and identify opportunities to scale."
          },
          {
            "title": "Established Brands",
            "description": "Improve campaign efficiency, reach specific audience segments and connect marketing activity more closely to business objectives."
          }
        ]
      }
    ],
    "closing": {
      "title": "READY TO GET MORE FROM YOUR MARKETING?",
      "paragraphs": [
        "Let's put the right strategy behind your advertising and turn campaign activity into measurable progress."
      ],
      "ctaLabel": "LET'S BUILD SOMETHING BRIGHT"
    }
  },
  "05": {
    "hero": {
      "eyebrow": "WEBSITE DESIGN & DEVELOPMENT",
      "title": "LOOK GOOD. WORK SMART. MAKE EVERY CLICK COUNT.",
      "paragraphs": [
        "Your website is often the first real interaction people have with your brand. It should make a good impression, tell your story clearly, and make it easy for visitors to take the next step.",
        "At Bright Communications, we bring design, strategy, and technology together to create websites that look distinctive, work smoothly and support your business goals. From planning and design to development and launch, we build digital experiences that make your brand shine."
      ],
      "ctaLabel": "LET'S BUILD YOUR WEBSITE"
    },
    "sections": [
      {
        "eyebrow": "INTRODUCTION",
        "title": "YOUR WEBSITE IS MORE THAN A DIGITAL ADDRESS. IT'S YOUR BRAND AT WORK.",
        "paragraphs": [
          "A great website needs to do more than look attractive.",
          "It needs to communicate what you stand for, guide visitors to the information they need and make every interaction feel effortless. It should work just as well on a mobile phone as it does on a desktop, load smoothly and give people a clear reason to engage with your business.",
          "We approach website design and development with both the user and the business in mind. By bringing together creative thinking, intuitive design, and practical functionality, we create websites that give your brand a stronger digital presence.",
          "Whether you need a new website or want to improve an existing one, we help turn your online presence into a more effective business tool."
        ],
        "layout": "prose"
      },
      {
        "eyebrow": "WHAT WE DO",
        "title": "FROM THE FIRST WIREFRAME TO THE FINAL CLICK.",
        "paragraphs": [
          "We bring every part of the website journey together to create a digital experience that works for your brand and your audience."
        ],
        "layout": "cards",
        "items": [
          {
            "title": "Website Strategy & Planning",
            "description": "We understand your business objectives, audience, and requirements before defining the website's structure, functionality, and overall direction."
          },
          {
            "title": "Information Architecture",
            "description": "We organise your website's content and navigation to help visitors find what they need without unnecessary steps."
          },
          {
            "title": "UI & UX Design",
            "description": "We create user interfaces and experiences that balance visual appeal with usability, making every interaction clear and intuitive."
          },
          {
            "title": "Responsive Website Design",
            "description": "We design websites to adapt across desktops, tablets and mobile devices, giving visitors a consistent experience on different screen sizes."
          },
          {
            "title": "Website Development",
            "description": "We turn approved designs into functional websites, with attention to performance, usability and the features your business needs."
          },
          {
            "title": "Content Integration",
            "description": "We help organise and present website content, including copy, images and other brand assets, so the message and design work together."
          },
          {
            "title": "SEO-Friendly Foundations",
            "description": "We consider important search-friendly elements during website development, including page structure, metadata, headings and technical foundations."
          },
          {
            "title": "Testing & Launch",
            "description": "We review the website across devices and browsers, check key functionality, and prepare it for launch."
          },
          {
            "title": "Website Maintenance & Support",
            "description": "We can help keep your website updated and functioning smoothly through ongoing support, depending on the agreed scope of work."
          }
        ]
      },
      {
        "eyebrow": "OUR APPROACH",
        "title": "GOOD WEBSITES DON'T HAPPEN BY ACCIDENT. THEY'RE BUILT STEP BY STEP.",
        "paragraphs": [
          "We follow a clear process to make sure the website works as well as it looks."
        ],
        "layout": "steps",
        "items": [
          {
            "title": "DISCOVER",
            "description": "We learn about your business, your audience, your goals, and the purpose of the website."
          },
          {
            "title": "PLAN",
            "description": "We define the website structure, navigation, content requirements, and functionality."
          },
          {
            "title": "DESIGN",
            "description": "We develop the visual direction and user experience, creating a design that reflects your brand and makes information easy to access."
          },
          {
            "title": "DEVELOP",
            "description": "We bring the design to life through development, content integration, and the required website functionality."
          },
          {
            "title": "TEST & LAUNCH",
            "description": "We test the website, review its performance across devices and browsers, and prepare it for launch."
          },
          {
            "title": "SUPPORT & IMPROVE",
            "description": "After launch, we can help with updates, maintenance, and improvements as your business and website needs evolve."
          }
        ]
      },
      {
        "eyebrow": "WHAT MAKES A WEBSITE WORK?",
        "title": "GREAT DESIGN GETS ATTENTION. A GREAT EXPERIENCE KEEPS IT.",
        "paragraphs": [
          "A well-planned website can help your business:"
        ],
        "layout": "benefits",
        "bullets": [
          "Create a strong first impression.",
          "Communicate your brand and offerings clearly.",
          "Build confidence and credibility.",
          "Make it easier for visitors to find information.",
          "Encourage enquiries, bookings or purchases.",
          "Support your digital marketing and SEO efforts.",
          "Stay accessible across different devices and screen sizes."
        ],
        "outro": "The best websites bring all these elements together without making the experience complicated."
      },
      {
        "eyebrow": "WHO WE WORK WITH",
        "title": "FROM A NEW DIGITAL PRESENCE TO A MUCH-NEEDED REDESIGN.",
        "paragraphs": [],
        "layout": "cards",
        "items": [
          {
            "title": "Start-ups & New Businesses",
            "description": "Establish your brand online with a website that introduces your business and gives customers a clear way to connect."
          },
          {
            "title": "Growing Businesses",
            "description": "Build a stronger digital platform that supports your expanding services, products, and customer needs."
          },
          {
            "title": "Established Brands",
            "description": "Refresh your existing website, improve the user experience and create a digital presence that reflects where your brand is today."
          }
        ]
      }
    ],
    "closing": {
      "title": "YOUR NEXT CUSTOMER COULD BE ONE CLICK AWAY.",
      "paragraphs": [
        "Let's create a website that looks like your brand, works for your audience and moves your business forward."
      ],
      "ctaLabel": "LET'S BUILD SOMETHING BRIGHT"
    }
  },
  "06": {
    "hero": {
      "eyebrow": "STORIES MADE TO BE SEEN",
      "title": "SOME IDEAS NEED MORE THAN WORDS.",
      "paragraphs": [
        "A powerful story can make people feel something, understand something, or see a brand differently.",
        "Video gives brands the opportunity to bring ideas to life through movement, sound, visuals, and storytelling. From brand films and advertising films to social media videos and promotional content, we create visual communication that gives people a reason to watch.",
        "At Bright Communications, we bring creative thinking and production together to turn your message into moving pictures with meaning."
      ],
      "ctaLabel": "LET'S CREATE SOMETHING THAT MOVES ↗"
    },
    "sections": [
      {
        "eyebrow": "MORE THAN JUST MOVING IMAGES",
        "title": "DON'T JUST TELL A STORY. LET PEOPLE EXPERIENCE IT.",
        "paragraphs": [
          "Video can introduce a brand, explain a product, capture an emotion, demonstrate an idea, or bring a campaign to life.",
          "But good video content needs more than a camera and a subject. It needs a clear objective, a strong concept, thoughtful storytelling, and the right execution.",
          "We begin with the message and the audience. Then we find the best way to tell the story visually.",
          "Because the best videos aren't just watched. They're remembered."
        ],
        "layout": "prose"
      },
      {
        "eyebrow": "FROM CONCEPT TO SCREEN",
        "title": "EVERY FRAME SHOULD HAVE A REASON.",
        "paragraphs": [],
        "layout": "cards",
        "items": [
          {
            "title": "BRAND FILMS",
            "description": "Give people a closer look at what your brand stands for. We develop brand films that communicate your story, personality, values, and purpose through engaging visual storytelling."
          },
          {
            "title": "ADVERTISING & COMMERCIAL FILMS",
            "description": "Bring campaign ideas to life through advertising films designed around a clear message and creative concept. We shape the storytelling and production direction to suit the brand and the campaign objective."
          },
          {
            "title": "PRODUCT & SERVICE VIDEOS",
            "description": "Show people what makes your offering worth considering. We create product and service videos that explain features, communicate benefits, and help audiences understand what you bring to the table."
          },
          {
            "title": "PROMOTIONAL VIDEOS",
            "description": "Whether you're announcing a launch, introducing an offer, or building interest around an initiative, we create promotional videos that give your message a visual presence."
          },
          {
            "title": "SOCIAL MEDIA VIDEOS & REELS",
            "description": "Create content that feels natural to the platforms your audience uses. We develop short-form video ideas and content suited to social media formats and audience behaviour."
          },
          {
            "title": "CORPORATE & INSTITUTIONAL VIDEOS",
            "description": "Communicate your organisation's work, people, capabilities, and achievements through structured visual storytelling that informs and builds understanding."
          },
          {
            "title": "EVENT & EXPERIENCE VIDEOS",
            "description": "Capture the energy, people, and important moments of events and brand experiences through suitable event video coverage and highlight content."
          },
          {
            "title": "VIDEO EDITING & POST-PRODUCTION",
            "description": "The story doesn't end when filming stops. We bring footage together through editing, colour treatment, sound, graphics, titles, and other post-production elements according to the project's requirements."
          }
        ]
      },
      {
        "eyebrow": "FROM IDEA TO FINAL FRAME",
        "title": "GOOD FILMS ARE MADE BEFORE THE CAMERA ROLLS.",
        "paragraphs": [],
        "layout": "steps",
        "items": [
          {
            "title": "THE BRIEF",
            "description": "We understand what the video needs to communicate, who it is for, where it will appear, and what it should achieve."
          },
          {
            "title": "THE CONCEPT",
            "description": "We develop the central idea, creative direction, and storytelling approach that bring the brief to life."
          },
          {
            "title": "PRE-PRODUCTION",
            "description": "We prepare the production plan, including the script, storyboard where required, locations, talent, schedule, and other necessary arrangements."
          },
          {
            "title": "PRODUCTION",
            "description": "We bring the plan to life through filming and visual content creation, with the production approach suited to the project's scale and requirements."
          },
          {
            "title": "POST-PRODUCTION",
            "description": "We shape the final story through editing, sound, colour, graphics, and other agreed finishing elements."
          },
          {
            "title": "DELIVERY",
            "description": "We prepare the approved final video in the required formats and specifications for its intended platforms and use."
          }
        ]
      },
      {
        "eyebrow": "ONE STORY. MANY WAYS TO SEE IT.",
        "title": "MAKE YOUR CONTENT GO WHERE YOUR AUDIENCE GOES.",
        "paragraphs": [
          "Different platforms call for different ways of telling a story. A brand film may need room to build an emotional connection, while a social media video needs to communicate quickly and capture attention.",
          "We consider the intended platform, format, audience, and campaign objective while planning the content.",
          "Depending on the brief, video assets can be developed for:"
        ],
        "layout": "benefits",
        "bullets": [
          "Websites and landing pages.",
          "Social media feeds and reels.",
          "YouTube and digital video platforms.",
          "Digital advertising campaigns.",
          "Presentations and corporate communication.",
          "Events, launches, and brand experiences.",
          "Television and other advertising formats, where applicable."
        ],
        "outro": "The idea should remain recognisable, even when the format changes."
      },
      {
        "eyebrow": "THE BRIGHT PRODUCTION APPROACH",
        "title": "CREATIVE THINKING BEHIND EVERY FRAME.",
        "paragraphs": [
          "We believe strong video begins with a strong idea.",
          "Our approach connects the campaign objective, the audience, the story, and the visual execution. This helps ensure that the final film isn't just visually engaging, but also relevant to the brand and the message it needs to communicate.",
          "We pay attention to the details, but never lose sight of the bigger picture.",
          "And when a story calls for a fresh approach to production, we explore creative possibilities that help bring the idea to life."
        ],
        "layout": "prose"
      }
    ],
    "closing": {
      "title": "HAVE A STORY THAT DESERVES TO BE SEEN?",
      "paragraphs": [
        "Let's turn your idea into a film, a campaign, or a piece of content that gives people something to remember.",
        "LET'S BUILD SOMETHING BRIGHT."
      ],
      "ctaLabel": "START YOUR VIDEO PROJECT ↗",
      "afterCta": "Bring us the idea. We'll help bring it to life."
    }
  }
};

export function getServiceDetails(serviceNum: string | undefined): ServiceDetails | undefined {
  return serviceNum ? serviceDetails[serviceNum] : undefined;
}
