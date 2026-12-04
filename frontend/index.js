var users=[
    {
        "name":"John Doe",
        "gender":"male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"female",
        "image":"jane.png"
    }
]
var curId=0;
//in index.html
// <button onclick ="toggleUser()">Toggle User</button>
function toggleUser(){
    curId=(curId+1)%users.length;
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    userImage.src=users[curId].image;
    userName.innerText=users[curId].name;
    userGender.innerText=users[curId].gender;
}
function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        var userImage=document.getElementById("user-image");
        var userName=document.getElementById("user-name");
        var userGender=document.getElementById("user-gender");
        userImage.src=data.results[0].picture.large;
        userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
        userGender.innerText=data.results[0].gender;
    })
    .catch(function(error){
        console.log(error);
    })
}
function myrandomuser(){
    fetch("/api/users/randomuser")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        var userImage=document.getElementById("user-image");
        var userName=document.getElementById("user-name");
        var userGender=document.getElementById("user-gender");
        userImage.src=data.image;
        userName.innerText=data.name;
        userGender.innerText=data.gender;
    })
    .catch(function(error){
        console.log(error);
    })
}