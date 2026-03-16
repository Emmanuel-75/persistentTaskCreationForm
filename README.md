# Task Manager App

A React app for creating and managing tasks using localStorage. Demonstrates controlled components, form validation, conditional rendering, toast notifications, and responsive Tailwind UI. Fully frontend-driven, ready for backend API integration if needed.

## Features

### Controlled Form Input
Task title input is a controlled component using useState, keeping the input value synced with state.
### Form Validation
Empty input is validated. Users see a red error message if they try to submit without entering a title.
### Task Storage & Logging
Tasks are stored in localStorage and updated in real-time. Each task object follows:
- { 
  "id": number, 
  "title": string, 
  "completed": false, 
  "createdAt": string 
}
### Temporary Messages
Displays success or error messages for 2 seconds after task creation or deletion.
### Event Handling
- onChange updates input state
- onSubmit handles task creation
- Delete button removes tasks from state and localStorage
### Tailwind CSS Styling
- Rounded input fields and task cards
- Centered, responsive layout
- Shadows, hover effects, and smooth transitions

## Tech Stack
- React
- JavaScript (ES6+)
- Tailwind CSS
- Vite

## Purpose
- Practice controlled components and useState
- Implement form validation and temporary feedback messages
- Structure JSON-like task objects for API-ready design
- Build responsive, interactive UI with Tailwind

## How to Use

Download the file and run `npm run dev` in the terminal or Tap on the live link associated with this folder