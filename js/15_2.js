/*   params is an array containing the two numbers to divide   */
function divide(params) {
    let fun_step = [];

    let a = params[0];
    let b = params[1];
    let result = a / b;
    fun_step.push(`h4 dividing ${a} by ${b}`);

    return { result: result, step: fun_step };
}

const divide_need = [{ type: "number", name: "A", hover: "Enter number one to divide" }, { type: "number", name: "B", hover: "Enter number two to divide" }];
const divide_name = "Divide two numbers";
const divide_name_function = divide;