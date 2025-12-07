function ac(){
    document.getElementById("enter").value ="";
}
function show(input){
    document.getElementById("enter").value +=input;
}
function calc(){
    var output=eval(document.getElementById("enter").value);
    document.getElementById("enter").value=output;
}