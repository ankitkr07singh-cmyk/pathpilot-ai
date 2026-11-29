const ROLE_CATALOG = {
  "AI/ML Engineer": {
    summary: "Build, train, and deploy machine learning models and AI applications.",
    coreSkills: [
      "Python",
      "Statistics & Linear Algebra",
      "Machine Learning",
      "Deep Learning",
      "APIs & Deployment",
      "Git"
    ],
    projects: [
      {
        title: "Smart Study Roadmap & Skill Matcher",
        difficulty: "Intermediate",
        stack: ["Python", "FastAPI", "Scikit-learn"],
        outcome: "Predicts skill gaps and recommends tailored learning resources."
      },
      {
        title: "End-to-End Document Q&A Assistant",
        difficulty: "Intermediate",
        stack: ["Python", "Embeddings", "Vector Search"],
        outcome: "Demonstrates applied NLP and model evaluation skills."
      }
    ]
  },
  "Full Stack Developer": {
    summary: "Design responsive user interfaces, build scalable backend APIs, and manage databases.",
    coreSkills: [
      "HTML/CSS/JS",
      "React",
      "Backend Development",
      "APIs",
      "Databases",
      "Git"
    ],
    projects: [
      {
        title: "Collaborative Milestone & Habit Tracker",
        difficulty: "Beginner-Intermediate",
        stack: ["React", "Node.js", "PostgreSQL"],
        outcome: "Proves full-stack CRUD, authentication, and database design."
      },
      {
        title: "Tech Role & Project Matcher Board",
        difficulty: "Intermediate",
        stack: ["React", "REST APIs", "Tailwind CSS"],
        outcome: "Showcases state management, filtering, and clean UI architecture."
      }
    ]
  },
  "Data Scientist": {
    summary: "Turn raw data into actionable insights, statistical models, and clear visual stories.",
    coreSkills: [
      "Python",
      "SQL",
      "Statistics",
      "Data Analysis & Visualization",
      "Machine Learning",
      "Git"
    ],
    projects: [
      {
        title: "Tech Job Market & Skill Demand Explorer",
        difficulty: "Beginner-Intermediate",
        stack: ["Python", "Pandas", "Plotly"],
        outcome: "Highlights exploratory data analysis and insight communication."
      },
      {
        title: "Student Dropout & Retention Risk Model",
        difficulty: "Intermediate",
        stack: ["Python", "SQL", "Scikit-learn"],
        outcome: "Demonstrates feature engineering, validation, and business impact."
      }
    ]
  }
};

function normalizeSkill(skill) {
  return skill.trim().toLowerCase();
}

function skillMatches(userSkills, requiredSkill) {
  const req = requiredSkill.toLowerCase();
  return userSkills.some((u) => {
    if (!u) return false;
    if (req.includes("python") && u.includes("python")) return true;
    if (req.includes("git") && u.includes("git")) return true;
    if (
      req.includes("html") &&
      (u.includes("html") || u.includes("css") || u.includes("javascript") || u.includes("js"))
    ) {
      return true;
    }
    if (req.includes("sql") && (u.includes("sql") || u.includes("database"))) return true;
    if (
      req.includes("database") &&
      (u.includes("sql") || u.includes("database") || u.includes("mongo") || u.includes("postgres"))
    ) {
      return true;
    }
    if (req.includes("react") && u.includes("react")) return true;
    if (
      req.includes("backend") &&
      (u.includes("node") ||
        u.includes("backend") ||
        u.includes("django") ||
        u.includes("flask") ||
        u.includes("fastapi") ||
        u.includes("express"))
    ) {
      return true;
    }
    if (req.includes("api") && (u.includes("api") || u.includes("rest") || u.includes("backend"))) {
      return true;
    }
    if (req.includes("statistics") && (u.includes("stat") || u.includes("math"))) return true;
    if (req.includes("machine learning") && (u.includes("ml") || u.includes("machine learning"))) {
      return true;
    }
    if (
      req.includes("data analysis") &&
      (u.includes("data") || u.includes("pandas") || u.includes("excel"))
    ) {
      return true;
    }
    return u.includes(req) || req.includes(u);
  });
}

function recommendRoles(profile) {
  const interestsText = `${profile.interests} ${profile.education}`.toLowerCase();
  const userSkills = profile.skills.split(",").map(normalizeSkill).filter(Boolean);

  return Object.entries(ROLE_CATALOG)
    .map(([role, meta]) => {
      const matched = meta.coreSkills.filter((s) => skillMatches(userSkills, s));
      const missing = meta.coreSkills.filter((s) => !skillMatches(userSkills, s));
      let interestBoost = 0;

      if (
        role === "AI/ML Engineer" &&
        (interestsText.includes("ai") ||
          interestsText.includes("ml") ||
          interestsText.includes("problem"))
      ) {
        interestBoost = 15;
      }
      if (
        role === "Full Stack Developer" &&
        (interestsText.includes("web") ||
          interestsText.includes("app") ||
          interestsText.includes("product") ||
          interestsText.includes("ui"))
      ) {
        interestBoost = 15;
      }
      if (
        role === "Data Scientist" &&
        (interestsText.includes("data") ||
          interestsText.includes("analytics") ||
          interestsText.includes("math") ||
          interestsText.includes("ai"))
      ) {
        interestBoost = 12;
      }

      const skillScore = Math.round((matched.length / meta.coreSkills.length) * 85);
      const fitScore = Math.min(98, Math.max(35, skillScore + interestBoost));

      return {
        role,
        fitScore,
        summary: meta.summary,
        matchedSkills: matched,
        missingSkills: missing,
        projects: meta.projects
      };
    })
    .sort((a, b) => b.fitScore - a.fitScore);
}

function buildRoadmap(profile, selectedRoleObj) {
  const totalWeeks = Math.max(4, Math.min(24, Number(profile.timelineWeeks) || 12));
  const hoursPerWeek = Math.max(3, Math.min(40, Number(profile.hoursPerWeek) || 10));
  const gaps =
    selectedRoleObj.missingSkills.length > 0
      ? selectedRoleObj.missingSkills
      : ["System Design & Portfolio Polish", "Mock Technical Interviews"];

  const phases = Math.min(4, totalWeeks);
  const baseSpan = Math.floor(totalWeeks / phases);
  const remainder = totalWeeks % phases;

  let currentWeek = 1;
  const milestones = [];

  for (let i = 0; i < phases; i++) {
    const span = baseSpan + (i < remainder ? 1 : 0);
    const startWeek = currentWeek;
    const endWeek = currentWeek + span - 1;
    currentWeek = endWeek + 1;

    const focusSkill = gaps[i % gaps.length];
    const isFinalPhase = i === phases - 1;

    milestones.push({
      id: `phase-${i + 1}`,
      phaseLabel: startWeek === endWeek ? `Week ${startWeek}` : `Weeks ${startWeek}–${endWeek}`,
      title: isFinalPhase
        ? `Portfolio Capstone & Interview Readiness (${selectedRoleObj.role})`
        : `Build Core Competence: ${focusSkill}`,
      action: isFinalPhase
        ? `Complete "${selectedRoleObj.projects[0].title}", document architecture on GitHub, and practice role-specific questions.`
        : `Dedicate ~${hoursPerWeek * span} hrs to ${focusSkill} fundamentals, complete hands-on exercises, and log a mini-check-in.`,
      completed: false
    });
  }

  return milestones;
}

function generateCareerPlan(profile) {
  const rankedRoles = recommendRoles(profile);
  const chosenRole =
    profile.careerGoal && profile.careerGoal !== "Not sure"
      ? rankedRoles.find((r) => r.role === profile.careerGoal) || rankedRoles[0]
      : rankedRoles[0];

  return {
    source: "Adaptive Career Engine",
    recommendedRoles: rankedRoles,
    selectedRole: chosenRole.role,
    readinessPercent: chosenRole.fitScore,
    matchedSkills: chosenRole.matchedSkills,
    skillGaps: chosenRole.missingSkills,
    nextStepNote:
      profile.careerGoal === "Not sure"
        ? `Because your goal is open, start with ${rankedRoles[0].role} (${rankedRoles[0].fitScore}% alignment) and compare ${rankedRoles[1]?.role || "adjacent roles"} through a small weekend build.`
        : `Focus first on ${chosenRole.missingSkills[0] || "practical projects"} at ${profile.hoursPerWeek} hrs/week to reach job-ready milestones in ${profile.timelineWeeks} weeks.`,
    roadmap: buildRoadmap(profile, chosenRole),
    projects: chosenRole.projects
  };
}