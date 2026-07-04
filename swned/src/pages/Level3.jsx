import { useState } from 'react'
import '../index.css'
import '../styles/level3.css'
import { useNavigate } from 'react-router-dom'

function Writeup(){

  const [showPuzzle, setShowPuzzle] = useState(false)

  return(
    <div id='lev3'>
      <div id='writeeup'>
        <div> Well done, all that's left now is this last puzzle </div>
        <div> We have a weirdly shaped <span id='altar-btn' onClick={() => {setShowPuzzle(true)}}>Altar</span> here, looks like more things need to be sorted </div>
        <div> They say these halls were occupied by King Amor II during his reign</div>
      </div>
      {
        showPuzzle &&
        (
          <Puzzle/>
        )
      }
    </div>
  )
}

const PUZZLE_ITEMS = [
  { id: 'wars', src: 'https://i.ibb.co/BVfg0C0S/Wars.png' },
  { id: 'music', src: 'https://i.ibb.co/XvpQWfH/Music.png' },
  { id: 'fire', src: 'https://i.ibb.co/d0t2xnZj/Fire.png' },
  { id: 'cats', src: 'https://i.ibb.co/b5k4tP2Y/Cats.jpg' },
  { id: 'enlightened', src: 'https://i.ibb.co/39rkXt5Y/Enlightened.png' },
  { id: 'love', src: 'https://i.ibb.co/C5X6MDqC/Love.png' },
]

function Puzzle(){

  const navigate = useNavigate();

  const [okay, setOk] = useState("");

  const [selectedOrder, setSelectedOrder] = useState([])

  const toggleItem = (id) => {
    setSelectedOrder(prev => {
      if (prev.includes(id)) {
        return prev.filter(itemId => itemId !== id)
      } else {
        return [...prev, id]
      }
    })
  }

  const renderItem = (item) => {
    const orderIndex = selectedOrder.indexOf(item.id) // -1 if not selected
    const isSelected = orderIndex !== -1

    return (
      <div id='frame'>
        <div
          key={item.id}
          className={`puzzle-item${isSelected ? ' puzzle-item-o' : ''}`}
          onClick={() => {toggleItem(item.id); setOk("")}}
        >
          <img src={item.src} />
        </div>
        <div>
          {isSelected && (
            <div>{orderIndex + 1}</div>
          )}
        </div>
      </div>
    )
  }

  const handleSolve = () => {
    console.log('Selected order:', selectedOrder)
    
    const true_order = ['fire', 'wars', 'love', 'music', 'cats', 'enlightened'];

    const isCorrect = selectedOrder.length === true_order.length && selectedOrder.every((id, i) => id === true_order[i])

    if (isCorrect){
      console.log("yay");
      navigate('/thesecretsikept');
    } 
    else{
      setOk("Not the correct order")
    }
  }

  return(
    <div id='puzzle-box'>
      <div className='puzzle-row'>
        {renderItem(PUZZLE_ITEMS[0])}
        {renderItem(PUZZLE_ITEMS[1])}
      </div>
      <div className='puzzle-row'>
        {renderItem(PUZZLE_ITEMS[2])}
        {renderItem(PUZZLE_ITEMS[3])}
      </div>
      <div className='puzzle-row'>
        {renderItem(PUZZLE_ITEMS[4])}
        {renderItem(PUZZLE_ITEMS[5])}
      </div>
      <div id='btn-box'>
        <div id='submit' onClick={handleSolve}>
          Solve
        </div>
      </div>
      <div>
        {okay}
      </div>
    </div>
  )
}

export default function Level3(){
  return(
    <div className='page-wrapper lev3-bg'>
      <div id='back'>
        <Writeup/>
      </div>
    </div>
  )
}