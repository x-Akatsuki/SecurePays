
const express = require("express")
const userRoutes = require("./userRoutes")
const routes = express.Router()

routes.use("/user",userRoutes)
routes.use("/auth",userRoutes)

module.exports = routes