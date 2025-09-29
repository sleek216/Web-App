# Design Guidelines: Vehicle Parking Management App

## Design Approach: Material Design System
**Rationale**: Utility-focused application requiring efficiency, learnability, and strong offline support. Material Design provides excellent guidelines for data-dense applications with robust form controls and clear visual hierarchy.

## Core Design Principles
- **Efficiency First**: Minimize taps and typing for rapid data entry
- **Accessibility**: Support for low-end devices and varying light conditions
- **Clarity**: Clear visual hierarchy for quick information scanning
- **Reliability**: Consistent patterns users can learn once and apply everywhere

## Color Palette

### Light Mode
- **Primary**: 25 85% 45% (Deep blue for trust and reliability)
- **Surface**: 0 0% 98% (Clean white background)
- **On-Surface**: 0 0% 15% (Dark text for readability)
- **Success**: 142 76% 36% (Green for completed actions)
- **Warning**: 45 100% 51% (Amber for pending states)
- **Error**: 0 84% 60% (Red for alerts)

### Dark Mode (Critical for tunnel environment)
- **Primary**: 25 100% 65% (Lighter blue for contrast)
- **Surface**: 0 0% 12% (Dark background)
- **On-Surface**: 0 0% 90% (Light text)
- **Surface Variant**: 0 0% 18% (Card backgrounds)

## Typography
- **Primary Font**: Roboto (excellent Urdu support via Google Fonts)
- **Headings**: Roboto Medium, sizes 24px, 20px, 18px
- **Body Text**: Roboto Regular, 16px (larger for readability)
- **Captions**: Roboto Regular, 14px
- **Buttons**: Roboto Medium, 16px

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, and 8 consistently
- **Micro spacing**: p-2, m-2 (8px) for tight form elements
- **Standard spacing**: p-4, m-4 (16px) for general component spacing
- **Section spacing**: p-6, m-6 (24px) for card padding
- **Major spacing**: p-8, m-8 (32px) for screen-level spacing

## Component Library

### Forms & Data Entry
- **Large Touch Targets**: Minimum 48px height for all interactive elements
- **Prominent Submit Buttons**: Full-width, elevated style with strong contrast
- **Dropdown Menus**: Material-style select with search capability for shop names
- **Input Fields**: Outlined style with floating labels, generous padding
- **Validation**: Inline validation with clear error states

### Navigation & Status
- **Tab Navigation**: Bottom tabs for primary sections (Entry, Exit, Dashboard)
- **Status Indicators**: Color-coded chips (🟢 In Parking, 🟡 On Way, 🔴 Exited)
- **Action Buttons**: Floating action button for quick entry, secondary buttons for calls/actions

### Data Display
- **List Items**: Card-based layout with clear hierarchy
- **Real-time Updates**: Subtle pulse animation for new entries
- **Information Density**: Generous spacing between list items for easy scanning
- **Call-to-Action**: Prominent phone icons for one-tap calling

### Responsive Behavior
- **Mobile-First**: Optimized for 5" screens and larger
- **Single Column**: Avoid complex multi-column layouts
- **Large Text**: Minimum 16px for body text, 18px preferred
- **High Contrast**: Strong color contrast for outdoor visibility

## Language & Localization
- **Bilingual Toggle**: Easy switch between English and Urdu
- **RTL Support**: Proper right-to-left layout for Urdu interface
- **Consistent Iconography**: Universal icons that work across languages

## Offline Experience
- **Connection Status**: Clear indicator when offline
- **Sync Indicators**: Visual feedback when data is syncing
- **Local Storage**: Maintain full functionality during connectivity issues

## Key Screen Patterns
- **Entry Form**: Vertical form layout, one field per row, large submit button
- **Dashboard Lists**: Card-based items with status, time, and action buttons
- **Admin Panel**: Data table with filters, clean metrics display
- **Bilty Generation**: Document-style layout with print/share options

This design system prioritizes functionality and usability over visual flair, ensuring the app serves its critical business function reliably across diverse conditions and devices.