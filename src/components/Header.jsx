import React from 'react'
import { 
  Bars3Icon, 
  MagnifyingGlassIcon, 
  BellIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline'

const Header = ({ onMenuClick, selectedStream }) => {
  return (
    <header className="bg-surface border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors md:hidden"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-bg font-bold text-sm">SC</span>
          </div>
          <h1 className="text-xl font-bold text-accent hidden sm:block">
            StreamConnect
          </h1>
        </div>
      </div>

      {!selectedStream && (
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-textSecondary" />
            <input 
              type="text"
              placeholder="Search streams, creators..."
              className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-700 rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:border-accent"
            />
          </div>
        </div>
      )}

      <div className="flex items-center space-x-3">
        <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors relative">
          <BellIcon className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            3
          </span>
        </button>
        
        <div className="flex items-center space-x-2">
          <img 
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=32&h=32&fit=crop&crop=face"
            alt="User"
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm text-textPrimary hidden sm:block">StreamViewer</span>
        </div>
      </div>
    </header>
  )
}

export default Header