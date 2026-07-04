const express = require('express');
const app = express();

const cors = require('cors');

app.use(cors());
app.use(express.json());

const king_name = "Billie Jean";
const king_gem = "Ruby";
const king_flavour = "Caramelised Ganache";

const the_pass = "CTF{Tatakae}"

app.post('/api/level1', (req, res) => {
  const {name, gem, flavour} = req.body;

  if (!name || !gem || !flavour){
    console.log('no name provided');
    return res.status(400).json({message: "Not Nice"});
  }

  console.log(name, gem, flavour);
  if (name !== king_name || king_gem !== gem || flavour !== king_flavour){
    return res.status(400).json({message: "Not Nice"});
  }

  return res.status(200).json({message: "yay"});
})

app.post('/api/level2', (req, res) => {
  const {pass} = req.body;

  if (!pass){
    console.log('no password provided');
    return res.status(400).json({message: "Not Nice"});
  }

  if (pass !== the_pass){
    return res.status(400).json({message: "Not Nice"});
  }

  return res.status(200).json({message: "yay"});
})

app.listen(5000, () => {
  console.log("Server listening on port 5000")
})