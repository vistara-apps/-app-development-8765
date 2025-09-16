import React from 'react'
import { 
  HomeIcon,
  FireIcon,
  UsersIcon,
  HeartIcon,
  Cog6ToothIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: HomeIcon, label: 'Home', active: true },
    { icon: FireIcon, label: 'Trending', active: false },
    { icon: UsersIcon, label: 'Following', active: false },
    { icon: HeartIcon, label: 'Liked', active: false },
  ]

  const categories = [
    { name: 'Gaming', count: 1247 },
    { name: 'Music', count: 823 },
    { name: 'Art', count: 654 },
    { name: 'Cooking', count: 432 },
    { name: 'Tech', count: 321 },
  ]

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-surface border-r border-gray-800 z-50
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-[calc(100vh-4rem)]
      `}>
        <div className="p-4">
          {/* Close button for mobile */}
          <div className="flex justify-between items-center mb-6 md:hidden">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-700 rounded-lg">
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 mb-8">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-accent text-bg font-medium' 
                    : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-textSecondary uppercase tracking-wider mb-3">
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className="w-full flex items-center justify-between px-3 py-2 text-textSecondary hover:text-textPrimary hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <span>{category.name}</span>
                  <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="absolute bottom-4 left-4 right-4">
            <button className="w-full flex items-center space-x-3 px-3 py-2 text-textSecondary hover:text-textPrimary hover:bg-gray-700 rounded-lg transition-colors">
              <Cog6ToothIcon className="h-5 w-5" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar