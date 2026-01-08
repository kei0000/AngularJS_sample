# ReactJS Sample

This is a ReactJS recreation of the [kei0000/AngularJS_sample](https://github.com/kei0000/AngularJS_sample) repository, demonstrating the same functionality using modern React with hooks.

## Features

This application demonstrates several key React concepts:

### 1. Calculation / Currency Expression
- Two-way data binding with `useState`
- Real-time calculation
- Currency formatting using `Intl.NumberFormat`

### 2. List / Realtime Filtering
- Dynamic list rendering with `map`
- Sorting users by score
- Real-time filtering by name
- Interactive score increment/decrement
- Alternating row styling (even/odd)
- Limiting results (top 5 users)

### 3. Form Validation / Realtime JSON Preview
- Real-time form validation
- Multiple input types:
  - Text input with min/max length validation
  - Number input
  - Checkbox
  - Radio buttons
  - Select dropdown
  - Textarea with character counter
  - Email validation
  - URL validation
- Real-time JSON preview of form data

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and development server (for npm version)
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling

## Getting Started

### 🌟 Option 1: CDN Version (No Installation Required!)

The **easiest way** to view the application - just open the HTML file in your browser!

**📄 File:** `reactjs_cdn.html`

**Features:**
- ✅ No Node.js or npm required
- ✅ No installation or build process
- ✅ Just open the file in Chrome/Firefox/Safari
- ✅ Loads React 18 from CDN (unpkg.com)
- ✅ Uses Babel Standalone for JSX transformation
- ✅ All code in one self-contained file (~16KB)

**To use:**

**Method 1: Direct File Open**
1. Download `reactjs_cdn.html`
2. Double-click to open in your default browser
3. Or drag and drop into Chrome/Firefox/Safari

**Method 2: With Local Server (Recommended)**
```bash
# Using Python (most systems have this)
cd reactjs-sample
python3 -m http.server 8080

# Or using Node.js http-server (if you have Node.js)
npx http-server -p 8080

# Or using PHP
php -S localhost:8080
```
Then navigate to: `http://localhost:8080/reactjs_cdn.html`

---

### 🔧 Option 2: Build Version (With npm/Vite)

For a production-ready build with hot module reloading and optimized performance:

**Prerequisites:**
- Node.js (v14 or higher)
- npm or yarn

**Installation:**

```bash
# Install dependencies
npm install

# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
reactjs-sample/
├── reactjs_cdn.html            # 🌟 CDN version (no build required!)
├── src/
│   ├── components/
│   │   ├── Calculator.jsx      # Calculator component
│   │   ├── UserList.jsx        # User list with filtering
│   │   └── UserForm.jsx        # Form validation component
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Application styles
│   └── main.jsx                # Application entry point
├── public/
├── index.html                  # Entry point for Vite build
├── package.json                # npm dependencies
├── COMPARISON.md               # Detailed AngularJS vs React comparison
└── README.md
```

## Comparison: CDN vs npm Version

| Aspect | CDN Version | npm/Vite Version |
|--------|-------------|------------------|
| **Setup** | None - just open file | `npm install` required |
| **File Size** | Single 16KB HTML file | Multiple files + node_modules |
| **Performance** | Good (CDN cached) | Better (optimized bundle) |
| **Development** | Edit and refresh | Hot Module Replacement |
| **Production** | Ready as-is | Needs build step |
| **Best For** | Quick demos, learning | Production apps |
| **Browser Support** | Modern browsers | Can be configured |

## Key Differences from AngularJS Version

| Feature | AngularJS | ReactJS |
|---------|-----------|---------|
| Data Binding | `ng-model` | `useState` hook |
| Event Handling | `ng-click`, `ng-submit` | `onClick`, `onSubmit` |
| Conditional Rendering | `ng-show`, `ng-hide` | Conditional rendering with `&&` |
| List Rendering | `ng-repeat` | `map()` function |
| Filtering | AngularJS filters | JavaScript `filter()` method |
| Validation | AngularJS form validation | Custom validation functions |
| Styling Classes | `ng-class-even`, `ng-class-odd` | Dynamic className with ternary |

## Features Comparison

### Original AngularJS Features
- ✅ Two-way data binding
- ✅ Currency formatting
- ✅ List sorting and filtering
- ✅ Form validation
- ✅ Real-time JSON preview
- ✅ Toggle show/hide sections

### React Implementation
- ✅ useState for state management
- ✅ Component-based architecture
- ✅ Modern ES6+ syntax
- ✅ Hooks-based approach
- ✅ CSS modules for styling
- ✅ Vite for fast development

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ support required

## License

This project is open source and available for educational purposes.

## Credits

Original AngularJS implementation by [kei0000](https://github.com/kei0000/AngularJS_sample)

React recreation demonstrates modern React patterns and best practices.
