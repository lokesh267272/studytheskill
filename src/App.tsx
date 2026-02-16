import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/MainLayout';
import { COURSES } from './courses/registry';

export default function App() {
  return (
    <Router>
      <Routes>
        {COURSES.map(course => (
          <React.Fragment key={course.id}>
            <Route path={course.basePath} element={<MainLayout />}>
              <Route
                index
                element={<Navigate to={`${course.basePath}/${course.modules[0].topics[0].slug}`} replace />}
              />
              <Route path=":topicSlug" element={<course.TopicPageComponent />} />
            </Route>
          </React.Fragment>
        ))}

        {/* Default Redirect to first course */}
        <Route path="/" element={<Navigate to={COURSES[0].basePath} replace />} />
      </Routes>
    </Router>
  );
}