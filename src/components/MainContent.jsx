import React, { useState } from 'react'
import StreamCard from './StreamCard'
import { useStream } from '../context/StreamContext'

const MainContent = ({ onStreamSelect }) => {
  const { streams } = useStream()
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Gaming', 'Music', 'Art', 'Cooking']

  const filteredStreams = selectedCategory === 'All' 
    ? streams 
    : streams.filter(stream => stream.category === selectedCategory)

  return (
    <div className="p-4 md:p-6">
      {/* Hero Section */}
      <div className="mb-8 bg-gradient-to-r from-primary to-secondary rounded-xl p-6 md:p-8 text-white">
        <h1 className="text-2xl md:text-4xl font-bold mb-2">
          Welcome to StreamConnect
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-4">
          Where creators and communities connect and thrive through live experiences
        </p>
        <button className="bg-accent text-bg px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
          Start Streaming
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-accent text-bg font-medium'
                  : 'bg-surface text-textSecondary hover:text-textPrimary hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Live Streams Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">
            {selectedCategory === 'All' ? 'Live Now' : `${selectedCategory} Streams`}
          </h2>
          <span className="text-textSecondary">
            {filteredStreams.length} streams
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredStreams.map(stream => (
            <StreamCard 
              key={stream.id} 
              stream={stream} 
              onClick={() => onStreamSelect(stream)}
            />
          ))}
        </div>
      </div>

      {/* Featured Creators Section */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-6">Featured Creators</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {streams.slice(0, 4).map(stream => (
            <div key={stream.id} className="bg-surface rounded-lg p-4 text-center">
              <img 
                src={stream.avatar} 
                alt={stream.creator}
                className="w-16 h-16 rounded-full mx-auto mb-3"
              />
              <h3 className="font-medium text-textPrimary mb-1">{stream.creator}</h3>
              <p className="text-sm text-textSecondary mb-3">{stream.category}</p>
              <button className="bg-accent text-bg px-4 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors w-full">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MainContent