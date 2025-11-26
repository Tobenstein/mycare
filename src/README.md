# MyCare - Medical Technology App Prototype

A comprehensive medical technology application designed to monitor vital statistics, facilitate communication with healthcare providers, and manage appointments. Built as an interactive UX prototype for portfolio demonstration.

## 🎯 Overview

MyCare is a full-featured healthcare monitoring application that tracks five key health metrics, supports multiple patient profiles, and offers complete multi-language support. The app demonstrates modern UX/UI principles with a focus on accessibility, data visualization, and responsive design.

## ✨ Key Features

### Health Monitoring
- **Five Vital Statistics Tracked:**
  - Heart Rate (BPM)
  - Blood Pressure (mmHg)
  - Blood Sugar (mg/dL)
  - Blood Oxygen Saturation (%)
  - Body Temperature (°C)

### Advanced Data Visualization
- Interactive line charts with time period selection (today, last 24 hours, last 30 days, this week, this month)
- Color-coded health zones (normal, elevated, dangerous)
- Specialized sleep pattern tracking for dementia patients
- Medical reference ranges with visual indicators
- Graph auto-scrolling for enhanced data exploration

### Multi-Patient System
Three diverse patient profiles with complete medical histories:

1. **Georgie (George Elmer Denbrough)**
   - European/Irish heritage
   - Weight: 275 lbs
   - Conditions: Hypertension, Type 1 Diabetes

2. **Roland Deschain**
   - Arab/Jordanian, residing in Karlsruhe, Germany
   - Conditions: Advanced Alzheimer's Disease, Lewy Body Dementia
   - Specialized sleep tracking with fragmented pattern visualization

3. **Holly Gibney**
   - First Nations/Mi'kmaw heritage
   - Weight: 137 lbs
   - Gender: Trans-fem
   - Condition: Stage 3 Chronic Lymphocytic Leukemia

### Multi-Language Support
Complete interface translations in four languages:
- 🇬🇧 English
- 🇫🇷 French (Français)
- 🇩🇪 German (Deutsch)
- 🇳🇱 Dutch (Nederlands)

### Core Sections
1. **Dashboard** - Overview of all vital statistics with quick access cards
2. **Vital Stats** - Detailed historical data with interactive charts
3. **Appointments** - View and manage upcoming medical appointments
4. **Share Data** - Securely share health data with healthcare providers
5. **My Information** - Patient profile, emergency contacts, and personal details

### Additional Features
- Prescription management with detailed medication information
- Test results viewing and sharing
- Emergency contact management (featuring Stephen King character references)
- Responsive design optimized for desktop, tablet, and mobile
- Sticky navigation header on mobile devices
- Medical-grade data visualization with appropriate ranges

## 🛠️ Tech Stack

- **Framework:** React 18 with TypeScript
- **Routing:** React Router v6 (Data Mode)
- **Styling:** Tailwind CSS v4.0
- **UI Components:** shadcn/ui component library
- **Charts:** Recharts for medical data visualization
- **Icons:** Lucide React
- **State Management:** React Context API
- **Build Tool:** Vite

## 📦 Project Structure

```
/
├── App.tsx                          # Main application entry point
├── styles/
│   └── globals.css                  # Global styles and Tailwind config
├── components/
│   ├── Dashboard.tsx                # Dashboard overview page
│   ├── VitalStats.tsx               # Vital statistics page
│   ├── Appointments.tsx             # Appointments management
│   ├── ShareData.tsx                # Data sharing interface
│   ├── MyInformation.tsx            # Patient information page
│   ├── Layout.tsx                   # App layout wrapper
│   ├── LanguageSelector.tsx         # Language switcher component
│   ├── VitalStatsModal.tsx          # Detailed vital stats modal
│   ├── VitalInfoSection.tsx         # Vital info helper component
│   ├── TestResultsModal.tsx         # Test results viewer
│   ├── PrescriptionModal.tsx        # Prescription details modal
│   ├── figma/
│   │   └── ImageWithFallback.tsx    # Image component with fallback
│   └── ui/                          # shadcn/ui component library (43 components)
├── utils/
│   ├── patientContext.tsx           # Patient data context provider
│   ├── languageContext.tsx          # Language context provider
│   ├── translations.ts              # Translation strings
│   ├── translationHelpers.ts        # Translation utility functions
│   └── routes.tsx                   # React Router configuration
├── imports/                         # SVG assets and device frames
└── README.md                        # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mycare-app.git
   cd mycare-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## 💡 Usage

### Switching Patients
Use the patient dropdown in the top-right corner to switch between Georgie, Roland, and Holly. All data, modals, and information update dynamically.

### Changing Language
Click the language selector (left of patient dropdown) to switch between English, French, German, and Dutch. The entire interface updates instantly.

### Viewing Vital Statistics
1. Click on any vital stat card on the Dashboard
2. View detailed historical data with interactive charts
3. Select different time periods (today, last 24 hours, week, month)
4. Hover over data points for precise values
5. Read medical information and reference ranges

### Managing Appointments
- View upcoming appointments with doctor details
- See appointment dates, times, and purposes
- Access appointment history

### Sharing Data
- Review available test results
- View active prescriptions
- Share data securely with healthcare providers

## 📊 Medical Data Visualization

### Graph Configurations
- **Temperature:** 30-45°C range for medical accuracy
- **Blood Oxygen:** 60-100% saturation range
- **Heart Rate:** Color-coded zones (normal: 60-100, high: 100-120, dangerous: >120 BPM)
- **Blood Pressure:** Visual zones (normal <120/80, elevated 120-129, high 130-139, very high >140)
- **Blood Sugar:** Diabetic-focused ranges (normal 70-140, elevated 140-180, high >180 mg/dL)

### Special Features
- **Sleep Pattern Tracking:** Visualizes N0 (Awake), N1, N2, N3 (Deep), and REM sleep phases
- **Dementia-Specific Data:** Fragmented sleep patterns reflecting Alzheimer's and Lewy body dementia

## 🌐 Internationalization

All UI elements, labels, buttons, and medical information are fully translated into four languages. Translation files use a structured key-value system for easy maintenance and expansion.

### Adding New Languages
1. Add language to `translations.ts` with translated strings
2. Update `LanguageSelector.tsx` with new language option
3. Test all screens and modals for proper display

## 🎨 Design Principles

- **Accessibility First:** High contrast, readable fonts, clear navigation
- **Medical Accuracy:** Appropriate data ranges and medical terminology
- **Responsive Design:** Optimized for all device sizes
- **Data Privacy:** Design considers HIPAA-compliant patterns
- **User-Centric:** Clear information hierarchy and intuitive interactions

## 🔮 Future Enhancements

Potential features for expansion:
- Backend integration with Supabase or similar
- Real-time vital statistics syncing with wearable devices
- Medication reminder notifications
- Direct messaging with healthcare providers
- PDF export of health reports
- Family/caregiver access controls
- Integration with electronic health record (EHR) systems

## ⚠️ Important Notes

- **Portfolio Prototype:** This is a demonstration app for UX portfolio purposes
- **Not for Medical Use:** Not intended for actual medical data or patient care
- **Privacy:** Not designed for collecting PII or securing sensitive health data
- **Educational Purpose:** Demonstrates UX/UI skills and medical app design patterns

## 📄 License

This project is created for portfolio demonstration purposes. 

## 👤 Author

Created as an interactive UX prototype for portfolio demonstration.

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Recharts** for flexible chart components
- **Lucide** for comprehensive icon set
- **Stephen King** for character name inspiration (emergency contacts)
- **Tailwind CSS** for utility-first styling

## 📞 Contact

For questions about this prototype or UX collaboration opportunities, please reach out through my portfolio site.

---

**Note:** This application contains mock data and is designed for demonstration purposes only. All patient names are fictional (inspired by Stephen King characters), and no real medical data is used or stored.
