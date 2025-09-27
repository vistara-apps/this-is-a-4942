import React from 'react'

// This component is now replaced by the service class
// Keeping for reference but not used in the app
const ExchangeRateService = () => {
  return (
    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
      <p className="text-yellow-700 text-sm">
        This component has been refactored into a service class. 
        See /src/services/ExchangeRateService.js
      </p>
    </div>
  )
}

export default ExchangeRateService