console.log("Event module loaded M-25.5");

document.getElementById("comntBtn").addEventListener("click",function() {
    const comment = document.getElementById("comntBox");
    const newComment = comment.value;
    const commentConatainer = document.getElementById("comnt-container");
    const newp = document.createElement("p");
    newp.innerText = newComment;
    commentConatainer.appendChild(newp);
    comment.value = "";
    newp.style.color = "red";
    alert("What have you done? You have added a comment: " + newComment);

})

// comment Box -2

document.getElementById("cmnt-btn2").addEventListener("click",function(){
    const comment = document.getElementById("cmnt-box2");
    const newComment = comment.value;
    const commentContainer = document.getElementById("cmnt-container2");
    const newp2 = document.createElement("p");
    newp2.innerText = newComment;
    commentContainer.appendChild(newp2);
    comment.value = "";
    alert("You have added a comment");
    console.log("Comment added: " + newComment);
    newp2.style.color = "purple";

});