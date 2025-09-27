import React from 'react'
import { ChevronDown } from 'lucide-react'

const CurrencyInput = ({ 
  variant = 'base', 
  amount, 
  currency, 
  currencies, 
  onAmountChange, 
  onCurrencyChange,
  readOnly = false 
}) => {
  const baseStyles = "block w-full rounded-md border border-gray-300 shadow-sm focus:border-primary focus:ring-1 focus:ring-primary"
  const variantStyles = {
    base: "bg-white",
    target: readOnly ? "bg-gray-50" : "bg-white"
  }

  return (
    <div className="space-y-3">
      {/* Amount Input */}
      <div className="relative">
        <input
          type="number"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          placeholder="Enter amount"
          readOnly={readOnly}
          className={`${baseStyles} ${variantStyles[variant]} px-3 py-3 text-lg font-medium ${
            readOnly ? 'cursor-not-allowed' : ''
          }`}
          step="0.01"
          min="0"
        />
      </div>

      {/* Currency Select */}
      <div className="relative">
        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          className={`${baseStyles} ${variantStyles[variant]} px-3 py-2 pr-8 appearance-none`}
        >
          {Object.entries(currencies).map(([code, info]) => (
            <option key={code} value={code}>
              {info.symbol} {code} - {info.name}
            </option>
          ))}
        </select>
        <ChevronDown 
          size={16} 
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary pointer-events-none" 
        />
      </div>
    </div>
  )
}

export default CurrencyInput