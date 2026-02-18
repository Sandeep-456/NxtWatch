import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import ThemedContext from '../../ThemeContext'
import {LoginBgContainer, LoginCard, LableText} from '../../Styledcomponents'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errormes: '',
    showSubmitError: false,
    isCheckBoxChecked: false,
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errormes: errorMsg})
  }

  loginButtonClicked = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onChangeCheckBox = event => {
    this.setState({isCheckBoxChecked: event.target.checked})
  }

  onChangeUserName = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  render() {
    const {
      username,
      password,
      errormes,
      showSubmitError,
      isCheckBoxChecked,
    } = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <ThemedContext.Consumer>
        {value => {
          const {isDark} = value
          const loginimgLogoUrl = isDark
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <LoginBgContainer theme={isDark}>
              <LoginCard theme={isDark}>
                <img
                  src={loginimgLogoUrl}
                  alt="website logo"
                  className="login-logo"
                />
                <form
                  className="form-containner"
                  onSubmit={this.loginButtonClicked}
                >
                  <div className="input-containner">
                    <LableText theme={isDark} htmlFor="username">
                      USERNAME
                    </LableText>
                    <input
                      value={username}
                      type="text"
                      id="username"
                      className="input-element"
                      onChange={this.onChangeUserName}
                    />
                  </div>
                  <div className="input-containner">
                    <LableText theme={isDark} htmlFor="password">
                      PASSWORD
                    </LableText>
                    <input
                      value={password}
                      type={isCheckBoxChecked ? 'text' : 'password'}
                      className="input-element"
                      id="password"
                      onChange={this.onChangePassword}
                    />
                  </div>
                  <div className="checkbox-container">
                    <input
                      id="checkbox"
                      type="checkbox"
                      className="checkBox"
                      onChange={this.onChangeCheckBox}
                    />
                    <LableText theme={isDark} htmlFor="checkbox">
                      Show Password
                    </LableText>
                  </div>
                  <button className="login-button" type="submit">
                    Login
                  </button>
                  {showSubmitError && (
                    <p className="error-msg" data-testid="error-message">
                      *{errormes}
                    </p>
                  )}
                </form>
              </LoginCard>
            </LoginBgContainer>
          )
        }}
      </ThemedContext.Consumer>
    )
  }
}

export default Login
