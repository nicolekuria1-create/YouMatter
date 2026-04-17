# 💙 You Matter .Co

> **Mental Health Matters. Yours Matters Too.**

A comprehensive, culturally responsive mental health support platform designed specifically for Kenya. **You Matter .Co** is a Single Page Application (SPA) that provides accessible mental health resources, mood tracking, crisis support, and connections to professional help.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Language](https://img.shields.io/badge/language-Vanilla%20JS-yellow)

---

## 🌟 Features

### 🎯 Core Features

- **Mood Check-In Tracking**: Daily mood logging with 7-day visualization chart
- **Safe Private Journal**: Secure journaling with smart risk keyword detection
- **Interactive Mental Health Map**: Find nearby mental health clinics, psychiatrists, and hospitals in real-time using Google Maps API
- **Emergency Contacts Manager**: Add and manage trusted contacts for crisis support
- **Crisis Hotline Directory**: 6 verified Kenyan crisis lines with direct calling
- **Hospital Network**: 10+ Kenyan mental health facilities with contact details
- **Anonymous Mode**: Browse and use the platform with privacy protection
- **Live Hospital Search**: Use Google Places API to find mental health facilities near you

### 📚 Knowledge Base

- **9 Comprehensive Condition Profiles**:
  - Depression / Msongo wa Mawazo
  - Suicidal Thoughts & Self-Harm
  - Borderline Personality Disorder (BPD)
  - ADHD / Tatizo la Umakini
  - Anxiety Disorders / Wasiwasi
  - Addiction & Substance Use / Uraibu
  - Eating Disorders / Matatizo ya Kula
  - Stress & Burnout / Msongo
  - Postpartum Depression

Each profile includes:
- Multiple subtypes and presentations
- Warning signs and symptoms
- Kenyan context and cultural considerations
- Evidence-based treatment options
- Direct links to emergency support

### 🌍 Kenyan-Focused Features

- **Sheng & Swahili Integration**: Modern Sheng language mixed with Swahili for authentic local communication
- **Kenyan Hospital Database**: 10 verified psychiatric and mental health facilities across Kenya
- **Local Crisis Lines**: NACADA, Befrienders Kenya, Niskize, Kenya Red Cross, and more
- **Nairobi-Centered Map**: Default map center with Kenya-wide coverage
- **Cultural Sensitivity**: Mental health information grounded in Kenyan context and stigma awareness

### 🎨 User Experience

- **Vibrant, Accessible Design**: Multi-colour gradient backgrounds, calm map styles
- **Global Search Bar**: Quick access to 20+ mental health topics
- **Responsive Mobile-First Design**: Works seamlessly on all devices
- **Testimonial Carousel**: 4 authentic Kenyan stories of recovery and resilience
- **Guided Breathing Tool**: 4-6-6 breathing cycle for anxiety management
- **Toast Notifications**: Real-time feedback for user actions

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **APIs** | Google Maps Platform (Places Library) |
| **Storage** | Browser localStorage |
| **Fonts** | Playfair Display, Nunito, Quicksand, Lora |
| **Icons** | Font Awesome 6.5.0 |
| **Images** | Pexels CDN (diverse representation) |

**No frameworks or build tools** — pure, dependency-free SPA for maximum accessibility and portability.

---

## 📦 Project Structure

```
You Matter .Co/
├── index.html              # Main SPA shell (900+ lines)
├── style.css               # Comprehensive styling (900+ lines)
├── app.js                  # Core interactive logic (1100+ lines)
├── emergency-services.js   # Helpline & hospital data (~150 lines)
└── README.md              # This file
```

### File Descriptions

- **index.html**: Complete single-page application with all sections (navbar, hero, features, modals, testimonials, footer)
- **style.css**: Vibrant colour palette, grid layouts, modal styles, responsive breakpoints
- **app.js**: Condition data, mood tracking, journal, map integration, localStorage management
- **emergency-services.js**: Helpline directory, live hospital search functionality, data APIs

---

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Google Maps API key (optional, for live hospital search)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/nicolekuria1-create/You-Matter.Co.git
   cd You-Matter.Co
   ```

2. **Open the app**:
   - Direct file open: Double-click `index.html` in your file explorer
   - Or use a local server:
     ```bash
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

### Google Maps API Setup (Optional)

To enable live hospital search:

1. Get a free API key from [Google Maps Platform](https://developers.google.com/maps/get-started)
2. Open `index.html` and locate the `<script>` tag for Google Maps
3. Replace `YOUR_API_KEY` with your actual API key
4. The "Find Near Me" button in the hospital tab will now fetch live results

---

## 📖 Usage Guide

### Mood Check-In
1. Navigate to the **Mood** tab
2. Select how you're feeling (1-5 scale)
3. Optionally add a note about your day
4. View your 7-day mood trend chart
5. Data is saved privately in your browser

### Safe Journal
1. Go to the **Journal** tab
2. Add a title and your thoughts
3. The system detects crisis keywords (in English and Sheng) and flags concerning entries
4. All entries are stored privately locally

### Find Help
- **Interactive Map**: Use the map tab to search locations or use "Find Near Me"
- **Emergency Contacts**: Add trusted people in the Emergency tab
- **Crisis Hotlines**: Direct phone numbers visible in the Emergency tab
- **Hospital Directory**: Browse hospitals or search by name/city

### Learn More
- Click any **Condition Card** to open detailed information modals
- Read authentic **Testimonials** from Kenyans who've recovered
- Use **Guided Breathing** during moments of anxiety

---

## 🧠 Mental Health Conditions Covered

| Condition | Code | Emoji | Subtypes |
|-----------|------|-------|----------|
| Depression | `depression` | 🌧️ | MDD, Dysthymia, Postpartum, SAD, Psychotic, Reactive |
| Suicidal Thoughts | `suicide` | 🕊️ | Passive/Active ideation, Attempts, Self-harm |
| BPD | `bpd` | 🌊 | Quiet, Discouraged, Impulsive, Petulant |
| ADHD | `adhd` | ⚡ | Inattentive, Hyperactive-Impulsive, Combined |
| Anxiety | `anxiety` | 🌀 | GAD, Social, Panic, Phobias, Agoraphobia, Health |
| Addiction | `addiction` | 🔗 | Alcohol, Cannabis, Miraa, Opioids, Inhalants, Behavioral |
| Eating Disorders | `eating` | 🌸 | Anorexia, Bulimia, BED, ARFID, Orthorexia, Pica |
| Stress & Burnout | `stress` | 🌿 | Acute, Episodic, Chronic, Burnout, Compassion Fatigue |
| Postpartum Depression | `postpartum` | 🌙 | Depression, Anxiety, OCD, Psychosis (perinatal) |

---

## 🏥 Kenyan Mental Health Resources Included

### Crisis Hotlines (Direct Calling)
- **Befrienders Kenya**: 0722 178 177
- **Niskize** (free): 0900 620 800
- **NACADA**: 1192 (free, 24/7)
- **Kenya Red Cross**: 1199
- **Emergency**: 999

### Major Hospitals with Psychiatric Units
- Mathari National Teaching & Referral Hospital (Nairobi)
- Kenyatta National Hospital (Nairobi)
- Aga Khan University Hospital (Nairobi)
- Chiromo Lane Medical Centre (Nairobi)
- Moi Teaching & Referral Hospital (Eldoret)
- Coast General Hospital (Mombasa)
- And 4 more regional facilities

---

## 💾 Data Privacy & Storage

- **No Backend**: All data is stored locally in your browser's `localStorage`
- **No Cloud Sync**: Your mood logs, journal entries, and contacts never leave your device
- **Anonymous Mode**: Toggle on to hide sensitive data from anyone nearby
- **No Tracking**: No cookies, no analytics, no third-party tracking

**Risk Detection Note**: When crisis keywords are detected in journal entries, a local flag is set. In a production environment, this would securely notify emergency contacts.

---

## 🎨 Design Highlights

### Colour Palette
- **Primary Blue**: `#2563eb` (calm, therapeutic)
- **Accent Teal**: `#06b6d4`
- **Accent Coral**: `#f97316`
- **Accent Violet**: `#8b5cf6`
- **Accent Green**: `#10b981`

### Typography
- **Headings**: Playfair Display (elegant, professional)
- **Body**: Nunito (readable, friendly)
- **UI Elements**: Quicksand (modern, accessible)
- **Quotes**: Lora (literary, contemplative)

### Accessibility
- High contrast ratios
- Semantic HTML5
- Keyboard navigation support
- Responsive to 320px+ screens
- Font Awesome icons with descriptive text

---

## 🔄 How It Works

### Architecture

```
index.html (UI Shell)
    ↓
app.js (Logic & Data)
    ↓
emergency-services.js (External APIs)
    ↓
Google Maps API
localStorage
```

### Data Flow

1. **User Input** → Captured in modals/forms
2. **Validation** → Client-side checks
3. **Processing** → app.js handles logic
4. **Storage** → Saved to localStorage
5. **Rendering** → DOM updated in real-time
6. **API Calls** → Google Maps for location search

---

## 🤝 Contributing

We welcome contributions to improve mental health support in Kenya and beyond!

### To Contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Commit with clear messages (`git commit -m "Add: new feature"`)
5. Push to your branch (`git push origin feature/your-feature`)
6. Open a Pull Request

### Contribution Areas:
- Translation to more Kenyan languages (Kikuyu, Luo, Kamba, etc.)
- Additional mental health conditions
- More Kenyan hospital/hotline data
- Accessibility improvements
- Performance optimizations
- Bug fixes and user experience enhancements

---

## 📋 Roadmap

### v1.0 (Current)
- ✅ Core mood tracking & journaling
- ✅ 8 condition profiles
- ✅ Kenyan crisis resources
- ✅ Interactive map
- ✅ Emergency contacts

### v1.1 (Planned)
- 📋 Postpartum depression detailed data
- 📋 Comprehensive dash removal from all text
- 📋 Breathing exercise animations
- 📋 Symptom checker tool

### v2.0 (Future)
- 🔮 Backend user accounts (optional)
- 🔮 Multi-language support (Kikuyu, Luo, etc.)
- 🔮 Appointment booking with hospitals
- 🔮 Telehealth integration
- 🔮 Community support forums
- 🔮 SMS crisis alerts

---

## 🐛 Known Issues

- Google Places API requires API key for live hospital search
- Some browsers may have localStorage limits (usually 5-10MB)
- Geolocation requires user permission

---

## 📱 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Edge | ✅ Full |
| IE11 | ❌ Not supported |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this project for personal, educational, and commercial purposes, with attribution.

---

## 💬 Support & Contact

### Get Help
- **Crisis Support**: Use the **Emergency** tab in the app for immediate resources
- **General Questions**: Open an issue on GitHub
- **Feature Requests**: Submit as a GitHub discussion

### Authors & Credits

**You Matter .Co** is built with ❤️ for Kenya and all who need mental health support.

Special thanks to:
- Pexels for accessible stock imagery
- Font Awesome for inclusive icons
- Google Maps Platform for location services
- Kenyan mental health advocates and organizations

---

## 🌍 Mission Statement

> Mental health is not a luxury. It's not weakness. It's humanity.

**You Matter .Co** exists to:
1. **Break stigma** around mental illness in Kenya
2. **Provide accessible** mental health information and tools
3. **Connect people** with professional help quickly
4. **Normalize conversations** about mental wellbeing
5. **Empower individuals** to take control of their mental health

### "Kila safari huanza na hatua moja"
**Every journey begins with a single step.**

---

## 📞 Kenya Crisis Resources (Quick Reference)

If you're in crisis **right now**:

🚨 **Call 999** (Police Emergency)  
💙 **Befrienders Kenya**: 0722 178 177 (24/7)  
💙 **Niskize**: 0900 620 800 (Free)  
💙 **NACADA**: 1192 (Free, 24/7)  

**You are not alone. Help is available.**

---

<div align="center">

### Built with Vanilla JS, Swahili, and Lots of 💙

**Kazi yako inahitajika. Ukweli wako unahitajika. Wewe unahitajika.**

*Your work matters. Your truth matters. You matter.*

---

⭐ If this project helps you, please star it on GitHub  
🤝 Share it with anyone who might benefit  
📢 Help us spread the word about mental health in Kenya

</div>
