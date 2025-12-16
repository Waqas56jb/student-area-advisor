import { useState } from 'react'
import type React from 'react'
import { FiSend, FiX } from 'react-icons/fi'
import './Chatbot.css'

type Message = {
  id: number
  role: 'user' | 'assistant'
  text: string
}

type ChatbotProps = {
  open: boolean
  onClose: () => void
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    text: 'Hi! I’m your Student Living Advisor. Ask me about rent, commutes, or lifestyle near your university.',
  },
  {
    id: 2,
    role: 'assistant',
    text: 'For example: “Where can I live near UCL under £900/month?”',
  },
]

export const Chatbot = ({ open, onClose }: ChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')

  if (!open) return null

  const handleSend = () => {
    if (!input.trim()) return
    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      text: input.trim(),
    }
    const reply: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      text:
        'Sample answer based on dashboard data: Areas like Stratford and Wembley are within 30 minutes of UCL and fit your budget in shared flats. (In the real system this would be computed from the live data and visible on the map.)',
    }
    setMessages((prev) => [...prev, userMessage, reply])
    setInput('')
  }

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-overlay">
      <div className="chat-window">
        <header className="chat-header">
          <div>
            <div className="chat-title">Ask a Student Advisor</div>
            <div className="chat-subtitle">Answers are grounded in the dashboard’s housing & commute data.</div>
          </div>
          <button className="chat-icon-btn" onClick={onClose} aria-label="Close chat">
            <FiX />
          </button>
        </header>
        <div className="chat-messages">
          {messages.map((m) => (
            <div key={m.id} className={`chat-message chat-message-${m.role}`}>
              <div className="chat-bubble">{m.text}</div>
            </div>
          ))}
        </div>
        <footer className="chat-input-bar">
          <input
            placeholder='e.g. "Compare living near KCL vs Qatar University for rent and lifestyle."'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="chat-send-btn" onClick={handleSend}>
            <FiSend />
          </button>
        </footer>
      </div>
    </div>
  )
}


