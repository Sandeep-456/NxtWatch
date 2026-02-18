import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import ThemedContext from './ThemeContext'
import './App.css'

// Replace your code here
class App extends Component {
  state = {isDark: false, savedList: []}

  changeTheme = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  addToSaved = list => {
    const {savedList} = this.state
    const ispresent = savedList.find(each => each.id === list.id)
    if (ispresent !== undefined) {
      const filteredList = savedList.filter(item => item.id !== list.id)
      this.setState({savedList: filteredList})
    } else {
      this.setState(prevState => ({savedList: [...prevState.savedList, list]}))
    }
  }

  render() {
    const {isDark, savedList} = this.state
    return (
      <ThemedContext.Provider
        value={{
          isDark,
          changeTheme: this.changeTheme,
          savedList,
          addToSaved: this.addToSaved,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <Route path="/*" component={NotFound} />
        </Switch>
      </ThemedContext.Provider>
    )
  }
}

export default App
