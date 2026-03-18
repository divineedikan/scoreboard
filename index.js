let homeE1 =  document.getElementById("homeScore")
let visitorE1 = document.getElementById("visitorScore")
let foulE1 = document.getElementById("foul")
console.log(foulE1);


let counthome = 0
let countaway = 0
let foull = 0

function plusone(){
    counthome += 1 
    homeE1.textContent = counthome
}
function plustwo(){
    counthome += 2
    homeE1.textContent = counthome

}
function plusthree(){
    counthome += 3
    homeE1.textContent = counthome
}
function plusonee(){
    countaway += 1
    visitorE1.textContent = countaway
}
function plustwoo(){
    countaway += 2
    visitorE1.textContent = countaway
}
function plusthreee(){
    countaway +=3
    visitorE1.textContent= countaway
}
function restart(){
    countaway = 0 
    counthome = 0
    foull = 0
    foulE1.textContent = foull
    homeE1.textContent = counthome
    visitorE1.textContent= countaway

}
function foul(){
    foull += 1
    foulE1.textContent = foull

}