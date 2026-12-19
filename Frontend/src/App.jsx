import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Post from './Pages/createPost.jsx' 
import Feed from './Pages/Feed.jsx'

const App = () => {
  return (
    <Router>
      <header className="app-name">Post App</header>
      <Routes>
        <Route path="/" element={<Post />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
        
    </Router>
  )
}

export default App
