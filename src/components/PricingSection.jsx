import { Check, X, Zap, Shield, Code } from 'lucide-react'

export function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for testing and small projects',
      icon: Zap,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      popular: false,
      features: [
        { name: '1,000 API calls/month', included: true },
        { name: 'Basic exchange rates', included: true },
        { name: 'Standard support', included: true },
        { name: 'Multi-provider fallback', included: false },
        { name: 'Historical data', included: false },
        { name: 'Webhooks', included: false },
        { name: 'Priority support', included: false },
        { name: 'Custom integration', included: false }
      ]
    },
    {
      name: 'Basic',
      price: '$19',
      period: 'per month',
      description: 'Ideal for growing businesses and applications',
      icon: Shield,
      color: 'text-primary',
      bgColor: 'bg-primary/5',
      popular: true,
      features: [
        { name: '100,000 API calls/month', included: true },
        { name: 'Real-time exchange rates', included: true },
        { name: 'Multi-provider fallback', included: true },
        { name: 'Email support', included: true },
        { name: 'Historical data (30 days)', included: true },
        { name: 'Webhooks', included: false },
        { name: 'Priority support', included: false },
        { name: 'Custom integration', included: false }
      ]
    },
    {
      name: 'Pro',
      price: '$99',
      period: 'per month',
      description: 'For high-volume applications and enterprises',
      icon: Code,
      color: 'text-accent',
      bgColor: 'bg-accent/5',
      popular: false,
      features: [
        { name: '1,000,000 API calls/month', included: true },
        { name: 'Real-time exchange rates', included: true },
        { name: 'Multi-provider fallback', included: true },
        { name: 'Priority support', included: true },
        { name: 'Historical data (unlimited)', included: true },
        { name: 'Webhooks', included: true },
        { name: 'Custom integration support', included: true },
        { name: 'SLA guarantee', included: true }
      ]
    }
  ]

  const faqItems = [
    {
      question: 'What happens if I exceed my monthly limit?',
      answer: 'Your API requests will be throttled once you reach your monthly limit. You can upgrade your plan at any time to increase your limits.'
    },
    {
      question: 'Can I change plans at any time?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and billing is prorated.'
    },
    {
      question: 'Do you offer volume discounts?',
      answer: 'Yes, we offer custom enterprise plans with volume discounts for high-usage applications. Contact our sales team for a quote.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. Enterprise customers can pay by invoice.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes, all paid plans come with a 14-day free trial. No credit card required to start your trial.'
    }
  ]

  return (
    <div className="space-y-16">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
          Choose the plan that fits your needs. All plans include our core features 
          with no hidden fees or surprise charges.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, index) => {
          const Icon = plan.icon
          return (
            <div
              key={index}
              className={`relative card p-8 transition-all duration-200 hover:shadow-xl ${
                plan.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className={`w-16 h-16 ${plan.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-8 h-8 ${plan.color}`} />
                </div>
                
                <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
                <p className="text-text-secondary text-sm mb-4">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                  <span className="text-text-secondary ml-2">{plan.period}</span>
                </div>

                <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  plan.popular 
                    ? 'bg-primary text-white hover:bg-blue-600' 
                    : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                }`}>
                  {plan.name === 'Free' ? 'Get Started' : 'Start Free Trial'}
                </button>
              </div>

              {/* Features List */}
              <div className="space-y-4">
                <h4 className="font-semibold text-text-primary text-sm uppercase tracking-wide">
                  What's included
                </h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-text-primary' : 'text-gray-400'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>

      {/* Enterprise CTA */}
      <div className="card p-8 text-center bg-gradient-to-r from-primary/5 to-accent/5">
        <h2 className="text-2xl font-bold text-text-primary mb-4">
          Need a Custom Solution?
        </h2>
        <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
          For enterprise customers with specific requirements, we offer custom plans 
          with dedicated support, SLA guarantees, and tailored integration assistance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary">
            Contact Sales
          </button>
          <button className="btn-secondary">
            Schedule Demo
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-text-primary text-center mb-12">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-6">
          {faqItems.map((item, index) => (
            <div key={index} className="card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                {item.question}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
          Trusted by Developers Worldwide
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
            <div className="text-text-secondary">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-2">50M+</div>
            <div className="text-text-secondary">API Calls/Month</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">10K+</div>
            <div className="text-text-secondary">Active Developers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-text-secondary">Support Available</div>
          </div>
        </div>
      </div>
    </div>
  )
}