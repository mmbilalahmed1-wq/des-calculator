var input =document.getElementById("inp");


function  cal(cu) {

//console.log()
          input.value+=cu
}



function equal() {
   input.value=eval(input.value)
}


function cl() {
    input.value="";
}