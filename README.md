# CyberGuard Academy 🛡️

**An interactive cybersecurity education platform combining gamified learning with AI-powered assistance.**

<<<<<<< HEAD
## 📑 Table of Contents
- [Project Overview](#-project-overview)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [LLM & Local Phishing Detection](#-llm--local-phishing-detection-recent-additions)
- [Quick Run Commands](#-quick-run-commands-single-command-start)
- [Model & Data Notes](#-model--data-notes)
- [Troubleshooting](#-troubleshooting-common-errors-and-fixes)
- [Recent Changes](#-what-changed-recently)
- [Documentation](#-documentation)
- [Acknowledgments](#-acknowledgments)

=======
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
## 🎯 Project Overview

CyberGuard Academy is a comprehensive educational platform designed to make cybersecurity learning engaging and accessible. The platform combines traditional learning modules with an interactive tower defense game and AI-powered explanations to create an immersive learning experience.

### Key Features

- **📚 Interactive Learning Modules**: Structured cybersecurity curriculum with progressive difficulty
- **🎮 Cyber Defense Game**: Real-time tower defense game with cybersecurity themes
<<<<<<< HEAD
- **🏆 Arcade-Style Scoreboard**: Every game session (even with the same player name) is a unique entry. Scoreboard displays all sessions, sorted by score, with the highest at the top.
- **🔒 Admin Dashboard**: Password-protected admin page (`/admin`, password: `admin123`) for managing scoreboard entries and monitoring backend status.
- **🤖 AI Learning Assistant (Gemini)**: Uses Google Gemini API for intelligent threat explanations and interactive Q&A. API key is stored in `.env`.
- **📊 Progress Tracking**: Comprehensive dashboard with statistics and achievements
- **🏆 Gamification System**: XP, levels, achievements, and combo multipliers

## Technology Stack

### Frontend
- **React**: UI framework with TypeScript support
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Accessible and customizable component library
- **Lucide**: Modern icon system

### Backend
- **Node.js**: Server runtime for the main backend
- **Express**: Web framework for the REST API
- **MongoDB**: Database for user data and game sessions
- **FastAPI**: Python web framework for the LLM service
- **Transformers**: Hugging Face library for local LLM integration

### AI/ML
- **Google Gemini**: AI model for interactive assistance
- **Local LLM**: Custom-trained model for phishing detection
- **PyTorch**: Deep learning framework for model training

=======
- **🤖 AI Learning Assistant**: Intelligent threat explanations and interactive Q&A
- **📊 Progress Tracking**: Comprehensive dashboard with statistics and achievements
- **🏆 Gamification System**: XP, levels, achievements, and combo multipliers

>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
<<<<<<< HEAD
- Python 3.11+ and a virtual environment (recommended for the LLM)
- Modern web browser

### Installation
```powershell
# Clone the repository
git clone https://github.com/ShivashShetty/CyberGuardianQuestXAI.git
cd CyberGuardianQuestXAI

# Install frontend dependencies
npm install

# (optional) Create and activate the Python virtual environment for AI backend
python -m venv .venv
& .venv/Scripts/Activate.ps1

# Install Python dependencies used by the LLM server
pip install fastapi uvicorn transformers torch

=======
- Modern web browser

### Installation
```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
```

## 🏗️ Project Structure

```
src/
<<<<<<< HEAD
├── components/          # React components (UI and feature components)
│   ├── ui/             # Reusable UI primitives (shadcn/ui)
│   ├── AIExplainer.tsx # AI assistant UI
│   ├── SocialEngineeringDefense.tsx # Phishing detection UI (compact card)
│   ├── CyberDefenseGame.tsx # Main game component
│   └── ...
├── pages/              # Page-level components (Index, AdminDashboard, NotFound)
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── assets/             # Static assets (images, icons)
└── styles/             # Global CSS and Tailwind config

AI-backend/
├── phishing_api.py     # FastAPI server for local LLM phishing detection
├── train_phishing_model.py # Script to retrain the classifier
├── phishing_tactics_model/ # Local model files (config.json, model.safetensors, etc.)
├── server.js           # Node backend (Gemini AI proxy, MongoDB integration)
└── .env                # environment variables for backend

db/
├── index.js            # MongoDB connection helper
└── controllers/        # API controllers for players, leaderboard, game sessions

public/                 # Static public files (robots.txt, favicon)
README.md               # This file
package.json            # npm scripts and frontend deps
```

## 🚀 How to get this project running (PowerShell)

Follow these steps to set up and run the full stack locally on Windows (PowerShell):

1. Clone the repo and install frontend deps

```powershell
git clone https://github.com/ShivashShetty/CyberGuardianQuestXAI.git
cd CyberGuardianQuestXAI
npm install
```

2. Create and activate the Python virtual environment for the AI backend

```powershell
# Create venv (if not already present)
python -m venv .venv

# Activate the venv in PowerShell
& .venv/Scripts/Activate.ps1

# Install Python packages required by the LLM server
pip install fastapi uvicorn transformers torch
```

3. Configure environment variables

Create the file `AI-backend/.env` with (example values):

```text
MONGODB_URI=mongodb://localhost:27017/yourdbname
MONGODB_DB_NAME=yourdbname
GEMINI_API_KEY=your_gemini_key_here
# Optional: HF_TOKEN for private huggingface models
HF_TOKEN=your_hf_token_here
```

4. Start everything with one command (from project root)

```powershell
npm start --prefix d:/CyberGuardianQuestXAI
```

This runs both the Node.js backend and the local FastAPI LLM server in parallel.

5. Open the frontend

```powershell
npm run dev
```
starts vite frontend on `localhost:8081`

### Tips
- If the LLM fails to start due to port conflicts, edit `AI-backend/phishing_api.py` and change the uvicorn port (default 8082).
- If transformers attempts to download private models, authenticate with `huggingface-cli login` or set `HF_TOKEN` in `.env`.
- Use `npm run start:node --prefix d:/CyberGuardianQuestXAI` and `npm run start:llm --prefix d:/CyberGuardianQuestXAI` to start servers individually for debugging.

### Build for Production
```powershell
npm run build
npm run preview
```

## 🧠 LLM & Local Phishing Detection (Recent additions)

This project includes a local LLM-based phishing detection API (FastAPI) used by the `SocialEngineeringDefense` UI component. Recent work added a compact, professional UI and a local FastAPI service that analyzes text for phishing tactics.

Key points:
- The local LLM server runs via `AI-backend/phishing_api.py` and expects a model folder at `AI-backend/phishing_tactics_model/` (local files like `config.json` and `model.safetensors`).
- The FastAPI service listens on port `8082` by default so the frontend can call `http://localhost:8082/analyze-email`.
- The frontend component `src/components/SocialEngineeringDefense.tsx` now shows friendly error messages and troubleshooting tips (no raw "failed to fetch").

## ▶️ Quick run commands (single-command start)

From the project root you can start both the Node backend and the LLM service together using the npm alias:

```powershell
# starts Node backend (MongoDB + Gemini AI) and the local LLM service in parallel
npm start --prefix d:/CyberGuardianQuestXAI
```

Alternative (start each service individually):

```powershell
# Start Node.js backend (run from project root)
npm run start:node --prefix d:/CyberGuardianQuestXAI

# Start the LLM FastAPI server (uses the project venv python)
npm run start:llm --prefix d:/CyberGuardianQuestXAI

# Or run the Python directly (activate venv first):
# & D:/CyberGuardianQuestXAI/.venv/Scripts/Activate.ps1
# D:/CyberGuardianQuestXAI/.venv/Scripts/python.exe AI-backend/phishing_api.py
```

## 🧩 Model & Data Management

### Model Files
The project uses a custom-trained model for phishing detection. To keep the repository size manageable, model files are not stored in the Git repository. You have two options:

1. **Download from Hugging Face (Recommended)**:
   ```powershell
   # First, authenticate with Hugging Face (if the model is private)
   huggingface-cli login
   # Set your HF_TOKEN in AI-backend/.env
   ```
   The code will automatically download the model when first run.

2. **Manual Installation**:
   - Download the model files from our release page
   - Place them in `AI-backend/phishing_tactics_model/`
   - Required files:
     - `model.safetensors`
     - `config.json`
     - `training_args.bin`

### Training and Development
- For model retraining: use `AI-backend/train_phishing_model.py`
- Training data (CSV) is available separately to keep repository size small
- Model checkpoints during training are automatically excluded from Git

## 🩺 Troubleshooting (common errors and fixes)

- "Connection refused / failed to fetch": Make sure both the Node server and LLM FastAPI server are running. Use `npm start --prefix d:/CyberGuardianQuestXAI` or start each individually.
- "ModuleNotFoundError: No module named 'fastapi'": Install Python deps into the virtualenv: `pip install fastapi uvicorn transformers torch` and ensure the venv python is used by `start:llm`.
- "Port already in use" when starting the LLM: The FastAPI server was set to port `8082` to avoid conflicts. If another process uses that port, either stop that process or change the port in `AI-backend/phishing_api.py`.
- "RepositoryNotFoundError / 401 Unauthorized" when transformers tries to download the model: either provide a valid HF token (via `huggingface-cli login` or env var) or place the model files locally under `AI-backend/phishing_tactics_model/`.
- "MongoDB connection error": Ensure `AI-backend/.env` contains a valid `MONGODB_URI` and that the Node server is run from the `AI-backend` directory (the npm scripts already `cd AI-backend` before starting).

## 📚 Documentation

For detailed information about specific aspects of the project, please refer to these documentation files:

- [Architecture Overview](docs/ARCHITECTURE.md): System design and component interactions
- [Game Mechanics](docs/GAME_MECHANICS.md): Detailed explanation of game rules and systems
- [Component Documentation](docs/COMPONENTS.md): Frontend component specifications
- [Development Guide](docs/DEVELOPMENT.md): Setup and contribution guidelines
- [Table of Contents](docs/TABLE_OF_CONTENTS.md): Overview of all documentation

## 🔄 What changed recently

- SocialEngineeringDefense UI: compact card layout, subtle animations, friendly errors, random test phrases, improved threat meter and badges.
- Backend changes: CORS enabled, improved error logging, start scripts updated to run both Node and LLM together, `start` npm alias added.
- LLM server: configured to run on port `8082` and to load a local model by default. Python deps documented.
=======
├── components/          # React components
│   ├── ui/             # Reusable UI components (shadcn/ui)
│   ├── AIExplainer.tsx # AI-powered explanation component
│   ├── CyberDefenseGame.tsx # Main game component
│   ├── LearningModule.tsx   # Learning module component
│   ├── ProgressDashboard.tsx # Progress tracking
│   └── ThreatSimulator.tsx  # Threat simulation component
├── pages/              # Page components
│   ├── Index.tsx       # Main homepage
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── assets/             # Static assets
└── styles/             # CSS and styling
```

## 🎮 Game Mechanics

### Defense Types
- **🔥 Firewall**: Basic perimeter defense with balanced stats (Cost: 50, Damage: 25, Range: 80)
- **🦠 Antivirus**: High damage scanner for eliminating threats (Cost: 75, Damage: 35, Range: 60)
- **🔐 Encryption**: Long-range protector with area coverage (Cost: 100, Damage: 20, Range: 100)
- **💾 Backup**: Fast attack speed with low cost (Cost: 30, Damage: 15, Range: 50)
- **🔍 Scanner**: Area effect damage for multiple threats (Cost: 90, Damage: 30, Range: 70)
- **🍯 Honeypot**: Traps and slows enemies with special effects (Cost: 120, Damage: 40, Range: 90)

### Threat Types
- **🦠 Virus**: Fast-spreading basic threat (Speed: 2, Health: 30, Damage: 15, Reward: 25)
- **🎣 Phishing**: Social engineering attack (Speed: 1.5, Health: 20, Damage: 10, Reward: 20)
- **👾 Malware**: High-damage persistent threat (Speed: 1, Health: 50, Damage: 25, Reward: 40)
- **⚡ DDoS**: Fast-moving network attack (Speed: 3, Health: 40, Damage: 20, Reward: 35)
- **🔒 Ransomware**: Slow but devastating encryption attack (Speed: 0.8, Health: 80, Damage: 35, Reward: 60)
- **🐴 Trojan**: Fast, low-health deceptive threat (Speed: 4, Health: 15, Damage: 8, Reward: 15)

### Progression System
- **Levels**: Advance every 3 waves with health and money bonuses
- **Money System**: Earn money from eliminated threats to buy defenses
- **Combo Multipliers**: Chain kills within 2 seconds for up to 5x bonus points
- **Defense Upgrades**: Defenses level up every 10 kills (increased damage and range)
- **Achievements**: Unlock rewards for various milestones

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Animation**: Custom CSS keyframes and Tailwind animations
- **Toast Notifications**: Sonner
- **Canvas Rendering**: HTML5 Canvas for game graphics

## 🎨 Design System

The project uses a comprehensive design system built with Tailwind CSS:

### Color Tokens
- **Primary Colors**: HSL-based semantic tokens for consistent theming
- **Cyber Theme Colors**: Custom gradients for cybersecurity aesthetics
- **Status Colors**: Success, warning, error, and info states
- **Interactive States**: Hover, focus, and active states

### Typography
- **Font Scales**: Responsive typography with proper contrast ratios
- **Hierarchy**: Clear heading and body text distinctions
- **Accessibility**: WCAG compliant contrast ratios

### Components
- **Button Variants**: Multiple styles for different contexts
- **Card Layouts**: Consistent spacing and elevation
- **Form Elements**: Accessible input and control components
- **Navigation**: Responsive navigation patterns

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices (320px+)
- **Tablet Support**: Enhanced layouts for tablets (768px+)
- **Desktop**: Full-featured desktop experience (1024px+)
- **Game Canvas**: Responsive scaling with maintained aspect ratio
- **Touch Interactions**: Optimized for touch devices

## 🔧 Development Guidelines

### Code Organization
- **Component Structure**: Single responsibility principle with clear prop interfaces
- **Custom Hooks**: Reusable logic extracted into custom hooks
- **Type Safety**: Comprehensive TypeScript interfaces and type definitions
- **Error Handling**: Graceful error states and user feedback

### Performance Optimizations
- **Canvas Rendering**: 60 FPS game loop with optimized drawing operations
- **State Management**: Efficient re-renders with useCallback and useMemo
- **Asset Loading**: Lazy loading and code splitting where appropriate
- **Memory Management**: Proper cleanup of game resources and event listeners

### Testing Strategy
- **Component Testing**: Unit tests for individual components
- **Game Logic Testing**: Isolated testing of game mechanics
- **Integration Testing**: End-to-end user workflows
- **Performance Testing**: Frame rate and memory usage monitoring

## 🎯 Educational Objectives

### Cybersecurity Fundamentals
- **Network Security**: Understanding layered defense strategies
- **Threat Landscape**: Recognition of different attack vectors
- **Risk Assessment**: Evaluating security investments and trade-offs
- **Incident Response**: Developing quick decision-making skills

### Practical Skills Development
- **Strategic Planning**: Long-term security architecture design
- **Resource Management**: Budget allocation for security tools
- **Threat Analysis**: Pattern recognition and attack prediction
- **Crisis Management**: Handling security breaches under pressure

### Learning Outcomes
- **Knowledge Retention**: Interactive reinforcement of concepts
- **Skill Application**: Practical application in game scenarios
- **Critical Thinking**: Analysis of complex security situations
- **Decision Making**: Quick, informed choices under time pressure

## 📊 Analytics and Progress Tracking

### Metrics Collected
- **Learning Progress**: Module completion rates and time spent
- **Game Performance**: Scores, waves completed, accuracy percentages
- **Engagement**: Session duration and return visit frequency
- **Skill Development**: Improvement in strategy and decision-making

### Achievement System
- **Learning Milestones**: Module completion achievements
- **Game Mastery**: Wave completion and scoring achievements
- **Skill Recognition**: Strategic play and efficiency rewards
- **Progress Tracking**: Visual indicators of advancement

## 🚀 Deployment and Hosting

### Production Build
```bash
npm run build        # Create optimized production build
npm run preview      # Preview production build locally
```

### Deployment Options
- **Static Hosting**: Vercel, Netlify, GitHub Pages
- **CDN Integration**: Optimized global content delivery
- **Custom Domains**: Full custom domain support

### Environment Configuration
- **Build Optimizations**: Tree shaking and code splitting
- **Asset Optimization**: Image compression and lazy loading
- **Security Headers**: Content Security Policy and HTTPS enforcement

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes with proper documentation
4. Test thoroughly across different devices
5. Submit a pull request with detailed description

### Code Standards
- **TypeScript**: Strict type checking enabled
- **ESLint**: Consistent code formatting and best practices
- **Accessibility**: WCAG 2.1 compliance for all components
- **Documentation**: Inline comments and README updates

### Component Development
- **Props Interface**: Clear TypeScript interfaces for all props
- **Default Props**: Sensible defaults for optional properties
- **Error Boundaries**: Graceful error handling and user feedback
- **Responsive Design**: Mobile-first responsive implementations

## 📋 API Documentation

### Component Interfaces
- **GameState**: Complete game state management
- **Threat/Defense Types**: Entity definitions and configurations
- **Event Handlers**: User interaction and game event processing
- **Progress Tracking**: Learning analytics and achievement systems

### Game Configuration
- **Canvas Settings**: Rendering dimensions and performance settings
- **Game Balance**: Threat difficulty scaling and reward calculations
- **UI Configuration**: Layout responsive breakpoints and theming

## 🔒 Security Considerations

### Client-Side Security
- **Input Validation**: Sanitization of user inputs
- **XSS Prevention**: Content Security Policy implementation
- **State Protection**: Secure state management practices

### Educational Security
- **Privacy**: No personal data collection beyond learning progress
- **Accessibility**: Inclusive design for all learners
- **Content Safety**: Age-appropriate cybersecurity education

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58

## 🙏 Acknowledgments

- **shadcn/ui**: Excellent accessible component library
- **Lucide**: Comprehensive and consistent icon system
- **Tailwind CSS**: Utility-first CSS framework enabling rapid development
- **React Team**: Powerful and flexible frontend framework
- **Cybersecurity Community**: Inspiration for educational content and game mechanics

---

**🔐 Securing the future, one game at a time**
<<<<<<< HEAD
- **Font Scales**: Responsive typography with proper contrast ratios

- **Hierarchy**: Clear heading and body text distinctions

- **Accessibility**: WCAG compliant contrast ratios
=======


>>>>>>> 7922a3395423b97307c717ac7c8b1c80a181ef58
