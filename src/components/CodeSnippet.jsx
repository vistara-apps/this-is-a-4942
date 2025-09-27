import React from 'react'
import { Copy, CheckCircle } from 'lucide-react'

const CodeSnippet = ({ 
  variant = 'javascript', 
  code, 
  language, 
  onCopy, 
  copied = false 
}) => {
  const getLanguageLabel = (lang) => {
    const labels = {
      javascript: 'JavaScript',
      python: 'Python',
      go: 'Go'
    }
    return labels[lang] || lang
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between bg-gray-800 text-white px-4 py-2 rounded-t-md">
        <span className="text-sm font-medium">
          {getLanguageLabel(language)}
        </span>
        <button
          onClick={() => onCopy(code)}
          className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <CheckCircle size={16} className="text-green-400" />
              <span className="text-sm">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} />
              <span className="text-sm">Copy</span>
            </>
          )}
        </button>
      </div>
      
      <pre className="bg-gray-900 text-gray-100 p-4 rounded-b-md overflow-x-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default CodeSnippet