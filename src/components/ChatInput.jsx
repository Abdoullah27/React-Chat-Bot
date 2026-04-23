import { useState } from 'react'
import "./ChatInput.css"

export function ChatInput({ sendMessage }) {

    const [text, setText] = useState('')

    function saveText(e) {
        setText(e.target.value)
        // console.log(e.target.value)
    }

    return (
        <div className="input-container">

            <input className="chat-input" placeholder="Send a message" size="30" onChange={saveText} value={text} />
            <button onClick={() => {
                sendMessage(text);
                setText("");
            }}>
                Send
            </button>
        </div>
    )
}
