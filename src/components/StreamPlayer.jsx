import React, { useState } from 'react'
import { 
  ArrowLeftIcon, 
  HeartIcon, 
  ShareIcon, 
  CurrencyDollarIcon,
  UserPlusIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'
import ChatWindow from './ChatWindow'
import MonetizationPanel from './MonetizationPanel'
import { useStream } from '../context/StreamContext'

const StreamPlayer = ({ stream, onBack }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [showMonetization, setShowMonetization] = useState(false)
  const { followCreator } = useStream()

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col lg:flex-row">
      {/* Main Video Area */}
      <div className="flex-1 bg-black flex flex-col">
        {/* Video Player */}
        <div className="relative flex-1 bg-gray-900 flex items-center justify-center">
          <img 
            src={stream.thumbnail} 
            alt={stream.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <div className="w-0 h-0 border-l-6 border-r-0 border-t-4 border-b-4 border-transparent border-l-white ml-1"></div>
              </div>
              <p className="text-sm opacity-75">Live Stream Playing</p>
            </div>
          </div>
          
          {/* Back Button */}
          <button 
            onClick={onBack}
            className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded-lg hover:bg-opacity-75 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>

          {/* Live Indicator */}
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium live-indicator">
            LIVE
          </div>

          {/* Viewer Count */}
          <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg text-sm">
            {stream.viewers.toLocaleString()} viewers
          </div>
        </div>

        {/* Stream Info */}
        <div className="bg-surface p-4">
          <h1 className="text-xl font-bold text-textPrimary mb-2">{stream.title}</h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={stream.avatar} 
                alt={stream.creator}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h2 className="font-medium text-textPrimary">{stream.creator}</h2>
                <p className="text-sm text-textSecondary">{stream.category}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-lg transition-colors ${
                  isLiked ? 'text-red-500 bg-red-500 bg-opacity-10' : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
                }`}
              >
                {isLiked ? <HeartSolid className="h-5 w-5" /> : <HeartIcon className="h-5 w-5" />}
              </button>

              <button className="p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-700 rounded-lg transition-colors">
                <ShareIcon className="h-5 w-5" />
              </button>

              <button 
                onClick={() => followCreator(stream.creator)}
                className="bg-accent text-bg px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors flex items-center space-x-2"
              >
                <UserPlusIcon className="h-4 w-4" />
                <span>Follow</span>
              </button>

              <button 
                onClick={() => setShowMonetization(!showMonetization)}
                className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors flex items-center space-x-2"
              >
                <CurrencyDollarIcon className="h-4 w-4" />
                <span>Support</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      <div className="w-full lg:w-80 bg-surface border-l border-gray-800 flex flex-col">
        {showMonetization && (
          <MonetizationPanel 
            creator={stream.creator}
            onClose={() => setShowMonetization(false)}
          />
        )}
        <ChatWindow streamId={stream.id} />
      </div>
    </div>
  )
}

export default StreamPlayer