import '../styles/level2.css'
import '../index.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Writeup(){
  const [showLogs, setShowLogs] = useState(false)
  return(
    <>
    <div id='writeup'>
      <h3>
        Okay there's another mystery we need to decode
      </h3>
      <h3>
        This time it's a password of some sort...
      </h3>
      <div>
        All we have are some old <span id='log-btn' onClick={() => {setShowLogs(true)}}>logs</span> left in the court's cabin 
      </div>
      <Input/>
    </div>
    {
      showLogs &&
      (<Logs/>)
    }
    </>
  )
}

function Logs(){
  return(
    <div id='logbook'>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtu.be/dQw4w9WgXcQ?si=H0VHQUWREhbI7rXL">
        Prince Gucci's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtu.be/zWBCO8bNWx4?si=bI5n-qlnnXcG08rn">
        Michael Kaiser's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtu.be/h_D3VFfhvs4?si=VPEBErw1WDr_f7Yr&t=103">
        Queen Annie's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://docs.google.com/document/d/1WB3t5o49EFY8KRKJkZIBMUGSMabsHQNxPvLi8Q8qaxw/edit?usp=sharing">
        Wizard Cyder's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://github.com/RiseMantis/byTheLake/blob/main/Minister's%20orders.txt">
        Minister's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtu.be/ZRtdQ81jPUQ?si=t3EPiFxw3s9GfB6I">
        General Kratos' Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtu.be/u-ZBLZATlhM?si=skA0zoNAlUaxUVuK">
        Vice General Erwin's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtube.com/shorts/gbGoIBcS6PQ?si=dB7WHpkYcfQwGUrN">
        Jester Miku's Log
      </a>
      <a className="log" target="_blank" rel="noopener noreferrer" href="https://youtu.be/Zi_XLOBDo_Y?si=Tfh8YT-2TPjOa82N">
        Billie Jean's Log
      </a>
    </div>
  )
}

function Input(){

  const navigate = useNavigate();
  const [okay, setOk] = useState("");

  const handleSubmit = async () => {
    const nameinp = document.getElementById('pass')
    const pass = nameinp.value;

    console.log(pass)

    try{
      const response = await fetch('http://localhost:5000/api/level2', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ pass: pass })
      })

      if (!response.ok){
        setOk("That did not do the trick")
        return;
      }

      navigate('/iknowaspot')
    }
    catch (err) {
      console.log("ahem", err)
    }
  }

  return(
    <div id='inp'>
      <input type="text" id='pass' placeholder='***{*******}'/>
      <button onClick={() => {handleSubmit()}}> Enter </button>
      <div>
        {okay}
      </div>
    </div>
  )
}

export default function Level2(){
  return(
    <div className='page-wrapper lev2-bg'>
      <div id='back'>
        <Writeup/>
      </div>
    </div>
  )
}