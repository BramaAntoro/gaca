# 📑 Berlio Gaca (Frontend Prototype)

A frontend-only gamification prototype for Kiosk Gacha at Branch 90.

## 🛠️ Tech Stack
- React.js (TypeScript)
- Vite
- Vanilla CSS (Custom Properties, Animations)

## 🚀 Setup & Development
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Build for production: `npm run build`

## ⚙️ Operational Guide (Branch 90 Staff)

### 1. Initial Setup / Authentication
- When the kiosk is launched, you will be on the **Login Screen**.
- **Username:** `tes`
- **Password:** `tes123`

### 2. Daily Operations
- **Idle Screen:** If no customer is playing, the kiosk displays the welcome mascot.
- **Checking Coins:** Click "MULAI BERMAIN", then input the customer's WhatsApp number using the on-screen keypad.
- **Ready to Play:** If the customer has $\ge 1$ coin, the "MAIN GACA SEKARANG!" button will activate.
- **Spinning:** The machine will simulate a 3-second spin with sound effects.
- **Claiming:** The final screen shows the reward tier. Ask the customer to show this screen to claim their prize.

### 3. Troubleshooting / Maintenance
- **Reset Database:** If you need to reset the dummy coin data (e.g., after testing), click the "🔧 Set Ulang" button in the top header.
- **Logout:** If needed, click the "🔒 Keluar" button to return to the Login screen.
- **Sound:** The kiosk uses the Web Audio API for tactile feedback. Ensure the tablet's volume is audible.

---
*Status: v1.0.0-alpha (Mockup Live Testing)*
