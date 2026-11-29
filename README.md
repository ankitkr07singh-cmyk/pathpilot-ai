# PathPilot AI — Career Development Platform

## Demo Video
> **Screen-Recording Walkthrough:** `[https://drive.google.com/file/d/1EhvMnkJR6-jL2aduNn9rmoZpgwjyJZqI/view?usp=drive_link]`

## Overview
PathPilot AI helps students move from career confusion to an actionable learning journey by combining profile intake, career path matching, skill-gap analysis, milestone roadmaps, and portfolio project recommendations.

## Core Features
- **Student Onboarding & Exploration:** Captures education, interests, current skills, weekly study hours, target timeline, and open/decided career goals.
- **Career Path Recommendations & Role Switcher:** Ranks tech career tracks with fit scores and lets students switch goals dynamically.
- **Skill-Gap Analysis:** Separates matched strengths from skills to develop for the chosen role.
- **Personalised Learning Roadmap & Progress Tracking:** Generates a timeline scaled to available hours and target weeks, with interactive milestone check-offs.
- **Practical Project Ideas:** Suggests portfolio projects aligned with the student's target role.

## Tech Stack & AI Integration
- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **AI / Recommendation Logic:** Structured JSON LLM integration (configurable via `.env`) with a deterministic adaptive career engine fallback so the app runs reliably without an API key.

## Setup Instructions
```bash
npm install
cp .env.example .env
npm run dev
```
