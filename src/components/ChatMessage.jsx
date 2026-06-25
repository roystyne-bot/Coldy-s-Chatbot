import { Bot, User } from 'lucide-react'
import './ChatMessage.css'

export function ChatMessage({ message, role }){
        //const message = props.message;
        //const role = props.role;
        //const { message, role } = props.role;

        /*if (role === 'robot') {
            return(
               <div>
                  <img src="robot.png" width="50"/>
                  {message}
               </div>
            );
        }
        */


        return(
            <div className = {
                role === 'user' 
                ? 'chat-message-user' : 
                  'chat-message-robot'
            }>

            {role === 'robot' && (<Bot className = "chat-message-profile"/>)}

            <div className= {
                role === 'robot' ? 
                'chat-robot' :
                'chat-user'
            }>
               {message}
            </div>

            {role === 'user' && ( <User className = "chat-message-profile"/>)}

            </div>
            );
     }