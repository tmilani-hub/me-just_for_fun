/*   take a table and take the first element and return its reverse   */
function fun_test(params) {
    const text = params[0];
    let newtext = "";
    if (text != String) {
        newtext = [];
    }
    for (let i = text.length - 1; i >= 0; i--) {
        newtext += text[i];
    }
    return newtext;
}

const fun_test_need = [{ type: "text", name: "test", hover: "Hello, World!" }];
const fun_test_name = "Reverse a word";
const fun_test_name_function = fun_test;
