import React, { useState } from 'react'
import AppShell from './components/AppShell'
import ExchangeRateService from './components/ExchangeRateService'
import ProviderSelector from './components/ProviderSelector'
import CurrencyConverter from './components/CurrencyConverter'
import APIDemo from './components/APIDemo'
import { ExchangeRateProvider } from './context/ExchangeRateContext'

function App() {
  const [activeTab, setActiveTab] = useState('converter')

  const tabs = [
    { id: 'converter', label: 'Currency Converter', icon: '💱' },
    { id: 'providers', label: 'Provider Config', icon: '⚙️' },
    { id: 'api', label: 'API Demo', icon: '🔌' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'converter':
        return <CurrencyConverter />
      case 'providers':
        return <ProviderSelector />
      case 'api':
        return <APIDemo />
      default:
        return <CurrencyConverter />
    }
  }

  return (
    <ExchangeRateProvider>
      <AppShell>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
              RateGuard
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto">
              Real-time, reliable currency exchange rates for global builders
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-surface p-6 rounded-lg shadow-card">
              <div className="text-2xl mb-3">⚡</div>
              <h3 className="font-semibold mb-2">Real-time Rates</h3>
              <p className="text-text-secondary text-sm">
                Instant access to the latest exchange rates with intelligent caching
              </p>
            </div>
            <div className="bg-surface p-6 rounded-lg shadow-card">
              <div className="text-2xl mb-3">🔄</div>
              <h3 className="font-semibold mb-2">Multi-Provider</h3>
              <p className="text-text-secondary text-sm">
                Automatic fallback between providers ensures 99.9% uptime
              </p>
            </div>
            <div className="bg-surface p-6 rounded-lg shadow-card">
              <div className="text-2xl mb-3">🌍</div>
              <h3 className="font-semibold mb-2">Global Currencies</h3>
              <p className="text-text-secondary text-sm">
                Support for 170+ currencies with ISO 4217 compliance
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-surface rounded-lg shadow-card mb-8">
            <div className="flex border-b border-gray-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="p-6">
              {renderContent()}
            </div>
          </div>
        </div>
      </AppShell>
    </ExchangeRateProvider>
  )
}

export default App