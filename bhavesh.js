let bigPhoto1 = document.getElementById("big-inner1");
let bigPhoto2 = document.getElementById("big-inner2");
let bigPhoto3 = document.getElementById("big-inner3");
let bigPhoto4 = document.getElementById("big-inner4");
let bigPhoto5 = document.getElementById("big-inner5");
let bigPhoto6 = document.getElementById("big-inner6");

let smallBoxFlower = document.getElementById("Click-btn-flower");
let smallBox1 = document.getElementById("Click-btn1");
let smallBox2 = document.getElementById("Click-btn2");
let smallBox3 = document.getElementById("Click-btn3");
let smallBox4 = document.getElementById("Click-btn4");
let smallBox5 = document.getElementById("Click-btn5");
let smallBox6 = document.getElementById("Click-btn6");



smallBox1.addEventListener("click", clickOne );
smallBox2.addEventListener("click", clickTwo );
smallBox3.addEventListener("click", clickThree );
smallBox4.addEventListener("click", clickFour );
smallBox5.addEventListener("click", clickFive );
smallBox6.addEventListener("click", clickSix );

function clickOne(){
    bigPhoto1.style.display="block"
    bigPhoto2.style.display="none"
    bigPhoto3.style.display="none"
    bigPhoto4.style.display="none"
    bigPhoto5.style.display="none"
    bigPhoto6.style.display="none"
    smallBox1.style.backgroundColor = "red"
    smallBox2.style.backgroundColor = "white"
    smallBox3.style.backgroundColor = "white"
    smallBox4.style.backgroundColor = "white"
    smallBox5.style.backgroundColor = "white"
    smallBox6.style.backgroundColor = "white"

}
function clickTwo(){
    bigPhoto1.style.display="none"
    bigPhoto2.style.display="block"
    bigPhoto3.style.display="none"
    bigPhoto4.style.display="none"
    bigPhoto5.style.display="none"
    bigPhoto6.style.display="none"
    smallBox1.style.backgroundColor = "white"
    smallBox2.style.backgroundColor = "lightgreen"
    smallBox3.style.backgroundColor = "white"
    smallBox4.style.backgroundColor = "white"
    smallBox5.style.backgroundColor = "white"
    smallBox6.style.backgroundColor = "white"

}

function clickThree(){
    bigPhoto1.style.display="none"
    bigPhoto2.style.display="none"
    bigPhoto3.style.display="block"
    bigPhoto4.style.display="none"
    bigPhoto5.style.display="none"
    bigPhoto6.style.display="none"
    smallBox1.style.backgroundColor = "white"
    smallBox2.style.backgroundColor = "white"
    smallBox3.style.backgroundColor = "lightblue"
    smallBox4.style.backgroundColor = "white"
    smallBox5.style.backgroundColor = "white"
    smallBox6.style.backgroundColor = "white"

}

function clickFour(){
    bigPhoto1.style.display="none"
    bigPhoto2.style.display="none"
    bigPhoto3.style.display="none"
    bigPhoto4.style.display="block"
    bigPhoto5.style.display="none"
    bigPhoto6.style.display="none"
    smallBox1.style.backgroundColor = "white"
    smallBox2.style.backgroundColor = "white"
    smallBox3.style.backgroundColor = "white"
    smallBox4.style.backgroundColor = "pink"
    smallBox5.style.backgroundColor = "white"
    smallBox6.style.backgroundColor = "white"

}

function clickFive(){
    bigPhoto1.style.display="none"
    bigPhoto2.style.display="none"
    bigPhoto3.style.display="none"
    bigPhoto4.style.display="none"
    bigPhoto5.style.display="block"
    bigPhoto6.style.display="none"
    smallBox1.style.backgroundColor = "white"
    smallBox2.style.backgroundColor = "white"
    smallBox3.style.backgroundColor = "white"
    smallBox4.style.backgroundColor = "white"
    smallBox5.style.backgroundColor = "orange"
    smallBox6.style.backgroundColor = "white"

}


function clickSix(){
    bigPhoto1.style.display="none"
    bigPhoto2.style.display="none"
    bigPhoto3.style.display="none"
    bigPhoto4.style.display="none"
    bigPhoto5.style.display="none"
    bigPhoto6.style.display="block"
    smallBox1.style.backgroundColor = "white"
    smallBox2.style.backgroundColor = "white"
    smallBox3.style.backgroundColor = "white"
    smallBox4.style.backgroundColor = "white"
    smallBox5.style.backgroundColor = "white"
    smallBox6.style.backgroundColor = "gray"

}


let a = document.getElementById("second-last-block");
let b = document.getElementById("lastBlock");

a.addEventListener("click" , previous );
b.addEventListener("click" , myFunc);


function myFunc(){
    if(bigPhoto1.style.display=="block"){
        bigPhoto1.style.display="none"
        bigPhoto2.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "lightgreen"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto2.style.display=="block"){
        bigPhoto2.style.display="none"
        bigPhoto3.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "lightblue"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto3.style.display=="block"){
        bigPhoto3.style.display="none"
        bigPhoto4.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "pink"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto4.style.display=="block"){
        bigPhoto4.style.display="none"
        bigPhoto5.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "orange"
        smallBox6.style.backgroundColor = "white"
        
    }else if(bigPhoto5.style.display=="block"){
        bigPhoto5.style.display="none"
        bigPhoto6.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "gray"

    }else{
        bigPhoto1.style.display="block"
        bigPhoto6.style.display="none"
        smallBox1.style.backgroundColor = "red"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"
    }
}


function previous(){
    if(bigPhoto6.style.display=="block"){
        bigPhoto6.style.display="none"
        bigPhoto5.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "orange"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto5.style.display=="block"){
        bigPhoto5.style.display="none"
        bigPhoto4.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "pink"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto4.style.display=="block"){
        bigPhoto4.style.display="none"
        bigPhoto3.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "lightblue"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto3.style.display=="block"){
        bigPhoto3.style.display="none"
        bigPhoto2.style.display="block"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "lightgreen"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else if(bigPhoto2.style.display=="block"){
        bigPhoto2.style.display="none"
        bigPhoto1.style.display="block"
        smallBox1.style.backgroundColor = "red"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "white"

    }else{
        bigPhoto6.style.display="block"
        bigPhoto1.style.display="none"
        smallBox1.style.backgroundColor = "white"
        smallBox2.style.backgroundColor = "white"
        smallBox3.style.backgroundColor = "white"
        smallBox4.style.backgroundColor = "white"
        smallBox5.style.backgroundColor = "white"
        smallBox6.style.backgroundColor = "gray"
    }
}
