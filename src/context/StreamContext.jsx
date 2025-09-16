import React, { createContext, useContext, useState, useEffect } from 'react'

const StreamContext = createContext()

export const useStream = () => {
  const context = useContext(StreamContext)
  if (!context) {
    throw new Error('useStream must be used within a StreamProvider')
  }
  return context
}

const mockStreams = [
  {
    id: 1,
    title: "Epic Gaming Session - New RPG Adventure!",
    creator: "GamerPro2024",
    category: "Gaming",
    viewers: 1547,
    isLive: true,
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face"
  },
  {
    id: 2,
    title: "Cooking Italian Pasta from Scratch",
    creator: "ChefMaria",
    category: "Cooking",
    viewers: 823,
    isLive: true,
    thumbnail: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&h=225&fit=crop",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
  },
  {
    id: 3,
    title: "Digital Art Speedpainting - Fantasy Landscape",
    creator: "ArtistVibes",
    category: "Art",
    viewers: 2103,
    isLive: true,
    thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=225&fit=crop",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
  },
  {
    id: 4,
    title: "Late Night Jazz Session - Chill Vibes",
    creator: "JazzMaster",
    category: "Music",
    viewers: 645,
    isLive: true,
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
  },
  {
    id: 5,
    title: "Competitive Esports Tournament",
    creator: "ProGamer",
    category: "Gaming",
    viewers: 5420,
    isLive: true,
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=40&h=40&fit=crop&crop=face"
  },
  {
    id: 6,
    title: "Watercolor Painting Tutorial",
    creator: "PaintingGuru",
    category: "Art",
    viewers: 389,
    isLive: true,
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
  }
]

const mockChatMessages = [
  { id: 1, user: "ViewerOne", message: "This is amazing!", timestamp: Date.now() - 10000 },
  { id: 2, user: "FanGirl", message: "Love your content!", timestamp: Date.now() - 8000 },
  { id: 3, user: "GamerDude", message: "How do you do that move?", timestamp: Date.now() - 5000 },
  { id: 4, user: "ArtLover", message: "Beautiful work! 🎨", timestamp: Date.now() - 3000 },
  { id: 5, user: "MusicFan", message: "Can you play my request?", timestamp: Date.now() - 1000 },
]

export const StreamProvider = ({ children }) => {
  const [streams, setStreams] = useState(mockStreams)
  const [chatMessages, setChatMessages] = useState(mockChatMessages)
  const [user, setUser] = useState({
    id: 1,
    username: "StreamViewer",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=40&h=40&fit=crop&crop=face",
    isAuthenticated: true
  })

  // Simulate new chat messages
  useEffect(() => {
    const interval = setInterval(() => {
      const newMessage = {
        id: Date.now(),
        user: `User${Math.floor(Math.random() * 1000)}`,
        message: [
          "Great stream!",
          "Love this content",
          "Amazing work!",
          "Keep it up!",
          "This is so cool!",
          "How did you learn this?",
          "Can you do a tutorial?",
          "You're so talented!",
        ][Math.floor(Math.random() * 8)],
        timestamp: Date.now()
      }
      setChatMessages(prev => [...prev.slice(-20), newMessage])
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Simulate viewer count changes
  useEffect(() => {
    const interval = setInterval(() => {
      setStreams(prev => prev.map(stream => ({
        ...stream,
        viewers: stream.viewers + Math.floor(Math.random() * 20) - 10
      })))
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const sendMessage = (message) => {
    const newMessage = {
      id: Date.now(),
      user: user.username,
      message,
      timestamp: Date.now(),
      isOwn: true
    }
    setChatMessages(prev => [...prev, newMessage])
  }

  const followCreator = (creatorId) => {
    console.log(`Following creator ${creatorId}`)
  }

  const tipCreator = (creatorId, amount) => {
    console.log(`Tipping creator ${creatorId} $${amount}`)
  }

  const subscribeToCreator = (creatorId) => {
    console.log(`Subscribing to creator ${creatorId}`)
  }

  return (
    <StreamContext.Provider value={{
      streams,
      chatMessages,
      user,
      sendMessage,
      followCreator,
      tipCreator,
      subscribeToCreator
    }}>
      {children}
    </StreamContext.Provider>
  )
}