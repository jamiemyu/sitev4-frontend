import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/shared/Layout';
import About from './pages/coaching/about/About';
import Plans from './pages/coaching/plans/Plans';
import Contact from './pages/coaching/contact/Contact';
import Testimonials from './pages/coaching/testimonials/Testimonials';
import Home from './pages/home/Home';
import Resume from './pages/resume/Resume';
import { PathName } from './components/shared/NavigationModel';

import './App.css'


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path={PathName.PATH_NAME_HOME} element={<Home />} />
          <Route path={PathName.PATH_NAME_RESUME} element={<Resume />} />
          <Route path={PathName.PATH_NAME_ABOUT} element={<About />} />
          <Route path={PathName.PATH_NAME_PLAN_OPTIONS} element={<Plans />} />
          <Route path={PathName.PATH_NAME_TESTIMONIALS} element={<Testimonials />} />
          <Route path={PathName.PATH_NAME_CONTACT} element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
