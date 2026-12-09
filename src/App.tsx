import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from './layouts/MainLayout';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { GetQuote } from './pages/GetQuote';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Process } from './pages/Process';
import { ProjectDetails } from './pages/ProjectDetails';
import { Projects } from './pages/Projects';
import { ServiceDetails } from './pages/ServiceDetails';
import { Services } from './pages/Services';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetails />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="/process" element={<Process />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-a-quote" element={<GetQuote />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
