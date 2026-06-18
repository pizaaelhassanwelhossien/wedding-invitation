# Professional Digital Wedding Invitation

A beautiful, editable digital wedding invitation built with Next.js, TypeScript, and Tailwind CSS. Inspired by professional wedding invitation services like Wedvite.

## Features

- **Elegant Design**: Beautiful typography with Cormorant Garamond and Great Vibes fonts
- **Envelope Opening Animation**: Interactive opening experience
- **Countdown Timer**: Live countdown to your wedding day
- **Photo Gallery**: Showcase your special moments
- **Venue Information**: Google Maps integration for location
- **Schedule/Timeline**: Event schedule with times
- **Dress Code**: Clear guidance for guests
- **RSVP Form**: Collect guest responses
- **Fully Customizable**: Easy-to-edit configuration file

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customizing Your Invitation

All customization is done through the `wedding-config.ts` file in the root directory. Simply edit this file to personalize your invitation:

### Edit `wedding-config.ts`

```typescript
export const weddingConfig = {
  // Couple Information
  couple: {
    partner1: {
      name: "William",        // Change to your name
      nameArabic: "أدهم",     // Arabic name (optional)
    },
    partner2: {
      name: "Charlotte",      // Change to partner's name
      nameArabic: "هاجر",     // Arabic name (optional)
    },
  },

  // Wedding Date & Time
  wedding: {
    date: "2027-03-21",       // YYYY-MM-DD format
    displayDate: "21 March 2027",
    startTime: "5:00 PM",
    endTime: "2:00 AM",
  },

  // Venue Information
  venue: {
    name: "ORO Plaza Hotel",
    mapsLink: "https://maps.app.goo.gl/...",
    mapsEmbed: "https://www.google.com/maps/embed?...",
  },

  // ... and more settings
};
```

### Adding Your Own Photos

Replace the placeholder images in the `public/` directory:

- **Gallery photos**: Place your photos in `public/gallery/` and name them `gallery-1.jpg`, `gallery-2.jpg`, etc.
- **Envelope image**: Replace `public/envelopes/goldleaf-terracotta-open-poster.jpg` with your own envelope design

### Customizing Colors

Edit the colors section in `wedding-config.ts`:

```typescript
colors: {
  background: "#FBF1E4",  // Main background color
  foreground: "#5C2A1B",  // Main text color
  accent: "#C75520",      // Accent color for highlights
  gold: "#D4A24A",        // Gold color for special elements
},
```

### Editing the Schedule

Add or remove events from the schedule array:

```typescript
schedule: [
  {
    time: "5:00 PM",
    title: "Reception",
    titleArabic: "الاستقبال",
    description: "Welcome drinks & guest arrival.",
    descriptionArabic: "مشروبات الترحيب ووصول الضيوف.",
  },
  // Add more events...
],
```

## Deployment

### Deploy on Vercel

The easiest way to deploy is using [Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Deploy with one click

### Other Platforms

This Next.js app can be deployed to:
- Netlify
- AWS Amplify
- Digital Ocean
- Any platform that supports Next.js

## File Structure

```
wedding-invitation/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main invitation page
│   └── globals.css         # Global styles
├── public/
│   ├── gallery/            # Photo gallery images
│   └── envelopes/          # Envelope images
├── wedding-config.ts       # ⭐ Main configuration file (edit this!)
└── README.md              # This file
```

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Google Fonts**: Elegant typography
- **React Hooks**: State management for countdown and interactions

## Support

For issues or questions, please refer to the [Next.js Documentation](https://nextjs.org/docs).

## License

This project is open source and available for personal use.
