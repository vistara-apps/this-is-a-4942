import React, { useState } from 'react'
import { Copy, CheckCircle, ExternalLink } from 'lucide-react'
import CodeSnippet from './CodeSnippet'

const APIDemo = () => {
  const [copiedSnippet, setCopiedSnippet] = useState(null)
  const [selectedLanguage, setSelectedLanguage] = useState('javascript')

  const handleCopy = (text, snippetId) => {
    navigator.clipboard.writeText(text)
    setCopiedSnippet(snippetId)
    setTimeout(() => setCopiedSnippet(null), 2000)
  }

  const codeExamples = {
    javascript: {
      name: 'JavaScript/Node.js',
      install: 'npm install axios',
      code: `// Basic rate fetching
const axios = require('axios');

class RateGuardClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.rateguard.dev/v1';
  }

  async getExchangeRates(baseCurrency = 'USD') {
    try {
      const response = await axios.get(\`\${this.baseURL}/rates/\${baseCurrency}\`, {
        headers: {
          'Authorization': \`Bearer \${this.apiKey}\`,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(\`Rate fetch failed: \${error.message}\`);
    }
  }

  async convertCurrency(amount, from, to) {
    try {
      const response = await axios.post(\`\${this.baseURL}/convert\`, {
        amount,
        from,
        to
      }, {
        headers: {
          'Authorization': \`Bearer \${this.apiKey}\`,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(\`Conversion failed: \${error.message}\`);
    }
  }
}

// Usage
const client = new RateGuardClient('your-api-key');

// Get current rates
const rates = await client.getExchangeRates('USD');
console.log('USD to EUR:', rates.rates.EUR);

// Convert currency
const conversion = await client.convertCurrency(100, 'USD', 'EUR');
console.log(\`100 USD = \${conversion.result} EUR\`);`
    },
    python: {
      name: 'Python',
      install: 'pip install requests',
      code: `import requests
import json

class RateGuardClient:
    def __init__(self, api_key):
        self.api_key = api_key
        self.base_url = 'https://api.rateguard.dev/v1'
        self.session = requests.Session()
        self.session.headers.update({
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json'
        })
    
    def get_exchange_rates(self, base_currency='USD'):
        """Fetch current exchange rates for a base currency"""
        try:
            response = self.session.get(f'{self.base_url}/rates/{base_currency}')
            response.raise_for_status()
            return response.json()
        except requests.RequestException as e:
            raise Exception(f'Rate fetch failed: {str(e)}')
    
    def convert_currency(self, amount, from_currency, to_currency):
        """Convert amount from one currency to another"""
        try:
            data = {
                'amount': amount,
                'from': from_currency,
                'to': to_currency
            }
            response = self.session.post(f'{self.base_url}/convert', json=data)
            response.raise_for_status()
            return response.json()
        except requests.RequestException as e:
            raise Exception(f'Conversion failed: {str(e)}')

# Usage
client = RateGuardClient('your-api-key')

# Get current rates
rates = client.get_exchange_rates('USD')
print(f"USD to EUR: {rates['rates']['EUR']}")

# Convert currency
conversion = client.convert_currency(100, 'USD', 'EUR')
print(f"100 USD = {conversion['result']} EUR")`
    },
    go: {
      name: 'Go',
      install: 'go mod init your-project',
      code: `package main

import (
    "bytes"
    "encoding/json"
    "fmt"
    "io"
    "net/http"
    "time"
)

type RateGuardClient struct {
    APIKey  string
    BaseURL string
    Client  *http.Client
}

type ExchangeRatesResponse struct {
    BaseCurrency string             \`json:"baseCurrency"\`
    Rates        map[string]float64 \`json:"rates"\`
    Timestamp    int64              \`json:"timestamp"\`
    Provider     string             \`json:"provider"\`
}

type ConversionRequest struct {
    Amount float64 \`json:"amount"\`
    From   string  \`json:"from"\`
    To     string  \`json:"to"\`
}

type ConversionResponse struct {
    Amount float64 \`json:"amount"\`
    From   string  \`json:"from"\`
    To     string  \`json:"to"\`
    Result float64 \`json:"result"\`
    Rate   float64 \`json:"rate"\`
}

func NewRateGuardClient(apiKey string) *RateGuardClient {
    return &RateGuardClient{
        APIKey:  apiKey,
        BaseURL: "https://api.rateguard.dev/v1",
        Client: &http.Client{
            Timeout: 30 * time.Second,
        },
    }
}

func (c *RateGuardClient) GetExchangeRates(baseCurrency string) (*ExchangeRatesResponse, error) {
    url := fmt.Sprintf("%s/rates/%s", c.BaseURL, baseCurrency)
    
    req, err := http.NewRequest("GET", url, nil)
    if err != nil {
        return nil, err
    }
    
    req.Header.Set("Authorization", "Bearer "+c.APIKey)
    req.Header.Set("Content-Type", "application/json")
    
    resp, err := c.Client.Do(req)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    
    var rates ExchangeRatesResponse
    if err := json.NewDecoder(resp.Body).Decode(&rates); err != nil {
        return nil, err
    }
    
    return &rates, nil
}

func (c *RateGuardClient) ConvertCurrency(amount float64, from, to string) (*ConversionResponse, error) {
    url := fmt.Sprintf("%s/convert", c.BaseURL)
    
    reqBody := ConversionRequest{
        Amount: amount,
        From:   from,
        To:     to,
    }
    
    jsonData, err := json.Marshal(reqBody)
    if err != nil {
        return nil, err
    }
    
    req, err := http.NewRequest("POST", url, bytes.NewBuffer(jsonData))
    if err != nil {
        return nil, err
    }
    
    req.Header.Set("Authorization", "Bearer "+c.APIKey)
    req.Header.Set("Content-Type", "application/json")
    
    resp, err := c.Client.Do(req)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    
    var conversion ConversionResponse
    if err := json.NewDecoder(resp.Body).Decode(&conversion); err != nil {
        return nil, err
    }
    
    return &conversion, nil
}

// Usage
func main() {
    client := NewRateGuardClient("your-api-key")
    
    // Get current rates
    rates, err := client.GetExchangeRates("USD")
    if err != nil {
        panic(err)
    }
    fmt.Printf("USD to EUR: %.4f\\n", rates.Rates["EUR"])
    
    // Convert currency
    conversion, err := client.ConvertCurrency(100, "USD", "EUR")
    if err != nil {
        panic(err)
    }
    fmt.Printf("100 USD = %.2f EUR\\n", conversion.Result)
}`
    }
  }

  const apiEndpoints = [
    {
      method: 'GET',
      endpoint: '/v1/rates/{currency}',
      description: 'Get current exchange rates for a base currency',
      response: {
        baseCurrency: 'USD',
        rates: { EUR: 0.8421, GBP: 0.7689, JPY: 110.25 },
        timestamp: 1699123456789,
        provider: 'exchangerate-api'
      }
    },
    {
      method: 'POST',
      endpoint: '/v1/convert',
      description: 'Convert amount between currencies',
      request: { amount: 100, from: 'USD', to: 'EUR' },
      response: {
        amount: 100,
        from: 'USD',
        to: 'EUR',
        result: 84.21,
        rate: 0.8421
      }
    },
    {
      method: 'GET',
      endpoint: '/v1/currencies',
      description: 'List all supported currencies',
      response: {
        currencies: [
          { code: 'USD', name: 'US Dollar', symbol: '$' },
          { code: 'EUR', name: 'Euro', symbol: '€' }
        ]
      }
    }
  ]

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          API Demo & Documentation
        </h2>
        <p className="text-text-secondary">
          Integrate RateGuard into your applications with our simple APIs
        </p>
      </div>

      {/* Quick Start */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Quick Start Guide
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
              1
            </div>
            <div>
              <h4 className="font-medium text-text-primary">Get your API key</h4>
              <p className="text-text-secondary text-sm">
                Sign up for a free account and get your API key from the dashboard
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
              2
            </div>
            <div>
              <h4 className="font-medium text-text-primary">Choose your SDK</h4>
              <p className="text-text-secondary text-sm">
                Use our official SDKs for JavaScript, Python, Go, or make direct REST calls
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
              3
            </div>
            <div>
              <h4 className="font-medium text-text-primary">Start building</h4>
              <p className="text-text-secondary text-sm">
                Make your first API call and integrate real-time rates into your app
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Language Selection */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">
            Code Examples
          </h3>
          <div className="flex space-x-2">
            {Object.entries(codeExamples).map(([lang, config]) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  selectedLanguage === lang
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                }`}
              >
                {config.name}
              </button>
            ))}
          </div>
        </div>

        <CodeSnippet
          variant={selectedLanguage}
          code={codeExamples[selectedLanguage].code}
          language={selectedLanguage}
          onCopy={(code) => handleCopy(code, selectedLanguage)}
          copied={copiedSnippet === selectedLanguage}
        />

        <div className="mt-4 p-3 bg-gray-50 rounded-md">
          <p className="text-sm text-text-secondary">
            <strong>Installation:</strong> {codeExamples[selectedLanguage].install}
          </p>
        </div>
      </div>

      {/* API Endpoints */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          API Endpoints
        </h3>
        
        <div className="space-y-6">
          {apiEndpoints.map((endpoint, index) => (
            <div key={index} className="border border-gray-200 rounded-md p-4">
              <div className="flex items-center space-x-3 mb-3">
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  endpoint.method === 'GET' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {endpoint.method}
                </span>
                <code className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                  {endpoint.endpoint}
                </code>
              </div>
              
              <p className="text-text-secondary text-sm mb-3">
                {endpoint.description}
              </p>
              
              {endpoint.request && (
                <div className="mb-3">
                  <h5 className="text-sm font-medium text-text-primary mb-2">Request Body:</h5>
                  <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto">
                    {JSON.stringify(endpoint.request, null, 2)}
                  </pre>
                </div>
              )}
              
              <div>
                <h5 className="text-sm font-medium text-text-primary mb-2">Response:</h5>
                <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto">
                  {JSON.stringify(endpoint.response, null, 2)}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rate Limits & Pricing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Rate Limits
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-text-secondary">Free Tier:</span>
              <span className="font-medium">1,000 calls/month</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Basic Plan:</span>
              <span className="font-medium">100,000 calls/month</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Pro Plan:</span>
              <span className="font-medium">1,000,000 calls/month</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Rate Limit:</span>
              <span className="font-medium">100 requests/minute</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Features
          </h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm">Real-time exchange rates</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm">170+ supported currencies</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm">Multi-provider fallback</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm">Intelligent caching</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-sm">99.9% uptime SLA</span>
            </div>
          </div>
        </div>
      </div>

      {/* External Links */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-3">Additional Resources</h3>
        <div className="space-y-2">
          <a href="#" className="flex items-center space-x-2 text-blue-700 hover:text-blue-800">
            <ExternalLink size={16} />
            <span className="text-sm">Complete API Documentation</span>
          </a>
          <a href="#" className="flex items-center space-x-2 text-blue-700 hover:text-blue-800">
            <ExternalLink size={16} />
            <span className="text-sm">OpenAPI Specification</span>
          </a>
          <a href="#" className="flex items-center space-x-2 text-blue-700 hover:text-blue-800">
            <ExternalLink size={16} />
            <span className="text-sm">Status Page & Monitoring</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default APIDemo