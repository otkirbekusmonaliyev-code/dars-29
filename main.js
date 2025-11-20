const express = require('express')
const app = express()

let users = [
    {id: 1, name: "Shodiyor", age: 99},
    {id: 2, name: "Mustafo", age: 89},
    {id: 3, name: "Javohir", age: 101}
]

let cars = [
    {id: 1, model: "Mers", year: 1899},
    {id: 2, model: "BMW", year: 2023}
]

app.get('/', (req, res) => {
    res.send('Welcome to server:3000')
})

// users

app.get('/users', ( request, response ) => {
    response.send(users)
})

app.get('/users/:id', (req, res) => {
    let id = req.params.id
    let user = users.find(el => el.id == id)
    if(!user) res.send("User topilmadi")
    res.send(user)
})

// cars
app.get('/cars', (req, res) => {
    res.send(cars)
})

app.get('/cars/:id', (req, res) => {
    let id = req.params.id
    let car = cars.find(el => el.id == id)
    if(!car) res.send("Car topilmadi")
    res.send(car)
})

app.listen(3000, () => console.log("server 3000 portda ishllayapti"))