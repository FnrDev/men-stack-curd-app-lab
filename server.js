// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const methodOverride = require('method-override')
const morgan = require('morgan')
const Blog = require('./models/Blog')

async function conntectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}

conntectToDB() // connect to database


// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(methodOverride('_method'))
app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT

app.get('/', (req, res) => {
    res.render('homepage.ejs')
})

// Routes go here
app.get('/blogs', async (req, res) => {
    const blogs = await Blog.find()
    res.render('blogs.ejs', { blogs })
})

app.get('/blogs/new', async (req, res) => {
    res.render('blog-create.ejs')
})

app.get('/blogs/:id', async (req, res) => {
    const blog = await Blog.findById(req.params.id)
    res.render('blog-details.ejs', { blog })
})

app.get('/blogs/:id/edit', async (req, res) => {
    const blog = await Blog.findById(req.params.id)
    res.render('blog-edit.ejs', { blog })
})

app.post('/blogs', async (req, res) => {
    console.log(req.body)
    req.body.published = Boolean(req.body.published)
    const created = Blog.create({
        title: req.body.title,
        content: req.body.content,
        published: req.body.published,
        category: req.body.category
    })
    res.redirect('/blogs')
})

app.put('/blogs/:id', async (req, res) => {
    req.body.published = Boolean(req.body.published)
    const updated = await Blog.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        content: req.body.content,
        published: req.body.published,
        category: req.body.category
    })
    res.redirect('/blogs')
})

app.delete('/blogs/:id', async (req, res) => {
    const deleted = await Blog.findByIdAndDelete(req.params.id)
    res.redirect('/blogs')
})

// wildcard for not found check: https://stackoverflow.com/a/78977566
app.get(/(.*)/, (req, res) => {
    res.render('not-found.ejs')
})


app.listen(3000,()=>{
    console.log('App is Running')
}) // listen on port 3000
