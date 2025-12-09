# Product Specification Document

## HR Command Center - Mining Co.

---

## 1. Product Overview

| Field            | Value                      |
| ---------------- | -------------------------- |
| **Product Name** | HR Command Center          |
| **Version**      | 1.0.0                      |
| **Platform**     | Web (Cloudflare Pages)     |
| **Framework**    | Hono.js (TypeScript)       |
| **Target Users** | Mining Co. HR Team & Owner |

---

## 2. Technical Specifications

### 2.1 Tech Stack

| Component  | Technology                  |
| ---------- | --------------------------- |
| Framework  | Hono v4.10.7                |
| Language   | TypeScript                  |
| Bundler    | Vite v6.x                   |
| Deployment | Cloudflare Pages            |
| Rendering  | SSR (Server-Side Rendering) |
| Styling    | Vanilla CSS                 |

### 2.2 Design System

| Property        | Value                          |
| --------------- | ------------------------------ |
| Primary Color   | `#EB4B26` (Safety Orange)      |
| Secondary Color | `#FF977D` (Soft Salmon)        |
| Background      | `#F8F9FC` (Light Professional) |
| Card BG         | `#FFFFFF`                      |
| Font            | Space Grotesk                  |
| Icons           | Custom SVG (Industrial Theme)  |

### 2.3 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 3. Feature Specifications

### 3.1 Dashboard (`/`)

| Feature         | Status  | Description                              |
| --------------- | ------- | ---------------------------------------- |
| Hero Section    | ✅ Done | Mining-themed header with gradient title |
| Stats Grid      | ✅ Done | 4-column grid showing key metrics        |
| Kanban Preview  | ✅ Done | 4-column pipeline preview                |
| Jobdesk Preview | ✅ Done | Today's task list with progress bar      |

### 3.2 Recruitment (`/recruitment`)

| Feature       | Status     | Description                                                     |
| ------------- | ---------- | --------------------------------------------------------------- |
| Kanban Board  | ✅ Done    | 5 columns: Screening → Interview → User → Offering → Onboarding |
| Search Bar    | ⚠️ UI Only | Input field present, filtering not implemented                  |
| Import CSV    | ⚠️ UI Only | Button present, file upload not implemented                     |
| Export        | ⚠️ UI Only | Button present, download not implemented                        |
| Add Candidate | ⚠️ UI Only | Button present, form not implemented                            |
| Drag & Drop   | ❌ Pending | Card movement between columns                                   |

### 3.3 Jobdesk (`/jobdesk`)

| Feature          | Status     | Description                                    |
| ---------------- | ---------- | ---------------------------------------------- |
| Task List        | ✅ Done    | Displays tasks with status badges              |
| Status Tabs      | ✅ Done    | All Tasks / To Do / In Progress / Completed    |
| Search           | ⚠️ UI Only | Input field present, filtering not implemented |
| Add Task         | ⚠️ UI Only | Button present, form not implemented           |
| Checkbox Toggle  | ⚠️ UI Only | Checkbox present, state change not implemented |
| Progress Summary | ✅ Done    | 3-column stats with completion rate            |

### 3.4 Team (`/team`)

| Feature         | Status  | Description                         |
| --------------- | ------- | ----------------------------------- |
| Team Table      | ✅ Done | Member list with roles and progress |
| Avatar Initials | ✅ Done | Auto-generated from names           |
| Progress Bars   | ✅ Done | Visual completion percentage        |

### 3.5 Settings (`/settings`)

| Feature          | Status  | Description                        |
| ---------------- | ------- | ---------------------------------- |
| Settings Page    | ✅ Done | Profile, Theme, Data Management    |
| Profile Settings | ✅ Done | Company name & admin email inputs  |
| Theme Settings   | ✅ Done | Color picker & theme mode selector |
| Data Management  | ✅ Done | Import/Export all data buttons     |

---

## 4. API Endpoints

| Method | Path           | Description          | Status  |
| ------ | -------------- | -------------------- | ------- |
| GET    | `/`            | Dashboard page       | ✅ Done |
| GET    | `/recruitment` | Recruitment pipeline | ✅ Done |
| GET    | `/jobdesk`     | Task management      | ✅ Done |
| GET    | `/team`        | Team overview        | ✅ Done |
| GET    | `/settings`    | Settings page        | ✅ Done |

---

## 5. Data Models

### 5.1 Candidate

```typescript
interface Candidate {
  name: string;
  position: string;
  date: string;
  status: "screening" | "interview" | "user" | "offering" | "onboarding";
}
```

### 5.2 Task

```typescript
interface Task {
  title: string;
  assignee: string;
  status: "todo" | "in-progress" | "done";
  completed?: boolean;
}
```

### 5.3 Team Member

```typescript
interface TeamMember {
  name: string;
  role: string;
  tasks: number;
  completed: number;
}
```

---

## 6. Performance Requirements

| Metric           | Target     | Current      |
| ---------------- | ---------- | ------------ |
| Page Load        | < 1 second | ✅ Met (SSR) |
| Lighthouse Score | > 90       | Not measured |
| Bundle Size      | < 100KB    | ~56KB        |

---

## 7. Pending Implementation (Phase 3)

### High Priority

1. **Client-side Interactivity**
   - Search filtering for candidates/tasks
   - Task checkbox state toggle
   - Kanban drag-and-drop

2. **Data Persistence**
   - Cloudflare KV or Supabase integration
   - CRUD operations for candidates/tasks

### Medium Priority

3. **Import/Export**
   - CSV import with Papa Parse
   - Excel import with xlsx
   - PDF/Excel export

4. **Settings Page**
   - `/settings` route
   - User preferences

---

## 8. Test Coverage

| Category             | Tests  | Passed | Failed |
| -------------------- | ------ | ------ | ------ |
| Core UI Display      | 4      | 4      | 0      |
| Data Import/Export   | 3      | 0      | 3      |
| Interactive Features | 4      | 0      | 4      |
| Navigation           | 1      | 0      | 1      |
| Performance          | 3      | 0      | 3      |
| **Total**            | **15** | **4**  | **11** |

---

## 9. File Structure

```
hrar-jobdesk-v1/
├── src/
│   ├── index.tsx          # Main app with routes & components
│   ├── renderer.tsx       # HTML renderer with SEO
│   └── components/
│       └── Icons.tsx      # Custom SVG icons
├── public/
│   └── static/
│       └── style.css      # Design system
├── testsprite_tests/      # Test files & reports
├── package.json
├── vite.config.ts
├── wrangler.jsonc
├── PRD.md
└── AGENTS.md
```

---

## 10. Deployment

```bash
# Development
npm run dev

# Build
npm run build

# Deploy to Cloudflare Pages
npm run deploy
```

---

_Document generated: 2025-12-07_
