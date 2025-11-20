const express = require('express')
const {readFile, writeFile } = require('./utils.js')
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Welcome to server:3000')
})

app.get('/users', (req, res) => {
    let users = readFile('./users.json')
    res.json(users)
})

app.post('/users', (req, res) => {
    let users = readFile('./users.json')
    let body = req.body
    if(!(body.lastName && body.firstName && body.phone && body.age))
        return res.json({
            message: "Malumot toliq kiritilmagan"    
        })
        body.id = users[users.length - 1].id + 1
        users.push(body)
        writeFile('./users.json', users)
        res.json({
            message: "Seccess",
            status: 200,
            users
        })
        
})


// ID yaratish
// app.get('/users/:id', (req, res) => {
//     let id = req.params.id
//     let user = users.find(el => el.id == id)
//     if(!user) res.send("User topilmadi")
//     res.send(user)
// })


app.listen(3000, () => console.log("server 3000 portda ishllayapti"))