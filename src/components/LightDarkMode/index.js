// Write your code here
import {Component} from 'react'
import './index.css'

class LightDarkMode extends Component {
  state = {isDarkMode: true}
  changeUI = () => {
    this.setState(prevState => ({isDarkMode: !prevState.isDarkMode}))
  }
  render() {
    const {isDarkMode} = this.state
    const clsName = isDarkMode ? 'dark-mode' : 'light-mode'
    const btnText = isDarkMode ? 'Light Mode' : 'Dark Mode'
    return (
      <div className="bg-container">
        <div class={`container ${clsName}`}>
          <h1 className={`heading ${clsName}`}>Click To Change Mode</h1>
          <button className="button" type="button" onClick={this.changeUI}>
            {btnText}
          </button>
        </div>
      </div>
    )
  }
}
export default LightDarkMode
