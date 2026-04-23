import { useState, useRef, useEffect } from 'react'
import { chatbot } from 'supersimpledev'
import { ChatInput } from './components/ChatInput'
import { ChatMessage } from './components/ChatMessage'
import './App.css'


function App() {
  const [messages, setMessages] = useState([
    {
      text: 'Hey bot, what can u do?',
      sender: 'user',
      id: "3"
    },
    {
      text: `Hey! I can flip a coin, Response a great and so, What would you like to do?`,
      sender: 'bot',
      id: "4"
    }
  ])

  const autoScroll = useRef(null)

  useEffect(() => {
    const ContainerElem = autoScroll.current
    if (ContainerElem) {
      ContainerElem.scrollTop = ContainerElem.scrollHeight
    }
  }, [messages])

  function sendMessage(text) {
    if (text.trim() === "") return;
    const response = chatbot.getResponse(text);
    // console.log(response)
    setMessages([
      ...messages,
      {
        text: text,
        sender: 'user',
        id: crypto.randomUUID()
      },
      {
        text: response,
        sender: 'bot',
        id: crypto.randomUUID()
      }
    ])
  }

  // Inserts each prop into ChatMessage
  return (
    <div className="all-container">
      <ChatInput sendMessage={sendMessage} />

      <div className="chat-container" ref={autoScroll}>
        {messages.map((message) => {
          return (
            <ChatMessage text={message.text} sender={message.sender} key={message.id} />
          )
        })}
      </div>
      <p className="developer"> Developed by <span className="name">Abdalla Esmat</span> </p>
    </div>
  )
}


export default App
