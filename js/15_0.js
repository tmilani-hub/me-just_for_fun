/*   take a table and take the first element and return its reverse   */
function fun_test(params) {
    let fun_step = [];

    const text = params[0];
    fun_step.push(`h4 initialing text: ${text}`);
    let newtext = "";
    fun_step.push(`h4 initialing newtext: ""`);
    if (text != String) {
        newtext = [];
        fun_step.push(`h4 change newtext: []`);
    }
    for (let i = text.length - 1; i >= 0; i--) {
        newtext += text[i];
        fun_step.push(`p adding to newtext character: ${text[i]}`);
    }
    return { result: newtext, step: fun_step };
}

const fun_test_need = [{ type: "text", name: "test", hover: "Hello, World!" }];
const fun_test_name = "Reverse a word";
const fun_test_name_function = fun_test;
