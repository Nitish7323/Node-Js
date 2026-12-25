const fs= require('fs');
const a= 100;

setImmediate(()=>console.log("immediate callback executed"));

fs.readFile("./File.txt", 'utf8', () => {
   console.log("File reading CB");
});

setTimeout(()=>console.log("Timer Expired"),0);

function printA(){
    console.log("a=",a);
};

printA();
console.log("Last line of the file");