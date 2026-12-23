# Stay Finder

Browse a collection of sample rental listings in a card-based layout. The project focuses on the browsing experience and layout.

**React · CSS**

## How it works

The header and banner frame the listings. The app maps records from `src/housesData.js` to reusable cards and renders a shared footer.

## Run locally

Use Node.js 22 and npm from the repository root. Open the local URL printed by the development server.

```powershell
npm ci
npm start
```

## What to check

Change one title in the listing data, then verify that the matching card updates and the other listings stay the same.

## Verification

Run from the project root.

```powershell
npm run build
```

## Scope and limitations

The demo does not process bookings or payments. Check image permissions and replace third-party branding before publishing.
