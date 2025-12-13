let express = require('express')
let bodyParser = require('body-parser') // เพิ่มบรรทัดนี้

const app = express()

// เพิ่ม 2 บรรทัดนี้เพื่อใช้งาน body-parser
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.get('/status', function (req, res) {
    res.send('Hello nodejs server')
})

app.get('/hello/:person', function (req, res) {
    console.log('hello - ' + req.params.person)
    res.send('say hello with ' + req.params.person)
})

// get basic menu in coffee shop
app.get('/menu/:basicmenuId', function (req, res) {
    res.send('ดูข้อมูลเมนูพื้นฐาน: ' + req.params.basicmenuId)
})

// get all menu in coffee shop
app.get('/menu', function (req, res) {
    res.send('เรียกข้อมูล เมนูทั้งหมด')
})
// create basic menu in coffee shop
app.post('/basicmenu/', function (req, res) {
    res.send('ทำการสร้างเมนูพื้นฐาน: ' + JSON.stringify(req.body))
})

// edit basic menu in coffee shop
app.put('/menu/:basicmenuId', function (req, res) {
    res.send('ทำการแก้ไขเมนูพื้นฐาน: ' + req.params.basicmenuId + ' : ' + JSON.stringify(req.body))
})

// delete basic menu in coffee shop
app.delete('/menu/:basicmenuId', function (req, res) {
    res.send('ทำการลบเมนูพื้นฐาน: ' + req.params.basicmenuId + ' : ' + JSON.stringify(req.body))
})

let port = 8081
app.listen(port, function () {
    console.log('server running on ' + port)
})