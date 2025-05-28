import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Resources from './pages/Resources';
import ClientPortal from './pages/ClientPortal';
import ServiceDetail from './pages/ServiceDetail';
import AnimationProvider from './context/AnimationContext';

function App() {
  return (
    <AnimationProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/client-portal" element={<ClientPortal />} />
          </Routes>
        </Layout>
      </Router>
    </AnimationProvider>
  );
}

export default App;