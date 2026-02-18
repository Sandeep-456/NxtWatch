import {Component} from 'react'
import Cookies from 'js-cookie'
import {SiYoutubegaming} from 'react-icons/si'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import SideBar from '../SideBar'
import GamingCard from '../GamingCard'
import ThemedContext from '../../ThemeContext'
import {
  TopBannerContainer,
  TopBannerLogoContainer,
  TopBannerHeadingText,
  GamingVideoContainer,
  FailureHeading,
  FailureDescription,
  RetryButton,
  FailureViewContainer,
  FailureImg,
} from '../../Styledcomponents'

import './index.css'

const apiConstants = {
  success: 'success',
  failure: 'failure',
  loading: 'loading',
}

class Gaming extends Component {
  state = {gamingVideosList: [], apiStatus: ''}

  componentDidMount() {
    this.getGamingVideosData()
  }

  getGamingVideosData = async () => {
    this.setState({apiStatus: apiConstants.loading})
    const url = 'https://apis.ccbp.in/videos/gaming'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))
      this.setState({
        gamingVideosList: updatedData,
        apiStatus: apiConstants.success,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {gamingVideosList} = this.state
    return (
      <ThemedContext.Consumer>
        {value => {
          const {isDark} = value
          return (
            <div>
              <TopBannerContainer theme={isDark}>
                <TopBannerLogoContainer theme={isDark}>
                  <SiYoutubegaming className="gaming-logo" />
                </TopBannerLogoContainer>
                <TopBannerHeadingText theme={isDark}>
                  Gaming
                </TopBannerHeadingText>
              </TopBannerContainer>
              <GamingVideoContainer theme={isDark}>
                {gamingVideosList.map(each => (
                  <GamingCard key={each.id} gamingData={each} />
                ))}
              </GamingVideoContainer>
            </div>
          )
        }}
      </ThemedContext.Consumer>
    )
  }

  renderLoadingView = () => (
    <div className="loader-video-details-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <ThemedContext.Consumer>
      {value => {
        const {isDark} = value
        const failureImgUrl = isDark
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        return (
          <FailureViewContainer>
            <FailureImg src={failureImgUrl} alt="failure view" />
            <FailureHeading theme={isDark}>
              Oops! Something Went Wrong
            </FailureHeading>
            <FailureDescription theme={isDark}>
              We are having some trouble to complete your request. Please try
              again.
            </FailureDescription>
            <RetryButton
              type="button"
              className="retry-btn"
              onClick={this.clickRetryBtn}
            >
              Retry
            </RetryButton>
          </FailureViewContainer>
        )
      }}
    </ThemedContext.Consumer>
  )

  renderGamingView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstants.success:
        return this.renderSuccessView()
      case apiConstants.failure:
        return this.renderFailureView()
      case apiConstants.loading:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="Gaming-bg-container">
        <Header />
        <div className="sidebar-gaming-video-container">
          <SideBar />
          <div className="gaming-video-container" data-testid="gaming">
            {this.renderGamingView()}
          </div>
        </div>
      </div>
    )
  }
}

export default Gaming
