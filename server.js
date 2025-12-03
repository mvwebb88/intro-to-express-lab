// Import Express
const express = require('express')

// Create an Express app
const app = express()

// Section 3 Data Arrays


// Collectibles data
const collectibles = [
  { name: 'shiny ball', price: 5.95 },
  { name: 'autographed picture of a dog', price: 10 },
  { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
]

// Shoes data (Section 4)
const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
]

// Root Route

app.get('/', (req, res) => {
  res.send('<h1>Hello Express!</h1>')
})


// 1. Be Polite, Greet the User

app.get('/greetings/:username', (req, res) => {
  const username = req.params.username
  res.send(`Hello there, ${username}!`)
})


// 2. Rolling the Dice

app.get('/roll/:number', (req, res) => {
  const num = req.params.number

  // Validation: must be a number
  if (isNaN(num)) {
    res.send('You must specify a number.')
    return
  }

  const max = Number(num)
  const rolled = Math.floor(Math.random() * (max + 1))

  res.send(`You rolled a ${rolled}.`)
})


// 3. I Want THAT One!

app.get('/collectibles/:index', (req, res) => {
  const index = req.params.index

  // If index is not valid
  if (!collectibles[index]) {
    res.send('This item is not yet in stock. Check back soon!')
    return
  }

  const item = collectibles[index]
  res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`)
})

// 4. Filter Shoes by Query Parameters

app.get('/shoes', (req, res) => {
  let results = shoes

  // Get query params
  const min = Number(req.query['min-price'])
  const max = Number(req.query['max-price'])
  const type = req.query.type

  // Filter by minimum price
  if (!isNaN(min)) {
    results = results.filter(shoe => shoe.price >= min)
  }

  // Filter by maximum price
  if (!isNaN(max)) {
    results = results.filter(shoe => shoe.price <= max)
  }

  // Filter by type
  if (type) {
    results = results.filter(shoe => shoe.type === type)
  }

  res.send(results)
})


// Start Server

app.listen(3000, () => {
  console.log('Listening on port 3000')
})




