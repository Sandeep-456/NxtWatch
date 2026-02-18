import {Link} from 'react-router-dom'

import ThemedContext from '../../ThemeContext'
import {TrendingTitle} from '../../Styledcomponents'
import './index.css'

const TrendingVideoCard = props => {
  const {trendingVideoData} = props
  const {
    name,
    publishedAt,
    thumbnailUrl,
    viewCount,
    profileImageUrl,
    title,
    id,
  } = trendingVideoData
  return (
    <ThemedContext.Consumer>
      {value => {
        const {isDark} = value
        return (
          <li className="trending-card">
            <Link to={`/videos/${id}`} className="trending-link-item">
              <img
                className="treanding-thumbnail-img"
                src={thumbnailUrl}
                alt="video thumbnail"
              />
              <div className="trending-text-container">
                <img
                  className="trending-profile-img"
                  src={profileImageUrl}
                  alt=""
                />
                <div>
                  <TrendingTitle theme={isDark}>{title}</TrendingTitle>
                  <p className="trending-name">{name}</p>
                  <div className="treanding-views-time">
                    <p className="trending-views">{viewCount}k views</p>
                    <p className="trending-time">{publishedAt}</p>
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

export default TrendingVideoCard
