# Peer-to-Peer Notes Marketplace

A modern, responsive web application for students to upload, browse, buy, and sell academic notes. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

### Main Pages
- **Home Page**: Search bar, trending notes, top-rated notes, and subject categories
- **Login/Signup Page**: Email/password authentication with Google login option
- **User Dashboard**: View uploaded notes, purchased notes, and wallet balance
- **Upload Notes Page**: Form to upload notes with title, subject, description, tags, price, and file
- **Browse Notes Page**: Grid of note cards with filters for subject, price, and rating
- **Note Details Page**: Detailed view with uploader info, description, reviews, and purchase option

### Key Features
- **Dark/Light Mode Toggle**: Theme switching with persistent preference
- **Toast Notifications**: Real-time feedback for user actions
- **Skeleton Loaders**: Smooth loading states
- **Responsive Design**: Works seamlessly on all devices
- **Context API**: Global state management for user and theme
- **Static Data**: Mock data simulating real notes and reviews

### Components
- **Navbar**: Navigation with theme toggle and user actions
- **Footer**: Links and social media
- **NoteCard**: Reusable card component for displaying notes
- **SearchBar**: Search functionality with form submission
- **ReviewCard**: Display user reviews with ratings
- **SkeletonLoader**: Loading placeholders

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd notes-marketplace
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
notes-marketplace/
├── app/                      # Next.js app directory
│   ├── browse/              # Browse notes page
│   ├── dashboard/           # User dashboard
│   ├── login/               # Login/signup page
│   ├── notes/[id]/          # Note details page
│   ├── upload/              # Upload notes page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── ui/                  # UI components (Button, Card, Input)
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── NoteCard.tsx
│   ├── ReviewCard.tsx
│   ├── SearchBar.tsx
│   └── SkeletonLoader.tsx
├── contexts/                # React Context providers
│   ├── ThemeContext.tsx
│   └── UserContext.tsx
├── lib/                     # Utilities and data
│   ├── data.ts              # Static mock data
│   └── utils.ts             # Helper functions
└── package.json
```

## Mock Data

The application uses static JSON data to simulate:
- 6 sample notes with different subjects and prices
- User reviews and ratings
- Subject categories
- User profiles with wallet balance

## Features in Detail

### Theme Switching
- Toggle between light and dark modes
- Preference saved to localStorage
- Smooth transitions

### User Authentication (Mock)
- Email/password login
- Google login simulation
- Signup with validation
- Protected routes for dashboard and upload

### Notes Management
- Upload notes with metadata
- Browse with filters (subject, price, rating)
- Search functionality
- Purchase/download notes
- View detailed information

### Wallet System
- Virtual wallet balance
- Purchase notes with wallet funds
- Earn from note sales (70% commission)

## Customization

### Adding More Notes
Edit `lib/data.ts` and add more entries to the `sampleNotes` array.

### Changing Theme Colors
Modify the CSS variables in `app/globals.css` under the `:root` and `.dark` selectors.

### Adding New Subjects
Update the `SUBJECTS` array in `lib/data.ts`.

## Build for Production

```bash
npm run build
npm start
```

## License

This project is open source and available under the MIT License.

## Author

Created as a demonstration of modern React/Next.js development practices.
