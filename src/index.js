import dotenv from 'dotenv'
import mongoose from 'mongoose'
import app from './app.js'
import express from 'express'
import connectDB from "./db/index.js"
dotenv.config()
connectDB().then(() => {
    app.listen(process.env.PORT||8000, () => {
        console.log(`Server is running on port ${process.env.PORT||8000}`)
    })
}).catch((err) => {
    console.log("mongoose connection error: " + err)
})


