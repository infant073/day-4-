# 📋 Task Management Workspace

A beginner-friendly React application built with **React 19**, **Vite**, **Tailwind CSS**, and **React Router v7**.

---

## 🚀 Features

- **Sidebar Navigation:** Seamless navigation between **Home** and **Tasks**.
- **Active Route Highlighting:** Home and Tasks links highlight when active using `<NavLink>` and the `end` prop.
- **Master Layout with `<Outlet />`:** Persistent sidebar and top header frame while switching page content smoothly.
- **REST API Integration:** Real-time task data fetched from [JSONPlaceholder Todos API](https://jsonplaceholder.typicode.com/todos).
- **Asynchronous State Management:** Utilizes `useEffect`, `useState`, `fetch()`, and `async/await` with loading and error states.
- **Interactive Tasks Table:** Displays tasks with **ID**, **Task Title**, and **Status** (`Completed` / `Pending`) using color-coded badges.
- **Search & Filter:** Easily filter tasks by status (All, Completed, Pending) or search by title.

---

## 📁 Project Structure

```
day(4)/
├── src/
│   ├── components/
│   │   └── Layout.jsx       # Persistent frame with sidebar & <Outlet />
│   ├── pages/
│   │   ├── Home.jsx         # Welcome dashboard & key concepts
│   │   └── Tasks.jsx        # API fetch, state, and tasks table
│   ├── App.jsx              # BrowserRouter & Route configuration
│   ├── index.css            # Tailwind CSS imports
│   └── main.jsx             # React entry point
├── package.json
└── vite.config.js
```

---

## 🧠 Key React Concepts Explained for Beginners

### 1. Client-Side Routing with `react-router-dom`
Traditional websites reload the whole page when clicking a link. React Router enables **Single Page Applications (SPA)** where URL changes dynamically render new components without reloading:
- `<BrowserRouter>`: Wraps the app to listen to URL changes.
- `<Routes>` and `<Route>`: Maps a URL path (e.g. `/` or `/tasks`) to a component (`<Home />` or `<Tasks />`).

### 2. The `<Outlet />` Component
In `Layout.jsx`, `<Outlet />` acts as a placeholder. Whatever route matches inside the parent route gets automatically inserted into this spot. This avoids repeating the sidebar on every page!

### 3. Highlighting the Active NavLink
`<NavLink>` checks whether the current URL matches its `to` attribute:
```jsx
<NavLink
  to="/"
  end
  className={({ isActive }) =>
    isActive ? 'bg-indigo-600 text-white' : 'text-slate-300'
  }
>
  Home
</NavLink>
```
> **Why `end`?** In React Router, `/` is the beginning of all paths (e.g. `/tasks` starts with `/`). Adding `end` guarantees the Home button is only highlighted when the URL is exactly `/`.

### 4. Fetching Data with `useEffect` and `async/await`
```jsx
useEffect(() => {
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://jsonplaceholder.typicode.com/todos');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchTasks();
}, []); // Empty [] means this runs once when the component first appears
```

### 5. Rendering with `.map()` and Conditional Badges
We loop through the `tasks` array using JavaScript's `.map()` to generate a table row for each item:
```jsx
{tasks.map((task) => (
  <tr key={task.id}>
    <td>#{task.id}</td>
    <td>{task.title}</td>
    <td>
      {task.completed ? (
        <span className="text-emerald-700 bg-emerald-100">Completed</span>
      ) : (
        <span className="text-amber-700 bg-amber-100">Pending</span>
      )}
    </td>
  </tr>
))}
```

---

## 🛠️ Getting Started Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📤 Pushing to GitHub

To push this repository to your GitHub account:

1. Create a new repository on [GitHub](https://github.com/new) (e.g., named `task-management-workspace`).
2. Run the following commands in this directory:

```bash
git add .
git commit -m "feat: complete Task Management Workspace with React Router & Tailwind"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO_NAME>.git
git push -u origin main
```
