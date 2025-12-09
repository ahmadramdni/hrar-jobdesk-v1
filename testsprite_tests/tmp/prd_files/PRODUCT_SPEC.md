# Product Specification Document (PSD)
## HR Command Center & Task Monitoring System

| Metadata | Details |
|:---|:---|
| **Document Type** | Product Specification Doc |
| **Version** | 1.0.0 |
| **Last Updated** | December 7, 2024 |
| **Status** | Active |
| **Project Name** | hrar-jobdesk-v1 |
| **Repository** | /ANTIGRAVITY/hrar-jobdesk-v1 |

---

## 1. Product Overview

### 1.1 Description
HR Command Center & Task Monitoring System adalah platform internal web portal yang dirancang khusus untuk tim HR perusahaan mining. Sistem ini berfungsi sebagai "Command Center" untuk memvisualisasikan pipeline rekrutmen dan memonitor jobdesk harian tim internal.

### 1.2 Core Value Proposition
- **Real-time Visibility**: Memberikan snapshot langsung status rekrutmen dan tugas harian tim
- **High-Speed Performance**: Dashboard dengan kecepatan tinggi menggunakan Hono + Cloudflare Pages
- **Mining-First Identity**: UI dengan tema industrial mining yang sophisticated

### 1.3 Target Users
| Persona | Kebutuhan Utama | Prioritas |
|:---|:---|:---|
| **Owner** | High-level summaries, kecepatan, visual clarity | Primary |
| **HR Staff** | Interface cepat untuk mengelola daily to-dos dan update status kandidat | Secondary |

---

## 2. Technical Specifications

### 2.1 Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND LAYER                           │
├─────────────────────────────────────────────────────────────┤
│  Framework    : Hono v4.10.7 (JSX/TSX)                     │
│  Bundler      : Vite v6.3.5                                │
│  Language     : TypeScript                                  │
│  Rendering    : Server-Side Rendering (SSR)                │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   DEPLOYMENT LAYER                          │
├─────────────────────────────────────────────────────────────┤
│  Platform     : Cloudflare Pages                           │
│  Edge         : Cloudflare Workers                         │
│  CLI          : Wrangler v4.4.0                            │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Package Dependencies

**Production:**
- `hono@^4.10.7` - Ultra-lightweight web framework

**Development:**
- `@hono/vite-build@^1.2.0` - Vite build plugin untuk Hono
- `@hono/vite-dev-server@^0.18.2` - Dev server plugin
- `vite@^6.3.5` - Build tool
- `wrangler@^4.4.0` - Cloudflare CLI tool

### 2.3 Project Structure

```
hrar-jobdesk-v1/
├── src/
│   ├── index.tsx          # Main application & routes
│   ├── renderer.tsx       # HTML renderer
│   └── components/
│       └── Icons.tsx      # Custom SVG icons
├── public/                # Static assets
├── dist/                  # Build output
├── PRD.md                 # Product Requirements Document
├── AGENTS.md              # Agent Engineering SOP
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite configuration
└── wrangler.jsonc         # Cloudflare config
```

---

## 3. Design System Specifications

### 3.1 Color Palette

| Token | Value | Usage |
|:---|:---|:---|
| `Primary Accent` | `#EB4B26` | Safety Orange/Mining Red - CTA, highlights |
| `Secondary Accent` | `#FF977D` | Soft Salmon/Pale Orange - Secondary elements |
| `Background Dark` | Dark/Industrial Grey tones | Main backgrounds |
| `Text Primary` | White/Light Grey | Primary text |
| `Text Secondary` | Muted Grey | Descriptive text |

### 3.2 Typography

| Element | Font | Style |
|:---|:---|:---|
| Headings | Sora / Syne / Space Grotesk | Bold, industrial look |
| Body | System Sans-Serif | Regular weight |

### 3.3 Iconography Rules
- ✅ Custom-designed technical/industrial icons (SVG)
- ❌ **Strictly NO standard emojis**
- Icon style: Technical, industrial, mining-themed

### 3.4 Existing Custom Icons
```typescript
// Available in /src/components/Icons.tsx
- DashboardIcon
- PipelineIcon  
- TaskIcon
- UsersIcon
- SearchIcon
- ImportIcon
- ExportIcon
- SettingsIcon
- ArrowUpIcon
- CalendarIcon
- PlusIcon
```

---

## 4. Feature Specifications

### 4.1 Dashboard (Home Page)

| Feature | Specification | Status |
|:---|:---|:---|
| Hero Section | Mining-themed header dengan 3D graphics style | ✅ Implemented |
| Stats Grid | 4 KPI cards (Active Candidates, Interviews, Tasks, Positions) | ✅ Implemented |
| Pipeline Preview | Kanban view dengan 4 columns | ✅ Implemented |
| Jobdesk Preview | Daily task list dengan progress bar | ✅ Implemented |

**Route:** `GET /`

### 4.2 Recruitment Pipeline

| Feature | Specification | Status |
|:---|:---|:---|
| Full Kanban View | 5 columns (Screening → Interview → User → Offering → Onboarding) | ✅ Implemented |
| Search Bar | Filter kandidat by name/position/status | ✅ UI Ready |
| Import CSV | Bulk import kandidat | ✅ UI Ready |
| Export | Export data ke Excel/PDF | ✅ UI Ready |
| Add Candidate | Form untuk tambah kandidat baru | ✅ UI Ready |

**Route:** `GET /recruitment`

### 4.3 Jobdesk Monitoring

| Feature | Specification | Status |
|:---|:---|:---|
| Daily Checklist | List tugas harian per HR staff | ✅ Implemented |
| Status Tabs | All Tasks / To Do / In Progress / Completed | ✅ Implemented |
| Task Search | Filter task by keyword | ✅ UI Ready |
| Owner Summary | Team progress panel dengan completion stats | ✅ Implemented |
| Add Task | Form untuk tambah task | ✅ UI Ready |
| Export Report | Export report harian | ✅ UI Ready |

**Route:** `GET /jobdesk`

### 4.4 Team Management

| Feature | Specification | Status |
|:---|:---|:---|
| Team Table | Daftar anggota tim dengan role | ✅ Implemented |
| Individual Progress | Progress bar per member | ✅ Implemented |
| Task Stats | Tasks assigned vs completed | ✅ Implemented |

**Route:** `GET /team`

---

## 5. Component Specifications

### 5.1 Sidebar Navigation

```typescript
interface SidebarProps {
  activePage: 'dashboard' | 'recruitment' | 'jobdesk' | 'team' | 'settings'
}
```

**Nav Items:**
- Dashboard (`/`)
- Recruitment (`/recruitment`)
- Jobdesk (`/jobdesk`)
- Team (`/team`)
- Settings (`/settings`)

### 5.2 StatCard Component

```typescript
interface StatCardProps {
  icon: JSX.Element      // Custom SVG icon
  value: string          // Main stat value
  label: string          // Stat description
  change?: string        // Change indicator
  isPositive?: boolean   // Positive/negative change
}
```

### 5.3 KanbanColumn Component

```typescript
interface KanbanColumnProps {
  title: string
  count: number
  candidates: CandidateCard[]
}

interface CandidateCard {
  name: string
  position: string
  date: string
}
```

### 5.4 TaskItem Component

```typescript
interface TaskItemProps {
  title: string
  assignee: string
  status: 'todo' | 'in-progress' | 'done'
  completed?: boolean
}
```

---

## 6. Performance Requirements

| Metric | Target | Justification |
|:---|:---|:---|
| **Page Load Time** | < 1 second | Edge-network speed via Cloudflare |
| **Time to Interactive** | < 1.5 seconds | SSR for instant content |
| **Lighthouse Performance** | > 90 | Hono's ultra-lightweight footprint |
| **First Contentful Paint** | < 500ms | Minimal JavaScript payload |

---

## 7. Responsiveness Specifications

### 7.1 Breakpoints

| Breakpoint | Width | Target |
|:---|:---|:---|
| Desktop (Primary) | ≥ 1024px | Main use case - office work |
| Tablet | 768px - 1023px | Secondary support |
| Mobile | < 768px | Owner smartphone access |

### 7.2 Layout Behavior
- Desktop: Sidebar + Full Content Area
- Tablet: Collapsible sidebar
- Mobile: Bottom navigation or hamburger menu

---

## 8. Data Management Specifications

### 8.1 Import Capabilities

| Format | Features |
|:---|:---|
| **CSV** | Bulk import kandidat |
| **Excel (.xlsx)** | Bulk import tasks |

### 8.2 Export Capabilities

| Format | Use Case |
|:---|:---|
| **Excel** | Weekly reporting |
| **PDF** | Printable reports |

---

## 9. API Route Specifications

| Route | Method | Description | Response |
|:---|:---|:---|:---|
| `/` | GET | Dashboard page | HTML (SSR) |
| `/recruitment` | GET | Recruitment pipeline page | HTML (SSR) |
| `/jobdesk` | GET | Jobdesk monitoring page | HTML (SSR) |
| `/team` | GET | Team management page | HTML (SSR) |
| `/settings` | GET | Settings page | HTML (SSR) - Planned |

---

## 10. Security Specifications

### 10.1 Authentication (Planned)
- Simple secure email/password authentication
- OR Google Workspace SSO (if available)

### 10.2 Access Control
- Internal use only
- No public-facing components

---

## 11. Out of Scope (v1)

| Feature | Reason |
|:---|:---|
| Public Career Page | Internal use only |
| Manager Request Portal | Manual handling by HR |
| Complex Project Management | Jobdesk is for daily to-dos only |
| Gantt Charts | Not required for daily monitoring |

---

## 12. Success Metrics & KPIs

| Metric | Target | Measurement Method |
|:---|:---|:---|
| System Speed | < 1 second load time | Cloudflare Analytics |
| Usage Adherence | 100% HR staff logging daily by Week 4 | Usage logs |
| Reporting Efficiency | < 5 minutes (from hours) | User feedback |

---

## 13. Development Scripts

```bash
# Development
npm run dev          # Start Vite dev server

# Build
npm run build        # Build for production

# Preview
npm run preview      # Preview with Wrangler

# Deploy
npm run deploy       # Build + Deploy to Cloudflare Pages

# Type Generation
npm run cf-typegen   # Generate Cloudflare types
```

---

## 14. Future Roadmap (Post v1)

### Phase 2
- [ ] API endpoints untuk data persistence
- [ ] Database integration (D1 or external)
- [ ] Real authentication system

### Phase 3
- [ ] Push notifications
- [ ] Email reminders
- [ ] Advanced analytics dashboard

### Phase 4
- [ ] Mobile app (optional)
- [ ] Integration dengan HRIS systems

---

## Document History

| Version | Date | Author | Changes |
|:---|:---|:---|:---|
| 1.0.0 | Dec 7, 2024 | System | Initial specification document |

---

*Document generated based on analysis of PRD.md, AGENTS.md, and existing codebase.*
