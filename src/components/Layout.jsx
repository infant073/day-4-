import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Sparkles } from 'lucide-react';

/**
 * Layout Component:
 * Acts as the master frame for the app.
 * - Sidebar on the left with navigation links.
 * - <Outlet /> in the main area renders whichever page route matches.
 * - NavLink automatically injects `isActive` into the className function,
 *   making it easy to highlight the current active page!
 */
export default function Layout() {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* 1. Left Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl flex-shrink-0">
        {/* Brand / Logo */}
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-wide">TaskSpace</h1>
            <p className="text-xs text-slate-400">Workspace Dashboard</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Menu
          </div>

          {/* 
            Home Link:
            Note the `end` prop:
            Because '/' is a prefix of all routes, `end` ensures
            it is ONLY highlighted when the exact pathname is '/'!
          */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 translate-x-1'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
            <span>Home</span>
          </NavLink>

          {/* Tasks Link */}
          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 translate-x-1'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <CheckSquare className="w-5 h-5 flex-shrink-0" />
            <span>Tasks</span>
          </NavLink>
        </nav>

        {/* User / Workspace Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-500/30">
              TM
            </div>
            <div className="text-xs">
              <p className="font-medium text-slate-200">React Workspace</p>
              <p className="text-slate-400">v1.0.0 • Vite + Tailwind</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-slate-500">Workspace /</span>
            <span className="text-sm font-semibold text-slate-800">Task Management</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              <span className="w-1.5 h-1.5 mr-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Live Connected
            </span>
          </div>
        </header>

        {/* Page Content injected via Outlet */}
        <main className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            {/* The child route element (Home or Tasks) will be rendered here! */}
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
