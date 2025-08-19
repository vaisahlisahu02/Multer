const express = require("express")
const imageRouter = require("./routes/image.routes")




const app = express()


app.use("/",imageRouter)


module.exports = app