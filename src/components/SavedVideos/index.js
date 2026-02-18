import {MdPlaylistAdd} from 'react-icons/md'

import Header from '../Header'
import SideBar from '../SideBar'
import ThemedContext from '../../ThemeContext'
import TrendingVideoCard from '../TrendingVideoCard'
import {
  TopBannerContainer,
  TopBannerLogoContainer,
  TopBannerHeadingText,
  SavedVideosListContainer,
  NoSavedVideosContainer,
  NosavedVideosHeading,
} from '../../Styledcomponents'

import './index.css'

const SavedVideos = () => (
  <ThemedContext.Consumer>
    {value => {
      const {isDark, savedList} = value
      return (
        <div className="savedVideos-bg-container">
          <Header />
          <div className="sidebar-saved-videos">
            <SideBar />
            <div className="savedVideos-videos" data-testid="savedVideos">
              {savedList.length > 0 ? (
                <div>
                  <TopBannerContainer theme={isDark}>
                    <TopBannerLogoContainer theme={isDark}>
                      <MdPlaylistAdd className="savedVideos-logo" />
                    </TopBannerLogoContainer>
                    <TopBannerHeadingText theme={isDark}>
                      Saved Videos
                    </TopBannerHeadingText>
                  </TopBannerContainer>
                  <SavedVideosListContainer theme={isDark}>
                    {savedList.map(each => (
                      <TrendingVideoCard
                        key={each.id}
                        trendingVideoData={each}
                      />
                    ))}
                  </SavedVideosListContainer>
                </div>
              ) : (
                <NoSavedVideosContainer theme={isDark}>
                  <img
                    className="noSaved-videos-img"
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <NosavedVideosHeading theme={isDark}>
                    No saved videos found
                  </NosavedVideosHeading>
                  <p className="no-saved-videos-note">
                    You can save your videos while watching them
                  </p>
                </NoSavedVideosContainer>
              )}
            </div>
          </div>
        </div>
      )
    }}
  </ThemedContext.Consumer>
)

export default SavedVideos
