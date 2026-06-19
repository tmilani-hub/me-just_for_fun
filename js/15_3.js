/*   params is an array containing the two numbers to add   */
function plus(params) {
    let a = params[0];
    let b = params[1];
    return parseInt(a) + parseInt(b);
}

const plus_need = [{ type: "number", name: "A", hover: "Enter number one to add" }, { type: "number", name: "B", hover: "Enter number two to add" }];
const plus_name = "Add two numbers";
const plus_name_function = plus;