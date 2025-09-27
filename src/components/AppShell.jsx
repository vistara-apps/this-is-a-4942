import React from 'react'
import { Github, ExternalLink } from 'lucide-react'

const AppShell = ({ children, variant = 'default' }) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-xl font-bold text-text-primary">
                RateGuard
              </div>
              <div className="ml-3 px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded">
                BETA
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-text-secondary hover:text-text-primary">
                Features
              </a>
              <a href="#pricing" className="text-text-secondary hover:text-text-primary">
                Pricing
              </a>
              <a href="#docs" className="text-text-secondary hover:text-text-primary">
                API Docs
              </a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-text-secondary hover:text-text-primary">
                <Github size={20} />
              </button>
              <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors">
                Get API Key
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-100 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-lg font-semibold text-text-primary mb-2">
                RateGuard
              </div>
              <p className="text-text-secondary text-sm">
                Real-time, reliable currency exchange rates for global builders.
                Built with developers in mind.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Product</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">Features</a></li>
                <li><a href="#" className="hover:text-text-primary">Pricing</a></li>
                <li><a href="#" className="hover:text-text-primary">API Reference</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><a href="#" className="hover:text-text-primary">Documentation</a></li>
                <li><a href="#" className="hover:text-text-primary">Contact</a></li>
                <li><a href="#" className="hover:text-text-primary">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-text-secondary">
            © 2024 RateGuard. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell