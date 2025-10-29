import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', showErrorMsg: false, errorMsg: ''}

  onChangeUsername = event => {
    const username = event.target.value
    this.setState({
      username,
    })
  }

  onChangePassword = event => {
    const password = event.target.value
    this.setState({
      password,
    })
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showErrorMsg: true,
      errorMsg,
    })
  }

  submittedForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {
      username,
      password,
    }
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const url = 'https://apis.ccbp.in/login'
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {password, username, showErrorMsg, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-form-container">
        <form onSubmit={this.submittedForm} className="login-card">
          <img
            className="img"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
          <div>
            <label className="label" htmlFor="username">
              USERNAME
            </label>
            <input
              className="input"
              id="username"
              onChange={this.onChangeUsername}
              type="text"
              placeholder="Username"
              value={username}
            />
          </div>
          <div>
            <label className="label" htmlFor="password">
              PASSWORD
            </label>
            <input
              className="input"
              id="password"
              onChange={this.onChangePassword}
              type="password"
              placeholder="Password"
              value={password}
            />
          </div>
          <button type="submit" className="button">
            Login
          </button>
          {showErrorMsg && <p className="error-message">*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default Login
