/*   params is an array containing the two numbers to multiply   */
function multiply(params) {
    let fun_step = [];

    let a = params[0];
    let b = params[1];
    let result = a * b;
    fun_step.push(`h4 multiplying ${a} by ${b}`);

    return { result: result, step: fun_step };
}

const multiply_need = [{ type: "number", name: "A", hover: "Enter number one to multiply" }, { type: "number", name: "B", hover: "Enter number two to multiply" }];
const multiply_name = "Multiply two numbers";
const multiply_name_function = multiply;