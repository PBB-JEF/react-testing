📘 README.md
markdown
# 🎨 React Task Manager & API Explorer

A responsive React application built with Vite and Tailwind CSS that demonstrates component architecture, state management, hooks usage, and API integration.

📸 Screenshots
Add screenshots of your app here:

![alt text](<Screenshots/Screenshot from 2025-10-17 00-46-13.png>)
 ![alt text](<Screenshots/Screenshot from 2025-10-17 00-47-33.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 08-46-40.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 08-49-31.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 11-21-08.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 12-10-01.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 12-10-50.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 12-17-58.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 13-25-19.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 13-27-10.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 13-40-40.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 13-51-36.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 14-00-20.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 14-00-30.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 14-01-31.png>)
 ![alt text](<Screenshots/Screenshot from 2025-10-17 14-03-32.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 14-04-19.png>) 
 ![alt text](<Screenshots/Screenshot from 2025-10-17 14-04-40.png>)



---

## 🚀 Features

- ✅ Reusable UI components: Button, Card, Navbar, Footer
- ✅ Layout component with shared structure
- ✅ Task Manager with add/edit/delete/filter functionality
- ✅ Theme switcher using Tailwind dark mode
- ✅ Custom hook: `useLocalStorage` for task persistence
- ✅ Public API integration (JSONPlaceholder)
- ✅ Pagination and search for API data
- ✅ Responsive design with Tailwind CSS
- ✅ Custom animations and transitions


📂 Project Structure

my-app/
├── public/                      # Static assets (favicon, etc.)
├── Screenshots/                # Screenshots for README
├── src/                        # Source code
│   ├── api/                    # Mock API functions
│   │   └── studentApi.js
│   ├── components/             # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   └── Navbar.jsx
│   ├── context/                # Theme context
│   │   └── ThemeContext.jsx
│   ├── hooks/                  # Custom hooks
│   │   └── useLocalStorage.js
│   ├── pages/                  # Page-level views
│   │   ├── About.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── PublicData.jsx
│   │   └── TaskManager.jsx
│   ├── App.jsx                 # Main app with routing
│   └── main.jsx                # Entry point with ThemeProvider
├── index.html                  # Vite HTML template
├── package.json                # Project metadata and dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── eslint.config.js            # ESLint configuration
├── jsconfig.json               # JS path aliases (optional)
├── README.md                   # Project documentation
└── node_modules/               # Installed dependencies


---

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
2. Install Dependencies
bash
npm install
3. Start the Development Server
bash
npm run dev
Open http://localhost:5173 in your browser.




🌐 Deployment
This app is deployed on Vercel (or Netlify/GitHub Pages).

🔗 Live Demo



Home page

Task Manager

Public API page

Dark mode toggle

📚 Technologies Used
React + Vite

Tailwind CSS v4

React Router

JSONPlaceholder API

Custom Hooks (useLocalStorage)

Context API

✅ Assignment Checklist
[x] Project setup with Vite + Tailwind

[x] Component architecture

[x] State management with hooks

[x] Public API integration

[x] Tailwind styling and dark mode

[x] Responsive design

[x] Deployment and README

👨‍🏫 Instructor Notes
This project was submitted as part of Week 3: React.js, JSX, and Tailwind CSS – Mastering Front-End Development. All tasks have been completed and verified.


## Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Router Documentation](https://reactrouter.com/) 


📄 License
This project is for educational purposes only.
used mock data for backend

📘 week_3_react_assignment
📦 Project Type
Frontend Web Application built with React.js, Vite, and Tailwind CSS.

📝 Project Description
This project is part of the Week 3 assignment for mastering front-end development using React and Tailwind CSS. It demonstrates component-based architecture, state management with hooks, theme switching, and public API integration. The app includes a task manager and a public data explorer with pagination and search functionality.

🚀 Key Features
✅ Reusable Components: Button, Navbar, Footer, Layout, Card

✅ Task Manager: Add, complete, delete, and filter tasks

✅ Custom Hook: useLocalStorage for persistent task data

✅ Theme Switcher: Light/dark mode using Tailwind’s dark class

✅ Public API Integration: Fetch posts from JSONPlaceholder

✅ Search & Pagination: Filter and navigate API results

✅ Responsive Design: Mobile-first layout with Tailwind

✅ Animations: Smooth transitions and hover effects

🛠️ Installation Instructions
Clone the repository

bash
git clone https://github.com/YOUR_USERNAME/week_3_react_assignment.git
cd week_3_react_assignment
Install dependencies

bash
npm install
Start the development server

bash
npm run dev
Open your browser at http://localhost:5173

📖 Usage Instructions
Navigate between pages using the Navbar:

/ → Home

/about → About

/tasks → Task Manager

/public → Public API Explorer

Use the theme toggle in the Navbar to switch between light and dark mode.

On the Tasks page:

Add a task

Click to mark as complete

Delete tasks

Filter by All, Active, Completed

On the Public page:

View posts from JSONPlaceholder

Search by title

Use pagination to browse more posts

🧰 Technologies Used
React.js (with JSX)

Vite (for fast development)

Tailwind CSS v4

React Router

Heroicons (for theme icons)

JSONPlaceholder API

Custom Hooks & Context API

Let me know if you want to add screenshots, deployment instructions, or a license section next!

add api documentation
Here’s a clean and developer-friendly API Documentation section you can add to your README.md for your project week_3_react_assignment. It covers both your mock student API and the public API integration via JSONPlaceholder.

📡 API Documentation
🔧 1. Mock Student API
This API simulates basic CRUD operations for student data using in-memory JavaScript objects.

Base: src/api/studentApi.js
Endpoints
Function	Description	Parameters	Returns
fetchStudents()	Get all students	None	Array<Student>
createStudent(data)	Add a new student	{ name, age }	Student
updateStudent(id, data)	Update student by ID	id, { name, age }	Student
deleteStudent(id)	Delete student by ID	id	true or undefined
Student Object Format
js
{
  _id: "1",
  name: "Alice",
  age: 20
}
⚠️ This mock API does not persist data across page reloads.

🌐 2. Public API – JSONPlaceholder
This app fetches posts from the JSONPlaceholder REST API.

Endpoint Used
Code
GET https://jsonplaceholder.typicode.com/posts?_limit=10&_page={page}
Features
Pagination: 10 posts per page using _limit and _page

Search: Filters posts by title using client-side filtering

Loading State: Displays spinner or message while fetching

Error Handling: Displays fallback message if fetch fails

Post Object Format
json
{
  "userId": 1,
  "id": 1,
  "title": "sunt aut facere repellat provident occaecati",
  "body": "quia et suscipit..."
}