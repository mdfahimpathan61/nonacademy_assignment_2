function add(a,b){
    const sum = a + b
    console.log("Addition = ",sum)
}

function sub(a,b){
    const sum = a-b
    
    console.log("Subtraction = ",sum)
}

function multiply(a,b){
    const sum = a*b
    
    console.log("Multiplication : ", sum)
}

function divide(a,b){
    
     if(b == 0){
        console.log("Invalide Operation")
        
    }
    else{
        const sum = a/b
        console.log("Divition : ", sum)
    }
}





function calculator(operator, a , b){
    if(Number.isNaN(a) || Number.isNaN(b)){
        console.log("Provide Numerical Number not string!!!!..")
    }
    else if(operator == 1){
        add(a,b)
    }
    else if(operator == 2){
        sub(a,b)
    }
    else if(operator == 3){
        multiply(a,b)
    }
    else if(operator == 4){
        divide(a,b)
    }
    else{
        alert("Please give a valid Operator")
    }
}




console.log(" 1 = Addition\n 2 = Subtraction\n 3 = Multiplication\n 4 = Divition")

const operator = prompt("Choose an operator : ")
const a = parseFloat(prompt("Give the first value : "))
const b = parseFloat(prompt("Give the second value : "))
calculator(operator, a, b)

