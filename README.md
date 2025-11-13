# EventHexAVTeam

A React-based AV (Audio/Video) team management application for handling live sessions, recordings, and sound checks for events.

## 📋 Table of Contents

- [About](#about)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Development](#development)

## 🎯 About

EventHexAVTeam is a web application designed to help AV teams manage live event sessions. It provides features for session management, live streaming controls, sound checks, and recording management.

## 🛠️ Technologies Used

### Core Technologies
- **React** (v19.2.0) - JavaScript library for building user interfaces
- **Vite** (v7.2.2) - Next-generation frontend build tool
- **JavaScript (ES6+)** - Programming language

### State Management
- **Redux Toolkit** (v2.10.1) - State management library
- **React Redux** (v9.2.0) - Official React bindings for Redux

### Routing
- **React Router DOM** (v7.9.5) - Declarative routing for React applications

### Styling
- **CSS Modules** - Scoped CSS styling
- **SCSS** - CSS preprocessor for enhanced styling capabilities

### Development Tools
- **ESLint** (v9.39.1) - Code linting and quality checks
- **Vite Plugin React** (v5.1.0) - Fast Refresh and JSX support

## ✨ Features

- 🔐 User authentication and protected routes
- 📊 Session management and tracking
- 🎙️ Live streaming controls
- 🔊 Sound check functionality
- 📹 Recording management
- 📱 Responsive design
- 🎨 Modern UI with SCSS styling

## 📦 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16.0.0 or higher recommended)
- **npm** (v7.0.0 or higher) or **yarn**

To check if you have Node.js and npm installed, run:

```bash
node --version
npm --version
```

## 🚀 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone https://github.com/viveknhc/EventHexAVTeam_machinetest_vivek_for_dataHex.git

   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install all the required dependencies listed in `package.json`.

## 🏃 Running the Application

### Development Mode

To run the application in development mode with hot module replacement (HMR):

```bash
npm run dev
```

The application will start on `http://localhost:5173` (default Vite port). The page will automatically reload when you make changes to the code.

### Production Build

To create an optimized production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
EventHexAVTeam/
├── public/                 # Static assets
│   ├── images/            # Image assets
│   └── vite.svg
├── src/
│   ├── components/        # Reusable React components
│   │   ├── LeaveSessionBtn.jsx
│   │   ├── LiveBtn.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── RecordBox.jsx
│   │   ├── SessionTable.jsx
│   │   └── SoundCheckBtn.jsx
│   ├── pages/             # Page components
│   │   ├── GoLive.jsx
│   │   ├── Login.jsx
│   │   └── Sessions.jsx
│   ├── redux/             # Redux state management
│   │   ├── slices/        # Redux slices
│   │   │   ├── authSlice.js
│   │   │   ├── liveSlice.js
│   │   │   ├── sessionSlice.js
│   │   │   └── soundCheckSlice.js
│   │   └── store.js       # Redux store configuration
│   ├── routes/            # Application routing
│   │   └── LayoutRoutes.jsx
│   ├── data/              # Mock/dummy data
│   │   └── dummyData.json
│   ├── static/            # Static files
│   ├── App.jsx            # Root component
│   ├── main.jsx           # Application entry point
│   ├── index.scss         # Global SCSS styles
│   └── index.css          # Compiled CSS
├── eslint.config.js       # ESLint configuration
├── vite.config.js         # Vite configuration
├── package.json           # Project dependencies and scripts
└── README.md              # Project documentation
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Starts the development server with HMR |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check code quality |

## 💻 Development

### Code Quality

The project uses ESLint for maintaining code quality. To check for linting errors:

```bash
npm run lint
```

### Styling

The project uses SCSS for styling. The main stylesheet is located at `src/index.scss`, which compiles to `src/index.css`.

### State Management

The application uses Redux Toolkit for state management with the following slices:
- **authSlice** - User authentication state
- **liveSlice** - Live streaming state
- **sessionSlice** - Session management state
- **soundCheckSlice** - Sound check state

### Routing

React Router v6 is used for navigation with protected routes for authenticated pages.

## 🤝 Contributing

1. Create a new branch for your feature
2. Make your changes
3. Run linting: `npm run lint`
4. Test your changes: `npm run dev`
5. Submit a pull request

## 📄 License

This project is private and not licensed for public use.

---

**Note**: Make sure to configure your environment variables if needed before running the application.