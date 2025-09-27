import React, { createContext, useContext, useState, useEffect } from 'react'
import ExchangeRateService from '../services/ExchangeRateService'

const ExchangeRateContext = createContext()

export const useExchangeRate = () => {
  const context = useContext(ExchangeRateContext)
  if (!context) {
    throw new Error('useExchangeRate must be used within ExchangeRateProvider')
  }
  return context
}

export const ExchangeRateProvider = ({ children }) => {
  const [rates, setRates] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [activeProvider, setActiveProvider] = useState('exchangerate-api')
  
  const exchangeService = new ExchangeRateService()

  const fetchRates = async (baseCurrency = 'USD') => {
    setLoading(true)
    setError(null)
    
    try {
      const rateData = await exchangeService.getExchangeRates(baseCurrency, activeProvider)
      setRates(prev => ({
        ...prev,
        [baseCurrency]: rateData
      }))
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message)
      console.error('Error fetching rates:', err)
    } finally {
      setLoading(false)
    }
  }

  const convertCurrency = (amount, fromCurrency, toCurrency) => {
    if (!rates[fromCurrency]) {
      throw new Error(`No rates available for ${fromCurrency}`)
    }
    
    const rate = rates[fromCurrency].rates[toCurrency]
    if (!rate) {
      throw new Error(`No rate available for ${fromCurrency} to ${toCurrency}`)
    }
    
    return amount * rate
  }

  const getRate = (fromCurrency, toCurrency) => {
    if (!rates[fromCurrency]) return null
    return rates[fromCurrency].rates[toCurrency]
  }

  const value = {
    rates,
    loading,
    error,
    lastUpdated,
    activeProvider,
    setActiveProvider,
    fetchRates,
    convertCurrency,
    getRate,
    exchangeService
  }

  return (
    <ExchangeRateContext.Provider value={value}>
      {children}
    </ExchangeRateContext.Provider>
  )
}