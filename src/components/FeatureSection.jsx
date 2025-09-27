import { Shield, Zap, Globe, Code, TrendingUp, RefreshCw } from 'lucide-react'

export function FeatureSection() {
  const features = [
    {
      icon: Zap,
      title: 'Real-time Rate Fetching & Caching',
      description: 'Fetches the latest exchange rates from configured providers and caches them intelligently to reduce latency and provider load.',
      benefits: ['Instant access to current rates', 'Reduced API calls', 'Lower latency'],
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      icon: Shield,
      title: 'Multi-Provider & Fallback Strategy',
      description: 'Integrates with multiple exchange rate API providers. Automatic fallback ensures high availability.',
      benefits: ['99.9% uptime guarantee', 'No single point of failure', 'Consistent rate delivery'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Globe,
      title: 'Comprehensive Currency Handling',
      description: 'Supports ISO 4217 currency codes, symbolic representations, and local aliases with input normalization.',
      benefits: ['170+ currencies supported', 'Flexible input formats', 'Global compatibility'],
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: TrendingUp,
      title: 'Conversion & Normalization Tools',
      description: 'Offers functions for single and bulk currency conversions with configurable rounding and precision rules.',
      benefits: ['Bulk conversion support', 'Configurable precision', 'Consistent formatting'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Code,
      title: 'Developer APIs & SDKs',
      description: 'Well-documented RESTful endpoints and client SDKs for Node.js, Python, and Go for easy integration.',
      benefits: ['Multiple language support', 'Comprehensive documentation', 'Quick integration'],
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      icon: RefreshCw,
      title: 'Configurable Providers & API Keys',
      description: 'Configure preferred API providers and securely manage API keys via environment variables or dashboard.',
      benefits: ['Choose your data sources', 'Secure key management', 'Flexible configuration'],
      color: 'text-teal-600',
      bgColor: 'bg-teal-50'
    }
  ]

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary">
          Powerful Features for Global Commerce
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          RateGuard provides enterprise-grade currency exchange rate services with 
          intelligent caching, multi-provider redundancy, and comprehensive developer tools.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={index}
              className="card p-6 hover:shadow-lg transition-shadow duration-200 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              
              <p className="text-text-secondary mb-4 leading-relaxed">
                {feature.description}
              </p>
              
              <ul className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-sm text-text-secondary">
                    <div className={`w-1.5 h-1.5 ${feature.bgColor} rounded-full mr-3`}></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      {/* Technical Specifications */}
      <div className="card p-8 mt-12">
        <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">
          Technical Specifications
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">170+</div>
            <div className="text-text-secondary">Supported Currencies</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-text-secondary">Uptime Guarantee</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">&lt;100ms</div>
            <div className="text-text-secondary">Average Response Time</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-text-secondary">Monitoring & Support</div>
          </div>
        </div>
      </div>

      {/* Integration Example */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">
          Quick Integration Example
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">JavaScript/Node.js</h3>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
{`import RateGuard from 'rateguard-js';

const rg = new RateGuard('your-api-key');

// Get single exchange rate
const rate = await rg.getRate('USD', 'EUR');
console.log(rate); // 0.85

// Convert currency
const result = await rg.convert(100, 'USD', 'EUR');
console.log(result.amount); // 85.00`}
            </pre>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">REST API</h3>
            <pre className="bg-gray-900 text-blue-400 p-4 rounded-lg text-sm overflow-x-auto">
{`# Get exchange rate
curl -H "Authorization: Bearer YOUR_API_KEY" \\
  "https://api.rateguard.dev/v1/rates/USD/EUR"

# Convert currency
curl -H "Authorization: Bearer YOUR_API_KEY" \\
  "https://api.rateguard.dev/v1/convert?from=USD&to=EUR&amount=100"`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}