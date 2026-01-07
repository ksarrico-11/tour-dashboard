# Tour Dashboard - BLACK DIAMOND

A comprehensive tour management dashboard for tracking shows, ticket sales, promotional spend, and tour performance.

## Features

### Core Dashboard
- **Stats Overview**: Total shows, tickets sold, average sell-through, revenue, and promotional spend
- **Show Management**: Add, edit, and delete tour shows
- **List & Calendar Views**: View shows in a list or calendar format

### Priority 1 Features (Implemented)
1. **Promotional Spend Tracker**
   - Track promotional spend per show
   - Calculate ROI (Return on Investment)
   - View net revenue after promotional costs

2. **Ticket Sales Velocity**
   - Track daily ticket sales rate
   - Predict final ticket count based on current velocity
   - Visual indicators for trending up/down/neutral

3. **Content Capture Checklist**
   - Pre-show checklist (venue photo, marquee, setup video, promo post)
   - Post-show checklist (crowd photos, performance video, setlist, testimonials)
   - Progress tracking per show

4. **Calendar View**
   - Visual calendar showing all tour dates
   - Color-coded by status (critical/warning/moderate/good)
   - Click dates to see show details

5. **Venue Contact Quick Actions**
   - Email venue (mailto: link)
   - Call venue (tel: link)
   - Copy venue address
   - View on Google Maps

## Color-Coded Status System

Shows are automatically color-coded based on sell-through percentage:
- **Critical** (Red): < 5% sold
- **Warning** (Orange): 5-25% sold
- **Moderate** (Yellow): 25-50% sold
- **Good** (Green): > 50% sold

## Local Development

1. Navigate to the project directory:
   ```bash
   cd tour-dashboard
   ```

2. Start a local web server:
   ```bash
   python3 -m http.server 8000
   ```

3. Open your browser to:
   ```
   http://localhost:8000
   ```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd tour-dashboard
   vercel
   ```

### Deploy to Netlify

1. Install Netlify CLI (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   cd tour-dashboard
   netlify deploy --prod
   ```

### Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Push the tour-dashboard folder to the repository
3. Go to Settings > Pages
4. Select the main branch and root folder
5. Save and wait for deployment

### Manual Deployment

Simply upload all files to any static hosting service:
- Upload `index.html`, `css/`, and `js/` folders
- Ensure directory structure is maintained

## Data Storage

All data is stored locally in your browser's localStorage. Data persists between sessions but is specific to each browser/device.

**Note**: To use the dashboard across multiple devices or team members, you'll need to implement a backend database (see Priority 4 features in the additional features document).

## Usage

### Adding a Show
1. Click "Add Show" button
2. Fill in show details (date, city, venue, capacity, etc.)
3. Add venue contact information
4. Track promotional spend
5. Save

### Tracking Progress
- Update tickets sold as they sell
- Update days on sale to calculate velocity
- Check off content capture items as you complete them
- Add promotional spend and notes

### Viewing Analytics
- Dashboard shows overall tour statistics
- Each show card displays sell-through percentage, revenue, ROI, and velocity
- Filter shows by status (critical/warning/moderate/good)
- View calendar to see tour routing and gaps

## Future Features

See `dashboard_additional_features.md` for a comprehensive list of additional features that can be implemented, including:
- Merch sales tracking
- Fan demographics
- Email/SMS alerts
- Multi-user access
- Tour route optimizer
- And many more!

## Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Data Storage**: localStorage
- **Deployment**: Static hosting (Vercel, Netlify, GitHub Pages, etc.)

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT License - Free to use and modify for your tour needs!
