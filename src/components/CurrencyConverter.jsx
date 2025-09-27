import React, { useState, useEffect } from 'react'
import { RefreshCw, ArrowRightLeft, TrendingUp } from 'lucide-react'
import { useExchangeRate } from '../context/ExchangeRateContext'
import CurrencyInput from './CurrencyInput'
import RateDisplay from './RateDisplay'

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('100')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [result, setResult] = useState(null)
  const [currentRate, setCurrentRate] = useState(null)

  const { 
    rates, 
    loading, 
    error, 
    lastUpdated, 
    fetchRates, 
    convertCurrency, 
    getRate,
    exchangeService 
  } = useExchangeRate()

  const supportedCurrencies = exchangeService.getSupportedCurrencies()

  useEffect(() => {
    fetchRates(fromCurrency)
  }, [fromCurrency])

  useEffect(() => {
    if (rates[fromCurrency] && amount && toCurrency) {
      try {
        const convertedAmount = convertCurrency(parseFloat(amount), fromCurrency, toCurrency)
        setResult(convertedAmount)
        setCurrentRate(getRate(fromCurrency, toCurrency))
      } catch (err) {
        console.error('Conversion error:', err)
        setResult(null)
        setCurrentRate(null)
      }
    }
  }, [amount, fromCurrency, toCurrency, rates])

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  const handleRefresh = () => {
    fetchRates(fromCurrency)
  }

  const formatCurrency = (amount, currency) => {
    const currencyInfo = supportedCurrencies[currency]
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Currency Converter
        </h2>
        <p className="text-text-secondary">
          Convert between currencies with real-time exchange rates
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* From Currency */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-text-primary">
              From
            </label>
            <CurrencyInput
              variant="base"
              amount={amount}
              currency={fromCurrency}
              currencies={supportedCurrencies}
              onAmountChange={setAmount}
              onCurrencyChange={setFromCurrency}
            />
          </div>

          {/* Swap Button */}
          <div className="lg:col-span-2 flex justify-center">
            <button
              onClick={handleSwapCurrencies}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              title="Swap currencies"
            >
              <ArrowRightLeft size={20} className="text-text-secondary" />
            </button>
          </div>

          {/* To Currency */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-text-primary">
              To
            </label>
            <CurrencyInput
              variant="target"
              amount={result ? result.toFixed(6) : ''}
              currency={toCurrency}
              currencies={supportedCurrencies}
              onAmountChange={() => {}} // Read-only
              onCurrencyChange={setToCurrency}
              readOnly
            />
          </div>
        </div>

        {/* Rate Display */}
        {currentRate && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <RateDisplay
              variant="large"
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              rate={currentRate}
              amount={parseFloat(amount)}
              result={result}
              lastUpdated={lastUpdated}
            />
          </div>
        )}

        {/* Control Buttons */}
        <div className="mt-6 flex justify-between items-center">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 text-text-secondary hover:text-text-primary disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span className="text-sm">Refresh Rates</span>
          </button>

          {lastUpdated && (
            <div className="text-xs text-text-secondary">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
          )}
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Quick Conversion Examples */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['EUR', 'GBP', 'JPY'].map(currency => {
          const rate = getRate(fromCurrency, currency)
          return (
            <div key={currency} className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-text-secondary">
                  1 {fromCurrency} =
                </div>
                <TrendingUp size={16} className="text-accent" />
              </div>
              <div className="text-lg font-semibold text-text-primary">
                {rate ? `${rate.toFixed(4)} ${currency}` : 'Loading...'}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CurrencyConverter