
let result = document.getElementById("result");



function showProfile() {
    result.innerHTML = "Welcome Student! Your profile information is available.";
}


document.getElementById("profileBtn").addEventListener("click", showProfile);



document.getElementById("courseBtn").addEventListener("click", () => {
    result.innerHTML = "Your course is B.Tech Computer Science and Engineering.";
});



document.getElementById("attendanceBtn").addEventListener("click", function() {
    result.innerHTML = "Your attendance details are available. Keep attending your classes regularly!";
});


// secnd assignment


let offerMessage = document.getElementById("offerMessage");
let taskMessage = document.getElementById("taskMessage");
let progressMessage = document.getElementById("progressMessage");




document.getElementById("offerBtn").addEventListener("click", function() {

    
    offerMessage.innerHTML = "Offer claimed successfully!";

}, { once: true });




document.getElementById("taskBtn").addEventListener("click", function() {


    taskMessage.innerHTML = "Course task completed.";

});




document.getElementById("taskBtn").addEventListener("click", function() {

    
    progressMessage.innerHTML = "Progress updated successfully.";

});