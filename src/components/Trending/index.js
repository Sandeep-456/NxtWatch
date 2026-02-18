import {Component} from 'react'
import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import SideBar from '../SideBar'
import TrendingVideoCard from '../TrendingVideoCard'
import ThemedContext from '../../ThemeContext'
import {
  TopBannerContainer,
  TopBannerLogoContainer,
  TopBannerHeadingText,
  TrendingVideoContainer,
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

class Trending extends Component {
  state = {trendingVideoList: [], apiStatus: ''}

  componentDidMount() {
    this.getTrendingvideos()
  }

  getTrendingvideos = async () => {
    this.setState({apiStatus: apiConstants.loading})
    const url = 'https://apis.ccbp.in/videos/trending'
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
        name: each.channel.name,
        profileImageUrl: each.channel.profile_image_url,
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
        title: each.title,
      }))
      this.setState({
        trendingVideoList: updatedData,
        apiStatus: apiConstants.success,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {trendingVideoList} = this.state
    return (
      <ThemedContext.Consumer>
        {value => {
          const {isDark} = value
          return (
            <div>
              <TopBannerContainer theme={isDark}>
                <TopBannerLogoContainer theme={isDark}>
                  <HiFire className="trending-logo" />
                </TopBannerLogoContainer>
                <TopBannerHeadingText theme={isDark}>
                  Trending
                </TopBannerHeadingText>
              </TopBannerContainer>
              <TrendingVideoContainer theme={isDark}>
                {trendingVideoList.map(each => (
                  <TrendingVideoCard key={each.id} trendingVideoData={each} />
                ))}
              </TrendingVideoContainer>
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

  renderTrendingView = () => {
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
      <div className="treanding-bg-container">
        <Header />
        <div className="sidebar-trending-video">
          <SideBar />
          <div className="treanding-videos-container" data-testid="trending">
            {this.renderTrendingView()}
          </div>
        </div>
      </div>
    )
  }
}

export default Trending
