import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import { Conversation, Message } from './types'
import './App.css'

function App() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // 从 localStorage 加载对话历史
  useEffect(() => {
    const saved = localStorage.getItem('ai-chat-conversations')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setConversations(parsed.conversations || [])
        setCurrentConversationId(parsed.currentConversationId || null)
      } catch (e) {
        console.error('Failed to parse saved conversations:', e)
      }
    } else {
      // 创建默认对话
      createNewConversation()
    }
  }, [])

  // 保存对话历史到 localStorage
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('ai-chat-conversations', JSON.stringify({
        conversations,
        currentConversationId
      }))
    }
  }, [conversations, currentConversationId])

  const createNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: '新对话',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    setConversations(prev => [newConversation, ...prev])
    setCurrentConversationId(newConversation.id)
  }

  const deleteConversation = (id: string) => {
    setConversations(prev => {
      const filtered = prev.filter(conv => conv.id !== id)
      // 如果删除的是当前对话，切换到第一个对话
      if (id === currentConversationId) {
        setCurrentConversationId(filtered.length > 0 ? filtered[0].id : null)
        // 如果没有对话了，创建一个新的
        if (filtered.length === 0) {
          setTimeout(createNewConversation, 0)
        }
      }
      return filtered
    })
  }

  const selectConversation = (id: string) => {
    setCurrentConversationId(id)
  }

  const sendMessage = (content: string) => {
    if (!currentConversationId) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now()
    }

    setConversations(prev => prev.map(conv => {
      if (conv.id === currentConversationId) {
        const updatedMessages = [...conv.messages, userMessage]
        // 更新对话标题（使用第一条消息的前30个字符）
        const title = conv.messages.length === 0 
          ? content.substring(0, 30) + (content.length > 30 ? '...' : '')
          : conv.title

        return {
          ...conv,
          messages: updatedMessages,
          title,
          updatedAt: Date.now()
        }
      }
      return conv
    }))

    // 模拟 AI 回复
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(content),
        timestamp: Date.now()
      }

      setConversations(prev => prev.map(conv => {
        if (conv.id === currentConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, aiMessage],
            updatedAt: Date.now()
          }
        }
        return conv
      }))
    }, 800)
  }

  // 模拟 AI 响应（实际项目中应该调用真实的 API）
  const generateAIResponse = (userMessage: string): string => {
    const responses = [
      `我理解你说的"${userMessage}"。作为一个 AI 助手，我很乐意帮助你解答问题。`,
      `关于"${userMessage}"，这是一个很好的问题。让我为你详细解答...`,
      `谢谢你的提问！关于${userMessage}，我的建议是...`,
      `这是一个有趣的话题。基于你提到的"${userMessage}"，我认为...`,
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const currentConversation = conversations.find(c => c.id === currentConversationId)

  return (
    <div className="app">
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onNewConversation={createNewConversation}
        onSelectConversation={selectConversation}
        onDeleteConversation={deleteConversation}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      <ChatArea
        conversation={currentConversation}
        onSendMessage={sendMessage}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
    </div>
  )
}

export default App
