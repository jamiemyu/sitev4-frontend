import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/shared/Layout';
import Home from './pages/home/Home';
import Plans from './pages/plans/Plans';
import Contact from './pages/contact/Contact';

import './App.css'


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coaching/plans" element={<Plans />} />
          <Route path="/coaching/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
