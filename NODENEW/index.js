const express = require("express")
const app = express();
require("ejs")

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))   // For parsing form data


let userarray = [];
let todos = {}; // Store todos for each user: { username: [todos] }
let currentUser = null;

    app.get("/",(Request,Response)=>{
        // Response.send("Hello World ")
        Response.sendFile(__dirname + "/index.html")
    })

    const username = "temiloluwa";

    app.get("/user",(Request,Response)=>{
        Response.render("index",{username})
    })

    // Signup route
    app.get("/signup", (req, res) => {
        res.render("signup")
    })
    // Login routes
    app.get('/login', (req, res) => {
        res.render('login');
         });
         // Logout route
    app.get("/logout", (req, res) => {
        currentUser = null;
        res.redirect("/login");
    });

    app.get("/user",(Request,Response)=>{
        Response.send("This is user pages")
    })

             
    app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.render("login", { error: "All fields are required" });
    }

    const existingUser = userarray.find(
        user => user.username === username && user.password === password
    );

    if (!existingUser) {
        return res.render("login", { error: "Invalid username or password" });
    }
    currentUser = existingUser.username;

    return res.redirect("/todos");
    });

    app.post("/signup",(Request,Response)=>{
        console.log(Request.body);
        const {username, email, password, comfirmpassword} = Request.body;
        if(!username || !email || !password || !comfirmpassword ){
            Response.send("All fields are required");   
        }else{
            userarray.push(Request.body)
            console.log(userarray);
            Response.redirect("/login");
        }

    })
    //route for todos
    app.get("/todos", (req, res) => {
    if (!currentUser) {
        return res.redirect("/login");
    }
    
    // Get todos for current user
    const userTodos = todos[currentUser] || [];
    res.render("todos", { username: currentUser, todos: userTodos });
    });

    // Add todo
    app.post("/todos/add", (req, res) => {
    if (!currentUser) {
        return res.redirect("/login");
    }
    
    const { todo } = req.body;
    if (todo && todo.trim()) {
        if (!todos[currentUser]) {
            todos[currentUser] = [];
        }
        todos[currentUser].push({
            id: Date.now(),
            text: todo.trim(),
            completed: false
        });
    }
    res.redirect("/todos");
    });

    const Port = 5007 
    app.listen(Port, () => {
    console.log(`Server running on http://localhost:${Port}`);
    });





// let userarray = ["temitayo", "john", "doe"];
// userarray.forEach(user => {
//     console.log(`User: ${user}`);
// });