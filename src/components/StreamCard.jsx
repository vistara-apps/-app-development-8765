import React from 'react'
import { EyeIcon, UserIcon } from '@heroicons/react/24/outline'

const StreamCard = ({ stream, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-surface rounded-lg overflow-hidden hover:bg-gray-700 transition-colors cursor-pointer group"
    >
      <div className="relative">
        <img 
          src={stream.thumbnail} 
          alt={stream.title}
          className="w-full h-32 sm:h-40 object-cover"
        />
        {stream.isLive && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium live-indicator">
            LIVE
          </div>
        )}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
          <EyeIcon className="h-3 w-3" />
          <span>{stream.viewers.toLocaleString()}</span>
        </div>
      </div>
      
      <div className="p-3">
        <div className="flex items-start space-x-3">
          <img 
            src={stream.avatar} 
            alt={stream.creator}
            className="w-8 h-8 rounded-full flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-textPrimary font-medium text-sm line-clamp-2 group-hover:text-accent transition-colors">
              {stream.title}
            </h3>
            <p className="text-textSecondary text-xs mt-1">{stream.creator}</p>
            <p className="text-textSecondary text-xs">{stream.category}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StreamCard