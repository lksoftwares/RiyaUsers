const express = require('express')
const homeRouter = require('./router/homeRoutes')
const userRouter = require('./router/userRoutes')

const app = express()

const PORT = 8787;

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/', homeRouter)
app.use('/', userRouter)

app.listen(PORT, () =>{
    console.log('server started')
})