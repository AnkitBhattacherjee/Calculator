let buttons = document.querySelectorAll('button')
let input = document.querySelector('input')
let ans = ""
let ce = document.querySelector('#ce')
let str = ''
let hiddenbtns = document.querySelectorAll('.hide')


function fact(n) {
    if (!Number.isInteger(n) || n < 0) {
        return NaN;
    }
    else if (n == 0) {
        return 1;
    }

    let res = 1
    for (let i = 2; i <= n; i++) {
        res *= i
    }
    return res;
}



buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            try {
                let expression = str

                    // inverse trig
                    .replace(/asin\(([^()]+)\)/g, "(($1>=-1 && $1<=1) ? (Math.asin($1)*180/Math.PI) : NaN)")
                    .replace(/acos\(([^()]+)\)/g, "(($1>=-1 && $1<=1) ? (Math.acos($1)*180/Math.PI) : NaN)")
                    .replace(/atan\(([^()]+)\)/g, "(Math.atan($1)*180/Math.PI)")

                    // trig
                    .replace(/(\d)(sin)/g, "$1*$2")
                    .replace(/\bsin\(([^)]+)\)/g, "Math.sin(($1) * Math.PI / 180)")
                    .replace(/(\d)(cos)/g, "$1*$2")
                    .replace(/\bcos\(([^)]+)\)/g, "Math.cos(($1) * Math.PI / 180)")
                    .replace(/(\d)(tan)/g, "$1*$2")
                    .replace(/\btan\(([^)]+)\)/g, "Math.tan(($1) * Math.PI / 180)")

                    // log
                    .replace(/(\d)(log)/g, "$1*$2")
                    .replace(/log\(([^)]+)\)/g, "Math.log10($1)")

                    // constants
                    .replace(/(\d)(π)/g, "$1*$2")
                    .replace(/π/g, "Math.PI")
                    .replace(/(\d)(e)/g, "$1*$2")
                    .replace(/\be\b/g, "Math.E")

                    // power
                    .replace(/(\([^()]+\)|\d+)\^(\([^()]+\)|\d+)/g, "Math.pow($1,$2)")

                    // for "3 root (8)"
                    .replace(/(\([^()]+\)|\d+)\s*root\s*\(([^)]+)\)/g, "Math.pow($2,1/$1)")

                    // for "3√8"
                    .replace(/(\([^()]+\)|\d+)\u221A(\([^()]+\)|\d+)/g, "$2^(1/$1)")

                    // square root
                    .replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)")

                    // exponential
                    .replace(/exp\(([^)]+)\)/g, "Math.exp($1)")

                    .replace(/(\([^()]+\)|\d+)!/g, "fact($1)")

                    // 10^x
                    .replace(/10\^(\([^()]+\)|\d+)/g, "Math.pow(10,$1)");
                ans = eval(expression)
                ce.innerHTML = 'AC'
                str = ""
            }
            catch {
                ans = 'ERROR'
                str = ""
            }
            input.value = ans.toString()
        }
        else {
            if (e.target.innerHTML == 'CE') {
                if (str == "") {
                    str = ""
                }
                else if (str == ans) {
                    str = ""
                }
                else {
                    str = str.slice(0, -1)
                }
            }
            else if (e.target.innerHTML == 'AC') {
                if (str == "") {
                    ce.innerHTML = 'CE'
                }
                str = ""
            }
            else if (e.target.innerHTML == 'Ans') {
                str = ans
            }
            else if (e.target.innerHTML == 'sin') {
                str += 'sin('
            }
            else if (e.target.innerHTML == 'cos') {
                str += 'cos('
            }
            else if (e.target.innerHTML == 'tan') {
                str += 'tan('
            }
            else if (e.target.innerHTML == 'log') {
                str += 'log('
            }
            else if (e.target.innerHTML == 'π') {
                str += 'π'
            }
            else if (e.target.innerHTML == 'e') {
                str += 'e'
            }
            else if (e.target.innerHTML == 'x^y') {
                str += '^'
            }
            else if (e.target.innerHTML == '√') {
                str += 'sqrt('
            }
            else if (e.target.innerHTML == 'EXP') {
                str += 'exp('
            }
            else if (e.target.innerHTML == 'x!') {
                if (str != "") {
                    str += '!'
                }
            }
            else if (e.target.innerHTML == 'Inv') {
                hiddenbtns.forEach(hiddenbtn => {
                    hiddenbtn.classList.toggle('hidden')
                });
            }
            else if (e.target.innerHTML == 'sin⁻¹') {
                str += 'asin('
            }
            else if (e.target.innerHTML == 'cos⁻¹') {
                str += 'acos('
            }
            else if (e.target.innerHTML == 'tan⁻¹') {
                str += 'atan('
            }
            else if (e.target.innerHTML == '10^x') {
                str += '10^'
            }
            else if (e.target.innerHTML == 'x²') {
                str += '^2'
            }
            else if (e.target.innerHTML == 'y√x') {
                str += 'root('   // custom syntax
            }
            else {
                str += e.target.innerHTML
            }
            input.value = str
        }
    })
})



window.addEventListener("keydown", (e) => {
    // console.log(e.key)
    if (e.key === '1' || e.key == '2' || e.key == '3' || e.key == '4' || e.key == '5' || e.key == '6' || e.key == '7' || e.key == '8' || e.key == '9' || e.key == '0') {
        str += e.key
        // input.value = str
    }
    if (e.key === 'Backspace' || str === ans.toString()) {
        if (str == "") {
            str = ""
        }
        else {
            str = str.slice(0, -1)
        }
        // input.value = str;
    }})

window.addEventListener("keydown", (e) => {    
    if (e.key === '=' || e.key === 'Enter') {
        try {
            let expression = str
                .replace(/(\d)(e)/g, "$1*Math.E")
                .replace(/\be\b/g, "Math.E")
                .replace(/(\d+)\^(\d+)/g, "Math.pow($1,$2)");
            
            ans = eval(expression);
            str = ans.toString(); 
            ce.innerHTML = 'AC';
        } catch {
            ans = 'ERROR';
            str = "";
        }
    }
        if (e.key == 'CE') {
                if (str === "") {
                    str = ""
                }
                else if (str === ans) {
                    str = ""
                }
                else {
                    str = str.slice(0, -1)
                }
            }
        // 4. Handle Specific Operators
        if (e.key === '^') str += '^';
        if (e.key === 'e') str += 'e';
        
        // Update display
        input.value = str || ans || "0";
});