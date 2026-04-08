<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=200&section=header&text=FIT%20FORGE&fontSize=80&fontColor=fff&animation=twinkling&fontAlignY=35&desc=AI-Powered%20Fitness%20Tracker&descAlignY=55&descSize=20" width="100%"/>

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React Native](https://img.shields.io/badge/React%20Native-Expo-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://expo.dev/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow.js-ML%20Pose-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/js)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

> **🏋️ Train smarter. Track better. Forge greatness.**  
> *Real-time AI pose detection, muscle recovery heatmaps, and personalized workout plans — all in one platform.*

<br/>

</div>

---

## ⚡ What is FIT FORGE?

**FIT FORGE** is a full-stack, AI-powered fitness tracking platform built for athletes who demand more than just a step counter. It combines cutting-edge machine learning with a polished, Fitbod-inspired UI to deliver a premium workout experience — on web and mobile.

<br/>

## ✨ Features

<table>
<tr>
<td width="50%">

### 🤖 AI Pose Detection
Real-time exercise form analysis using **TensorFlow.js MoveNet** — detects reps, tracks angles, and gives live feedback on your form.

</td>
<td width="50%">

### 🔥 Muscle Recovery Heatmap
Interactive body heatmap showing which muscles are fatigued based on your recent sessions. Know what to train next.

</td>
</tr>
<tr>
<td width="50%">

### 📊 Progress Analytics
Beautiful charts tracking your strength, volume, and consistency over time. See your gains visualized.

</td>
<td width="50%">

### 🗓️ Workout History
Detailed logs of every session — sets, reps, weight, RPE ratings, and rest times. Full audit trail of your journey.

</td>
</tr>
<tr>
<td width="50%">

### 🎨 10 Color Palettes
Personalize your experience with 10 curated themes — from deep space dark mode to vibrant neon.

</td>
<td width="50%">

### 📱 Cross-Platform
Full-featured **Next.js** web app + **React Native (Expo)** mobile app. Train anywhere.

</td>
</tr>
</table>

<br/>

## 🛠️ Tech Stack

### Web (`fit-forge-web`)
| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + Custom CSS Variables |
| **AI/ML** | TensorFlow.js — MoveNet Pose Detection |
| **Charts** | Recharts |
| **State** | React Hooks + Context API |

### Mobile (`fit-forge-mobile`)
| Layer | Technology |
|-------|-----------|
| **Framework** | React Native with Expo |
| **Language** | TypeScript |
| **Navigation** | Expo Router |

<br/>

## 📁 Project Structure

```
FIT_FORGE/
├── 🌐 fit-forge-web/          # Next.js Web Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── dashboard/     # Main workout dashboard
│   │   │   ├── workout/       # AI-powered workout session
│   │   │   ├── history/       # Workout history & logs
│   │   │   ├── exercises/     # Exercise library
│   │   │   ├── profile/       # User profile & settings
│   │   │   └── analytics/     # Progress charts
│   │   ├── components/        # Reusable UI components
│   │   └── lib/
│   │       └── poseDetection.ts  # TensorFlow.js integration
│   └── public/
│
└── 📱 fit-forge-mobile/       # React Native Mobile App
    ├── App.tsx
    └── assets/
```

<br/>

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Web App

```bash
# Clone the repo
git clone https://github.com/agrawalishan2005/FIT_FORGE.git
cd FIT_FORGE/fit-forge-web

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Mobile App

```bash
cd FIT_FORGE/fit-forge-mobile

# Install dependencies
npm install

# Start Expo
npx expo start
```

<br/>

## 🎯 Key Modules

### 🏋️ AI Workout Module
The workout module uses your device camera + TensorFlow.js to:
- Detect 17 body keypoints in real-time
- Calculate joint angles for exercise form validation
- Count reps automatically
- Provide live form feedback

### 💪 Muscle Heatmap
Built with SVG overlays on a anatomical body diagram:
- Color-coded by fatigue level (green → yellow → red)
- Updates after every workout session
- Helps prevent overtraining

<br/>

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<br/>

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<br/>

---

<div align="center">

**Built with ❤️ by [Ishan Agrawal](https://github.com/agrawalishan2005)**

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=100&section=footer" width="100%"/>

</div>
