import {Component} from 'react'
import Cookies from 'js-cookie'
import {AiOutlineSearch} from 'react-icons/ai'
import {IoCloseSharp} from 'react-icons/io5'
import Loader from 'react-loader-spinner'

import ThemedContext from '../../ThemeContext'
import Header from '../Header'
import SideBar from '../SideBar'
import VideoCard from '../VideoCard'
import {
  VideoandBannerContainer,
  SearchInputContainer,
  SearchInput,
  SearchButton,
  NovideoHeading,
  NovideoNote,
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

class Home extends Component {
  state = {searchInput: '', videosData: [], apiStatus: '', isBannerShown: true}

  componentDidMount() {
    this.getVideoData()
  }

  getVideoData = async () => {
    this.setState({apiStatus: apiConstants.loading})
    const {searchInput} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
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
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        title: each.title,
        viewCount: each.view_count,
        name: each.channel.name,
        profileImageUrl: each.channel.profile_image_url,
      }))
      this.setState({videosData: updatedData, apiStatus: apiConstants.success})
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  searchFilter = () => {
    this.getVideoData()
  }

  updateSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickCloseBtn = () => {
    this.setState({isBannerShown: false})
  }

  clickRetryBtn = () => {
    this.getVideoData()
  }

  renderSuccessView = () => {
    const {videosData} = this.state
    const isPresent = videosData.length > 0
    return (
      <div>
        {isPresent ? (
          <ul className="video-card-container">
            {videosData.map(each => (
              <VideoCard key={each.id} videoDetails={each} />
            ))}
          </ul>
        ) : (
          this.renderNoVideosView()
        )}
      </div>
    )
  }

  renderNoVideosView = () => (
    <ThemedContext.Consumer>
      {value => {
        const {isDark} = value
        return (
          <div className="no-videos-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png "
              alt="no videos"
              className="no-video-img"
            />
            <NovideoHeading theme={isDark}>
              No search results found
            </NovideoHeading>
            <NovideoNote theme={isDark}>
              Try different key words or remove search filter
            </NovideoNote>
            <button
              type="button"
              className="retry-btn"
              onClick={this.clickRetryBtn}
            >
              Retry
            </button>
          </div>
        )
      }}
    </ThemedContext.Consumer>
  )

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

  renderHomeContainer = () => {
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
    const {isBannerShown} = this.state
    return (
      <ThemedContext.Consumer>
        {value => {
          const {isDark} = value
          return (
            <div className="home-bg-container">
              <Header />
              <div className="sidebar-video-container">
                <SideBar />
                <VideoandBannerContainer data-testid="home" theme={isDark}>
                  {isBannerShown && (
                    <div className="banner-container" data-testid="banner">
                      <div className="logo-btn-container">
                        <img
                          className="banner-logo"
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                        />
                        <p className="banner-note">
                          Buy Nxt Watch Premium prepaid plans with UPI
                        </p>
                        <button type="button" className="banner-btn">
                          GET IT NOW
                        </button>
                      </div>
                      <button
                        data-testid="close"
                        type="button"
                        className="close-btn"
                        onClick={this.onClickCloseBtn}
                      >
                        <IoCloseSharp />
                      </button>
                    </div>
                  )}
                  <div className="videos-search-container">
                    <SearchInputContainer theme={isDark}>
                      <SearchInput
                        theme={isDark}
                        type="search"
                        placeholder="search"
                        onChange={this.updateSearchInput}
                      />
                      <div>
                        <SearchButton
                          data-testid="searchButton"
                          theme={isDark}
                          type="button"
                          className="search-btn"
                          onClick={this.searchFilter}
                        >
                          <AiOutlineSearch />
                        </SearchButton>
                      </div>
                    </SearchInputContainer>
                    {this.renderHomeContainer()}
                  </div>
                </VideoandBannerContainer>
              </div>
            </div>
          )
        }}
      </ThemedContext.Consumer>
    )
  }
}

export default Home
