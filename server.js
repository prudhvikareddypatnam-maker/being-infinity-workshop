const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
var users=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"male",
        "image":"john.png"
    },
    {
        "id":2,
        "name":"Jane Doe",
        "gender":"female",
        "image":"jane.png"
    }
]
app.get("/api/users", function(req, res){
    return res.status(200).json(users);
})
app.listen(port, function(){
    console.log("server is running on : http://localhost:", port)
})