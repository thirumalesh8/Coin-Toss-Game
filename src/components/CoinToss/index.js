import './index.css'

import {Component} from 'react'

class CoinToss extends Component {
  state = {
    totalToses: 0,
    heads: 0,
    tails: 0,
    tossReasult: 'Heads',
    isSpinning: false,
  }

  onChangeToss = () => {
    const tossValue = Math.floor(Math.random() * 2)

    // Start spinning
    this.setState({isSpinning: true})

    // After 2 seconds, stop spinning and show result
    setTimeout(() => {
      this.setState(prevState => {
        if (tossValue === 0) {
          return {
            heads: prevState.heads + 1,
            totalToses: prevState.totalToses + 1,
            tossReasult: 'Heads',
            isSpinning: false,
          }
        }
        return {
          tails: prevState.tails + 1,
          totalToses: prevState.totalToses + 1,
          tossReasult: 'Tails',
          isSpinning: false,
        }
      })
    }, 2000)
  }

  render() {
    const {totalToses} = this.state
    const {heads} = this.state
    const {tails} = this.state
    const {tossReasult} = this.state
    const {isSpinning} = this.state

    return (
      <div className="bg-container">
        <div className="bg-inner-container">
          <h1 className="heading1">Coin Toss Game</h1>
          <h1 className="heading2">Heads or Tails</h1>
          <img
            className={isSpinning ? 'img spinning' : 'img'}
            src={
              tossReasult === 'Heads'
                ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
            }
            alt="toss result"
          />
          <button
            className="button"
            type="button"
            onClick={this.onChangeToss}
            disabled={isSpinning}
          >
            Toss Coin
          </button>
          <div className="display-container">
            <h1 className="head1">Total: {totalToses}</h1>
            <h1 className="head2">Heads: {heads}</h1>
            <h1 className="head3">Tails: {tails}</h1>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
