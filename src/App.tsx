import { Code2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import PricingPlans from './components/PricingPlans';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Code2 className="h-8 w-8 text-teal-600" />
              <span className="text-xl font-bold text-gray-900">TechSolutions</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#servicios" className="text-gray-700 hover:text-teal-600 transition-colors">Servicios</a>
              <a href="#planes" className="text-gray-700 hover:text-teal-600 transition-colors">Planes</a>
              <a href="#caracteristicas" className="text-gray-700 hover:text-teal-600 transition-colors">Características</a>
              <a href="#contacto" className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                Contactar
              </a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <a href="#servicios" className="block text-gray-700 hover:text-teal-600 transition-colors">Servicios</a>
              <a href="#planes" className="block text-gray-700 hover:text-teal-600 transition-colors">Planes</a>
              <a href="#caracteristicas" className="block text-gray-700 hover:text-teal-600 transition-colors">Características</a>
              <a href="#contacto" className="block bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors text-center">
                Contactar
              </a>
            </div>
          </div>
        )}
      </nav>

      <Hero />
      <Services />
      <PricingPlans />
      <Features />
      <Footer />
    </div>
  );
}

export default App;
