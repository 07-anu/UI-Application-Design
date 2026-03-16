function saveCourse(){
    if (document.getElementById("id").value){
        updateCourse();
    }
    else{
        careateCourse();
    }
}
function careateCourse(){
    let course ={
        "title":document.getElementById("title").value,
        "duration":document.getElementById("duration").value
    };
    httpRequest("http://localhost:3000/courses","POST",course).then(function(response){
        window.location.href = "courselist.html";
    })
}
function loadcourse(){
    let requestParam = new URLSearchParams(window.location.search).get("id");
    if(requestParam)
    {
        document.getElementById("courseFormTitle").textContent="Edit Course";
        httpRequest("http://localhost:3000/courses/" + requestParam,"GET").then(function(Course){
            document.getElementById("id").value = course.id;
            document.getElementById("title").value = course.title;
            document.getElementById("duration").value = course.duration;
        });
    }
    else{
        document.getElementById("courseFormTitle").textContent = "Add Course"
    }
}
function updateCourse(){
    course = {
         id:document.getElementById("id").value,
         title:document.getElementById("title").value,
         duration:document.getElementById("duration").value
    };
    httpRequest("http://localhost:3000/courses/" + document.getElementById("id").value,"PUT",course).then(function(response){
        window.location.href="courselist.html";
    });
}
document.addEventListener('DOMContentLoaded',loadcourse);