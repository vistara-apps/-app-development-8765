import React, { useState, useRef, useEffect } from 'react'
import { PaperAirplaneIcon, FaceSmileIcon } from '@heroicons/react/24/outline'
import { useStream } from '../context/StreamContext'

const ChatWindow = ({ streamId }) => {
  const [message, setMessage] = useState('')
  const { chatMessages, sendMessage, user } = useStream()
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (message.trim()) {
      sendMessage(message)
      setMessage('')
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="flex flex-col h-96 lg:h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-700">
        <h3 className="font-semibold text-textPrimary">Live Chat</h3>
        <p className="text-sm text-textSecondary">{chatMessages.length} messages</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {chatMessages.map((msg) => (
          <div key={msg.id} className="flex flex-col space-y-1">
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${
                msg.isOwn ? 'text-accent' : 'text-textPrimary'
              }`}>
                {msg.user}
              </span>
              <span className="text-xs text-textSecondary">
                {formatTime(msg.timestamp)}
              </span>
            </div>
            <p className="text-sm text-textSecondary break-words">
              {msg.message}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      {user.isAuthenticated ? (
        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:border-accent"
                maxLength={300}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-textSecondary hover:text-textPrimary"
              >
                <FaceSmileIcon className="h-5 w-5" />
              </button>
            </div>
            <button
              type="submit"
              disabled={!message.trim()}
              className="p-2 bg-accent text-bg rounded-lg hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </div>
          <p className="text-xs text-textSecondary mt-2">
            {message.length}/300 characters
          </p>
        </form>
      ) : (
        <div className="p-4 border-t border-gray-700 text-center">
          <p className="text-textSecondary mb-2">Sign in to chat</p>
          <button className="bg-accent text-bg px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
            Sign In
          </button>
        </div>
      )}
    </div>
  )
}

export default ChatWindow