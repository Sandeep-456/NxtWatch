import {Link} from 'react-router-dom'

import ThemedContext from '../../ThemeContext'
import {
  VideoCardTitle,
  VideoCardChannel,
  VideoCardViews,
  VideoCardYear,
} from '../../Styledcomponents'
import './index.css'

const VideoCard = props => {
  const {videoDetails} = props
  const {
    id,
    publishedAt,
    thumbnailUrl,
    title,
    viewCount,
    name,
    profileImageUrl,
  } = videoDetails
  return (
    <ThemedContext.Consumer>
      {value => {
        const {isDark} = value
        return (
          <li className="video-card">
            <Link to={`/videos/${id}`} className="link-item">
              <img
                className="video-thumbnail-img"
                src={thumbnailUrl}
                alt="video thumbnail"
              />
              <div className="video-details-container">
                <img
                  className="profile-img"
                  src={profileImageUrl}
                  alt="channel logo"
                />
                <div className="text-container">
                  <VideoCardTitle theme={isDark}>{title}</VideoCardTitle>
                  <VideoCardChannel theme={isDark}>{name}</VideoCardChannel>
                  <div className="year-views">
                    <VideoCardViews theme={isDark}>
                      {viewCount} views
                    </VideoCardViews>
                    <VideoCardYear theme={isDark}>{publishedAt}</VideoCardYear>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        )
      }}
    </ThemedContext.Consumer>
  )
}

export default VideoCard
