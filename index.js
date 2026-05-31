const express = require('express')
const app = express()

// middleware
app.use(express.json())


// routes
app.post('/login', (req,res)=>{
    res.send({message: 'Hello World'})
})

// server
app.listen(5000,()=>{
    console.log('server is runnig!')
})