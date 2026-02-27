# Registration Wizard 🧙‍♂️

A modern, multi-step registration form built with React, Vite, and Tailwind CSS. This project demonstrates controlled components, state management, form validation with regex, and an intuitive wizard-style interface.

![Registration Wizard Demo](https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80)

![Live Link](https://regiatration-wizard.vercel.app)

##  Features

### Level 1 (Beginner) - Core Logic 
- **Multi-step Form**: 3-step wizard with personal info, account details, and review
- **State Management**: Centralized state in parent component with data persistence
- **Navigation**: Next/Back buttons with conditional rendering
- **Review Step**: Display all entered data before submission
- **Success Screen**: Confirmation message with console.log output

### Level 2 (Intermediate) - Validation & UX 
- **Real-time Validation**: Instant feedback as users type
- **Email Validation**: Regex pattern matching for valid email format
- **Password Requirements**: Minimum 8 characters with strength indicator
- **Password Confirmation**: Match validation with real-time checking
- **Smart Navigation**: Disabled Next button until current step is valid
- **Show/Hide Password**: Toggle visibility with eye icon
- **Progress Bar**: Visual indicator of completion (Step 2 of 3)

### Bonus Features 
- **Age Validation**: Must be 18+ years old
- **Password Strength Meter**: Visual indicator of password complexity
- **Responsive Design**: Mobile-friendly with Tailwind CSS
- **Beautiful UI**: Gradients, shadows, and smooth animations
- **Icons**: Lucide React icons for enhanced UX
- **Error Messages**: Clear, contextual error messaging
- **Data Persistence**: Form data preserved when navigating back

##  Tech Stack

- **React 18** - UI library with hooks for state management
- **Vite** - Next-generation build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **JavaScript (ES6+)** - Modern JavaScript features

##  Project Structure
![](image.png)

### Screenshort
## personal info
![](image-1.png)
## Account Detail
![](image-2.png)

## Review your info
![](image-3.png)
