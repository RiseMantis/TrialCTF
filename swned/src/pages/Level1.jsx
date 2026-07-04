import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/level1.css'
import '../index.css'

function Image(){
  return(
    <h3>
      Looks like the King left a <a id="note" href={'https://drive.google.com/uc?export=download&id=1IcsS8ROLZlBGHk0438HUFQnRzNc6jB0F'}> Note </a>
    </h3>
  )
}

function Writeup(){
  return(
    <>
      <h3>
        Oh the Great King of Meowsopotamia! <br/>
        Not much is known about him, apart from the stories engraved in papyrus that tell us he was a rather self-obsessed fellow
      </h3>
      <h3>
        In order reach closer to his kingdom's secrets, we must complete this poem
      </h3>
    </>
  )
}

function Poem(){

  const [ok, setOk] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    const nameinp = document.getElementById('name')
    const name = nameinp.value;

    const geminp = document.getElementById('gem')
    const gem = geminp.value;

    const flavourinp = document.getElementById('flavour')
    const flavour = flavourinp.value;

    console.log({ name: name, gem: gem, flavour: flavour })

    try{
      const response = await fetch('http://localhost:5000/api/level1', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name, gem: gem, flavour: flavour })
      })

      if (!response.ok){
        setOk("Did not work? Lets try something else")
        return;
      }

      navigate('/thesecondlevelmeowdontguessurlsnow')
    }
    catch (err) {
      console.log("ahem", err)
    }
  }

  return(
    <div id='poem'>
      <div className="line">
        <div>The bards sing of the old king, he was being of tall stature and wrinkled skin</div>
      </div>
      <div className="line">
        <div>He came, he saw, he broke the law and the praised the lord</div>
      </div>
      <div className="line">
        <div>He stayed, he reigned, he went by the name - </div>
        <input id='name' type="text"/>
      </div>
      <div className="line">
        <div>Through the scorched lands he held his head strong, with crown on his head carrying his favourite gemstone - </div>
        <input id='gem' type="text"/>
      </div>
      <div className="line">
        <div>Caught by the habbit of whiskey and wine, his favuorite flavour of the kind - </div>
        <input id='flavour' type="text"/>
      </div>
      <button onClick={() => {
        setOk("");
        handleSubmit();
      }}> Lesgo </button>
      <div>
        {ok}
      </div>
    </div>
  )
}

export default function Level1(){
  return(
    <>
      <div className="page-wrapper lev1-bg">
        <div id='back'>
          <div id='lev1'>
            <Writeup/>
            <Image />
            <Poem/>
          </div>
        </div>
        
      </div>
    </>
  )
}