const fs= require('fs');
const a= 100;

setImmediate(()=>console.log("immediate callback executed"));
Promise.resolve().then(() => console.log("Promise"));
fs.readFile("./File.txt", 'utf8', () => {
   console.log("File reading CB");
});

setTimeout(()=>console.log("Timer Expired"),0);

process.nextTick(()=>console.log("process.nextTick Executed"));

function printA(){
    console.log("a=",a);
};

printA();
console.log("Last line of the file");