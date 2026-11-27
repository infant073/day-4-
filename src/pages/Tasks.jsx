import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Clock, 
  Search, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';

/**
 * Tasks Page Component:
 * - Fetches tasks from https://jsonplaceholder.typicode.com/todos
 * - Uses useState for data, loading, and error states
 * - Uses useEffect with async/await for API integration
 * - Displays tasks in a clear, accessible table with ID, Task Title, and Status
 * - Includes beginner-friendly filter (All / Completed / Pending) and search
 */
export default function Tasks() {
  // 1. State declarations
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Additional user-friendly UI state (search and filter)
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'completed', 'pending'

  // 2. Fetch tasks using async/await inside a function
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);

      // Make the network request to JSONPlaceholder API
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');

      // Check if response is successful
      if (!response.ok) {
        throw new Error(`Failed to fetch tasks! Status: ${response.status}`);
      }

      // Parse JSON payload
      const data = await response.json();

      // Store in React state
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err.message || 'Something went wrong while fetching tasks');
    } finally {
      // Turn off loading spinner regardless of success or failure
      setLoading(false);
    }
  };

  // 3. useEffect to trigger fetchTasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []); // Empty dependency array: runs only once on mount

  // 4. Filtering and searching logic
  const filteredTasks = tasks.filter((task) => {
    // Filter by completion status
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && task.completed) ||
      (statusFilter === 'pending' && !task.completed);

    // Filter by search query on task title
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  // Calculate quick statistics
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Task Workspace</h1>
          <p className="text-sm text-slate-500">
            Real-time tasks fetched from <code className="text-indigo-600 font-mono text-xs">jsonplaceholder.typicode.com/todos</code>
          </p>
        </div>

        {/* Refresh Button */}
        <button
          onClick={fetchTasks}
          disabled={loading}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 active:bg-slate-100 disabled:opacity-50 transition-colors shadow-sm cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-600' : ''}`} />
          <span>Refresh Tasks</span>
        </button>
      </div>

      {/* Quick Summary Pill Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Tasks</p>
            <p className="text-2xl font-bold text-slate-800">{tasks.length}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            #
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Completed</p>
            <p className="text-2xl font-bold text-emerald-600">{completedCount}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Pending</p>
            <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Controls: Search and Filter Tabs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search task title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filter buttons */}
        <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-xl w-full md:w-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`flex-1 md:flex-none px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              statusFilter === 'all'
                ? 'bg-white text-slate-800 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`flex-1 md:flex-none px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              statusFilter === 'completed'
                ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Completed ({completedCount})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`flex-1 md:flex-none px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              statusFilter === 'pending'
                ? 'bg-amber-500 text-white shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pending ({pendingCount})
          </button>
        </div>
      </div>

      {/* Main Table Content */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* 1. Loading State */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center space-y-3">
            <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-slate-600">Loading tasks from JSONPlaceholder...</p>
          </div>
        )}

        {/* 2. Error State */}
        {!loading && error && (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-900">Failed to Load Tasks</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">{error}</p>
            <button
              onClick={fetchTasks}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* 3. Empty State (when search or filter gives 0 results) */}
        {!loading && !error && filteredTasks.length === 0 && (
          <div className="py-16 text-center text-slate-500">
            <p className="text-base font-medium">No tasks found matching your criteria.</p>
            <p className="text-xs text-slate-400 mt-1">Try clearing your search query or changing filters.</p>
          </div>
        )}

        {/* 4. Tasks Table */}
        {!loading && !error && filteredTasks.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6 w-20">ID</th>
                  <th className="py-3.5 px-6">Task Title</th>
                  <th className="py-3.5 px-6 w-40 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredTasks.map((task) => (
                  <tr 
                    key={task.id} 
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    {/* Column 1: ID */}
                    <td className="py-3.5 px-6 font-mono text-xs text-slate-500 font-semibold">
                      #{task.id}
                    </td>

                    {/* Column 2: Task Title */}
                    <td className="py-3.5 px-6 text-slate-800 font-medium capitalize">
                      {task.title}
                    </td>

                    {/* Column 3: Status (Completed / Pending) */}
                    <td className="py-3.5 px-6 text-center">
                      {task.completed ? (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200/60">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200/60">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          <span>Pending</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Footer */}
        {!loading && !error && filteredTasks.length > 0 && (
          <div className="py-3 px-6 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
            <span>Showing {filteredTasks.length} of {tasks.length} total tasks</span>
            <span>JSONPlaceholder API</span>
          </div>
        )}
      </div>
    </div>
  );
}
