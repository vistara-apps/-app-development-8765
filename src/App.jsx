import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import StreamPlayer from './components/StreamPlayer'
import { StreamProvider } from './context/StreamContext'

function App() {
  const [selectedStream, setSelectedStream] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <StreamProvider>
      <div className="min-h-screen bg-bg text-textPrimary">
        <Header 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          selectedStream={selectedStream}
        />
        
        <div className="flex">
          <Sidebar 
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          
          <main className={`flex-1 transition-all duration-200 ${sidebarOpen ? 'ml-0 md:ml-64' : 'ml-0'}`}>
            {selectedStream ? (
              <StreamPlayer 
                stream={selectedStream}
                onBack={() => setSelectedStream(null)}
              />
            ) : (
              <MainContent onStreamSelect={setSelectedStream} />
            )}
          </main>
        </div>
      </div>
    </StreamProvider>
  )
}

export default App