import { Menu } from 'lucide-react'
import { Conversation } from '../types'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import './ChatArea.css'

interface ChatAreaProps {
  conversation: Conversation | undefined
  onSendMessage: (content: string) => void
  onToggleSidebar: () => void
  isSidebarOpen: boolean
}

export default function ChatArea({
  conversation,
  onSendMessage,
  onToggleSidebar,
  isSidebarOpen
}: ChatAreaProps) {
  return (
    <div className="chat-area">
      <header className="chat-header">
        {!isSidebarOpen && (
          <button className="menu-btn" onClick={onToggleSidebar}>
            <Menu size={24} />
          </button>
        )}
        <h1 className="chat-title">
          {conversation?.title || 'AI 聊天助手'}
        </h1>
      </header>

      <div className="chat-content">
        {conversation ? (
          <>
            {conversation.messages.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">💬</div>
                <h2>开始新对话</h2>
                <p>向 AI 助手提问任何问题</p>
              </div>
            ) : (
              <MessageList messages={conversation.messages} />
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🤖</div>
            <h2>欢迎使用 AI 聊天助手</h2>
            <p>请创建一个新对话开始聊天</p>
          </div>
        )}
      </div>

      <MessageInput
        onSend={onSendMessage}
        disabled={!conversation}
      />
    </div>
  )
}
