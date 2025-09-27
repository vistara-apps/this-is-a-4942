import axios from 'axios'

class ExchangeRateService {
  constructor() {
    this.cache = new Map()
    this.cacheTimeout = 5 * 60 * 1000 // 5 minutes
    
    this.providers = {
      'exchangerate-api': {
        name: 'ExchangeRate-API',
        baseUrl: 'https://api.exchangerate-api.com/v4',
        isActive: true,
        priority: 1,
        fetchRates: this.fetchFromExchangeRateAPI.bind(this)
      },
      'frankfurter': {
        name: 'Frankfurter',
        baseUrl: 'https://api.frankfurter.app',
        isActive: true,
        priority: 2,
        fetchRates: this.fetchFromFrankfurter.bind(this)
      }
    }
  }

  getCacheKey(baseCurrency, provider) {
    return `${provider}-${baseCurrency}`
  }

  isCacheValid(cacheEntry) {
    return Date.now() - cacheEntry.timestamp < this.cacheTimeout
  }

  async fetchFromExchangeRateAPI(baseCurrency) {
    try {
      const response = await axios.get(
        `${this.providers['exchangerate-api'].baseUrl}/latest/${baseCurrency}`
      )
      
      return {
        baseCurrency,
        rates: response.data.rates,
        provider: 'exchangerate-api',
        timestamp: Date.now()
      }
    } catch (error) {
      throw new Error(`ExchangeRate-API failed: ${error.message}`)
    }
  }

  async fetchFromFrankfurter(baseCurrency) {
    try {
      const response = await axios.get(
        `${this.providers.frankfurter.baseUrl}/latest?from=${baseCurrency}`
      )
      
      // Frankfurter returns rates in a different format
      const rates = { ...response.data.rates }
      rates[baseCurrency] = 1 // Add base currency
      
      return {
        baseCurrency,
        rates,
        provider: 'frankfurter',
        timestamp: Date.now()
      }
    } catch (error) {
      throw new Error(`Frankfurter failed: ${error.message}`)
    }
  }

  async getExchangeRates(baseCurrency = 'USD', preferredProvider = 'exchangerate-api') {
    const cacheKey = this.getCacheKey(baseCurrency, preferredProvider)
    
    // Check cache first
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey)
      if (this.isCacheValid(cached)) {
        return cached
      }
    }

    // Try preferred provider first
    const orderedProviders = Object.entries(this.providers)
      .filter(([_, config]) => config.isActive)
      .sort(([aName, aConfig], [bName, bConfig]) => {
        if (aName === preferredProvider) return -1
        if (bName === preferredProvider) return 1
        return aConfig.priority - bConfig.priority
      })

    let lastError
    
    for (const [providerName, config] of orderedProviders) {
      try {
        const rateData = await config.fetchRates(baseCurrency)
        
        // Cache successful result
        this.cache.set(cacheKey, rateData)
        
        return rateData
      } catch (error) {
        lastError = error
        console.warn(`Provider ${providerName} failed:`, error.message)
        continue
      }
    }

    throw new Error(`All providers failed. Last error: ${lastError?.message}`)
  }

  convertCurrency(amount, fromCurrency, toCurrency, rates) {
    if (fromCurrency === toCurrency) return amount
    
    const rate = rates[toCurrency]
    if (!rate) {
      throw new Error(`No rate available for ${toCurrency}`)
    }
    
    return amount * rate
  }

  // Bulk conversion utility
  convertMultiple(conversions, rates) {
    return conversions.map(({ amount, fromCurrency, toCurrency }) => ({
      amount,
      fromCurrency,
      toCurrency,
      result: this.convertCurrency(amount, fromCurrency, toCurrency, rates),
      rate: rates[toCurrency]
    }))
  }

  getSupportedCurrencies() {
    // Common currencies - in production this would come from the API
    return {
      'USD': { code: 'USD', name: 'US Dollar', symbol: '$' },
      'EUR': { code: 'EUR', name: 'Euro', symbol: '€' },
      'GBP': { code: 'GBP', name: 'British Pound', symbol: '£' },
      'JPY': { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
      'CAD': { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
      'AUD': { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
      'CHF': { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
      'CNY': { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
      'INR': { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
      'BRL': { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' }
    }
  }

  clearCache() {
    this.cache.clear()
  }
}

export default ExchangeRateService