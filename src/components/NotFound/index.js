import Header from '../Header'
import SideBar from '../SideBar'
import ThemedContext from '../../ThemeContext'

import './index.css'

import {
  FailureDescription,
  FailureHeading,
  FailureImg,
  FailureViewContainer,
  VideoandBannerContainer,
} from '../../Styledcomponents'

const NotFound = () => (
  <ThemedContext.Consumer>
    {value => {
      const {isDark} = value
      const failureImgUrl = isDark
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
      return (
        <div className="not-found-bg-container">
          <Header />
          <div className="sidebar-container">
            <SideBar />
            <VideoandBannerContainer>
              <FailureViewContainer>
                <FailureImg src={failureImgUrl} alt="not found" />
                <FailureHeading theme={isDark}>Page Not Found</FailureHeading>
                <FailureDescription theme={isDark}>
                  We are sorry, the page you requested could not be found.
                </FailureDescription>
              </FailureViewContainer>
            </VideoandBannerContainer>
          </div>
        </div>
      )
    }}
  </ThemedContext.Consumer>
)

export default NotFound
