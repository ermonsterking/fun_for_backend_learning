require('dotenv').config()
console.log("hello,brother")

const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('hello monsterking')
})
// alwaya use "/" here

app.get('/login',(req,res) => {
    res.send('<h1> please say hii to monster</h1>')
})

app.get('/youtube', (req,res) =>{
    res.send("<h2>monster loves to cook food for his friend and family and also share these to their loving ones</h2>")
} )

app.get('/whatsapp',(req,res) => {
    res.send('<h2> i move to the aloks room for getting shelter from the flood</h2>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
