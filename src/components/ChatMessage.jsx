
import botImg from '../assets/robot.png'
import userImg from '../assets/user.png'

export function ChatMessage({ text, sender }) {

    return (
        <div className={sender === 'user' ? 'user-message' : 'bot-message'}>
            {sender === 'user' && (
                <>
                    <div className="user-text">{text}</div>
                    <img className="image" src={userImg} />
                </>
            )}

            {sender === 'bot' && (
                <>
                    <img className="image" src={botImg} />
                    <div className="bot-text">{text}</div>
                </>
            )}
        </div>
    )
}