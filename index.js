// Import ke hai libraryes see
const express = require('express')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const { userRouter } = require('./route/user')
const { adminRouter } = require('./route/admin')
const { localRouter } = require('./route/local')
const app = express()

// Connecting mongo DB 
mongoose.connect("mongodb+srv://kamna:kamnajio@cluster0.7fv79os.mongodb.net/?appName=Cluster0")
     .then(() => console.log( 'Database Connected' ))
     .catch(err => console.log( err ));


// Routs
app.use(express.json());``
app.use('', localRouter)
app.use('/user', userRouter)
app.use('/admin', adminRouter)

app.listen(3000)