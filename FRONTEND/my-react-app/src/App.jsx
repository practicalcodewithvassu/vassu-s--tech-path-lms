import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Signup from './Signup';
import Login from './login';
import Dashboard from './Dashboard';
import HtmlCourse from './HtmlCourse';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signup" />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/course/Html" element={<HtmlCourse/>} />
    </Routes>
  );
}

export default App;