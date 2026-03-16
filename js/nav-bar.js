fetch("nav-bar.html")
.then(function(response){
    return response.text();
})
.then(function(data){
    document.getElementById("navbar").innerHTML = data;
});