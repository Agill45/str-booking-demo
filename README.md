# STR Booking Template

A clean, reusable Next.js 14 template for short-term rental direct booking websites. Everything you need to launch a professional STR business site with zero CozeStay-specific content.

## Features

- **Property Management**: Display unlimited properties with photos, descriptions, amenities
- **Booking Integration**: Direct Hospitable widget integration for seamless bookings
- **Responsive Design**: Mobile-first, fully responsive with Tailwind CSS
- **SEO Optimized**: Sitemaps, robots.txt, structured data, Open Graph
- **Easy to Customize**: Neutral blue/slate color scheme ready for your brand
- **Fast & Modern**: Next.js 14 with static generation, Image optimization
- **Photo Gallery**: Multi-image property galleries with thumbnail navigation
- **Property Filtering**: Filter by market and property type
- **FAQs & Content**: Ready-made pages for About, Contact, Help Center

## Quick Start

### 1. Setup

```bash
# Clone or extract this template
cd str-booking-template

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
```

### 2. Configuration

Edit `.env.local` with your details:

```env
NEXT_PUBLIC_WIDGET_BASE=your-hospitable-widget-id
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_CONTACT_EMAIL=hello@yourdomain.com
```

### 3. Update Your Properties

Edit `lib/properties.ts` to replace the 3 example properties with your actual listings:

```typescript
export const properties: Property[] = [
  {
    slug: 'your-property-slug',
    name: 'Your Property Name',
    neighborhood: 'Neighborhood Name',
    city: 'Your City',
    state: 'ST',
    market: 'your-market-slug',
    type: '1br', // 'studio' | '1br' | '2br' | 'loft'
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    widgetId: 'your-hospitable-widget-id',
    images: ['https://...'],
    // ... more properties
  },
];
```

### 4. Customize Your Brand

Update these files to replace "YourBrand" with your company name:

- `app/layout.tsx` - Site title and metadata
- `components/Header.tsx` - Logo and navigation
- `components/Footer.tsx` - Footer branding
- `app/about/page.tsx` - Company story
- `tailwind.config.ts` - Colors (update the `accent`, `charcoal`, `warm` palette)

### 5. Run Locally

```bash
npm run dev
```

Visit http://localhost:3000

### 6. Deploy

Deploy to Vercel (recommended for Next.js):

```bash
npm run build
# Then push to GitHub and connect to Vercel
```

Or build for any Node.js host:

```bash
npm run build
npm start
```

## Customization Guide

### Color Scheme

Edit `tailwind.config.ts` to match your brand:

```typescript
colors: {
  accent: '#YOUR_PRIMARY_COLOR',
  charcoal: '#YOUR_TEXT_COLOR',
  warm: '#YOUR_BORDER_COLOR',
  // ... more colors
}
```

### Site Content

- **Homepage**: `app/page.tsx` — Markets, featured properties, FAQ
- **Properties**: `app/properties/page.tsx` — List and filter
- **Property Detail**: `app/properties/[slug]/page.tsx` — Booking widget + details
- **About**: `app/about/page.tsx` — Company story
- **Contact**: `app/contact/page.tsx` — Contact forms and info
- **Help**: `app/help/page.tsx` — FAQ
- **Header**: `components/Header.tsx` — Navigation
- **Footer**: `components/Footer.tsx` — Footer links

### Property Data Structure

Each property requires:

- `slug`: URL-safe identifier (e.g., "downtown-loft-101")
- `name`: Display name
- `city`, `state`, `market`: Location info
- `type`: 'studio' | '1br' | '2br' | 'loft'
- `bedrooms`, `bathrooms`, `guests`: Capacity
- `images`: Array of image URLs (from Unsplash, Cloudinary, etc.)
- `amenities`: Array of amenity keys (see `lib/properties.ts` for full list)
- `widgetId`: Your Hospitable widget ID for that property
- `description`: Property description
- `highlights`: Key features (array of strings)
- `checkIn`, `checkOut`: Check-in/out times
- `petFriendly`, `smokingAllowed`: Booleans

### Images

Replace Unsplash placeholder images with your own:

```typescript
images: [
  'https://your-cdn.com/property-1.jpg',
  'https://your-cdn.com/property-2.jpg',
  // ...
]
```

Use image hosting services:
- **Cloudinary** (recommended for STRs)
- **AWS S3**
- **Google Cloud Storage**
- **Vercel Blob** (if on Vercel)
- **Unsplash** (for placeholder/demo)

### Fonts

Currently uses:
- **Headings**: Plus Jakarta Sans (Google Fonts)
- **Body**: DM Sans (Google Fonts)

Edit `app/globals.css` to change font imports and `tailwind.config.ts` to update font families.

## Hospitable Integration

The booking widget requires:

1. A Hospitable account (https://hospitable.com)
2. Widget base ID (found in Hospitable dashboard under "Direct Booking")
3. Individual widget IDs for each property

To find your widget IDs:

1. Log into Hospitable
2. Go to Direct Booking > Widget
3. Copy the Base ID and paste into `.env.local`
4. For each property, get the specific widget ID from the property settings

The widget handles:
- Date selection
- Guest info collection
- Payment processing
- Confirmation

## File Structure

```
str-booking-template/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── properties/
│   │   ├── page.tsx         # Properties listing
│   │   └── [slug]/
│   │       └── page.tsx     # Property detail page
│   ├── about/page.tsx       # About page
│   ├── contact/page.tsx     # Contact page
│   ├── help/page.tsx        # Help/FAQ page
│   ├── sitemap.ts           # SEO sitemap
│   ├── robots.ts            # SEO robots.txt
│   └── not-found.tsx        # 404 page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Footer
│   ├── SiteShell.tsx        # Layout wrapper
│   ├── PropertyCard.tsx     # Property grid card
│   ├── PhotoGallery.tsx     # Image gallery
│   └── BookingWidget.tsx    # Hospitable widget
├── lib/
│   └── properties.ts        # Property data & helpers
├── public/
│   └── images/              # Your logos, etc.
├── .env.local.example       # Environment template
├── next.config.js           # Next.js config
├── tailwind.config.ts       # Tailwind theme
├── tsconfig.json            # TypeScript config
├── package.json             # Dependencies
└── README.md                # This file
```

## Deployment Checklist

Before going live:

- [ ] Update site title in `app/layout.tsx`
- [ ] Update all "YourBrand" references
- [ ] Add your logo to `components/Header.tsx`
- [ ] Update color scheme in `tailwind.config.ts`
- [ ] Add real property data to `lib/properties.ts`
- [ ] Set Hospitable widget IDs for each property
- [ ] Update company story in `app/about/page.tsx`
- [ ] Update contact info in `components/Footer.tsx` and `app/contact/page.tsx`
- [ ] Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL`
- [ ] Add real image URLs (replace Unsplash)
- [ ] Test all booking flows on staging
- [ ] Set up SSL certificate
- [ ] Configure DNS
- [ ] Add Google Analytics (optional)
- [ ] Create sitemap at `/sitemap.xml`

## Common Tasks

### Add a New Property

1. Add to `lib/properties.ts`:

```typescript
{
  slug: 'new-property',
  name: 'New Property Name',
  // ... required fields
}
```

2. Add images to your CDN
3. Get Hospitable widget ID from dashboard
4. Test on `/properties/new-property`

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  accent: '#YOUR_COLOR',        // Primary buttons, links
  charcoal: '#YOUR_COLOR',      // Text
  warm: '#YOUR_COLOR',          // Borders
  light: '#YOUR_COLOR',         // Backgrounds
  dark: '#YOUR_COLOR',          // Dark sections
}
```

All utilities will automatically update (e.g., `.text-accent`, `.bg-warm`).

### Update Footer Links

Edit `components/Footer.tsx` to change footer navigation.

### Change Fonts

1. Update Google Fonts URL in `app/globals.css`
2. Update font-family in `tailwind.config.ts`
3. Rebuild with `npm run build`

### Add Analytics

Add to `app/layout.tsx`:

```typescript
<Script strategy="afterInteractive" src="..." />
```

## Troubleshooting

**Booking widget not loading?**
- Check that `NEXT_PUBLIC_WIDGET_BASE` is set correctly
- Verify widget ID is correct in `lib/properties.ts`
- Check browser console for CORS errors

**Images not showing?**
- Verify image URLs are publicly accessible
- Check image format is supported (JPEG, PNG, WebP)
- For Unsplash, ensure URLs include `?w=800&q=80` params

**Property not appearing?**
- Confirm `slug` matches the URL in the browser
- Check `market` value is consistent across properties
- Verify all required fields are filled

**TypeScript errors?**
- Run `npm run build` to check all errors
- Update `Property` interface in `lib/properties.ts` if you add fields

## Support & License

This template is provided as-is. It's designed to be a starting point you can fork and customize.

For Hospitable integration questions: https://hospitable.com/help

For Next.js questions: https://nextjs.org/docs

## Next Steps

1. Customize with your properties and branding
2. Deploy to Vercel or your hosting provider
3. Connect your domain
4. Monitor bookings through Hospitable
5. Update property info and photos as needed

Good luck with your STR business!
