import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import PageOne from './pages/pageOne';
import PageTwo from './pages/PageTow';

export default function App(){
  return (
    <div style={{ padding: 20 }}>
      <nav>
        <Link to="/">Page One</Link> | <Link to="/second">Page Two</Link>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<PageOne />} />
        <Route path="/second" element={<PageTwo />} />
      </Routes>
    </div>
  );
}