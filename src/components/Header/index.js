import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {FaMoon} from 'react-icons/fa'
import {FiSun, FiLogOut} from 'react-icons/fi'
import {MdMenu, MdClose, MdPlaylistAdd} from 'react-icons/md'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'

import ThemedContext from '../../ThemeContext'
import {
  HeaderBgContainer,
  CloseBtnContainer,
  PopupText,
  TriggerBtn,
  IconButton,
  HamburgerContainer,
  CloseButton,
} from '../../Styledcomponents'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const {location} = props

  const home = location.pathname === '/'
  const trending = location.pathname === '/trending'
  const gaming = location.pathname === '/gaming'
  const savedVideos = location.pathname === '/saved-videos'

  return (
    <ThemedContext.Consumer>
      {value => {
        const {isDark, changeTheme} = value
        const onclickTheme = () => {
          changeTheme(!isDark)
        }
        const imgLogoUrl = isDark
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

        const linkStyle = isDark ? 'link-item-dark' : 'link-item-light'
        const darkOrLight = isDark ? 'active-link-dark' : 'active-link-light'
        const iconStyle = isDark ? 'dark-list-icon' : 'light-list-icon'

        return (
          <HeaderBgContainer theme={isDark}>
            <Link to="/" className="logo-container">
              <img
                className="wesite-logo"
                src={imgLogoUrl}
                alt="website logo"
              />
            </Link>
            <ul className="sm-key-container">
              <li>
                <button
                  data-testid="theme"
                  type="button"
                  className="theme-button"
                  onClick={onclickTheme}
                >
                  {isDark ? (
                    <FiSun className="theme-logo sun" />
                  ) : (
                    <FaMoon className="theme-logo" />
                  )}
                </button>
              </li>
              <li>
                <Popup
                  modal
                  trigger={
                    <IconButton theme={isDark} type="button">
                      <MdMenu className="theme-logo" />
                    </IconButton>
                  }
                >
                  {close => (
                    <HamburgerContainer theme={isDark}>
                      <CloseButton
                        theme={isDark}
                        type="button"
                        onClick={() => close()}
                      >
                        <MdClose />
                      </CloseButton>
                      <ul className="items-container">
                        <li className={home ? darkOrLight : linkStyle}>
                          <Link to="/" className="link-text">
                            <AiFillHome
                              className={`${iconStyle} ${
                                home ? 'active-icon' : ''
                              }`}
                            />
                            <p
                              className={`list-text ${
                                isDark ? 'light-text' : 'dark-text'
                              }`}
                            >
                              Home
                            </p>
                          </Link>
                        </li>
                        <li className={trending ? darkOrLight : linkStyle}>
                          <Link to="/trending" className="link-text">
                            <HiFire
                              className={`${iconStyle} ${
                                trending ? 'active-icon' : ''
                              }`}
                            />
                            <p
                              className={`list-text ${
                                isDark ? 'light-text' : 'dark-text'
                              }`}
                            >
                              Trending
                            </p>
                          </Link>
                        </li>
                        <li className={gaming ? darkOrLight : linkStyle}>
                          <Link to="/gaming" className="link-text">
                            <SiYoutubegaming
                              className={`${iconStyle} ${
                                gaming ? 'active-icon' : ''
                              }`}
                            />
                            <p
                              className={`list-text ${
                                isDark ? 'light-text' : 'dark-text'
                              }`}
                            >
                              Gaming
                            </p>
                          </Link>
                        </li>
                        <li className={savedVideos ? darkOrLight : linkStyle}>
                          <Link to="/saved-videos" className="link-text">
                            <MdPlaylistAdd
                              className={`${iconStyle} ${
                                savedVideos ? 'active-icon' : ''
                              }`}
                            />
                            <p
                              className={`list-text ${
                                isDark ? 'light-text' : 'dark-text'
                              }`}
                            >
                              Saved videos
                            </p>
                          </Link>
                        </li>
                      </ul>
                    </HamburgerContainer>
                  )}
                </Popup>
              </li>
              <li>
                <Popup
                  modal
                  trigger={
                    <IconButton theme={isDark} type="button">
                      <FiLogOut className="theme-logo" />
                    </IconButton>
                  }
                >
                  {close => (
                    <CloseBtnContainer theme={isDark}>
                      <div>
                        <PopupText theme={isDark}>
                          Are you sure, you want to logout?
                        </PopupText>
                      </div>
                      <div>
                        <TriggerBtn
                          theme={isDark}
                          type="button"
                          onClick={() => close()}
                        >
                          Cancel
                        </TriggerBtn>
                        <button
                          type="button"
                          className="logout-btn"
                          onClick={onClickLogout}
                        >
                          Confirm
                        </button>
                      </div>
                    </CloseBtnContainer>
                  )}
                </Popup>
              </li>
            </ul>
            <ul className="md-keys-container">
              <li>
                <button
                  data-testid="theme"
                  type="button"
                  className="theme-button"
                  onClick={onclickTheme}
                >
                  {isDark ? (
                    <FiSun className="theme-logo sun" />
                  ) : (
                    <FaMoon className="theme-logo" />
                  )}
                </button>
              </li>
              <li>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  className="profile-img"
                  alt="profile"
                />
              </li>
              <li>
                <Popup
                  modal
                  trigger={
                    <button className="logout-button" type="button">
                      Logout
                    </button>
                  }
                >
                  {close => (
                    <CloseBtnContainer theme={isDark}>
                      <div>
                        <PopupText theme={isDark}>
                          Are you sure, you want to logout?
                        </PopupText>
                      </div>
                      <div>
                        <TriggerBtn
                          theme={isDark}
                          type="button"
                          onClick={() => close()}
                        >
                          Cancel
                        </TriggerBtn>
                        <button
                          type="button"
                          className="logout-btn"
                          onClick={onClickLogout}
                        >
                          Confirm
                        </button>
                      </div>
                    </CloseBtnContainer>
                  )}
                </Popup>
              </li>
            </ul>
          </HeaderBgContainer>
        )
      }}
    </ThemedContext.Consumer>
  )
}
export default withRouter(Header)
