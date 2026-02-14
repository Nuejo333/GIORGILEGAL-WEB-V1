import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock } from 'lucide-react';
import Home from './components/Home';
import BooksPage from './components/BooksPage';
import PodcastsPage from './components/PodcastsPage';
import BlogPage from './components/BlogPage';
import Footer from './components/Footer';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import { DataProvider } from './contexts/DataContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && location.state && (location.state as any).scrollTo) {
        const id = (location.state as any).scrollTo;
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    } else if (location.pathname !== '/') {
        window.scrollTo(0, 0);
    }
  }, [location]);

  const handleNavigation = (id: string) => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
    } else {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/admin';

  if (!mounted) return null;

  return (
    <div className="bg-paper min-h-screen text-ink overflow-hidden selection:bg-neutral-200 selection:text-black flex flex-col">
      {/* Header - Hide on auth pages for cleaner look */}
      {!isAuthPage && (
        <nav className={`fixed top-0 left-0 w-full z-50 px-6 py-6 transition-colors duration-300 ${isMenuOpen ? 'text-ink' : 'mix-blend-difference text-white'}`}>
            <div className="flex justify-between items-center max-w-7xl mx-auto">
            <Link to="/" className="font-serif text-lg tracking-tight font-bold cursor-pointer hover:opacity-80 transition-opacity">
                GIORGI LEGAL
            </Link>
            
            <div className="flex items-center gap-6">
                {/* Admin Button in Navbar */}
                {!isMenuOpen && (
                   <Link to="/login" className="hover:opacity-70 transition-opacity" aria-label="Admin Login">
                      <Lock className="w-4 h-4" />
                   </Link>
                )}
                
                {!isMenuOpen && (
                    <button 
                        onClick={() => setIsMenuOpen(true)}
                        className="font-sans text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
                    >
                        Menu
                    </button>
                )}
            </div>
            </div>
        </nav>
      )}

      {/* Main Content Routes */}
      <main className="flex-grow">
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/podcasts" element={<PodcastsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            
            {/* Admin Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={
                <ProtectedRoute>
                    <AdminDashboard />
                </ProtectedRoute>
            } />
        </Routes>
      </main>

      {!isAuthPage && <Footer />}

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 bg-paper flex flex-col justify-center items-center"
          >
             <button 
               onClick={() => setIsMenuOpen(false)}
               className="absolute top-6 right-6 p-2 hover:bg-subtle rounded-full transition-colors"
             >
               <X className="w-6 h-6 text-black" />
             </button>

             <div className="flex flex-col gap-8 text-center">
                {['about', 'pacta', 'books', 'vodcast'].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavigation(item)}
                    className="font-serif text-5xl md:text-7xl text-ink hover:italic hover:text-neutral-500 transition-all cursor-pointer capitalize"
                  >
                    {item === 'pacta' ? 'Method' : item === 'vodcast' ? 'Talks' : item === 'books' ? 'Journal' : item}
                  </button>
                ))}
             </div>

             <div className="absolute bottom-12 flex flex-col items-center gap-4">
               <span className="font-sans text-xs tracking-[0.2em] text-neutral-400 uppercase">Giorgi Legal © 2025</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <DataProvider>
                <AppContent />
            </DataProvider>
        </AuthProvider>
    );
};

export default App;