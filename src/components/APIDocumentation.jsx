import { Copy, ExternalLink, Code2 } from 'lucide-react'
import { CodeSnippet } from './CodeSnippet'

export function APIDocumentation() {
  const endpoints = [
    {
      method: 'GET',
      path: '/v1/rates/{base}/{target}',
      description: 'Get exchange rate between two currencies',
      parameters: [
        { name: 'base', type: 'string', description: 'Base currency code (e.g., USD)' },
        { name: 'target', type: 'string', description: 'Target currency code (e.g., EUR)' }
      ],
      response: {
        baseCurrency: 'USD',
        targetCurrency: 'EUR',
        rate: 0.85,
        timestamp: '2024-01-15T10:30:00Z',
        provider: 'frankfurter'
      }
    },
    {
      method: 'GET',
      path: '/v1/convert',
      description: 'Convert amount between currencies',
      parameters: [
        { name: 'from', type: 'string', description: 'Source currency code' },
        { name: 'to', type: 'string', description: 'Target currency code' },
        { name: 'amount', type: 'number', description: 'Amount to convert' }
      ],
      response: {
        originalAmount: 100,
        baseCurrency: 'USD',
        targetCurrency: 'EUR',
        convertedAmount: 85.00,
        rate: 0.85,
        timestamp: '2024-01-15T10:30:00Z'
      }
    },
    {
      method: 'GET',
      path: '/v1/currencies',
      description: 'Get list of supported currencies',
      parameters: [],
      response: {
        USD: 'United States Dollar',
        EUR: 'Euro',
        GBP: 'British Pound Sterling'
      }
    }
  ]

  const codeExamples = {
    javascript: `import axios from 'axios';

const API_KEY = 'your-api-key';
const BASE_URL = 'https://api.rateguard.dev';

// Get exchange rate
async function getExchangeRate(from, to) {
  const response = await axios.get(
    \`\${BASE_URL}/v1/rates/\${from}/\${to}\`,
    {
      headers: {
        'Authorization': \`Bearer \${API_KEY}\`
      }
    }
  );
  return response.data;
}

// Convert currency
async function convertCurrency(amount, from, to) {
  const response = await axios.get(
    \`\${BASE_URL}/v1/convert\`,
    {
      params: { amount, from, to },
      headers: {
        'Authorization': \`Bearer \${API_KEY}\`
      }
    }
  );
  return response.data;
}

// Usage
const rate = await getExchangeRate('USD', 'EUR');
const conversion = await convertCurrency(100, 'USD', 'EUR');`,

    python: `import requests

API_KEY = 'your-api-key'
BASE_URL = 'https://api.rateguard.dev'

class RateGuard:
    def __init__(self, api_key):
        self.api_key = api_key
        self.headers = {'Authorization': f'Bearer {api_key}'}
    
    def get_exchange_rate(self, base, target):
        url = f'{BASE_URL}/v1/rates/{base}/{target}'
        response = requests.get(url, headers=self.headers)
        return response.json()
    
    def convert_currency(self, amount, from_currency, to_currency):
        url = f'{BASE_URL}/v1/convert'
        params = {
            'amount': amount,
            'from': from_currency,
            'to': to_currency
        }
        response = requests.get(url, params=params, headers=self.headers)
        return response.json()

# Usage
rg = RateGuard(API_KEY)
rate = rg.get_exchange_rate('USD', 'EUR')
conversion = rg.convert_currency(100, 'USD', 'EUR')`,

    go: `package main

import (
    "encoding/json"
    "fmt"
    "io"
    "net/http"
    "net/url"
)

type RateGuard struct {
    APIKey  string
    BaseURL string
}

func NewRateGuard(apiKey string) *RateGuard {
    return &RateGuard{
        APIKey:  apiKey,
        BaseURL: "https://api.rateguard.dev",
    }
}

func (rg *RateGuard) GetExchangeRate(base, target string) (map[string]interface{}, error) {
    url := fmt.Sprintf("%s/v1/rates/%s/%s", rg.BaseURL, base, target)
    
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Authorization", "Bearer "+rg.APIKey)
    
    client := &http.Client{}
    resp, err := client.Do(req)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()
    
    body, _ := io.ReadAll(resp.Body)
    var result map[string]interface{}
    json.Unmarshal(body, &result)
    
    return result, nil
}

// Usage
func main() {
    rg := NewRateGuard("your-api-key")
    rate, _ := rg.GetExchangeRate("USD", "EUR")
    fmt.Println(rate)
}`
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary">
          API Documentation
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Complete guide to integrating RateGuard's currency exchange API into your applications.
          Get started in minutes with our RESTful endpoints and client SDKs.
        </p>
      </div>

      {/* Quick Start */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Quick Start</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">1. Get Your API Key</h3>
            <p className="text-text-secondary mb-4">
              Sign up for a free account and get your API key from the dashboard.
            </p>
            <button className="btn-primary">
              Get API Key
            </button>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">2. Make Your First Request</h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
{`curl -H "Authorization: Bearer YOUR_API_KEY" \\
  "https://api.rateguard.dev/v1/rates/USD/EUR"`}
            </pre>
          </div>
        </div>
      </div>

      {/* Base URL and Authentication */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Base URL</h3>
          <code className="bg-gray-100 px-3 py-2 rounded text-text-primary">
            https://api.rateguard.dev
          </code>
        </div>
        
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Authentication</h3>
          <p className="text-text-secondary text-sm mb-2">Include your API key in the Authorization header:</p>
          <code className="bg-gray-100 px-3 py-2 rounded text-text-primary text-sm">
            Authorization: Bearer YOUR_API_KEY
          </code>
        </div>
      </div>

      {/* API Endpoints */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-text-primary">API Endpoints</h2>
        
        {endpoints.map((endpoint, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center space-x-3 mb-4">
              <span className={`px-2 py-1 rounded text-xs font-bold ${
                endpoint.method === 'GET' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {endpoint.method}
              </span>
              <code className="text-text-primary font-mono">{endpoint.path}</code>
            </div>
            
            <p className="text-text-secondary mb-6">{endpoint.description}</p>
            
            {endpoint.parameters.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-text-primary mb-3">Parameters</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 text-text-primary">Name</th>
                        <th className="text-left py-2 text-text-primary">Type</th>
                        <th className="text-left py-2 text-text-primary">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {endpoint.parameters.map((param, idx) => (
                        <tr key={idx} className="border-b border-gray-100">
                          <td className="py-2 font-mono text-text-primary">{param.name}</td>
                          <td className="py-2 text-text-secondary">{param.type}</td>
                          <td className="py-2 text-text-secondary">{param.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            <div>
              <h4 className="font-semibold text-text-primary mb-3">Response Example</h4>
              <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto">
                {JSON.stringify(endpoint.response, null, 2)}
              </pre>
            </div>
          </div>
        ))}
      </div>

      {/* SDK Examples */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-text-primary">SDK Examples</h2>
        
        <div className="space-y-6">
          {Object.entries(codeExamples).map(([language, code]) => (
            <CodeSnippet
              key={language}
              language={language}
              code={code}
            />
          ))}
        </div>
      </div>

      {/* Error Handling */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Error Handling</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">HTTP Status Codes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="font-semibold text-green-800">200 - Success</div>
                <div className="text-green-600 text-sm">Request completed successfully</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="font-semibold text-yellow-800">400 - Bad Request</div>
                <div className="text-yellow-600 text-sm">Invalid parameters or request format</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="font-semibold text-red-800">401 - Unauthorized</div>
                <div className="text-red-600 text-sm">Invalid or missing API key</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="font-semibold text-red-800">429 - Rate Limited</div>
                <div className="text-red-600 text-sm">API rate limit exceeded</div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Error Response Format</h3>
            <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto">
{`{
  "error": {
    "code": "INVALID_CURRENCY",
    "message": "Currency code 'XYZ' is not supported",
    "details": {
      "supportedCurrencies": ["USD", "EUR", "GBP", "..."]
    }
  }
}`}
            </pre>
          </div>
        </div>
      </div>

      {/* Rate Limits */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Rate Limits</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary mb-2">1,000</div>
            <div className="text-text-secondary">Free Tier (per month)</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-2">100,000</div>
            <div className="text-text-secondary">Basic Plan (per month)</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-2">1,000,000</div>
            <div className="text-text-secondary">Pro Plan (per month)</div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-blue-800 text-sm">
            <strong>Note:</strong> Rate limits are enforced per API key. Exceeding your limit will result in 429 responses.
            Upgrade your plan for higher limits and additional features.
          </p>
        </div>
      </div>
    </div>
  )
}