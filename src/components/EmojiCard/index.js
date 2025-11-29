import './index.css'

const EmojiCard = props => {
  const {emojiItem, changeScore} = props
  const {id, emojiName, emojiUrl} = emojiItem
  const onClickEmoji = () => {
    changeScore(id)
  }
  return (
    <li className="emoji-card">
      <button onClick={onClickEmoji} className="emoji-btn" type="button">
        <img className="emoji-size" src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard
