import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
	<div>
	  <h1>Welcome to home page</h1>
	  <Link to="products">Go to products page</Link>
	</div>
  )
}

export default Home
