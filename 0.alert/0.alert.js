const a = 5;

for (let i = 0; i < a; i++) {
    var count =(i+1);
    alert("Hey let count to 5: " +count);   
}
var yourName= prompt("Hey what is your name?");
alert("Well done "+ yourName);


function test() {
    var a = "3";
    var b = "8";
    
/***********Do not change the code above 👆*******/
//Write your code on lines 7 - 9:
var c = b;
    b = a;
    a = c;
    
/***********Do not change the code below 👇*******/

    alert("a is " + a);
    alert("b is " + b);
}
test();
