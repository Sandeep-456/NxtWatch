import styled from 'styled-components'

export const VideoandBannerContainer = styled.div`
  min-height: 100vh;
  background-color: ${props => (props.theme === true ? '#181818' : '#f9f9f9')};
  margin-top: 10vh;
  margin-left: 20vw;
  @media (max-width: 768px) {
    min-height: 90vh;
    margin-left: 0px;
    width: 100vw;
  }
`
export const HeaderBgContainer = styled.nav`
  width: 100%;
  height: 10vh;
  background-color: ${props => (props.theme === true ? '#181818' : '#f8fafc')};
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 50px;
  padding-right: 50px;
  position: fixed;
  @media (max-width: 768px) {
    padding: 10px;
    padding-left: 20px;
  }
`
export const SideBarBgContainer = styled.div`
  width: 20vw;
  margin-top: 10vh;
  min-height: 90vh;
  background-color: ${props => (props.theme === true ? '#181818' : '#f8fafc')};
  display: flex;
  position: fixed;
  flex-direction: column;
  justify-content: space-between;
  @media (max-width: 768px) {
    display: none;
  }
`
export const SearchInputContainer = styled.div`
  width: 50%;
  height: 35px;
  display: flex;
  border: solid 1px;
  border-color: ${props => (props.theme === true ? '#424242' : '#cccccc')};
  border-radius: 2px;
  @media (max-width: 768px) {
    width: 100%;
  }
`
export const SearchInput = styled.input`
  width: 100%;
  height: 100%;
  padding-left: 20px;
  background-color: ${props => (props.theme === true ? '#000000' : '#ffffff')};
  color: ${props => (props.theme === true ? '#ffffff' : '#64748b')};
  font-size: 15px;
  font-weight: 400;
  border: none;
  outline: none;
`
export const SearchButton = styled.button`
  width: 60px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  border-left: solid 1px
    ${props => (props.theme === true ? '#424242' : '#cccccc')};
  background-color: ${props => (props.theme === true ? '#181818' : '')};
  color: ${props => (props.theme === true ? ' #606060' : '')};
  cursor: pointer;
  font-size: 18px;
`
export const VideoCardTitle = styled.p`
  color: ${props => (props.theme === true ? '#ffffff' : '#212121')};
  font-size: 15px;
  font-weight: 400;
  margin-top: 0px;
  margin-bottom: 0px;
  line-height: 20px;
  @media (max-width: 768px) {
    font-size: 13px;
  }
`
export const VideoCardChannel = styled.p`
  color: ${props => (props.theme === true ? '#475569' : '#383838')};
  font-size: 14px;
  @media (max-width: 768px) {
    font-size: 12px;
  }
`
export const VideoCardViews = styled.p`
  color: ${props => (props.theme === true ? '#475569' : '#383838')};
  font-size: 15px;
  font-weight: 400;
  margin: 0px;
  @media (max-width: 768px) {
    font-size: 13px;
  }
`
export const VideoCardYear = styled.p`
  color: ${props => (props.theme === true ? '#475569' : '#383838')};
  font-size: 15px;
  font-weight: 400;
  margin: 0px;
  margin-left: 20px;
  @media (max-width: 768px) {
    font-size: 13px;
  }
`
export const NovideoHeading = styled.h1`
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
  font-size: 28px;
  font-weight: 500;
  line-height: 5px;
`
export const NovideoNote = styled.p`
  color: ${props => (props.theme === true ? '#94a3b8' : '#475569')};
  font-size: 20px;
  line-height: 5px;
`
export const FailureHeading = styled.h1`
  color: ${props => (props.theme === true ? '#ffffff' : '#181818')};
  font-size: 38px;
`
export const FailureDescription = styled.p`
  color: ${props => (props.theme === true ? '#94a3b8' : '#475569')};
  font-size: 20px;
  text-align: center;
`
export const RetryButton = styled.button`
  background-color: #4f46e5;
  color: #fff;
  border: none;
  border-radius: 4px;
  height: 40px;
  width: 100px;
  margin-top: 25px;
  cursor: pointer;
`
export const FailureViewContainer = styled.div`
  min-height: 90vh;
  width: 100%;
  padding: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const FailureImg = styled.img`
  width: 40%;
`
export const TopBannerContainer = styled.div`
  display: flex;
  padding: 30px;
  background-color: ${props => (props.theme === true ? '#212121' : '#ebebeb')};
  @media (max-width: 768px) {
    padding: 18px;
  }
`
export const TopBannerLogoContainer = styled.div`
  background-color: ${props => (props.theme === true ? '#000000' : '#d7dfe9')};
  height: 100px;
  width: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 60px;
  @media (max-width: 768px) {
    height: 60px;
    width: 60px;
    margin-left: 20px;
  }
`
export const TopBannerHeadingText = styled.h1`
  color: ${props => (props.theme === true ? '#ffffff' : '#231f20')};
  font-size: 38px;
  margin-left: 20px;
  @media (max-width: 768px) {
    font-size: 26px;
  }
`
export const GamingVideoContainer = styled.div`
  padding: 50px;
  margin: 0px;
  list-style-type: none;
  background-color: ${props => (props.theme === true ? '#0f0f0f' : '#f9f9f9')};
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  @media (max-width: 768px) {
    padding: 10px;
  }
`
export const GamingTitle = styled.p`
  color: ${props => (props.theme === true ? '#ffffff' : '#212121')};
  font-size: 18px;
  font-weight: 500;
  line-height: 5px;
  @media (max-width: 768px) {
    font-size: 12px;
  }
`
export const TrendingVideoContainer = styled.div`
  padding: 50px;
  margin: 0px;
  list-style-type: none;
  background-color: ${props => (props.theme === true ? '#0f0f0f' : '#f9f9f9')};
  @media (max-width: 768px) {
    padding: 10px;
  }
`
export const TrendingTitle = styled.p`
  font-size: 26px;
  margin: 4px;
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
  @media (max-width: 768px) {
    font-size: 16px;
  }
`
export const SavedVideosListContainer = styled.div`
  padding: 50px;
  margin: 0px;
  list-style-type: none;
  background-color: ${props => (props.theme === true ? '#0f0f0f' : '#f9f9f9')};
  @media (max-width: 768px) {
    padding: 10px;
  }
`
export const NoSavedVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  padding: 60px;
  background-color: ${props => (props.theme === true ? '#000000' : '#f4f4f4')};
  @media (max-width: 768px) {
    padding: 10px;
  }
`
export const NosavedVideosHeading = styled.h1`
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
  font-size: 30px;
  font-weight: 600;
  line-height: 5px;
  @media (max-width: 768px) {
    font-size: 18px;
  }
`
export const MainVideosDetailedContainer = styled.div`
  margin-left: 20vw;
  margin-top: 10vh;
  background-color: ${props => (props.theme === true ? '#000000' : '#ebebeb')};
  min-height: 90vh;
  width: 80vw;
  @media (max-width: 768px) {
    margin-left: 0px;
    width: 100%;
  }
`
export const VideoDetialsTitle = styled.p`
  font-size: 18px;
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
`
export const VideoCardName = styled.p`
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
  font-size: 20px;
  @media (max-width: 768px) {
    font-size: 15px;
    margin: 5px;
  }
`
export const VideoCardDescription = styled.p`
  color: ${props => (props.theme === true ? '#ffffff' : '#212121')};
  font-size: 17px;
  @media (max-width: 768px) {
    font-size: 12px;
  }
`
export const CloseBtnContainer = styled.div`
  background-color: ${props => (props.theme === true ? '#000000' : '#f4f4f4')};
  width: 400px;
  height: 200px;
  border-radius: 8px;
  padding: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  box-shadow: 0px 0px 30px 20px
    ${props => (props.theme === true ? '#313131' : '#ebebeb')};
  @media (max-width: 768px) {
    width: 100%;
  }
`
export const PopupText = styled.p`
  color: ${props => (props.theme === true ? '#ffffff' : '#313131')};
  font-size: 18px;
  @media (max-width: 768px) {
    font-size: 16px;
  }
`
export const TriggerBtn = styled.button`
  background-color: transparent;
  border: solid 1px;
  border-color: ${props => (props.theme === true ? '#ffffff' : '#212121')};
  color: ${props => (props.theme === true ? '#ffffff' : '#212121')};
  font-size: 16px;
  font-weight: 600;
  height: 40px;
  width: 100px;
  margin-right: 30px;
  cursor: pointer;
`
export const IconButton = styled.button`
  background-color: transparent;
  border: none;
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
  padding: 0px;
`
export const HamburgerContainer = styled.div`
  background-color: ${props => (props.theme === true ? '#0f0f0f' : '#ffffff')};
  height: 100vh;
  background-size: cover;
  width: 100vw;
  display: flex;
  flex-direction: column;
`
export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  color: ${props => (props.theme === true ? '#ffffff' : '#000000')};
  margin-top: 20px;
  margin-right: 20px;
  font-size: 26px;
  align-self: flex-end;
  margin-bottom: 120px;
`
export const LoginBgContainer = styled.div`
  min-height: 100vh;
  padding: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.theme === true ? '#231f20' : '#ffffff')};
  @media (max-width: 768px) {
    padding: 10px;
  }
`
export const LoginCard = styled.div`
  width: 40%;
  box-shadow: 0px 0px 30px 20px
    ${props => (props.theme === true ? '#181818' : '#ebebeb')};
  padding: 50px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: ${props => (props.theme === true ? '#000000' : '#ffffff')};
  @media (max-width: 768px) {
    width: 100%;
    padding: 20px;
  }
`
export const LableText = styled.label`
  color: ${props => (props.theme === true ? '#ffffff' : '#64748b')};
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
  @media (max-width: 768px) {
    font-size: 13px;
  }
`
