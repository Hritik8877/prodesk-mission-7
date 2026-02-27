# Registration Wizard - AI Assistance Prompt

## Project Overview
Building a multi-step registration form with React, Vite, and Tailwind CSS. Using AI for error correction and debugging assistance only.

## Development Context
- Building a form wizard with 3 steps (Personal Info → Account Details → Review)
- Implementing controlled components and state management
- Adding real-time validation with regex patterns
- Styling with Tailwind CSS
- Using AI only to identify and fix bugs, not to generate code

## Issues Encountered & AI Assistance

### Issue 1: State Persistence Between Steps
**Problem**: Form data was resetting when navigating back to previous steps
**AI Assistance**: Helped identify that state was being reinitialized in child components instead of lifted to parent
**Fix**: Moved all form state to parent component (App.jsx) and passed down as props

### Issue 2: Password Validation Timing
**Problem**: Error messages showing before user finishes typing
**AI Assistance**: Pointed out that validation was running on every keystroke without debouncing
**Fix**: Implemented validation only on blur or when explicitly checking step validity

### Issue 3: Email Regex Pattern
**Problem**: Basic email validation was too permissive
**AI Assistance**: Suggested more robust regex pattern for email validation
**Fix**: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` pattern implementation

### Issue 4: Progress Bar Calculation
**Problem**: Progress bar not updating correctly when navigating
**AI Assistance**: Helped debug the percentage calculation logic
**Fix**: `const progress = (currentStep / totalSteps) * 100`

### Issue 5: Password Strength Indicator Logic
**Problem**: Strength meter showing incorrect levels
**AI Assistance**: Reviewed the conditional logic for each strength level
**Fix**: Restructured conditions to properly check for character types

### Issue 6: Date of Birth Age Validation
**Problem**: Age calculation off by one year
**AI Assistance**: Helped debug date comparison logic
**Fix**: Proper date object creation and comparison:
```javascript
const dob = new Date(formData.dateOfBirth);
const today = new Date();
const age = today.getFullYear() - dob.getFullYear();