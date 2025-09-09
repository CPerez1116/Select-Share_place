# 🗺️ Address to Map (TypeScript + Google Maps API)

A small demo project built with **TypeScript**, **Google Maps API**, and **Axios**.  
Users can enter an address, and the app will fetch the coordinates via Google’s Geocoding API, then render a map with a marker at that location.

---

## 🚀 Features
- Input an address and search for its location
- Uses Google’s Geocoding API to fetch latitude & longitude
- Displays the location on an interactive Google Map
- Adds a marker at the found location
- Error handling for invalid or unfound addresses
- Written in **TypeScript**, compiled into JavaScript (`dist/`)

---

## 🛠️ Tech Stack
- **TypeScript** – Strongly-typed logic
- **Axios** – For API requests
- **Google Maps API** – Geocoding + Map rendering
- **HTML5 / CSS3** – UI and styling
- **Webpack (or similar bundler)** – To compile into `dist/bundle.js`

---

## 📂 Project Structure
.
├── src/ # TypeScript source code
│ └── app.ts
├── dist/ # Compiled JavaScript (ignored in Git)
│ └── bundle.js
├── index.html # App entry point
├── app.css # Styling
├── package.json
├── tsconfig.json
└── webpack.config.js # (if using Webpack)

---

## 📖 How to Run
1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/address-to-map.git
   cd address-to-map
   ```
2. Install dependencies:

 npm install


3. Add your Google Maps API key:

 Open app.ts

 Replace YOUR_API_KEY with your actual API key

4. Build the project:

 npm run build


5. Open index.html in your browser.

✨ What I Learned

How to set up a TypeScript project with bundling

Using TypeScript types to describe API responses

Fetching data with Axios and handling promises

Integrating external APIs (Google Maps) into a frontend app

DOM interaction with TypeScript (querySelector, addEventListener)

🕹️ Future Improvements

Add autocomplete for addresses

Improve error messages for invalid addresses

Make the UI mobile-friendly

Deploy live with GitHub Pages or Netlify
