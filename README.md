# 🛒 Ecommerce Progressive Web App (PWA)

A modern, responsive ecommerce Progressive Web App built with React, TypeScript, and Vite. Features offline support, installable as a mobile app, and ready for GitHub Pages deployment.

## ✨ Features

- **🛒 Product Catalog**: Browse products with images, descriptions, and prices
- **🛍️ Shopping Cart**: Add/remove items, update quantities, view totals
- **📱 PWA Ready**: Installable as mobile app, works offline
- **🔄 Offline Support**: Service worker caches resources for offline use
- **📊 Online Status**: Real-time online/offline indicator
- **🎨 Responsive Design**: Mobile-first design that works on all devices
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and builds

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce-pwa.git
   cd ecommerce-pwa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit `http://localhost:5173`

## 📱 PWA Features

### Installation
- **Chrome/Edge**: Click the install icon in the address bar or use the "Install App" button
- **Firefox**: Click the install icon in the address bar
- **Safari (iOS)**: Tap the share button → "Add to Home Screen"
- **Android**: Tap the menu → "Add to Home Screen"

### Offline Functionality
- Browse cached products when offline
- View cart contents (stored locally)
- App loads instantly on subsequent visits

## 🚀 Deployment to GitHub Pages

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and create a new repository
2. Name it `ecommerce-pwa` (or your preferred name)
3. Don't initialize with README since we already have one

### Step 2: Update Package.json

Edit the `homepage` field in `package.json`:
```json
"homepage": "https://yourusername.github.io/ecommerce-pwa"
```
Replace `yourusername` with your actual GitHub username.

### Step 3: Deploy

```bash
# Build the project
npm run build

# Deploy to GitHub Pages
npm run deploy
```

### Step 4: Enable GitHub Pages

1. Go to your repository settings
2. Scroll to "Pages" section
3. Select "Deploy from a branch"
4. Choose `gh-pages` branch and `/ (root)` folder
5. Save

Your PWA will be live at: `https://yourusername.github.io/ecommerce-pwa`

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run deploy` - Deploy to GitHub Pages

### Project Structure

```
ecommerce-pwa/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   ├── pwa-192x192.png        # App icons
│   └── pwa-512x512.png
├── src/
│   ├── App.tsx                # Main app component
│   ├── App.css                # Styles
│   ├── main.tsx               # App entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.ts             # Vite configuration with PWA plugin
└── README.md
```

### Customization

#### Adding Products
Edit the `products` array in `src/App.tsx`:

```typescript
const [products] = useState<Product[]>([
  {
    id: 1,
    name: 'Your Product',
    price: 29.99,
    image: '🛍️',
    description: 'Product description'
  },
  // Add more products...
]);
```

#### Styling
Modify `src/App.css` to customize the appearance. The app uses CSS custom properties for easy theming.

#### PWA Configuration
Update `public/manifest.json` and `vite.config.ts` for PWA settings.

## 📋 PWA Checklist

- ✅ Web App Manifest
- ✅ Service Worker
- ✅ HTTPS (required for PWA features)
- ✅ Responsive Design
- ✅ Installable
- ✅ Offline Support
- ✅ Fast Loading

## 🔧 Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Vite PWA Plugin** - PWA functionality
- **Workbox** - Service worker management
- **CSS3** - Styling with modern features

## 📱 Browser Support

- Chrome 70+
- Firefox 68+
- Safari 12.1+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋 Support

If you find this helpful, please ⭐ star the repository!

For issues or questions, open a GitHub issue or contact the maintainers.
