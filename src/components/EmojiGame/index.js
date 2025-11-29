/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/
import {Component} from 'react'

import './index.css'

import EmojiCard from '../EmojiCard'

class EmojiGame extends Component {
  state = {
    emojiClickedList: [],
    score: 0,
    totalScore: 0,
    isEmojiClickedFromList: false,
    isWon: false,
    isLoss: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  changeScore = id => {
    const sortedEmojiList = this.shuffledEmojisList()
    const {
      emojiClickedList,
      score,
      totalScore,
      isEmojiClickedFromList,
      isLoss,
      isWon,
    } = this.state
    let newScore = score
    let newTotalScore = totalScore
    let newEmojiClickedList
    let isLossResult = isLoss
    let isWonResult = isWon
    if (emojiClickedList.includes(id)) {
      newTotalScore = score > totalScore ? score : totalScore
      newEmojiClickedList = []
      isLossResult = true
    } else {
      newScore = score + 1
      newTotalScore = totalScore
      newEmojiClickedList = [...emojiClickedList, id]
      if (newScore === 12) {
        isWonResult = true
      }
    }
    this.setState(prevState => ({
      emojiClickedList: newEmojiClickedList,
      score: newScore,
      totalScore: newTotalScore,
      isLoss: isLossResult,
      isWon: isWonResult,
    }))
  }

  playAgain = () => {
    this.setState(prevState => ({
      emojiClickedList: [],
      isLoss: false,
      isWon: false,
      totalScore:
        prevState.score > prevState.totalScore
          ? prevState.score
          : prevState.totalScore,
      score: 0,
    }))
  }

  render() {
    const suffledEmojiList = this.shuffledEmojisList()
    const {score, totalScore, isLoss, isWon} = this.state
    return (
      <div className="Emoji-game-bg">
        {!isLoss && !isWon && (
          <>
            <nav className="nav-bar-section">
              <div className="game-logo-section">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
                  className="game-logo"
                  alt="emoji logo"
                />
                <h1 className="emoji-game-hading">Emoji Game</h1>
              </div>
              <div className="score-section">
                <p className="score-text">{`Score: ${score}`}</p>
                <p className="score-text">{`Top Score: ${totalScore}`}</p>
              </div>
            </nav>
            <ul className="emoji-container">
              {suffledEmojiList.map(each => (
                <EmojiCard
                  emojiItem={each}
                  key={each.id}
                  changeScore={this.changeScore}
                />
              ))}
            </ul>
          </>
        )}
        {isLoss && (
          <div className="result-container">
            <nav className="nav-bar-section">
              <div className="game-logo-section">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
                  className="game-logo"
                  alt="emoji logo"
                />
                <h1 className="emoji-game-hading">Emoji Game</h1>
              </div>
            </nav>
            <div className="result-display">
              <div className="result-card">
                <h1 className="result-heading">You Lose</h1>
                <p className="score-heading">score</p>
                <p className="score">{`${score}/12`}</p>
                <button
                  className="play-btn"
                  type="button"
                  onClick={this.playAgain}
                >
                  Play Again
                </button>
              </div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/lose-game-img.png"
                alt="win or lose"
                className="game-image"
              />
            </div>
          </div>
        )}
        {isWon && (
          <div className="result-container">
            <nav className="nav-bar-section">
              <div className="game-logo-section">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
                  className="game-logo"
                  alt="emoji logo"
                />
                <h1 className="emoji-game-hading">Emoji Game</h1>
              </div>
            </nav>
            <div className="result-display">
              <div className="result-card">
                <h1 className="result-heading">You Won</h1>
                <p className="score-heading">Best Score</p>
                <p className="score">{`${score}/12`}</p>
                <button
                  className="play-btn"
                  type="button"
                  onClick={this.playAgain}
                >
                  Play Again
                </button>
              </div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/won-game-img.png"
                alt="win or lose"
                className="game-image"
              />
            </div>
          </div>
        )}
      </div>
    )
  }
}

export default EmojiGame
