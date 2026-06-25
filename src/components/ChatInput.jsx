import { useState } from 'react'
import { Send } from "lucide-react";
import './ChatInput.css'

function ChatInput({ chatMessages, setChatMessages }){
       const [inputText, setInputText] = useState('');

       function saveInputText(event){
           setInputText(event.target.value)
       }

        async function sendMessage(){
         const newChatMessages = [
                  ...chatMessages,
                  {  
                    message: inputText,
                    role: 'user',
                    id: crypto.randomUUID()
                  }
                ]
              setChatMessages(newChatMessages);
              setInputText('');

          const apiMessages = newChatMessages.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: msg.message
          }))

          const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
            },
            body: JSON.stringify({
              model: 'llama-3.1-8b-instant',
              messages: apiMessages
            })
          })

          const data = await response.json()
          console.log(data)
          const botReply = data.choices[0].message.content

           setChatMessages([
                  ...newChatMessages,
                  {  
                    message: botReply,
                    role: 'robot',
                    id: crypto.randomUUID()
                  }
                ]);
        }

        function handleKeyPress(event){
             if(
              (event.key === 'Enter')
            ){
                    return sendMessage()
             }
        }

        return (
            <div className = "chat-input-container">
              
                <input
                    placeholder="Send a message to ChatBot"
                    size="30"
                    onChange = {saveInputText}
                    value = {inputText}
                    className = "chat-input"
                    onKeyDown ={handleKeyPress}
                />
                <button
                 onClick = {sendMessage}
                 className = "send-button"
                 ><Send /></button>
            </div>
        );
     }
     export default ChatInput