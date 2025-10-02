let passwordLength = 8;
let textSize = 200;
function passwordLengthChecker(){
    var inputedText = prompt("Enter a full text here:...");
    var inputedPassword = prompt("In order to commit your changes, create a password:..... !not less than 8 character")

    if(inputedPassword.length< passwordLength){
        alert("Your password is too short, not less than "+passwordLength);
    }else{
        alert("Password saved successfully");
        var numberOfCharacterLeft = textSize - inputedText.length;
        if (inputedText.length > textSize){
            alert ("Sorry you are not allowed to enter more than 200 characters the size of your text is "+ inputedText.length+"\n \n"+inputedText.slice(0,201))
        }else{ 
            alert("You have entered "+ inputedText.length+" Character(s), "+numberOfCharacterLeft +" left");
        }
    }

}
passwordLengthChecker();
