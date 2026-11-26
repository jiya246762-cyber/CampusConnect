# CampusConnect - Announcements & Notice Feed

## About the Project

CampusConnect is a responsive React.js application designed to help students stay updated with important campus announcements.

Students can view, search, filter, sort, add, edit and delete announcements.

## Features

- Responsive dashboard.
- Announcement cards.
- Category-based filtering.
- Search announcements.
- Sort notices by date.
- Mark notices as read or unread.
- Mark all notices as read.
- Read and unread statistics.
- Add new announcements.
- Edit existing announcements.
- Delete announcements with confirmation.
- View announcement details in a popup.
- Local Storage data persistence.
- Toast success notifications.
- Empty search results message.

## Technologies Used

- HTML
- CSS
- JavaScript
- React.js
- Vite
- Browser Local Storage

## React Concepts Used

- Functional Components
- Props
- useState
- useEffect
- Array map()
- Array filter()
- Array sort()
- Conditional Rendering
- Event Handling

## Component Structure

- App.jsx: Main application and state management.
- Header.jsx: Navigation bar.
- NoticeCard.jsx: Individual announcement card.
- NoticeModal.jsx: Announcement details popup.
- App.css: Main application styling.
- index.css: Global styling.
- main.jsx: React application entry point.

## Learning Reflection

### 1. What was the most challenging concept while learning React state/hooks?

Understanding useState and useEffect was challenging initially.

I learned how state changes update the user interface and how useEffect can save application data in Local Storage.

### 2. How did you structure your components to keep your code organized?

I divided the application into reusable components.

Header.jsx handles navigation, NoticeCard.jsx displays announcements, and NoticeModal.jsx displays announcement details.

App.jsx manages the application state and connects all components.

This structure makes the project easier to maintain and understand.

## How to Run the Project

1. Clone the repository.
2. Open the project in VS Code.
3. Run npm install.
4. Run npm run dev.
5. Open the local development URL.

## Deployment

Deployed using Netlify.

Live Website: Add your deployed URL here.

GitHub Repository: Add your GitHub repository link here.