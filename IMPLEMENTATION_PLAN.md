# GlobalScholar AI — Frontend Implementation Plan

## Design direction (Perplexity × Stripe × Notion)

- **Perplexity**: spacious layout, soft gradients, conversational AI surfaces
- **Stripe**: precise typography (Geist), subtle borders, gradient CTAs
- **Notion**: calm neutrals, card-based content, low visual noise

---

## Folder structure

```
frontend/src/
├── app/
│   ├── page.tsx                    # Landing
│   ├── layout.tsx
│   ├── explore/page.tsx            # P3: World map
│   ├── assistant/page.tsx            # P2: AI chat
│   ├── student/page.tsx              # P2: Student hub + saves
│   ├── applications/page.tsx         # P3: Kanban tracker
│   ├── universities/
│   │   ├── page.tsx
│   │   ├── universities-view.tsx
│   │   └── [id]/page.tsx             # P1: Detail
│   ├── scholarships/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── professors/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx             # P3: Email generator
│   ├── match/, sop/, profile/, dashboard/
├── actions/                          # Server actions → API
├── components/
│   ├── ui/                           # Shadcn primitives
│   ├── layout/                       # Nav, footer, theme
│   ├── landing/                      # Marketing blocks
│   ├── product/                      # Autocomplete, filters, save, motion
│   ├── explore/                      # World map
│   └── shared/
└── lib/
    ├── api.ts, types.ts, constants.ts
    └── stores/                       # Zustand: saved, student, applications
```

---

## Page-by-page plan

| Page | Route | APIs | Priority |
|------|-------|------|----------|
| Landing | `/` | `GET /dashboard/stats` | — |
| Explore | `/explore` | stats + universities by country | P3 |
| Universities | `/universities` | list + meta/locations + autocomplete | P1 |
| University detail | `/universities/[id]` | `GET /universities/{id}` | P1 |
| Scholarships | `/scholarships` | list + filters | P1 |
| Scholarship detail | `/scholarships/[id]` | `GET /scholarships/{id}` | P1 |
| Professors | `/professors` | list + professor-match | P1 |
| Professor detail | `/professors/[id]` | `GET /professors/{id}` + email UI | P1+P3 |
| Match | `/match` | `POST /match` | — |
| Assistant | `/assistant` | `POST /assistant/chat` | P2 |
| Student hub | `/student` | profile + local saves | P2 |
| Applications | `/applications` | localStorage kanban | P3 |
| SOP / Profile / Dashboard | existing | existing | — |

---

## Backend additions

- `GET /api/v1/meta/locations` — country → cities
- `GET /api/v1/meta/autocomplete?q=` — unified search
- `GET /api/v1/universities?city=` — city filter
- `POST /api/v1/assistant/chat` — AI advisor
