const express = require("express");
const app = express();
const port = 3000;
const path = require ("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');
app.use(methodOverride('_method'));


app.use(express.urlencoded({ extended: true}));
// app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id : uuidv4(),
        username : "waheed",
        content : "i love coding"
    },
    {
        id : uuidv4(),
        username : "rahman",
        content : "i love sleeping"
    },
    {
        id : uuidv4(),
        username : "apnacollege",
        content : "i love teaching"
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts }); 
});


app.get("/posts/new", (req, res) => {
    res.render("new.ejs"); 
});

app.post("/posts", (req, res) => {
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("/posts");
});

// app.get("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     let post = posts.find((p) => id ===p.id );
//     console.log(post);
    
//     res.send("working");
// });


app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (post) {
        res.render("show.ejs", { post });
        console.log(post);
    } else {
        res.status(404).send("Post not found");
    }
});



app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    if (post) {
        post.content = newContent;
        res.redirect(`/posts`);
    } else {
        res.status(404).send("Post not found");
    }
});

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    if (post) {
        res.render("edit", { post });
    } else {
        res.status(404).send("Post not found");
    }
});


app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id); 
    res.redirect("/posts");
});



app.get("/", (req, res) => {
    console.log("working");
    res.send("Welcome to the homepage!");
});




app.listen(port, (req, res) => {
    console.log("app is listening");
});