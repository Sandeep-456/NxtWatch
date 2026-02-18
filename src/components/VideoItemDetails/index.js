import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import Loader from 'react-loader-spinner'
import {BiLike, BiDislike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'

import ThemedContext from '../../ThemeContext'
import {
  MainVideosDetailedContainer,
  VideoDetialsTitle,
  VideoCardDescription,
  VideoCardName,
  FailureHeading,
  FailureDescription,
  RetryButton,
  FailureViewContainer,
  FailureImg,
} from '../../Styledcomponents'
import Header from '../Header'
import SideBar from '../SideBar'

import './index.css'

const apiConstants = {
  success: 'success',
  failure: 'failure',
  loading: 'loading',
}

class VideoItemDetails extends Component {
  state = {videoDetails: {}, apiStatus: '', isLiked: false, isDisliked: false}

  componentDidMount() {
    this.getDetailedVideo()
  }

  getDetailedVideo = async () => {
    this.setState({apiStatus: apiConstants.loading})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/videos/${id}`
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
      const updatedData = {
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        id: data.video_details.id,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
        profileImageUrl: data.video_details.channel.profile_image_url,
        subscriberCount: data.video_details.channel.subscriber_count,
        name: data.video_details.channel.name,
        thumbnailUrl: data.video_details.thumbnail_url,
      }
      this.setState({
        videoDetails: updatedData,
        apiStatus: apiConstants.success,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  onClickLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: prevState.isLiked ? prevState.isDisliked : false,
    }))
  }

  clickDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: prevState.isDisliked ? prevState.isLiked : false,
    }))
  }

  renderVideoDetailed = () => {
    const {videoDetails, isLiked, isDisliked} = this.state
    const clickedLike = isLiked ? 'change-color' : ''
    const clickedDislike = isDisliked ? 'change-color' : ''
    const {
      id,
      title,
      videoUrl,
      viewCount,
      publishedAt,
      profileImageUrl,
      subscriberCount,
      name,
      description,
    } = videoDetails
    return (
      <ThemedContext.Consumer>
        {value => {
          const {isDark, savedList, addToSaved} = value
          const isSaved = savedList.find(each => each.id === id)
          const savedStyle = isSaved ? 'selectedIcon' : ''

          const clickSaveVideo = () => {
            addToSaved(videoDetails)
          }

          return (
            <div className="detailed-video-container">
              <div className="video-player">
                <ReactPlayer height="100%" width="100%" url={videoUrl} />
              </div>
              <div className="video-details-content-card">
                <VideoDetialsTitle theme={isDark}>{title}</VideoDetialsTitle>
                <div className="views-likes-container">
                  <div className="views-published-conatiner">
                    <p className="video-card-content">{viewCount} views</p>
                    <p className="video-card-content">{publishedAt}</p>
                  </div>
                  <div className="like-dislike-container">
                    <button
                      type="button"
                      className={`icon-name ${clickedLike}`}
                      onClick={this.onClickLike}
                    >
                      <BiLike
                        className={`reaction-icon ${
                          isLiked ? 'change-color' : ''
                        }`}
                      />
                      Like
                    </button>
                    <button
                      type="button"
                      className={`icon-name ${clickedDislike}`}
                      onClick={this.clickDislike}
                    >
                      <BiDislike
                        className={`reaction-icon ${
                          isDisliked ? 'change-color' : ''
                        }`}
                      />
                      Dislike
                    </button>
                    <button
                      type="button"
                      className={`icon-name ${savedStyle}`}
                      onClick={clickSaveVideo}
                    >
                      <MdPlaylistAdd className="reaction-icon" />
                      <p>{isSaved ? 'Saved' : 'Save'}</p>
                    </button>
                  </div>
                </div>
                <hr className="hr-line" />
                <div className="video-description-content">
                  <div className="profile-container">
                    <img
                      className="video-profile-img"
                      src={profileImageUrl}
                      alt="channel logo"
                    />
                    <div>
                      <VideoCardName theme={isDark}>{name}</VideoCardName>
                      <p className="video-card-subscriber">
                        {subscriberCount} subscribers
                      </p>
                    </div>
                  </div>
                  <img
                    className="md video-profile-img"
                    src={profileImageUrl}
                    alt="channel logo"
                  />
                  <div>
                    <VideoCardName className="md" theme={isDark}>
                      {name}
                    </VideoCardName>
                    <p className="video-card-subscriber md">
                      {subscriberCount} subscribers
                    </p>
                    <VideoCardDescription theme={isDark}>
                      {description}
                    </VideoCardDescription>
                  </div>
                </div>
              </div>
            </div>
          )
        }}
      </ThemedContext.Consumer>
    )
  }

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

  renderLoadingView = () => (
    <div className="loader-video-details-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderVideoDetailsItem = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstants.success:
        return this.renderVideoDetailed()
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
      <ThemedContext.Consumer>
        {value => {
          const {isDark} = value
          return (
            <div>
              <Header />
              <div className="sidebar-video-container">
                <SideBar />
                <MainVideosDetailedContainer
                  theme={isDark}
                  data-testid="videoItemDetails"
                >
                  {this.renderVideoDetailsItem()}
                </MainVideosDetailedContainer>
              </div>
            </div>
          )
        }}
      </ThemedContext.Consumer>
    )
  }
}

export default VideoItemDetails
