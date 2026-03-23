# Kanban Board Design System

## Overview
This design system emphasizes clean minimalism, subtle interactions, and professional aesthetics suitable for productivity tools.

---

## Color Palette

### Primary Colors
```css
/* Primary Purple - Used for branding and key actions */
--primary-600: #7c3aed      /* Main brand color, active states */
--primary-500: #8b5cf6      /* Primary buttons, links */
--primary-400: #a78bfa      /* Hover states */
--primary-100: #ede9fe      /* Light backgrounds, badges */

/* Neutral Grays - Main interface colors */
--gray-900: #111827         /* Primary text, dark elements */
--gray-800: #1f2937         /* Secondary text */
--gray-700: #374151         /* Tertiary text, icons */
--gray-600: #4b5563         /* Muted text, placeholders */
--gray-500: #6b7280         /* Borders, dividers */
--gray-400: #9ca3af         /* Light borders, disabled text */
--gray-300: #d1d5db         /* Light borders, separators */
--gray-200: #e5e7eb         /* Card borders, input borders */
--gray-100: #f3f4f6         /* Column backgrounds, hover states */
--gray-50: #f9fafb          /* Page background, light surfaces */

/* Interface Whites */
--white: #ffffff            /* Card backgrounds, modals */
--off-white: #fefefe        /* Subtle white variant */
```

### Semantic Colors
```css
/* Success - For positive actions and states */
--success-600: #059669
--success-500: #10b981
--success-100: #d1fae5

/* Warning - For caution states */
--warning-600: #d97706
--warning-500: #f59e0b
--warning-100: #fef3c7

/* Error - For error states and destructive actions */
--error-600: #dc2626
--error-500: #ef4444
--error-100: #fee2e2

/* Info - For informational content */
--info-600: #2563eb
--info-500: #3b82f6
--info-100: #dbeafe
```

---

## Typography

### Font Stack
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
```

### Font Sizes & Weights
```css
/* Headers */
--text-2xl: 24px     /* Page titles */
--text-xl: 20px      /* Section headers */
--text-lg: 18px      /* Card titles, important labels */

/* Body Text */
--text-base: 16px    /* Default body text */
--text-sm: 14px      /* Secondary text, metadata */
--text-xs: 12px      /* Small labels, badges */

/* Font Weights */
--font-medium: 500   /* Headers, emphasis */
--font-normal: 400   /* Body text */
--font-light: 300    /* Secondary information */
```

### Typography Scale
```css
.text-heading-xl {
  font-size: var(--text-2xl);
  font-weight: var(--font-medium);
  line-height: 1.25;
  color: var(--gray-900);
}

.text-heading-lg {
  font-size: var(--text-xl);
  font-weight: var(--font-medium);
  line-height: 1.3;
  color: var(--gray-900);
}

.text-body {
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  line-height: 1.5;
  color: var(--gray-800);
}

.text-small {
  font-size: var(--text-sm);
  font-weight: var(--font-normal);
  line-height: 1.4;
  color: var(--gray-600);
}

.text-caption {
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  line-height: 1.3;
  color: var(--gray-500);
}
```

---

## Spacing System

### Base Scale (8px system)
```css
--space-1: 4px      /* 0.25rem - Tiny gaps */
--space-2: 8px      /* 0.5rem - Small gaps */
--space-3: 12px     /* 0.75rem - Medium-small gaps */
--space-4: 16px     /* 1rem - Base spacing unit */
--space-5: 20px     /* 1.25rem - Medium gaps */
--space-6: 24px     /* 1.5rem - Large gaps */
--space-8: 32px     /* 2rem - Section spacing */
--space-10: 40px    /* 2.5rem - Large section spacing */
--space-12: 48px    /* 3rem - Major section spacing */
--space-16: 64px    /* 4rem - Page-level spacing */
```

### Component Spacing
```css
/* Card internal spacing */
--card-padding: var(--space-4);
--card-gap: var(--space-3);

/* Column spacing */
--column-padding: var(--space-4);
--column-gap: var(--space-4);

/* Button padding */
--btn-padding-sm: var(--space-2) var(--space-3);
--btn-padding-md: var(--space-3) var(--space-4);
--btn-padding-lg: var(--space-4) var(--space-6);
```

---

## Layout & Grid

### Container Widths
```css
--container-sm: 640px
--container-md: 768px
--container-lg: 1024px
--container-xl: 1280px
--container-full: 100%
```

### Sidebar Layout
```css
.app-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: var(--white);
  border-right: 1px solid var(--gray-200);
}

.main-content {
  background: var(--gray-50);
  overflow: hidden;
}
```

### Board Layout
```css
.board-container {
  display: flex;
  gap: var(--column-gap);
  padding: var(--space-6);
  overflow-x: auto;
  min-height: calc(100vh - 120px);
}

.column {
  flex: 0 0 300px;
  background: var(--gray-100);
  border-radius: var(--radius-lg);
  padding: var(--column-padding);
}
```

---

## Border Radius

```css
--radius-none: 0px
--radius-sm: 4px      /* Small elements, badges */
--radius-md: 6px      /* Cards, buttons */
--radius-lg: 8px      /* Columns, modals */
--radius-xl: 12px     /* Large containers */
--radius-full: 9999px /* Circular elements, pills */
```

---

## Shadows & Elevation

```css
/* Card shadows */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* Drag shadows */
--shadow-drag: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

### Elevation Classes
```css
.elevation-1 {
  box-shadow: var(--shadow-sm);
}

.elevation-2 {
  box-shadow: var(--shadow-md);
}

.elevation-3 {
  box-shadow: var(--shadow-lg);
}

.elevation-drag {
  box-shadow: var(--shadow-drag);
}
```

---

## Component Specifications

### Cards
```css
.card {
  background: var(--white);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-md);
  padding: var(--card-padding);
  margin-bottom: var(--space-3);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.card:hover {
  border-color: var(--gray-300);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.card-title {
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: var(--gray-900);
  margin-bottom: var(--space-2);
  line-height: 1.4;
}

.card-description {
  font-size: var(--text-sm);
  color: var(--gray-600);
  line-height: 1.5;
}
```

### Columns
```css
.column {
  background: var(--gray-100);
  border-radius: var(--radius-lg);
  padding: var(--column-padding);
  width: 300px;
  flex-shrink: 0;
}

.column-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--gray-200);
}

.column-title {
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: var(--gray-800);
}

.column-count {
  font-size: var(--text-sm);
  color: var(--gray-500);
  background: var(--white);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);
}
```

### Buttons
```css
.btn-primary {
  background: var(--primary-500);
  color: var(--white);
  border: none;
  padding: var(--btn-padding-md);
  border-radius: var(--radius-md);
  font-weight: var(--font-medium);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-primary:hover {
  background: var(--primary-600);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-secondary {
  background: var(--white);
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
  padding: var(--btn-padding-md);
  border-radius: var(--radius-md);
  font-weight: var(--font-medium);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-secondary:hover {
  background: var(--gray-50);
  border-color: var(--gray-400);
}

.btn-ghost {
  background: transparent;
  color: var(--gray-600);
  border: none;
  padding: var(--btn-padding-md);
  border-radius: var(--radius-md);
  font-weight: var(--font-medium);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-ghost:hover {
  background: var(--gray-100);
  color: var(--gray-800);
}
```

### Sidebar
```css
.sidebar {
  width: 240px;
  background: var(--white);
  border-right: 1px solid var(--gray-200);
  padding: var(--space-6) 0;
}

.sidebar-section {
  padding: 0 var(--space-6);
  margin-bottom: var(--space-8);
}

.sidebar-title {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: var(--space-3);
}

.sidebar-item {
  display: flex;
  align-items: center;
  padding: var(--space-2) var(--space-4);
  color: var(--gray-700);
  text-decoration: none;
  border-radius: var(--radius-md);
  margin-bottom: var(--space-1);
  transition: all 0.15s ease;
}

.sidebar-item:hover {
  background: var(--gray-100);
  color: var(--gray-900);
}

.sidebar-item.active {
  background: var(--primary-100);
  color: var(--primary-600);
}
```

### Header
```css
.header {
  background: var(--white);
  border-bottom: 1px solid var(--gray-200);
  padding: var(--space-4) var(--space-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
}

.header-title {
  font-size: var(--text-xl);
  font-weight: var(--font-medium);
  color: var(--gray-900);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
```

---

## Interactive States

### Hover Effects
```css
/* Subtle lift for interactive elements */
.hover-lift:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

/* Background color changes */
.hover-bg:hover {
  background-color: var(--gray-50);
}
```

### Focus States
```css
.focus-ring:focus {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}
```

### Drag States
```css
.dragging {
  opacity: 0.8;
  transform: rotate(2deg);
  box-shadow: var(--shadow-drag);
}

.drag-preview {
  transform: rotate(8deg);
  opacity: 0.9;
}

.drop-zone {
  background: var(--primary-50);
  border: 2px dashed var(--primary-300);
}
```

---

## Animation & Transitions

### Standard Timing
```css
--transition-fast: 0.15s ease;
--transition-normal: 0.3s ease;
--transition-slow: 0.5s ease;

/* Easing functions */
--ease-out-cubic: cubic-bezier(0.33, 1, 0.68, 1);
--ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
```

### Common Transitions
```css
.smooth-all {
  transition: all var(--transition-fast);
}

.smooth-transform {
  transition: transform var(--transition-fast);
}

.smooth-colors {
  transition: background-color var(--transition-fast), 
              border-color var(--transition-fast),
              color var(--transition-fast);
}
```

---

## Responsive Breakpoints

```css
/* Mobile first approach */
--breakpoint-sm: 640px
--breakpoint-md: 768px
--breakpoint-lg: 1024px
--breakpoint-xl: 1280px

/* Media queries */
@media (max-width: 768px) {
  .app-layout {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    position: fixed;
    transform: translateX(-100%);
    z-index: 50;
  }
  
  .sidebar.open {
    transform: translateX(0);
  }
  
  .board-container {
    padding: var(--space-4);
    gap: var(--space-3);
  }
  
  .column {
    width: 280px;
  }
}
```

---

## Usage Guidelines

### Implementation Tips
1. **Use CSS Custom Properties**: All design tokens should be defined as CSS custom properties for easy theming
2. **Component Composition**: Build components using these base tokens rather than hardcoded values
3. **Consistent Spacing**: Always use the spacing scale for margins, padding, and gaps
4. **Subtle Interactions**: Keep hover effects and transitions subtle and fast
5. **Accessibility**: Ensure proper contrast ratios and focus states
6. **Mobile First**: Design for mobile first, then enhance for larger screens

### Tailwind CSS Integration
When using Tailwind CSS, extend the default configuration with these custom values:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#ede9fe',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed'
        },
        gray: {
          // Use the gray scale defined above
        }
      },
      spacing: {
        // Add custom spacing values
      },
      borderRadius: {
        // Add custom radius values
      }
    }
  }
}
```

This design system ensures consistency across the entire kanban board application.