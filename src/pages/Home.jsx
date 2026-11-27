import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Database, 
  Code2, 
  Sparkles,
  BookOpen
} from 'lucide-react';

/**
 * Home Component:
 * Dashboard home page with welcome message, feature overview cards,
 * and quick routing jump to Tasks.
 */
export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-indigo-100 mb-4 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome to your Task Management Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl mb-3">
            Manage your daily tasks with confidence and clarity.
          </h1>
          <p className="text-indigo-100 text-base leading-relaxed mb-6">
            This workspace demonstrates modern React concepts including nested routing with 
            <code className="mx-1 px-1.5 py-0.5 rounded bg-white/20 font-mono text-xs text-white">react-router-dom</code>, 
            asynchronous API fetching via <code className="mx-1 px-1.5 py-0.5 rounded bg-white/20 font-mono text-xs text-white">JSONPlaceholder</code>, 
            and dynamic state management.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/tasks"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <span>View Tasks Table</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Decorative background shape */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
            <Database className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-1">Live API Data</h3>
          <p className="text-sm text-slate-500">
            Fetches 200 real-time todos directly from the JSONPlaceholder REST API endpoint.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-1">Status Tracking</h3>
          <p className="text-sm text-slate-500">
            Easily distinguish between Completed and Pending items with color-coded status badges.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
            <Code2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg mb-1">React Router & Outlet</h3>
          <p className="text-sm text-slate-500">
            Single Page Application navigation with active sidebar highlights and shared layout.
          </p>
        </div>
      </div>

      {/* Beginner Explanation Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">Key React Concepts In This Project</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="font-semibold text-slate-800 mb-1">1. &lt;Outlet /&gt; from React Router</p>
            <p>
              Acts as a placeholder inside <code className="text-indigo-600 font-mono text-xs">Layout.jsx</code>. 
              When you click on &quot;Home&quot; or &quot;Tasks&quot;, React Router swaps in the correct page component right inside the outlet without reloading the page.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="font-semibold text-slate-800 mb-1">2. NavLink with `end` prop</p>
            <p>
              <code className="text-indigo-600 font-mono text-xs">NavLink</code> provides an <code className="text-indigo-600 font-mono text-xs">isActive</code> boolean. 
              Adding <code className="text-indigo-600 font-mono text-xs">end</code> to the Home link ensures it only highlights when you are strictly on the home path (<code className="text-indigo-600 font-mono text-xs">/</code>).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="font-semibold text-slate-800 mb-1">3. useEffect & async/await</p>
            <p>
              Used in <code className="text-indigo-600 font-mono text-xs">Tasks.jsx</code> to fetch todos when the component mounts. The empty dependency array <code className="text-indigo-600 font-mono text-xs">[]</code> guarantees the API request runs only once.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="font-semibold text-slate-800 mb-1">4. useState & .map() Rendering</p>
            <p>
              Tasks are saved in state (<code className="text-indigo-600 font-mono text-xs">tasks</code>). We iterate over them with <code className="text-indigo-600 font-mono text-xs">tasks.map()</code> to render each table row with an ID, Title, and Status.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
