import { useState } from 'react'
import '../index.css'
import '../styles/lastact.css'

function Wishes(){
  return(
    <div id='wishes'>
      <div id='midbox'>
        <h1 id='hbd'> Happy Birthday </h1>
        <h1 id='her'> Shreya {'<3'} </h1>
      </div>
    </div>
  )
}

function Doggo(){

  const [lineNo, setLineNo] = useState(0);

  const dialogs = [
    "Hey, welcome wanderer",
    "I see that you have reached the last act of this short puzzle",
    "Myself? They call me HermitPuppy, some call me RiseMantis, but you can call me anytime-",
    "Anyways, about the secret... well there are no real secrets, and sadly there's no real Meowsopotamia :(",
    "But there's one thing that's real...",
    "Today is a special day, isn't it?"
  ]

  const doggo = (
    <div id='doggo'>
      <div>
        <img src='https://i.ibb.co/fz4x7cZZ/Sam-Doggo.png' />
      </div>
      <div id='doggoTxt'>
        {
          dialogs[lineNo]
        }
      </div>
      <div id='btns'>
        <div onClick={() => {
            if (lineNo > 0){
              setLineNo(lineNo => lineNo - 1)
            }
          }
        }><img className='flip btn' src='https://i.ibb.co/XrMzyC6y/pixilart-drawing-2.png'/></div>
        <div onClick={() => {
            if (lineNo < 6){
              setLineNo(lineNo => lineNo + 1)
            }
          }
        }><img className='btn' src='https://i.ibb.co/XrMzyC6y/pixilart-drawing-2.png'/></div>
      </div>
    </div>
  )

  return(
    <div>
    {
      lineNo < 6 && (
        doggo
      )
    }
    {
      lineNo >= 6 && (
        <Wishes/>
      )
    }
    </div>
  )
}

export default function LastAct(){
  return(
    <div>
      <Doggo/>
    </div>
  )
}