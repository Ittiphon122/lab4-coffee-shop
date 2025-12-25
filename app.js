const express = require('express')
const bodyParser = require('body-parser')

const app = express()

// middleware ต้องอยู่ก่อน routes
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// เรียก routes
require('./routes')(app)

// route ทดสอบ
app.get('/status', (req, res) => {
    res.send('Hello nodejs server')
})

app.get('/hello/:person', (req, res) => {
    res.send('say hello with ' + req.params.person)
})

const port = 8081
app.listen(port, () => {
    console.log('server running on ' + port)
})
