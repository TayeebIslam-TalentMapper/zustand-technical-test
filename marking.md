📑 Frontend Technical Assessment Marking Guide

**Project:** Skills Matrix Frontend (React/AntD)
**Target Duration:** 2 Hours
**Total Score:** 100 Points



## ⚖️ Weighting Strategy

Assign a score from 0–10 for each category, then multiply by the weight for the relevant seniority level.



| Category | Junior | Mid | Senior |
|-----------------------------|--------|-------|--------|
| 1. Execution & UX | x4 | x3 | x2 |
| 2. Technical Quality (SOLID)| x3 | x2.5 | x2 |
| 3. Communication (The "Why")| x1.5 | x2 | x2.5 |
| 4. Architectural Thinking | x1 | x1.5 | x2 |
| 5. Product Intuition | x0.5 | x1 | x1.5 |



**Total:** /100 for each level

📋 Marking Rubric

### 1. Execution & UX (The "Basics")

*Does the solution work, and is it pleasant to use?*
- **0-3:** Major bugs remain; stale state issue not fixed; UI feels broken or unstyled.
- **4-7:** Tasks 1 & 2 complete; AntD components used correctly; loading states implemented.
- **8-10:** Highly polished; handled edge cases (e.g., empty search results); smooth transitions or skeletons used.

### 2. Technical Quality & SOLID

*Is the code clean, maintainable, and idiomatic?*
- **0-3:** Linting errors ignored; messy "spaghetti" logic; poor variable naming.
- **4-7:** Linting/Prettier pass; logic separated from UI; correct Hook usage (no dependency array issues).
- **8-10:** Demonstrated SOLID principles (e.g., Single Responsibility); high degree of readability; optimized performance (debouncing implemented correctly).

### 3. Communication & Comments (The Priority)

*How well did they explain their choices in SOLUTION.md?*
- **0-3:** Minimal effort in documentation; skipped the "AI Usage" section; poor written clarity.
- **4-7:** Clear explanation of "how" things were built; honest breakdown of AI assistance; logic is easy to follow.
- **8-10:** Exceptional insight into trade-offs; clear articulation of why specific AntD components were chosen over others.


### 4. Architectural Thinking & Scalability

*How would this code survive in a real, large-scale production app?*
- **0-3:** Hard-coded values; "monolith" components; no consideration for future growth.
- **4-7:** Logic is modular; component folder structure is clean; state management is sensible.
- **8-10:** Built for scale; clear "Future Improvements" list that addresses technical debt, testing strategies, or state management (e.g., Redux/Zustand if needed later).


### 5. Product Intuition

*Did they think about the end-user, specifically regarding the "Expertise Levels"?*
- **0-3:** Ignored the prompt regarding expertise levels; followed instructions blindly without "product" thought.
- **4-7:** Included a basic representation of expertise levels or gaps; visual cues (colors/icons) used for importance.
- **8-10:** Proactive UX improvements; mocked data creatively to show a "future state"; thought deeply about how a manager would actually use the "Readiness" view.

---

## 🚩 Red & Green Flags

### 🟢 Green Flags (High Signal)

- Honesty: "I used ChatGPT for the debouncing logic because I couldn't remember the setTimeout cleanup off-hand."
- Pragmatism: Choosing a simpler AntD component to stay within the 2-hour limit but explaining what they'd build with 8 hours.
- Clean Refs: Proper cleanup of useEffect or use of custom hooks to extract logic.

### 🔴 Red Flags (Warning Signs)

- Silent Failures: Swallowing API errors without notifying the user.
- AI Hallucinations: Code that looks correct but doesn't actually work (indicating they copied AI code without testing it).
- Over-Engineering: Spending 4 hours building a custom state machine instead of fixing the core bugs requested.

---


# 📊 Marking Results for This Submission

# 📊 Technical Assessment Results

**Role:** Mid-Level Frontend Engineer  
**Final Score:** **77.0 / 100**

| Category | Score | Weight | Weighted Score |
| :--- | :---: | :---: | :---: |
| 1. Execution & UX | 8 | x3 | 24.0 |
| 2. Technical Quality (SOLID) | 8 | x2.5 | 20.0 |
| 3. Communication (The "Why") | 8 | x2 | 16.0 |
| 4. Architectural Thinking | 6 | x1.5 | 9.0 |
| 5. Product Intuition | 8 | x1 | 8.0 |

---

### 📝 Feedback Summary

**Overall Impression** An impressive submission, especially given the candidate's two years of experience. The solution is robust, clean, and demonstrates a strong understanding of user flow and reactive programming.

**🟢 Key Strengths**
* **Technical Quality:** Highly modular and readable code. Fixed all Prettier warnings and utilised logical naming to create a self-documenting codebase.
* **Thoughtful UX:** Great focus on reactivity and the end-to-end user story. The inclusion of proactive suggestions for the "Readiness" view shows strong product ownership.
* **Communication:** The documentation is excellent, providing a clear summary of the build and articulating complex technical choices well.

**🔴 Areas for Improvement**
* **Edge Case Handling:** While the UI is strong, the "Readiness" view lacked feedback for empty search results. Handling these "null states" is key for production-ready apps.
* **Architectural Nuance:** While suggestions like caching were impressive, the solution lacked a testing strategy. Mentioning Vitest/Cypress or unit testing logic would have elevated the score.
* **Research:** Further research into comparative "Expertise Level" UI patterns could have added more depth to the visual presentation.

---