import {withRouter, Link} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'

import {SideBarBgContainer} from '../../Styledcomponents'
import ThemedContext from '../../ThemeContext'
import './index.css'

const SideBar = props => {
  const {location} = props

  const home = location.pathname === '/'
  const trending = location.pathname === '/trending'
  const gaming = location.pathname === '/gaming'
  const savedVideos = location.pathname === '/saved-videos'

  return (
    <ThemedContext.Consumer>
      {value => {
        const {isDark} = value

        const linkStyle = isDark ? 'link-item-dark' : 'link-item-light'
        const darkOrLight = isDark ? 'active-link-dark' : 'active-link-light'
        const iconStyle = isDark ? 'dark-list-icon' : 'light-list-icon'

        return (
          <SideBarBgContainer theme={isDark}>
            <ul className="items-container">
              <li className={home ? darkOrLight : linkStyle}>
                <Link to="/" className="link-text">
                  <AiFillHome
                    className={`${iconStyle} ${home ? 'active-icon' : ''}`}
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
                    className={`${iconStyle} ${trending ? 'active-icon' : ''}`}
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
                    className={`${iconStyle} ${gaming ? 'active-icon' : ''}`}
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
            <div className="social-container">
              <p
                className={`contact-text ${
                  isDark ? 'light-text' : 'dark-text'
                }`}
              >
                CONTACT US
              </p>
              <div className="social-icons-container">
                <img
                  className="social-icon"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <img
                  className="social-icon"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <img
                  className="social-icon"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </div>
              <p
                className={`contact-text ${
                  isDark ? 'light-text' : 'dark-text'
                }`}
              >
                Enjoy! Now to see your channels and recommendations!
              </p>
            </div>
          </SideBarBgContainer>
        )
      }}
    </ThemedContext.Consumer>
  )
}

export default withRouter(SideBar)
