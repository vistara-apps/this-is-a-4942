import React, { useState } from 'react'
import { CheckCircle, AlertCircle, Settings, Key } from 'lucide-react'
import { useExchangeRate } from '../context/ExchangeRateContext'

const ProviderSelector = () => {
  const { activeProvider, setActiveProvider, exchangeService } = useExchangeRate()
  const [apiKeys, setApiKeys] = useState({})
  const [testResults, setTestResults] = useState({})
  const [testing, setTesting] = useState({})

  const providers = Object.entries(exchangeService.providers).map(([key, config]) => ({
    id: key,
    ...config
  }))

  const handleProviderTest = async (providerId) => {
    setTesting(prev => ({ ...prev, [providerId]: true }))
    
    try {
      const result = await exchangeService.getExchangeRates('USD', providerId)
      setTestResults(prev => ({
        ...prev,
        [providerId]: { success: true, message: 'Connection successful', data: result }
      }))
    } catch (error) {
      setTestResults(prev => ({
        ...prev,
        [providerId]: { success: false, message: error.message }
      }))
    } finally {
      setTesting(prev => ({ ...prev, [providerId]: false }))
    }
  }

  const handleApiKeyChange = (providerId, apiKey) => {
    setApiKeys(prev => ({ ...prev, [providerId]: apiKey }))
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Provider Configuration
        </h2>
        <p className="text-text-secondary">
          Configure and test your exchange rate providers
        </p>
      </div>

      <div className="space-y-4">
        {providers.map((provider) => (
          <div key={provider.id} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id={provider.id}
                    name="provider"
                    checked={activeProvider === provider.id}
                    onChange={() => setActiveProvider(provider.id)}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300"
                  />
                  <label htmlFor={provider.id} className="font-medium text-text-primary">
                    {provider.name}
                  </label>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  provider.isActive 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {provider.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">
                  Priority: {provider.priority}
                </span>
                <Settings size={16} className="text-text-secondary" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Base URL
                </label>
                <input
                  type="text"
                  value={provider.baseUrl}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-text-secondary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  <Key size={16} className="inline mr-1" />
                  API Key {provider.id === 'frankfurter' ? '(Not Required)' : '(Optional)'}
                </label>
                <input
                  type="password"
                  value={apiKeys[provider.id] || ''}
                  onChange={(e) => handleApiKeyChange(provider.id, e.target.value)}
                  placeholder={provider.id === 'frankfurter' ? 'No API key needed' : 'Enter your API key'}
                  disabled={provider.id === 'frankfurter'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-primary focus:border-primary disabled:bg-gray-50"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => handleProviderTest(provider.id)}
                disabled={testing[provider.id]}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span>{testing[provider.id] ? 'Testing...' : 'Test Connection'}</span>
                {testing[provider.id] && (
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                )}
              </button>

              {testResults[provider.id] && (
                <div className="flex items-center space-x-2">
                  {testResults[provider.id].success ? (
                    <>
                      <CheckCircle size={16} className="text-green-600" />
                      <span className="text-sm text-green-700">
                        {testResults[provider.id].message}
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertCircle size={16} className="text-red-600" />
                      <span className="text-sm text-red-700">
                        {testResults[provider.id].message}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>

            {testResults[provider.id]?.success && testResults[provider.id]?.data && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                <div className="text-sm text-green-700">
                  <strong>Sample Rate:</strong> 1 USD = {
                    testResults[provider.id].data.rates.EUR?.toFixed(4) || 'N/A'
                  } EUR
                </div>
                <div className="text-xs text-green-600 mt-1">
                  Provider: {testResults[provider.id].data.provider} | 
                  Timestamp: {new Date(testResults[provider.id].data.timestamp).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Provider Configuration Tips</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• <strong>ExchangeRate-API:</strong> Free tier provides 1,500 requests/month</li>
          <li>• <strong>Frankfurter:</strong> Free, open-source, no API key required</li>
          <li>• Providers are automatically tried in priority order with fallback</li>
          <li>• Cache reduces API calls and improves response times</li>
        </ul>
      </div>
    </div>
  )
}

export default ProviderSelector