import { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

  const [posts, setPosts] = useState([])

  useEffect(() => {

    axios.get('http://localhost:3000/posts')
      .then((response) => {

        console.log(response.data)
        setPosts(response.data.posts)

      })
      .catch((error) => {

        console.log(error)

      })

  }, [])



  return (
    <div>
      <section className="feed-section">

        <h1>Feed</h1>

        {
          posts.length > 0 ? (
            posts.map((post) => (
              <div key={post._id} className="post">

                <img src={post.image} alt={post.caption} />

                <p>{post.caption}</p>

              </div>
            ))
          ) : (
            <p>No posts available</p>
          )
        }

      </section>
    </div>
  )
}

export default Feed