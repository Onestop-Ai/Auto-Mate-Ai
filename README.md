# Autoass AI Dashboard

A modern, responsive SaaS dashboard built with React, Tailwind CSS, and shadcn/ui that replicates the Autoass AI automation platform design.

## Features

- 🎨 **Pixel-perfect Design** - Matches the original Autoass AI dashboard layout
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Modern Tech Stack** - React 18, Tailwind CSS, shadcn/ui, Framer Motion
- 🎭 **Smooth Animations** - Beautiful hover effects and transitions
- 🔌 **Interactive Components** - Functional sidebar, chat box, and integration buttons
- 🌙 **Dark Theme** - Sleek dark UI with proper contrast
- 🎯 **Component-based Architecture** - Clean, maintainable code structure

## Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons
- **Inter Font** - Modern typography

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   └── input.jsx
│   ├── Sidebar.jsx         # Navigation sidebar
│   ├── Header.jsx          # Welcome header
│   ├── AutomationCard.jsx  # Automation task cards
│   ├── ChatBox.jsx         # Chat input interface
│   └── ConnectedApps.jsx   # App integration section
├── lib/
│   └── utils.js           # Utility functions
├── App.js                 # Main application component
├── index.js              # React entry point
└── index.css             # Global styles and Tailwind imports
```

## Components Overview

### Sidebar

- Collapsible navigation with icons and labels
- Active state highlighting
- Responsive behavior (collapses on mobile)
- Smooth animations

### Header

- Dynamic user name display
- Large, prominent welcome message
- Animated entrance

### Automation Cards

- Three pre-configured automation examples
- LinkedIn, Gmail, and Google Sheets integrations
- Hover effects and click handling
- Responsive grid layout

### Chat Box

- "Build an automation" button
- Large input field with send button
- Keyboard shortcuts (Enter to send)
- Professional styling

### Connected Apps

- Visual connection status (green dot for connected)
- Connect/Connected state management
- App icons and branding
- Grid layout that stacks on mobile

## Customization

### Changing the User Name

Edit the `userName` constant in `src/App.js`:

```javascript
const userName = "Your Name";
```

### Adding New Sidebar Items

Modify the `sidebarItems` array in `src/components/Sidebar.jsx`:

```javascript
const sidebarItems = [
  { icon: YourIcon, label: "Your Label", active: false },
  // ... existing items
];
```

### Modifying Automation Tasks

Update the `automationTasks` array in `src/App.js`:

```javascript
const automationTasks = [
  {
    icon: YourIcon,
    title: "Your automation title",
    description: "Your automation description",
    color: "text-your-color",
  },
  // ... existing tasks
];
```

### Adding New Connected Apps

Extend the `apps` array in `src/components/ConnectedApps.jsx`:

```javascript
const apps = [
  {
    id: "your-app",
    name: "Your App",
    icon: "🔧",
    color: "bg-purple-600",
  },
  // ... existing apps
];
```

## Responsive Behavior

- **Desktop (lg+)**: Full sidebar with labels, 3-column card grid
- **Tablet (md)**: Collapsible sidebar, 2-column grid
- **Mobile (sm)**: Icon-only sidebar, single column layout

## Styling

The project uses a dark theme with these key colors:

- Background: `bg-gray-900`
- Sidebar: `bg-gray-100`
- Cards: `bg-gray-800`
- Text: Various gray shades for hierarchy
- Accents: Blue, red, green for different apps

## Animation Details

- **Sidebar**: Smooth width transitions and item hover effects
- **Cards**: Scale and lift on hover
- **Buttons**: Scale feedback on click
- **Page**: Staggered entrance animations
- **Typography**: Fade-in effects

## Console Logging

All interactive elements log their actions to the browser console for development and debugging:

- Sidebar navigation clicks
- Automation card clicks
- Chat message sending
- App connection status changes

## Future Enhancements

- Real backend integration
- User authentication
- Actual automation workflow builder
- Real-time notifications
- More app integrations
- Theme customization
- Multi-language support

## License

MIT License - feel free to use this project as a starting point for your own SaaS dashboard!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ using React and Tailwind CSS
