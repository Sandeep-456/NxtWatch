import {Link} from 'react-router-dom'

import ThemedContext from '../../ThemeContext'
import {GamingTitle} from '../../Styledcomponents'
import './index.css'

const GamingCard = props => {
  const {gamingData} = props
  const {thumbnailUrl, viewCount, title, id} = gamingData
  return (
    <ThemedContext.Consumer>
      {value => {
        const {isDark} = value
        return (
          <li className="gaming-card">
            <Link to={`/videos/${id}`} className="link-item">
              <img
                className="gaming-thumbnail-img"
                src={thumbnailUrl}
                alt="video thumbnail"
              />
              <GamingTitle theme={isDark}>{title}</GamingTitle>
              <p className="gaming-views">{viewCount} Watching World Wide</p>
            </Link>
          </li>
        )
      }}
    </ThemedContext.Consumer>
  )
}
export default GamingCard
