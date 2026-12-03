var user = [
    {
        "name": "jane doe",
        "gender": "female"
        "image":"jane.png"
    }
    {
        "name": "john doe",
        "gender": "male",
        "image": "john.png"
    }
]
var  curld = 0;
function toggleuser(){
    curId = (curId + 1) % user.length;
    var userImage = document.getElementById("userImage");
    var userName = document.getElementById("userName");
    var userGender = document.getElementById("userGender");
    userImage.src = user[curId].image;
    userName.innerHTML = user[curId].name;
    userGender.innerHTML = user[curId].gender;
}