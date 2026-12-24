import { BrowserRouter as Router, Navigate, Outlet, Routes, Route } from 'react-router-dom';
import Layout from './components/shared/Layout';
import About from './pages/coaching/about/About';
import CoachingHome from './pages/coaching/home/CoachingHome';
import Home from './pages/home/Home';
import Resume from './pages/resume/Resume';
import { PathName } from './components/shared/NavigationModel';

import './App.css'


function App() {
  return (
    <Router>
      <Routes>
        {/* Coaching pages bring their own header and footer. */}
        <Route path={PathName.PATH_NAME_COACHING} element={<CoachingHome />} />
        <Route path={PathName.PATH_NAME_COACHING_ABOUT} element={<About />} />
        {/* Plans and booking used to be separate pages. Keep their old links working. */}
        <Route path={PathName.PATH_NAME_PLAN_OPTIONS} element={<Navigate to={`${PathName.PATH_NAME_COACHING}#plans`} replace />} />
        <Route path={PathName.PATH_NAME_CONTACT} element={<Navigate to={`${PathName.PATH_NAME_COACHING}#book`} replace />} />
        {/* TODO: Bring back the Testimonials page once testimonials.json has real reviews. */}
        <Route path={PathName.PATH_NAME_TESTIMONIALS} element={<Navigate to={PathName.PATH_NAME_COACHING} replace />} />

        <Route element={<Layout><Outlet /></Layout>}>
          <Route path={PathName.PATH_NAME_HOME} element={<Home />} />
          <Route path={PathName.PATH_NAME_RESUME} element={<Resume />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
