# Gather Clone

[Watch the demo](https://www.youtube.com/watch?v=AnhsC7Fmt20)

A clone of Gather.town featuring fully customizable spaces and seamless proximity based video chat.

The project is a fork of Realms, my previous project inspired by Gather. You can check it out [here.](https://github.com/trevorwrightdev/realms)

The app was designed to include the core features of Gather, including:

- Customizable spaces using tilesets
- Proximity video chat
- Private area video chat 
- Multiplayer networking
- Tile-based movement

Built as a TypeScript web app primarily using Next.js, Supabase, Socket.io, TailwindCSS, Pixi.js, and Agora for video chat. 

## Development Workflow

### Branch Strategy
We follow a modified Git Flow workflow:

- `main`: Production-ready code
- `develop`: Main development branch
- `feature/*`: New features
- `bugfix/*`: Bug fixes
- `hotfix/*`: Urgent production fixes
- `release/*`: Release preparation

### Contributing
1. Create a new branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and commit using conventional commits:
   ```bash
   git commit -m "feat: add new feature"
   git commit -m "fix: resolve bug issue"
   git commit -m "docs: update documentation"
   ```

3. Push your branch and create a Pull Request:
   ```bash
   git push origin feature/your-feature-name
   ```

4. After review and approval, your code will be merged into `develop`

### Release Process
1. Create a release branch:
   ```bash
   git checkout develop
   git checkout -b release/v1.x.x
   ```

2. Version bump and final testing
3. Merge into `main` and tag the release
4. Merge back into `develop`

## Installation

### Prerequisites
- Node.js (v18 or later)
- npm or yarn
- Git

### Setup
First, clone the repo.
```bash
git clone https://github.com/trevorwrightdev/gather-clone.git
cd gather-clone
git checkout develop  # Switch to development branch
```

Install client dependencies.
```bash
cd frontend
npm install
```

Install server dependencies.
```bash
cd backend
npm install
```

The project requires both Supabase and Agora - you'll need to create projects in both platforms.

Create a .env file in the `backend` directory with the following variables:
```
FRONTEND_URL=
SUPABASE_URL=
SERVICE_ROLE=
```

Create a .env.local file in the `frontend` directory with the following variables:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_BASE_URL=
NEXT_PUBLIC_BACKEND_URL=
SERVICE_ROLE=
NEXT_PUBLIC_AGORA_APP_ID=
APP_CERTIFICATE=
```

### Development
Run the development servers:
```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run dev
```

### Code Style
- Use TypeScript for type safety
- Follow ESLint rules
- Format with Prettier
- Write meaningful commit messages following conventional commits