import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/shared/Layout';
import Home from './pages/home/Home';
import About from './pages/coaching/about/About';
import Plans from './pages/coaching/plans/Plans';
import Contact from './pages/coaching/contact/Contact';

import './App.css'


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coaching/about" element={<About />} />
          <Route path="/coaching/plans" element={<Plans />} />
          <Route path="/coaching/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
