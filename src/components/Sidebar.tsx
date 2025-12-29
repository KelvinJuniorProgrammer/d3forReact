import { MessageSquarePlus, Trash2 } from 'lucide-react'
import { Conversation } from '../types'
import './Sidebar.css'

interface SidebarProps {
  conversations: Conversation[]
  currentConversationId: string | null
  onNewConversation: () => void
  onSelectConversation: (id: string) => void
  onDeleteConversation: (id: string) => void
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({
  conversations,
  currentConversationId,
  onNewConversation,
  onSelectConversation,
  onDeleteConversation,
  isOpen
}: SidebarProps) {
  if (!isOpen) return null

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <button className="new-chat-btn" onClick={onNewConversation}>
          <MessageSquarePlus size={20} />
          <span>新建对话</span>
        </button>
      </div>

      <div className="conversations-list">
        {conversations.map(conversation => (
          <div
            key={conversation.id}
            className={`conversation-item ${conversation.id === currentConversationId ? 'active' : ''}`}
            onClick={() => onSelectConversation(conversation.id)}
          >
            <div className="conversation-title">
              {conversation.title}
            </div>
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation()
                onDeleteConversation(conversation.id)
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-info">
          <p>AI 聊天助手</p>
          <p className="version">v1.0.0</p>
        </div>
      </div>
    </aside>
  )
}
