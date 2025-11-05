.
├── eslint.config.mjs
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
└── src
    ├── app
    │   ├── api
    │   │   ├── auth
    │   │   │   ├── logout
    │   │   │   │   └── route.ts
    │   │   │   ├── soundcloud
    │   │   │   │   ├── callback
    │   │   │   │   │   └── route.ts
    │   │   │   │   └── route.ts
    │   │   │   └── refresh
    │   │   │       └── route.ts
    │   │   └── soundcloud
    │   │       ├── likes
    │   │       │   └── route.ts
    │   │       ├── me
    │   │       │   └── route.ts
    │   │       └── unlike
    │   │           └── route.ts
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components
    │   ├── AuthSection.tsx
    │   ├── LikesManager.tsx
    │   ├── LoginPrompt.tsx
    │   ├── TrackTable.tsx
    │   └── ui
    │       ├── Button.tsx
    │       └── Loader.tsx
    ├── hooks
    │   ├── useAuth.ts
    │   ├── useLikes.ts
    │   └── useSelection.ts
    ├── lib
    │   ├── pkce.ts
    │   ├── soundcloud.ts
    │   ├── types.ts
    │   └── utils.ts
    └── middleware.ts