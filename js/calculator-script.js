
window.onload = function(){
function displayValue(val) {
    document.getElementById("display").value= document.getElementById("display").value+val

}

function clearDisplay(){
    document.getElementById("display").value=""
}
function calculate(){
   var userInput = document.getElementById("display").value;
   var result = eval(userInput);

   document.getElementById("display").value=result;
}
document.getElementById("micbtn").addEventListener("click",startListening);
function startListening(){
    regonition.start();
}
// Speech Recognition Setup
let recognition;

if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";
} else {
    alert("Speech Recognition not supported in this browser");
}

function startListening() {
    recognition.start();
}

recognition.onresult = function(event) {
    let command = event.results[0][0].transcript;
    automateCalculation(command);
};

function automateCalculation(command) {

    command = command.toLowerCase();

    command = command.replace(/plus|add/g, "+");
    command = command.replace(/minus|subtract/g, "-");
    command = command.replace(/into|multiply|multiple/g, "*");
    command = command.replace(/divide|divided by/g, "/");

    let expression = command.match(/[\d+\-*/.]+/g);

    if (expression) {
        let finalExpression = expression.join("");

        document.getElementById("display").value = finalExpression;

        setTimeout(() => {
            calculate();   // calling YOUR existing function
        }, 500);
    }
}
 }