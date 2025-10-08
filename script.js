// Part One
function greet(name = "John") {
    console.log(`Hello, ${name}!`);
}

greet("Jimothy");
greet()

// Part Two
function add(num1, num2) {
    return num1 + num2;
}

console.log(add(1,2));

// Part Three
var x = 10;

function change() {
    x = "Muahaha! I changed it!";
    y = "This one's stuck in here! It'll die with the function! Ahah! I'm evil.";
    console.log(y);
    return x;
}

console.log(x);
console.log(change());
console.log(x);

//Part Four
function makeCounter() {
    let count = 0;
    return {
        up() {
            count++;
            return count;
        },
        down() {
            count--;
            return count;
        },
        mult(x = 2) {
            count *= x;
            return count;
        },
        div(x = 2) {
            count /= x;
            return count;
        }
    }

}

let counter = makeCounter();

console.log(counter.up());
console.log(counter.up());
console.log(counter.down());
console.log(counter.mult());
console.log(counter.mult(5));
console.log(counter.div())