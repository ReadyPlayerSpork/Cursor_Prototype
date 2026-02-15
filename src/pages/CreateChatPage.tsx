import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './CreateChatPage.css'

export function CreateChatPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleCreate = () => {
    if (!name.trim()) return
    // In real app: create chat, then navigate to it
    navigate('/')
  }

  return (
    <div className="create-chat-page">
      <h1 className="create-chat-title">Create a Chat</h1>
      <p className="create-chat-desc">Start a new group chat to make friendly wagers with friends.</p>

      <div className="create-chat-form">
        <label htmlFor="chat-name" className="form-label">Chat name</label>
        <input
          id="chat-name"
          type="text"
          className="form-input"
          placeholder="e.g. BYU Bruthas"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="chat-desc" className="form-label">Description (optional)</label>
        <input
          id="chat-desc"
          type="text"
          className="form-input"
          placeholder="e.g. BYU Football + Basketball"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          type="button"
          className="btn-create"
          onClick={handleCreate}
          disabled={!name.trim()}
        >
          Create chat
        </button>
      </div>
    </div>
  )
}
