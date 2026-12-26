import express from "express"

if (process.env.NODE_ENV !== "production") {
  // .env.local holds your own keys, and isn't committed
  require("dotenv").config({ path: ".env.local" })
  require("dotenv").config()
}

const app = express()

const PORT = process.env.PORT || 3001

app.use(express.json())

app.post("/:route", (req, res) => {
  try {
    const handler = require(`./handlers/${req.params.route}`)
    if (!handler) {
      return res.status(404).json({
        message: `not found`,
      })
    }
    return handler(req, res)
  } catch (e) {
    console.error(e)
    return res.status(500).json({
      message: "unexpected error occured",
    })
  }
})

app.listen(PORT)
