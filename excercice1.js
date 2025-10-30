var x = 5;
let y = 10;
const z = 15;

console.log("Valeurs initiales:");
console.log("x =", x); 
console.log("y =", y); 
console.log("z =", z); 

console.log("\nTentative de réassignation:");


x = 20;
console.log("x réassigné à:", x);


y = 25;
console.log("y réassigné à:", y); 


try {
    z = 30; 
    console.log("z réassigné à:", z);
} catch (error) {
    console.log("Erreur pour z:", error.message);
}