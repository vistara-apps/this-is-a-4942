import React from 'react'
import { TrendingUp, Clock } from 'lucide-react'

const RateDisplay = ({ 
  variant = 'small', 
  fromCurrency, 
  toCurrency, 
  rate, 
  amount, 
  result, 
  lastUpdated 
}) => {
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    }).format(amount)
  }

  if (variant === 'large') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp size={20} className="text-accent" />
            <span className="font-medium text-text-primary">Exchange Rate</span>
          </div>
          <div className="text-2xl font-bold text-text-primary">
            1 {fromCurrency} = {rate.toFixed(6)} {toCurrency}
          </div>
        </div>
        
        {amount && result && (
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="text-center">
              <div className="text-lg text-text-secondary">
                {formatCurrency(amount, fromCurrency)}
              </div>
              <div className="text-2xl font-bold text-text-primary my-2">
                = {formatCurrency(result, toCurrency)}
              </div>
              <div className="text-sm text-text-secondary">
                Rate: {rate.toFixed(6)}
              </div>
            </div>
          </div>
        )}
        
        {lastUpdated && (
          <div className="flex items-center justify-center space-x-1 text-xs text-text-secondary">
            <Clock size={12} />
            <span>Updated {lastUpdated.toLocaleTimeString()}</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
      <span className="text-sm text-text-secondary">
        1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
      </span>
      <TrendingUp size={16} className="text-accent" />
    </div>
  )
}

export default RateDisplay