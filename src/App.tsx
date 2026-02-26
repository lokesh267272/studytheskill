import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/MainLayout';
import { COURSES } from './courses/registry';
import LandingPage from './pages/LandingPage';

const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="text-center">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm text-slate-500 font-mono">Loading...</p>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Course Pages */}
        {COURSES.map(course => (
          <React.Fragment key={course.id}>
            <Route path={course.basePath} element={<MainLayout />}>
              <Route
                index
                element={<Navigate to={`${course.basePath}/${course.modules[0].topics[0].slug}`} replace />}
              />
              <Route path=":topicSlug" element={
                <Suspense fallback={<PageLoader />}>
                  <course.TopicPageComponent />
                </Suspense>
              } />
            </Route>
          </React.Fragment>
        ))}
      </Routes>
    </Router>
  );
}