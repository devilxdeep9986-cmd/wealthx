# WealthX — Android + Website starter

A responsive, installable Progressive Web App (PWA) for learning about investing. It includes:
- Virtual starting cash of ₹1,00,000
- Sample fictional prices for a small watchlist
- Simulated buy and sell orders
- Portfolio holdings, average purchase price and unrealised P&L
- Activity history, reset demo account and short learning lessons
- Responsive layout for desktop and Android-sized screens
- Basic offline caching after the first successful load

## Run locally
You need a local web server (service workers do not work reliably from `file://`).

```bash
cd wealthx
python -m http.server 8000
```
Open `http://localhost:8000`.

## Publish the website
Upload the contents of this folder to any static HTTPS host, such as GitHub Pages, Netlify or Cloudflare Pages.

## Install on Android
1. Open the deployed HTTPS website in Chrome on Android.
2. Open the browser menu and choose **Install app** or **Add to Home screen**.
3. WealthX will open in an app-like standalone window.

## Notes
This is a front-end educational prototype. It does not connect to a broker, stock exchange, bank, UPI or payment gateway. Prices are sample values and are not live quotes. Orders and account balances are stored only in the current page session; refreshing the page resets the demo. Do not enter personal or financial credentials.

For a production Android app distributed through an app store, this PWA can later be wrapped with Capacitor or rebuilt in React Native/Expo. A real-money trading product would require regulated broker integrations, security, compliance and appropriate adult/legal oversight.
