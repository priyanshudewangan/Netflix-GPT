
import Body from './components/Body'
import Login from './components/Login'
import { Routes, Route } from 'react-router-dom'
import BasePage from './components/BasePage'
import Browse from './components/Browse'
import { Provider } from 'react-redux' //1st step
import appStore from './utils/appStore' //2nd step
import PlayButton from './components/PlayButton'

function App() {
  return (
    <Provider store={appStore}>
      <Body>
        <Routes>
          <Route path="/" element={<BasePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/PlayButton" element={<PlayButton/>}/>
        </Routes>
      </Body>
    </Provider>
  );
}

export default App