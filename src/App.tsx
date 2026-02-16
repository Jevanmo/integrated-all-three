import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProofPage } from './pages/ProofPage';

function Layout() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <ResumeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/proof" element={<ProofPage />} />
            <Route path="/preview" element={<PreviewPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ResumeProvider>
  );
}

export default App;
