import React, { useState } from 'react'
import { XMarkIcon, CurrencyDollarIcon, GiftIcon, StarIcon } from '@heroicons/react/24/outline'
import { useStream } from '../context/StreamContext'

const MonetizationPanel = ({ creator, onClose }) => {
  const [activeTab, setActiveTab] = useState('tip')
  const [tipAmount, setTipAmount] = useState('')
  const [tipMessage, setTipMessage] = useState('')
  const { tipCreator, subscribeToCreator } = useStream()

  const predefinedAmounts = [1, 5, 10, 25, 50, 100]

  const handleTip = () => {
    if (tipAmount && parseFloat(tipAmount) > 0) {
      tipCreator(creator, parseFloat(tipAmount))
      setTipAmount('')
      setTipMessage('')
      onClose()
    }
  }

  const handleSubscribe = (tier) => {
    subscribeToCreator(creator)
    onClose()
  }

  return (
    <div className="bg-bg border-b border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-textPrimary">Support {creator}</h3>
        <button 
          onClick={onClose}
          className="text-textSecondary hover:text-textPrimary"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-4">
        <button
          onClick={() => setActiveTab('tip')}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'tip' 
              ? 'bg-accent text-bg' 
              : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
          }`}
        >
          <CurrencyDollarIcon className="h-4 w-4 inline mr-1" />
          Tip
        </button>
        <button
          onClick={() => setActiveTab('subscribe')}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'subscribe' 
              ? 'bg-accent text-bg' 
              : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
          }`}
        >
          <StarIcon className="h-4 w-4 inline mr-1" />
          Subscribe
        </button>
      </div>

      {/* Tip Tab */}
      {activeTab === 'tip' && (
        <div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {predefinedAmounts.map(amount => (
              <button
                key={amount}
                onClick={() => setTipAmount(amount.toString())}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  tipAmount === amount.toString()
                    ? 'bg-accent text-bg'
                    : 'bg-surface text-textPrimary hover:bg-gray-600'
                }`}
              >
                ${amount}
              </button>
            ))}
          </div>

          <input
            type="number"
            value={tipAmount}
            onChange={(e) => setTipAmount(e.target.value)}
            placeholder="Custom amount"
            className="w-full px-3 py-2 bg-surface border border-gray-700 rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:border-accent mb-3"
            min="0.01"
            step="0.01"
          />

          <textarea
            value={tipMessage}
            onChange={(e) => setTipMessage(e.target.value)}
            placeholder="Add a message (optional)"
            className="w-full px-3 py-2 bg-surface border border-gray-700 rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:border-accent mb-3 resize-none"
            rows="2"
            maxLength="100"
          />

          <button
            onClick={handleTip}
            disabled={!tipAmount || parseFloat(tipAmount) <= 0}
            className="w-full bg-accent text-bg py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send Tip ${tipAmount || '0.00'}
          </button>
        </div>
      )}

      {/* Subscribe Tab */}
      {activeTab === 'subscribe' && (
        <div className="space-y-3">
          <div className="bg-surface rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-textPrimary">Basic Tier</h4>
              <span className="text-accent font-semibold">$4.99/month</span>
            </div>
            <ul className="text-sm text-textSecondary space-y-1 mb-3">
              <li>• Subscriber-only chat</li>
              <li>• Custom emotes</li>
              <li>• Monthly Q&A sessions</li>
            </ul>
            <button
              onClick={() => handleSubscribe('basic')}
              className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
            >
              Subscribe
            </button>
          </div>

          <div className="bg-surface rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-textPrimary">Premium Tier</h4>
              <span className="text-accent font-semibold">$9.99/month</span>
            </div>
            <ul className="text-sm text-textSecondary space-y-1 mb-3">
              <li>• All Basic benefits</li>
              <li>• Exclusive content</li>
              <li>• Direct messaging</li>
              <li>• Early access to streams</li>
            </ul>
            <button
              onClick={() => handleSubscribe('premium')}
              className="w-full bg-accent text-bg py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
            >
              Subscribe
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MonetizationPanel