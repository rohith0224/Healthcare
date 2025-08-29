
# Healthcare Dashboard

This is a **React-based healthcare dashboard** designed to display patient information, diagnostic lists, lab results, and vital signs in a clean and responsive UI.

---

## ✨ Features
- **Patient Management**: View a list of patients with their details.
- **Diagnostics**: Display a detailed diagnostic list for a selected patient.
- **Lab Results**: Show lab results for the selected patient.
- **Vital Signs**: Visualize vital signs and diagnosis history with charts.
- **Responsive Design**: Optimized for desktop and mobile devices.

---

## ⚡ Tech Stack
- **Frontend**: React, TypeScript
- **Styling**: CSS, custom styles
- **Charting**: Chart.js
- **Build Tool**: Vite
- **API Integration**: Fetch patient data from a backend API

---

## 📂 Project Structure
```
src/
├── assets/         # Static assets (e.g., logos)
├── components/     # React components
│   ├── Chart.tsx       # Displays diagnosis history as a chart
│   ├── Home.tsx        # Main dashboard layout
│   ├── Jessica.tsx     # Jessica's profile card
│   ├── List.tsx        # Diagnostic list for Jessica
│   ├── Patient.tsx     # Patient list component
│   ├── Results.tsx     # Lab results for Jessica
├── App.tsx          # Root component
├── main.tsx         # Entry point
├── App.css          # Global styles
└── index.css        # Base styles
```

---

## 🚀 Getting Started

### ✅ Prerequisites
- **Node.js** (v16+)
- **npm** (v8+)

---

### ✅ Installation
1. Clone the repository:
```bash
git clone https://github.com/rohith0224/Healthcare.git
cd Healthcare
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open the app in your browser:
```
http://localhost:5173
```

---

## 📦 Build for Production
To build the app for production:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

---

## 🛠 API Integration
Update the API endpoints inside the components where patient data is fetched. Ensure your backend is running and accessible.

---

