# Product Requirements Document: Mining Co. HR Command Center

| Project Metadata | Details |
| :--- | :--- |
| **Project Name** | HR Command Center & Task Monitoring System |
| **Status** | Draft / In-Review |
| **Target Platform** | Web-Based (Primary), Mobile Responsive (Secondary) |
| **Tech Stack** | Hono (Framework), Cloudflare Pages (Deployment) |

---

# 1. One Pager

## Overview
Development of a high-performance internal web portal designed specifically for the HR team of a mining company. The system serves as a central "Command Center" to visualize recruitment pipelines and monitor the internal team's daily jobdesk. The product distinguishes itself through a sophisticated, mining-themed aesthetic (3D graphics, bold typography) and a focus on speed and data visibility.

## Problem
* **Lack of Visibility:** The Owner cannot easily track the progress of recruitment or the daily output of the HR team without manual reporting.
* **Inefficient Task Tracking:** Internal "Jobdesks" are likely tracked via scattered chats or spreadsheets, making performance monitoring difficult.
* **Generic Tools:** Existing tools feel generic and do not align with the company's strong industrial identity.

## Objectives
1.  **Operational Transparency:** Provide the Owner with a real-time snapshot of recruitment status and team daily tasks.
2.  **High-Speed Performance:** Ensure the dashboard loads instantly using Hono and Cloudflare Pages.
3.  **Data Portability:** Enable seamless data entry and reporting through robust Import/Export features.
4.  **Visual Identity:** Reinforce the company culture with a unique, "Mining-First" UI design.

## Persona
* **Primary: The Owner.** Needs high-level summaries, speed, and visual clarity.
* **Secondary: HR Staff.** Needs a fast interface to check off daily to-dos (Jobdesk) and update candidate status.

---

# 2. Functional Requirements (Features In)

## 2.1 Dashboard & UI (Hero Section)
* **Sophisticated Mining Theme:** The landing page must feature a "Hero Section" with high-quality 3D graphics representing coal/mining (sophisticated style, not cartoony).
* **Color Palette:** Strict adherence to the brand colors:
    * Primary Accent: `#EB4B26` (Safety Orange/Mining Red)
    * Secondary Accent: `#FF977D` (Soft Salmon/Pale Orange)
    * Backgrounds: Dark/Industrial Grey tones to make the orange pop.
* **Typography:** Use a unique, bold font for headings (e.g., *Sora, Syne, or Space Grotesk*) to differentiate from standard corporate sans-serifs.
* **Iconography:** Custom-designed icons. **Strictly NO standard emojis.** Icons should look technical and industrial.

## 2.2 Recruitment Timeline System
* **Pipeline Visualization:** A visual timeline or Kanban view showing candidate stages (e.g., Screening -> Interview -> User -> Offering -> Onboarding).
* **Search Functionality:** A robust search bar to quickly find candidates by Name, Position, or Status.
* **Status Update:** Simple click-and-move or dropdown mechanism to change candidate status.

## 2.3 Internal Jobdesk Monitoring (Daily To-Do)
* **Daily Checklist:** A clean, fast-loading list of daily tasks for each HR staff member.
* **Status Indicators:** Simple statuses (To Do, In Progress, Done).
* **Task Search:** Ability to search specific tasks within the jobdesk history.
* **Owner View:** A summary view where the Owner can see the completion rate of the team's daily to-dos.

## 2.4 Data Management (Import/Export)
* **Import:** Bulk import capabilities (CSV/Excel) to upload candidate data or bulk-create tasks.
* **Export:** One-click export to Excel/PDF for weekly reporting purposes.

---

# 3. Technical Considerations

## 3.1 Architecture
* **Framework:** **Hono**. Chosen for its ultra-lightweight footprint and speed.
* **Deployment:** **Cloudflare Pages**. To ensure edge-network speed, instant loading times, and high reliability.
* **Rendering:** Server-Side Rendering (SSR) or Static Site Generation (SSG) where possible for maximum speed.

## 3.2 Responsiveness
* **Mobile-Friendly:** While the primary focus is the Desktop Web experience for office work, the layout must use responsive CSS (e.g., Tailwind CSS) to ensure the dashboard is readable on the Owner's smartphone via browser.

---

# 4. Features Out (Scope Limits)

* **Public Career Page:** This system is strictly for internal use. No public-facing application portal in this phase.
* **Manager Request Portal:** Department heads (User Managers) will not have login access yet; requests are handled manually by HR and input into the system by HR staff.
* **Complex Project Management:** The "Jobdesk" is strictly for *Daily To-Dos*, not complex Gantt charts or multi-year project planning.

---

# 5. Success Metrics

* **System Speed:** Dashboard Load Time < 1 second (Leveraging Cloudflare).
* **Usage Adherence:** 100% of HR staff logging daily tasks into the system by Week 4.
* **Reporting Efficiency:** Reduction in time spent creating weekly reports (Goal: from hours to < 5 minutes using Export feature).

---

# 6. Open Issues / Q&A

| Issue/Question | Resolution Strategy |
| :--- | :--- |
| **Data Migration** | How do we move current data? *Decision: HR Team to use the CSV Import template provided by dev team.* |
| **Security** | Since it's internal only, how do we handle login? *Decision: Simple secure email/password auth or Google Workspace SSO if available.* |
| **Asset Creation** | Who creates the 3D Coal Graphics? *Action: Needs a UI Designer with 3D skills or purchase of premium stock assets.* |

---

# 7. Timeline Phasing

* **Phase 1 (Development - Week 1-2):** Setup Hono + Cloudflare, build Core UI (Hero & Layout).
* **Phase 2 (Logic - Week 3):** Implement Recruitment Timeline & Jobdesk logic.
* **Phase 3 (Data - Week 4):** Build Import/Export & Search features.
* **Phase 4 (Launch):** Internal UAT (User Acceptance Testing) & Go-Live.