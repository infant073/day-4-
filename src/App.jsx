import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Tasks from './pages/Tasks';

/**
 * App Component:
 * Sets up client-side routing using react-router-dom.
 * - BrowserRouter: Wraps the entire application to enable routing.
 * - Routes & Route: Defines which component renders for each URL path.
 * - Nested Routes: <Layout> is the parent route, while <Home> (index)
 *   and <Tasks> are children rendered inside <Layout /> via <Outlet />.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent Route with common Layout */}
        <Route path="/" element={<Layout />}>
          {/* Index Route renders Home when path is strictly "/" */}
          <Route index element={<Home />} />
          
          {/* Child Route renders Tasks when path is "/tasks" */}
          <Route path="tasks" element={<Tasks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
