let buttons = document.querySelectorAll('button');
let input = document.querySelector('input');
let ce = document.querySelector('#ce');
let hiddenbtns = document.querySelectorAll('.hide');

let ans = "";
let str = "";

// ✅ Factorial
function fact(n) {
    if (!Number.isInteger(n) || n < 0) return NaN;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

// ✅ Main Input Handler (USED BY BOTH BUTTON + KEYBOARD)
function handleInput(val) {

    if (val === '=') {
        evaluateExpression();
        return;
    }

    if (val === 'AC') {
        str = "";
        input.value = "";
        ce.innerHTML = "CE";
        return;
    }

    if (val === 'CE') {
        str = str.slice(0, -1);
        input.value = str;
        return;
    }

    if (val === 'Ans') str += ans;
    else if (val === 'sin') str += 'sin(';
    else if (val === 'cos') str += 'cos(';
    else if (val === 'tan') str += 'tan(';
    else if (val === 'log') str += 'log(';
    else if (val === 'π') str += 'π';
    else if (val === 'e') str += 'e';
    else if (val === 'x^y') str += '^';
    else if (val === '√') str += 'sqrt(';
    else if (val === 'EXP') str += 'exp(';
    else if (val === 'x!') { if (str !== "") str += '!'; }
    else if (val === 'Inv') {
        hiddenbtns.forEach(btn => btn.classList.toggle('hidden'));
        return;
    }
    else if (val === 'sin⁻¹') str += 'asin(';
    else if (val === 'cos⁻¹') str += 'acos(';
    else if (val === 'tan⁻¹') str += 'atan(';
    else if (val === '10^x') str += '10^';
    else if (val === 'x²') str += '^2';
    else if (val === 'y√x') str += 'root(';
    else str += val;

    input.value = str;
}

// ✅ Expression Evaluation
function evaluateExpression() {
    try {
        let expression = str

            .replace(/asin\(([^()]+)\)/g, "(($1>=-1 && $1<=1)?(Math.asin($1)*180/Math.PI):NaN)")
            .replace(/acos\(([^()]+)\)/g, "(($1>=-1 && $1<=1)?(Math.acos($1)*180/Math.PI):NaN)")
            .replace(/atan\(([^()]+)\)/g, "(Math.atan($1)*180/Math.PI)")

            .replace(/(\d)(sin)/g, "$1*$2")
            .replace(/sin\(([^)]+)\)/g, "Math.sin(($1)*Math.PI/180)")
            .replace(/(\d)(cos)/g, "$1*$2")
            .replace(/cos\(([^)]+)\)/g, "Math.cos(($1)*Math.PI/180)")
            .replace(/(\d)(tan)/g, "$1*$2")
            .replace(/tan\(([^)]+)\)/g, "Math.tan(($1)*Math.PI/180)")

            .replace(/(\d)(log)/g, "$1*$2")
            .replace(/log\(([^)]+)\)/g, "Math.log10($1)")

            .replace(/(\d)(π)/g, "$1*$2")
            .replace(/π/g, "Math.PI")
            .replace(/(\d)(e)/g, "$1*$2")
            .replace(/\be\b/g, "Math.E")

            .replace(/(\([^()]+\)|\d+)\^(\([^()]+\)|\d+)/g, "Math.pow($1,$2)")
            .replace(/(\([^()]+\)|\d+)\s*root\s*\(([^)]+)\)/g, "Math.pow($2,1/$1)")
            .replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)")
            .replace(/exp\(([^)]+)\)/g, "Math.exp($1)")
            .replace(/(\([^()]+\)|\d+)!/g, "fact($1)")
            .replace(/10\^(\([^()]+\)|\d+)/g, "Math.pow(10,$1)");

        ans = eval(expression);
        str = "";
        ce.innerHTML = "AC";
        input.value = ans;

    } catch {
        input.value = "ERROR";
        str = "";
    }
}

// ✅ Button Clicks
buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        handleInput(e.target.innerHTML);
    });
});

// ✅ Keyboard Support (FIXED PROPERLY)
window.addEventListener("keydown", (e) => {

    e.preventDefault(); // 🔥 prevents input glitches

    if (!isNaN(e.key)) handleInput(e.key);

    else if (e.key === "Enter") handleInput("=");

    else if (e.key === "Backspace") handleInput("CE");

    else if (["+", "-", "*", "/", ".", "^", "(", ")"].includes(e.key)) {
        handleInput(e.key);
    }
});