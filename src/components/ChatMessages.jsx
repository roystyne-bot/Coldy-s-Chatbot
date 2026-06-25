import { useEffect, useRef } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'


  export function ChatMessages({ chatMessages }){

      const chatMessagesRef = useRef(null)

       useEffect(() => {
           const containerElement = chatMessagesRef.current;
           if(containerElement){
             containerElement.scrollTop = containerElement.scrollHeight;
           }
        }, [chatMessages])
     
    return(
      <div className = "chat-messages-container"
      ref = {chatMessagesRef}>  

              {chatMessages.map((chatMessaage) => {
              return (
                <ChatMessage 
                  message = {chatMessaage.message}
                  role = {chatMessaage.role}
                  key = {chatMessaage.id}
                />
              );
          })}
      </div>
  );
     }
