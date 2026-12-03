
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