# ExpertConnect Project - Complete Deep Explanation (हिंग्लिश में)

Yeh document ExpertConnect project ki har file ko detail mein explain karta hai - kaunsi file kya karti hai, kaise kaam karti hai, aur sab kuch kaise functioning karta hai.

---

## 📁 Project Structure Overview (ओवरव्यू)

Is project mein yeh main folders hain:
- `src/` - Main source code folder
- `src/components/` - Reusable UI components (Navbar, Footer)
- `src/pages/` - Different pages/components (Home, BrowseExperts, etc.)
- `src/context/` - React Context API for state management (ThemeContext)
- `public/` - Static assets
- Root files - Configuration files (package.json, vite.config.js, etc.)

---

## 🔧 Configuration Files (Configuration Files)

### 1. **package.json** - Dependencies & Scripts

```json
{
  "name": "expert-connect",
  "dependencies": {
    "react": "^19.2.0",           // React library (UI framework)
    "react-dom": "^19.2.0",       // React DOM (browser rendering)
    "react-router-dom": "^7.12.0", // Navigation/routing
    "react-icons": "^5.5.0",      // Icons library
    "@tailwindcss/postcss": "^4.1.18" // Tailwind CSS styling
  },
  "scripts": {
    "dev": "vite",        // Development server start karta hai
    "build": "vite build", // Production build banata hai
    "preview": "vite preview" // Build ko preview karta hai
  }
}
```

**Kaise Kaam Karta Hai:**
- `npm install` - Saari dependencies install hoti hain
- `npm run dev` - Development server start hota hai (localhost:5173 pe)
- `npm run build` - Production-ready build banata hai (dist/ folder mein)

**Kyun Important:**
- Yeh file batata hai ki project ke liye kaunsi libraries chahiye
- Scripts se development aur build process easy hota hai

---

### 2. **vite.config.js** - Vite Build Tool Configuration

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],  // React plugin enable karta hai
})
```

**Kaise Kaam Karta Hai:**
- Vite ek fast build tool hai (webpack se faster)
- React plugin se JSX files process hoti hain
- Development mein hot reload provide karta hai (code change hone pe automatically refresh)

**Kyun Important:**
- Fast development experience deta hai
- Production builds optimize karta hai

---

### 3. **tailwind.config.js** - Tailwind CSS Configuration

```javascript
export default {
  darkMode: 'class',  // Dark mode class-based hai
}
```

**Kaise Kaam Karta Hai:**
- Tailwind CSS utility classes provide karta hai
- `darkMode: 'class'` means dark mode `<html class="dark">` se trigger hota hai
- Dark/light theme switching ke liye use hota hai

**Kyun Important:**
- Styling fast aur easy banata hai
- Responsive design utilities deta hai
- Dark mode support built-in hai

---

### 4. **index.html** - Main HTML Entry Point

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>ExpertConnect - Hire Freelance Scientists & Industry Experts</title>
  </head>
  <body>
    <div id="root"></div>  <!-- Yahan pe React app render hota hai -->
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Kaise Kaam Karta Hai:**
- Browser pe page ka structure define karta hai
- `<div id="root">` - Yahan pe poora React app inject hota hai
- `main.jsx` script load hoti hai jo React app start karti hai

**Kyun Important:**
- Yeh single-page application (SPA) ka entry point hai
- React app ko DOM se connect karta hai

---

## 🎯 Core Application Files

### 5. **src/main.jsx** - Application Entry Point (Start Karta Hai)

```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**Kaise Kaam Karta Hai:**
1. `StrictMode` - Development mein extra warnings deta hai (best practices)
2. `createRoot` - React 18 ka new way, DOM element se root create karta hai
3. `document.getElementById('root')` - HTML ka root div find karta hai
4. `.render(<App />)` - App component ko render karta hai
5. `index.css` - Global styles import hoti hain

**Flow:**
```
index.html → main.jsx loads → App component render → Poora app start
```

**Kyun Important:**
- Yeh hi point hai jahan se React app start hoti hai
- Sabse pehli file jo execute hoti hai

---

### 6. **src/App.jsx** - Main App Component (Routing & Layout)

```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BrowseExperts from './pages/BrowseExperts';
import ExpertProfile from './pages/ExpertProfile';
import PostProject from './pages/PostProject';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<BrowseExperts />} />
            <Route path="/expert/:id" element={<ExpertProfile />} />
            <Route path="/post-project" element={<PostProject />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}
```

**Kaise Kaam Karta Hai:**

1. **ThemeProvider** - Theme context wrap karta hai (dark/light mode)
   - Saare child components theme access kar sakte hain

2. **Router** (BrowserRouter) - Navigation/routing enable karta hai
   - URL changes ko handle karta hai
   - Page refresh kiye bina navigation deta hai

3. **Navbar** - Har page pe dikhne wala navigation bar
   - Always visible (sticky)

4. **Routes** - Different URLs ke liye components define karta hai:
   - `/` → Home page
   - `/browse` → Browse Experts page
   - `/expert/:id` → Expert Profile (dynamic, `:id` parameter)
   - `/post-project` → Post Project page
   - `/dashboard` → Dashboard page

**Component Hierarchy:**
```
App
├── ThemeProvider (context wrapper)
  └── Router
    ├── Navbar (always visible)
    └── Routes (page content)
      ├── Home (path="/")
      ├── BrowseExperts (path="/browse")
      ├── ExpertProfile (path="/expert/:id")
      ├── PostProject (path="/post-project")
      └── Dashboard (path="/dashboard")
```

**Kyun Important:**
- Yeh main orchestrator hai - sab kuch yahan se control hota hai
- Routing se different pages switch hote hain
- ThemeProvider se dark mode saare pages pe work karta hai

---

### 7. **src/context/ThemeContext.jsx** - Dark Mode State Management

```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

**Kaise Kaam Karta Hai:**

1. **createContext()** - React Context create karta hai
   - Global state share karne ke liye

2. **useTheme() hook** - Custom hook
   - Components mein theme access karne ke liye
   - Error throw karta hai agar ThemeProvider ke bahar use kiya

3. **ThemeProvider component:**
   - `useState` - Theme state manage karta hai
     - Initial value: localStorage se check karta hai (user ka preference)
     - Agar saved nahi hai to default 'light'
   
   - `useEffect` - `isDark` change hone pe:
     - HTML element pe `dark` class add/remove karta hai
     - localStorage mein save karta hai (user preference remember)
   
   - `toggleTheme` - Theme switch karta hai (light ↔ dark)

4. **Context.Provider** - `isDark` aur `toggleTheme` saare children ko provide karta hai

**Flow:**
```
User clicks theme toggle button
→ toggleTheme() called
→ setIsDark(!isDark)
→ useEffect triggers
→ HTML element class update
→ Tailwind dark: classes activate
→ UI dark/light switch
```

**Kyun Important:**
- Dark mode globally available hota hai
- User preference localStorage mein save hota hai
- React Context se prop drilling avoid hota hai

---

## 🧩 Components (Reusable UI Pieces)

### 8. **src/components/Navbar.jsx** - Navigation Bar Component

```javascript
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // ... JSX code
};
```

**Kaise Kaam Karta Hai:**

1. **State Management:**
   - `mobileMenuOpen` - Mobile menu open/close ke liye
   - `useTheme()` - Theme context se dark mode access

2. **Desktop View:**
   - Logo (Link to home)
   - Search bar (currently non-functional, UI only)
   - Navigation links (Browse Experts, Post Project, Dashboard)
   - Theme toggle button
   - Login/Sign Up buttons

3. **Mobile View:**
   - Hamburger menu button
   - Mobile menu (slide down) with same links
   - Responsive design (lg: breakpoint se desktop)

4. **Features:**
   - Sticky navigation (page scroll hone pe bhi top pe rehta hai)
   - Dark mode toggle button (Moon/Sun icon)
   - Mobile responsive (hamburger menu)
   - Active link highlighting

**Key CSS Classes:**
- `sticky top-0` - Navbar top pe stick hota hai
- `lg:flex` / `lg:hidden` - Desktop/mobile visibility
- `dark:bg-gray-900` - Dark mode background
- `transition` - Smooth animations

**Kyun Important:**
- Har page pe visible hota hai (consistent navigation)
- Mobile-friendly design
- Theme toggle access point

---

### 9. **src/components/Footer.jsx** - Footer Component

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaFacebook, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black">
      {/* Footer content */}
    </footer>
  );
};
```

**Kaise Kaam Karta Hai:**

1. **Sections:**
   - Company info (logo, description)
   - Social media links (LinkedIn, Twitter, Facebook, Email)
   - "For Clients" links
   - "For Experts" links
   - Support links
   - Copyright notice

2. **Layout:**
   - Grid layout (responsive)
   - 4 columns on desktop, 1 on mobile
   - Dark background with light text

3. **Links:**
   - Internal links (React Router Link component)
   - External links (placeholder #)

**Kyun Important:**
- Brand consistency
- Quick navigation links
- Professional appearance

---

## 📄 Pages (Main Application Pages)

### 10. **src/pages/Home.jsx** - Homepage

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
  const categories = [ /* ... */ ];
  const testimonials = [ /* ... */ ];
  
  return (
    <div>
      {/* Hero Section */}
      {/* How It Works Section */}
      {/* Categories Section */}
      {/* Testimonials Section */}
      <Footer />
    </div>
  );
};
```

**Sections (Top to Bottom):**

#### a) **Hero Section:**
- Large headline ("Hire Freelance Scientists...")
- Sub-headline (description)
- CTA buttons (Post a Project, Find Experts)
- Gradient background (orange theme)

**Code Flow:**
```
Hero section renders
→ User clicks "Post a Project" → Link to="/post-project" → Navigate
→ User clicks "Find Experts" → Link to="/browse" → Navigate
```

#### b) **How It Works Section:**
- 3 steps visual representation
- Step 1: Post a Project
- Step 2: Get Bids
- Step 3: Hire Expert
- Icons with numbers

#### c) **Categories Section:**
- 8 categories with icons
- Grid layout (4 columns desktop, 2 mobile)
- Each category clickable (link to /browse)
- Hover effects

#### d) **Testimonials Section:**
- 3 customer testimonials
- Profile images, names, roles
- Star ratings
- Review text

**Kyun Important:**
- First impression (landing page)
- Clear value proposition
- Call-to-action buttons
- Trust building (testimonials)

---

### 11. **src/pages/BrowseExperts.jsx** - Expert Listing Page

```javascript
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const BrowseExperts = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minRating, setMinRating] = useState(0);
  
  const experts = [ /* mock data */ ];
  
  const filteredExperts = experts.filter((expert) => {
    // Filter logic
  });
  
  return (
    <div>
      {/* Search Bar */}
      {/* Filter Sidebar */}
      {/* Experts Grid/List */}
    </div>
  );
};
```

**Kaise Kaam Karta Hai:**

1. **State Management:**
   - `viewMode` - 'grid' ya 'list' view
   - `searchQuery` - Search input value
   - `selectedCategory` - Filter category
   - `minRating` - Minimum rating filter

2. **Filtering Logic:**
```javascript
const filteredExperts = experts.filter((expert) => {
  const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
  const matchesCategory = selectedCategory === 'all' || 
    expert.skills.some(skill => skill.toLowerCase().includes(selectedCategory.toLowerCase()));
  const matchesRating = expert.rating >= minRating;
  return matchesSearch && matchesCategory && matchesRating;
});
```
   - Search: Name, title, skills mein search
   - Category: Skills array se match
   - Rating: Minimum rating check

3. **Layout:**
   - Left sidebar: Filters (sticky)
   - Right side: Expert cards (grid/list)
   - Responsive: Mobile pe sidebar top pe

4. **Expert Card:**
   - Profile image
   - Name, title
   - Rating & reviews
   - Location, hourly rate
   - Skills tags
   - "View Profile" button (Link to `/expert/:id`)

**Flow:**
```
User types in search → searchQuery updates
→ filteredExperts recalculates
→ UI re-renders with filtered results
→ User clicks filter → selectedCategory updates
→ filteredExperts recalculates again
→ User clicks "View Profile" → Navigate to ExpertProfile page
```

**Kyun Important:**
- Main feature (expert discovery)
- Search & filter functionality
- Grid/list view options
- Smooth user experience

---

### 12. **src/pages/ExpertProfile.jsx** - Expert Detail Page

```javascript
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const ExpertProfile = () => {
  const { id } = useParams();  // URL se ID extract
  const [activeTab, setActiveTab] = useState('overview');
  
  const expertData = {
    1: { /* expert 1 data */ },
    2: { /* expert 2 data */ },
  };
  
  const expert = expertData[id] || expertData[1];
  
  return (
    <div>
      {/* Header Section (photo, name, info) */}
      {/* Tabs Navigation */}
      {/* Tab Content */}
    </div>
  );
};
```

**Kaise Kaam Karta Hai:**

1. **URL Parameters:**
   - `useParams()` - URL se `:id` extract karta hai
   - Example: `/expert/1` → `id = "1"`
   - Expert data object se match karta hai

2. **State:**
   - `activeTab` - Currently selected tab ('overview', 'skills', 'portfolio', 'reviews')

3. **Header Section:**
   - Large profile image
   - Name, title, tagline
   - Rating, location, hourly rate
   - Contact button
   - Social links

4. **Tabs:**
   - Overview: About, education, experience
   - Skills: Skills list with tags
   - Portfolio: Projects list
   - Reviews: Client reviews

5. **Tab Switching:**
```javascript
{activeTab === 'overview' && (
  <div>Overview content</div>
)}
{activeTab === 'skills' && (
  <div>Skills content</div>
)}
// etc...
```

**Flow:**
```
User clicks "View Profile" on BrowseExperts page
→ Navigate to /expert/1
→ ExpertProfile component mounts
→ useParams() extracts id = "1"
→ expertData[1] selected
→ Component renders with expert 1 data
→ User clicks tab → activeTab updates
→ Tab content changes
```

**Kyun Important:**
- Expert details show karta hai
- Tabbed interface (organized info)
- Contact functionality entry point

---

### 13. **src/pages/PostProject.jsx** - Post Project Form Page

```javascript
import React, { useState } from 'react';

const PostProject = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budgetMin: '',
    budgetMax: '',
    timeline: '',
  });
  
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
  };
  
  const validate = () => {
    // Validation logic
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Project posted successfully!');
      // Reset form
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
};
```

**Kaise Kaam Karta Hai:**

1. **Form State:**
   - `formData` - All form fields values
   - `errors` - Validation errors
   - `showPreview` - Preview mode on/off

2. **Form Fields:**
   - Title (required, min 10 chars)
   - Description (required, min 50 chars)
   - Category (dropdown)
   - Budget Range (min, max)
   - Timeline (dropdown)

3. **Validation:**
```javascript
const validate = () => {
  const newErrors = {};
  
  if (!formData.title.trim()) {
    newErrors.title = 'Project title is required';
  } else if (formData.title.trim().length < 10) {
    newErrors.title = 'Title must be at least 10 characters';
  }
  
  // More validations...
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```
   - Checks required fields
   - Length validations
   - Budget range validation (max > min)

4. **Form Submission:**
   - `handleSubmit` - Form submit handler
   - Validates first
   - If valid: Shows alert (demo), resets form
   - If invalid: Shows errors

5. **Preview Mode:**
   - "Preview" button click → `showPreview = true`
   - Form fields hide, preview shows
   - "Edit" button → `showPreview = false`

**Flow:**
```
User fills form
→ handleChange updates formData on each input
→ User clicks "Preview"
→ validate() runs
→ If valid: showPreview = true, preview renders
→ If invalid: errors show
→ User clicks "Post Project"
→ validate() runs again
→ If valid: alert, form resets
→ If invalid: errors show
```

**Kyun Important:**
- Project posting functionality
- Form validation (data quality)
- Preview feature (user can review)
- User-friendly error messages

---

### 14. **src/pages/Dashboard.jsx** - User Dashboard Page

```javascript
import React, { useState } from 'react';

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState('projects');
  
  const stats = {
    ongoingProjects: 3,
    messages: 12,
    totalSpent: 8500,
    activeExperts: 2,
  };
  
  const projects = [ /* mock projects */ ];
  const messages = [ /* mock messages */ ];
  const notifications = [ /* mock notifications */ ];
  
  return (
    <div>
      {/* Stats Cards */}
      {/* Sidebar Menu */}
      {/* Content Area */}
    </div>
  );
};
```

**Kaise Kaam Karta Hai:**

1. **State:**
   - `activeMenu` - Active section ('projects', 'messages', 'notifications')

2. **Stats Cards:**
   - 4 cards showing:
     - Ongoing Projects (count)
     - Unread Messages (count)
     - Total Spent (amount)
     - Active Experts (count)
   - Icons with gradient backgrounds
   - Hover effects

3. **Sidebar Menu:**
   - 3 menu items:
     - My Projects
     - Messages (with unread count badge)
     - Notifications (with unread count badge)
   - Active item highlighted (orange gradient)

4. **Content Area:**
   - Conditionally renders based on `activeMenu`:
   
   **Projects Tab:**
   - Project list
   - Each project: title, expert, status, progress bar, budget, deadline
   - Status colors (green=completed, orange=in-progress)
   
   **Messages Tab:**
   - Message list
   - Unread messages highlighted (orange background)
   - Preview text
   
   **Notifications Tab:**
   - Notification list
   - Unread notifications highlighted

**Flow:**
```
User opens Dashboard
→ activeMenu = 'projects' (default)
→ Stats cards render
→ Projects list shows
→ User clicks "Messages" in sidebar
→ activeMenu = 'messages'
→ Messages list shows
→ User clicks "Notifications"
→ activeMenu = 'notifications'
→ Notifications list shows
```

**Kyun Important:**
- User overview (stats at a glance)
- Project management
- Communication hub (messages)
- Activity tracking (notifications)

---

## 🎨 Styling Files

### 15. **src/index.css** - Global Styles

```css
@import "tailwindcss";

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@theme {
  --animate-fade-in: fade-in 0.5s ease-out;
}

html {
  scroll-behavior: smooth;
}
```

**Kaise Kaam Karta Hai:**

1. **@import "tailwindcss"** - Tailwind CSS import
   - Saari utility classes available

2. **@keyframes fade-in** - Animation definition
   - Opacity 0 → 1
   - Translate Y 10px → 0
   - Smooth fade-in effect

3. **@theme** - Tailwind theme extension
   - Custom animation register karta hai
   - `animate-fade-in` class use kar sakte hain

4. **scroll-behavior: smooth** - Smooth scrolling
   - Anchor links smooth scroll

**Usage:**
- Components mein `className="animate-fade-in"` use kar sakte hain
- Global styles (fonts, base styles) yahan add kar sakte hain

---

## 🔄 Data Flow & State Management

### Overall Architecture:

```
User Interaction
    ↓
Component State (useState)
    ↓
UI Update (Re-render)
    ↓
User sees changes
```

### Global State (Theme):

```
ThemeContext
    ↓
ThemeProvider (wraps App)
    ↓
All components access via useTheme()
    ↓
Toggle theme → State updates
    ↓
useEffect → HTML class updates
    ↓
Tailwind dark: classes activate
    ↓
UI changes theme
```

### Routing Flow:

```
User clicks link/navigates
    ↓
React Router detects URL change
    ↓
Routes component matches path
    ↓
Corresponding component renders
    ↓
Page content updates (no refresh)
```

---

## 🎯 Key Features Explained

### 1. **Responsive Design:**
- Tailwind breakpoints:
  - `sm:` - 640px+
  - `md:` - 768px+
  - `lg:` - 1024px+
  - `xl:` - 1280px+
- Mobile-first approach
- Grid/Flex layouts adapt to screen size

### 2. **Dark Mode:**
- ThemeContext manages state
- localStorage mein save
- HTML class toggle
- Tailwind `dark:` prefix se styles

### 3. **Routing:**
- React Router DOM
- BrowserRouter (URL-based routing)
- Link components (no page refresh)
- useParams for dynamic routes

### 4. **Form Handling:**
- Controlled components (value + onChange)
- Validation on submit
- Error state management
- Preview functionality

### 5. **Filtering & Search:**
- Real-time filtering (state updates → re-render)
- Multiple filter criteria
- Client-side filtering (mock data)

---

## 🚀 How to Run the Project

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```
   - Opens on http://localhost:5173

3. **Build for Production:**
   ```bash
   npm run build
   ```
   - Creates `dist/` folder with optimized files

4. **Preview Production Build:**
   ```bash
   npm run preview
   ```

---

## 📝 Summary (सारांश)

Is project mein:

1. **React + Vite** - Fast development setup
2. **React Router** - Navigation/routing
3. **Tailwind CSS** - Styling (utility-first)
4. **React Context** - Theme management
5. **React Icons** - Icon library
6. **5 Main Pages:**
   - Home (landing page)
   - BrowseExperts (listing with filters)
   - ExpertProfile (detail page with tabs)
   - PostProject (form with validation)
   - Dashboard (user dashboard)
7. **2 Components:**
   - Navbar (navigation)
   - Footer (footer links)
8. **Features:**
   - Responsive design
   - Dark mode
   - Search & filter
   - Form validation
   - Tabbed interface

Sab kuch **client-side** hai - backend nahi hai, sirf mock data use hota hai. Production mein backend API integrate karni hogi.

---

**End of Explanation** 🎉

Yeh complete explanation hai project ki har file ka - kaise kaam karti hai, kya karti hai, aur sab kuch kaise functioning karta hai. Koi specific file ya feature pe aur detail chahiye to batao!
