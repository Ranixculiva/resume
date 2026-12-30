/**
 * Resume preset catalog — CONTENT ONLY.
 * To add a preset: append one object to `catalog` (id, label, resume).
 * App code must not branch on preset ids.
 */
(function (global) {
  const profile = {
    name: "HAO YU LIN",
    email: "john220john220au@gmail.com",
    phone: "+61 403 295 045",
    location: "Perth, Western Australia",
    languages: "EN · ZH · ID",
    summaryTitle: "Professional Summary",
    experienceTitle: "Work Experience",
    educationTitle: "Education",
    skillsTitle: "Skills & Certifications",
    education: [
      {
        id: "edu-ms",
        degree: "M.S. in Computer Science",
        school: "National Tsing Hua University, Taiwan",
        dates: "2021 – 2023"
      },
      {
        id: "edu-bs",
        degree: "B.S. in Mathematics",
        school: "National Tsing Hua University, Taiwan",
        dates: "2016 – 2020"
      }
    ]
  };

  /** Reusable job blocks for authors of this file only (not used by app logic). */
  const jobs = {
    sushi: {
      id: "job-sushi",
      title: "Kitchen Assistant",
      dates: "Sep 2026 – Oct 2026",
      org: "Sushi Cuckoo, Rockingham",
      note: "",
      bullets: [
        "Operated the fryer station and prepared fried food in a fast-paced kitchen environment.",
        "Coordinated meal assembly and ingredient preparation with teammates to keep service moving.",
        "Prioritised preparation and assembly tasks to support an efficient kitchen workflow."
      ]
    },
    cook: {
      id: "job-cook",
      title: "Cook",
      dates: "Jun 2025 – Jul 2026",
      org: "Omelette (Brunch Restaurant)",
      note: "",
      bullets: [
        "Maintained regular weekend brunch shifts (07:30–16:00) for over a year alongside full-time software engineering work.",
        "Produced approximately 20–30 omelettes per shift, alongside pasta and scrambled eggs, while maintaining consistent quality and ticket speed.",
        "Prioritised preparation, peak-hour plating, dishwashing and cleaning to support the team's workflow.",
        "Trained 3 team members on omelette preparation and kitchen workflow."
      ]
    },
    cookPhysical: {
      id: "job-cook",
      title: "Cook",
      dates: "Jun 2025 – Jul 2026",
      org: "Omelette (Brunch Restaurant)",
      note: "",
      bullets: [
        "Maintained early weekend shifts (07:30–16:00) for over a year alongside full-time software engineering work.",
        "Produced about 20–30 omelettes per shift under time pressure while maintaining consistent quality.",
        "Prioritised preparation, plating, dishwashing and cleaning during busy service.",
        "Trained 3 team members on a repeatable omelette preparation workflow."
      ]
    },
    ufo: {
      id: "job-ufo",
      title: "UnFranchise Owner (UFO)",
      dates: "Feb 2025 – Present",
      org: "Market America",
      note: "Independent retail business with Market America (not an employee role), focused on customer follow-up and partner training support.",
      bullets: [
        "Communicated with customers and partners across Malaysia, Indonesia, Taiwan and Singapore, identifying customer needs and following up on enquiries.",
        "Participated in English-language meetings and coordinated customer follow-up and team training.",
        "Arranged Indonesian-language training resources and co-hosted meetings to support communication across cultures."
      ]
    },
    ufoShort: {
      id: "job-ufo",
      title: "UnFranchise Owner (UFO)",
      dates: "Feb 2025 – Present",
      org: "Market America",
      note: "Independent retail business with Market America (not an employee role), focused on customer follow-up and partner training support.",
      bullets: [
        "Communicated in English with partners across Malaysia, Indonesia, Taiwan, and Singapore.",
        "Followed up with customers and co-hosted multilingual team training meetings."
      ]
    },
    delivery: {
      id: "job-delivery",
      title: "Delivery Partner",
      dates: "Sep 2026 – Present",
      org: "Uber Eats · Perth",
      note: "Independent delivery work",
      bullets: [
        "Manage delivery orders, routes and time-sensitive pickups and drop-offs independently by e-bike.",
        "Check order details and communicate with restaurants and customers to resolve delivery issues."
      ]
    },
    engineerOps: {
      id: "job-perfect",
      title: "iOS Software Engineer",
      dates: "Jun 2024 – Jul 2026",
      org: "Perfect Corp. · Taiwan",
      note: "",
      bullets: [
        "Resolved 98 tracked bugs over four months through careful investigation and systematic problem-solving.",
        "Added automated UI tests to verify product quality and followed team code-review and testing workflows."
      ]
    },
    military: {
      id: "job-military",
      title: "Welfare Committee Member",
      dates: "May 2021 – Aug 2021",
      org: "Military Service",
      note: "",
      bullets: [
        "Managed home-leave / return shuttle logistics for 100+ personnel: pickup registration, fare tracking, evening cash collection, and reconciliation.",
        "Replaced manual roll-call and hand totals with Google Forms linked to Excel; printed records for camp use (no on-site computers).",
        "Improved collection speed, reduced queuing, and lowered counting errors."
      ]
    }
  };

  function resume(overrides) {
    return {
      ...profile,
      sectionOrder: ["summary", "experience", "education", "skills"],
      ...overrides
    };
  }

  const catalog = [
    {
      id: "general",
      label: "General",
      resume: resume({
        tagline: "Working Holiday — Hospitality · Retail · Operations",
        summary:
          "Reliable and adaptable Working Holiday worker with Australian kitchen and delivery experience. Comfortable in fast-paced environments, experienced in prioritising tasks, working with teammates and communicating with customers. Seeking hospitality, retail, warehouse or general operations roles.",
        sectionOrder: ["summary", "experience", "skills", "education"],
        jobs: [jobs.sushi, jobs.delivery, jobs.cook, jobs.ufo, jobs.military],
        skills: [
          { id: "sk-first-aid-1", label: "First Aid", text: "HLTAID012, HLTAID011, HLTAID010, HLTAID009 (CPR)" },
          { id: "sk-rsa", label: "RSA", text: "SITHFAB021 – Provide responsible service of alcohol" },
          { id: "sk-rsg", label: "RSG", text: "SITHGAM022 – Provide responsible gambling services" },
          { id: "sk-1", label: "Kitchen", text: "Omelettes, pasta, egg dishes, prep, cleaning, peak service" },
          { id: "sk-2", label: "People", text: "Cross-cultural communication & facilitation (EN / ZH / ID)" },
          { id: "sk-3", label: "Business", text: "Retail support, customer follow-up, team training" },
          { id: "sk-4", label: "Tools", text: "Google Forms, Excel" },
          { id: "sk-5", label: "Licence", text: "Valid Western Australian driver's licence" },
          { id: "sk-6", label: "Certificate", text: "Chinese Cuisine (non-vegetarian), Class C" }
        ]
      })
    },
    {
      id: "kitchen",
      label: "Kitchen / Café",
      resume: resume({
        tagline: "Working Holiday — Kitchen · Café · Hospitality",
        summary:
          "Reliable cook and kitchen assistant with paid Australian kitchen and Taiwanese brunch experience. Skilled in prioritising orders, maintaining consistent food quality and working with teammates during busy service. Holds a Chinese cuisine certificate and has experience training new staff. Seeking cook, kitchen hand or café roles in Perth.",
        sectionOrder: ["summary", "experience", "skills", "education"],
        jobs: [jobs.sushi, jobs.cook, jobs.military, jobs.ufoShort],
        skills: [
          { id: "sk-first-aid-1", label: "First Aid", text: "HLTAID012, HLTAID011, HLTAID010, HLTAID009 (CPR)" },
          { id: "sk-rsa", label: "RSA", text: "SITHFAB021 – Provide responsible service of alcohol" },
          { id: "sk-rsg", label: "RSG", text: "SITHGAM022 – Provide responsible gambling services" },
          { id: "sk-6", label: "Certificate", text: "Chinese Cuisine (non-vegetarian), Class C" },
          { id: "sk-1", label: "Kitchen", text: "Omelettes, pasta, egg dishes, prep, dishwashing, peak plating, cleaning" },
          { id: "sk-2", label: "Service", text: "Fast-paced service, task prioritisation, teamwork, quality control, staff training" },
          { id: "sk-5", label: "Licence", text: "Valid Western Australian driver's licence" },
          { id: "sk-4", label: "Tools", text: "Google Forms, Excel" },
          { id: "sk-2b", label: "Languages", text: "Mandarin (native), English (meeting-level), Indonesian (conversational)" }
        ]
      })
    },
    {
      id: "farm",
      label: "Farm / Warehouse",
      resume: resume({
        tagline: "Working Holiday — Farm · Warehouse · Logistics",
        summary:
          "Reliable Working Holiday worker with Australian kitchen and delivery experience, a valid Western Australian driver's licence and experience coordinating transport and cash reconciliation for 100+ people. Comfortable with early starts, standing shifts, accurate record-keeping and working under time pressure. Seeking entry-level farm, packing, warehouse or general labour roles.",
        sectionOrder: ["summary", "experience", "skills", "education"],
        jobs: [jobs.sushi, jobs.delivery, jobs.cookPhysical, jobs.military],
        skills: [
          { id: "sk-first-aid-1", label: "First Aid", text: "HLTAID012, HLTAID011, HLTAID010, HLTAID009 (CPR)" },
          { id: "sk-5", label: "Licence", text: "Valid Western Australian driver's licence" },
          { id: "sk-ops", label: "Operations", text: "Registration lists, fare tracking, cash collection, reconciliation for 100+ people" },
          { id: "sk-4", label: "Tools", text: "Google Forms, Excel — process improvement without on-site computers" },
          { id: "sk-phys", label: "Physical", text: "Early starts, standing service shifts, prep and cleaning through full days" },
          { id: "sk-2", label: "People", text: "Clear communication in English / Mandarin / Indonesian" },
          { id: "sk-6", label: "Certificate", text: "Chinese Cuisine (non-vegetarian), Class C" }
        ]
      })
    },
    {
      id: "laboratory",
      label: "Laboratory / Manufacturing",
      resume: resume({
        tagline: "Working Holiday — Sample Preparation · Laboratory Support · Production",
        summary:
          "Reliable, detail-oriented Working Holiday worker with Australian kitchen and delivery experience. Skilled in working under time pressure, following structured workflows, checking details and collaborating with teammates. Experienced in quality testing and systematic problem-solving from previous employment. Seeking entry-level sample preparation, laboratory assistant or production roles and keen to learn site-specific safety and operating procedures.",
        sectionOrder: ["summary", "experience", "skills", "education"],
        jobs: [jobs.sushi, jobs.delivery, jobs.cookPhysical, jobs.engineerOps, jobs.military],
        skills: [
          { id: "sk-ops", label: "Operations", text: "Task prioritisation, repeatable workflows, accurate record-keeping" },
          { id: "sk-quality", label: "Quality", text: "Attention to detail, checking results, structured problem-solving" },
          { id: "sk-team", label: "Teamwork", text: "Fast-paced service, clear communication, training teammates" },
          { id: "sk-phys", label: "Physical", text: "Early starts, standing shifts, preparation and cleaning" },
          { id: "sk-4", label: "Tools", text: "Excel, Google Forms, digital record-keeping" },
          { id: "sk-5", label: "Licence", text: "Valid Western Australian driver's licence" },
          { id: "sk-first-aid-1", label: "First Aid", text: "HLTAID012, HLTAID011, HLTAID010, HLTAID009 (CPR)" }
        ]
      })
    },
    {
      id: "engineering",
      label: "Engineering / iOS",
      resume: resume({
        tagline: "iOS Software Engineer — Swift · SwiftUI · Image Processing",
        summary:
          "iOS software engineer with professional experience at Perfect Corp. developing photo-editing interfaces, reusable SwiftUI components and Core Image processing workflows. Previously maintained a cybersecurity product and restored automated testing at Trend Micro, with internship experience migrating Jenkins scripts to GitHub Actions. Holds a master's degree in Computer Science and a bachelor's degree in Mathematics.",
        skillsTitle: "Technical Skills",
        jobs: [
          {
            id: "job-perfect",
            title: "iOS Software Engineer",
            dates: "Jun 2024 – Jul 2026",
            org: "Perfect Corp. · Taiwan",
            note: "",
            bullets: [
              "Resolved 98 tracked bugs over four months and added UI tests for blur, clone and blending tools.",
              "Developed a reusable SwiftUI category scrolling component with configurable styles, protocol-based data sources and managed download workers.",
              "Implemented custom scroll position restoration to preserve the browsing position during dynamic favourite updates in frame selection.",
              "Implemented custom Core Image mask compositing and animated SwiftUI controls for an object-removal smart selection workflow.",
              "Built object-aware thumbnails using mask bounding boxes, image cropping and Core Image filters for selective colour editing.",
              "Contributed to background content categories, multi-face makeup synchronisation and text editing features."
            ]
          },
          {
            id: "job-trend",
            title: "Software Engineer",
            dates: "Sep 2023 – Mar 2024",
            org: "Trend Micro · Taiwan",
            note: "",
            bullets: [
              "Maintained a cybersecurity product and supported its engineering handover to the Taiwan team.",
              "Restored an automated testing workflow despite limited documentation and set up an Active Directory environment for product SSO login testing."
            ]
          },
          {
            id: "job-trend-intern",
            title: "Software Engineering Intern",
            dates: "Jul 2022 – Aug 2022",
            org: "Trend Micro · Taiwan",
            note: "",
            bullets: [
              "Migrated three Jenkins scripts to GitHub Actions during a two-month internship.",
              "Built a coding-challenge-style application while learning GitHub Actions in less than two weeks."
            ]
          }
        ],
        skills: [
          { id: "sk-ios", label: "iOS", text: "Swift, SwiftUI, Objective-C, TextKit 2" },
          { id: "sk-graphics", label: "Graphics", text: "Core Image, Core Text, CIColorKernel, Metal shaders, Core Motion" },
          { id: "sk-testing", label: "Testing & CI", text: "UI testing, Robot Framework, GitHub Actions, Jenkins" },
          { id: "sk-trend", label: "Software", text: "Python, PHP, PostgreSQL, Linux, Active Directory / SSO testing" },
          { id: "sk-practices", label: "Practices", text: "MVC / MVVM, reusable UI components, Scrum, pull requests, code review" }
        ]
      })
    }
  ];

  global.ResumePresetData = {
    storageKey: "resume-au-v2",
    defaultId: catalog[0].id,
    catalog,
    getById(id) {
      return catalog.find((p) => p.id === id) || null;
    },
    /** Deep-cloned resume document ready for the editor. */
    buildDocument(id) {
      const entry = this.getById(id) || this.getById(this.defaultId);
      const doc = structuredClone(entry.resume);
      doc.presetId = entry.id;
      return doc;
    }
  };
})(window);
