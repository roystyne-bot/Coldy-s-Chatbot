import { useState } from 'react'
import { Bot, Trash2 } from 'lucide-react'
import ChatInput from './components/ChatInput'
import { ChatMessages } from './components/ChatMessages';
import './App.css'

function App(){
  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('chatMessages')
    return saved ? JSON.parse(saved) : []
  });

  function saveChatMessages(newMessages){
    setChatMessages(newMessages)
    localStorage.setItem('chatMessages', JSON.stringify(newMessages))
  }

  function deleteMessages(){
    setChatMessages([])
    localStorage.removeItem('chatMessages')
  }

  return(
    <div className="app-container">
      <div className="app-header">
        <div className="app-header-left">
          <Bot className="app-header-icon"/>
          <span className="app-header-title">Coldy's Chatbot</span>
        </div>
        <button className="delete-button" onClick={deleteMessages}>
          <Trash2 size={18}/>
        </button>
      </div>

      <ChatMessages chatMessages={chatMessages}/>

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={saveChatMessages}
      />
    </div>
  );
}

export default App;