var user = [
    {
        "name":"Jane Hopper",
        "gender":"Female",
        "image":"jane.png"
    },
    {
        "name":"John Doe",
        "gender":"male",
        "image":"john.png"
    }
]
var curId = 0;
function toggleUser(){
    curId = (curId+1) % user.length;
    var userImage = document.getElementById("image");
    var userName = document.getElementById("name");
    var userGender = document.getElementById("gender");

    userImage.src = user[curId].image;
    userName.innerHTML = user[curId].name;
    userGender.innerHTML = user[curId].gender;
}

function randomUser(){
    fetch("https://www.randomuser.me/api/")
    .then(function(res){
        return res.json();
        })
    .then(function(data){
        var userImage = document.getElementById("image");
        var userName = document.getElementById("name");
        var userGender = document.getElementById("gender");

        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first+" "+data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
    })
    .catch(function(err){
        console.log(err);
    })
}
    function myrandomuser(){
    fetch("/api/users/randomuser")
    .then(function(res){
        return res.json();
        })
    .then(function(data){
        var userImage = document.getElementById("image");
        var userName = document.getElementById("name");
        var userGender = document.getElementById("gender");

        userImage.src = data.image;
        userName.innerHTML = data.name;
        userGender.innerHTML = data.gender;
    })
    .catch(function(err){
        console.log(err);
    })

}