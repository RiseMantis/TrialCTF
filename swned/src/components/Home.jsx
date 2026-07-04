import { useState } from 'react'
import '../styles/home.css'
import '../index.css'

function Hint(){
  return(
    <>
    <div>
      Let's get moving, your first destination - 'level1'
    </div>
    <div>
      Where is it you may ask... well you gotta <i><b>search</b></i> for it
    </div>
    </>
  )
}

export default function Home(){
  const [hint, setHint] = useState(false)
  return(
    <div id='welcome' className='page-wrapper home-bg'>
      <h1>
        Hello there Wanderer
      </h1>
      <h3 className='o'>
        Perhaps you are on a hunt for the <strong id='secrets' onClick={() => {setHint(true)}}>Secrets of Meowsopotamia</strong>.
      </h3>
      {
        hint && (
          <Hint/>
        )
      }
    </div>
  )
}