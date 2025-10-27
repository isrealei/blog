import express from "express"
import bodyParser  from "body-parser"

const app = express();
const port = 3000;

app.use(express.static('public'))
app.use(bodyParser.urlencoded({ extended: true }));

// this will keep track of all the blog bost as there is no database
let posts = [];
let postId = 1;

// this function will capitalize all the first lette for the blog titles
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

// This is the route to get home page with all routes
app.get("/", (req, res) => {
    res.render("index.ejs", {
        posts: posts
    });
})

// Show form to create a new post
app.get("/new", (req, res) => {
    res.render("new.ejs");
})

// Handle form submission and add post
app.post("/submit", (req, res) => {
    let title = req.body["title"];
    let content = req.body["content"];
    postId ++; 
    title = capitalizeFirstLetter(title);
    posts.push({title: title, content: content, postId: postId});
    res.redirect("/");
})

// Show form to edit a specific post
app.get("/edit/:id", (req, res) => {
    const idToFind = parseInt(req.params.id);
    const post = posts.find(p => p.postId === idToFind);
    if (post){
        res.render("edit.ejs", {
          post: post
        });
    }else{
        res.status(404).send("Post not found");
    };

})

// Handle saving the updated post
app.post("/edit/:id", (req, res) => {
    const idToupdate = parseInt(req.params.id);

    // get the existing post
    const post = posts.find(p => p.postId === idToupdate);
     if (!post) {
    return res.status(404).send("Post not found");
  }
//   get update content from the form
    const { title, content, postId} = req.body;

    // update the post
    post.title = title;
    post.content = content;

    // redirect to home page
    res.redirect("/");
})

// Delete the post
app.get("/delete/:id", (req, res) => {
  const idToDelete = parseInt(req.params.id);
  const index = posts.findIndex(p => p.postId === idToDelete);
    if (index !== -1) {
       posts.splice(index, 1);
    }else{
        return res.status(404).send("Post not found");
    }
    res.redirect("/");

});







app.listen (port, () => {
    console.log(`Listening on port ${port}`);
})