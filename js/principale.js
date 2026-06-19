const all_param = [
    fun_test_need,
    multiply_need,
    divide_need,
    plus_need
];
const all_name = [
    fun_test_name,
    multiply_name,
    divide_name,
    plus_name
];
const all_name_function = [
    fun_test_name_function,
    multiply_name_function,
    divide_name_function,
    plus_name_function
];

function page_initialization(tab_off_all_param, tab_off_all_name, tab_off_all_name_function) {
    let count = 0;
    if (!(tab_off_all_param.length === tab_off_all_name.length && tab_off_all_name.length === tab_off_all_name_function.length)) {
        count = "critical error: lengths of input arrays do not match";
        return count;
    }
    for (let i = 0; i < tab_off_all_param.length; i++) {
        const form = create_form(tab_off_all_param[i], tab_off_all_name[i], tab_off_all_name_function[i]);
        $form_land.appendChild(form);
        count++;
    }
    return count;
}

/*   name is always name + input index   */
function create_form(tab_param, form_name, function_to_call) {
    /*  tab_param is an array of objects for creating form inputs  */
    /*  form_name is the name of the form  */
    /*  function_to_call is the function to be called with the form data when submitted  */
    const form = document.createElement("form");
    const btn = document.createElement("button");
    const h4 = document.createElement("h4");
    btn.type = "submit";
    btn.textContent = "Submit";
    h4.textContent = form_name;
    form.appendChild(h4);
    let tab_name = [];
    for (let i = 0; i < tab_param.length; i++) {
        const input = document.createElement("input");
        input.type = tab_param[i].type;
        input.name = tab_param[i].name + i;
        if (tab_param[i].hover) {
            input.placeholder = tab_param[i].hover;
        }
        input.required = true;

        form.appendChild(input);
        tab_name.push(input.name);
    }
    form.appendChild(btn);
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const Fdata = new FormData(form);
        const data = [];

        for (let i = 0; i < tab_name.length; i++) {
            data.push(Fdata.get(tab_name[i]));
        }
        const result = function_to_call(data);
        display_result(result);
    });
    return form;
}

function display_result(result) {
    $view_content.innerHTML += `<h3>Result: ${result}</h3>`;
}

function switch_light(light_on) {
    if (light_on) {
        document.documentElement.classList.add("theme-black");
    } else {
        document.documentElement.classList.remove("theme-black");
    }
}

const $type_code = document.getElementById("type_code");
const $view_content = document.getElementById("view_content");
const $form_land = document.getElementById("form_land");
const $reset_button = document.getElementById("reset_button");
const $light_button = document.getElementById("light_button");
const $add_button = document.getElementById("add_button");

let light_on = true;

$reset_button.addEventListener("click", () => {
    $type_code.value = "";
    $view_content.innerHTML = `<h3 class="absolut_title">View result</h3>`;
});

$light_button.addEventListener("click", () => {
    switch_light(light_on);
    light_on = !light_on;
    $light_button.textContent = light_on ? "light on" : "light off";
});

$add_button.addEventListener("click", () => {
    /*   20% finished   */

    
    const code_line = $type_code.value.split('\n').filter(line => line.trim() !== '');
    console.log(code_line);
    let data_need = []
    for (const line of code_line) {
        for (let i = 0; i < line.length; i++) {
            if (line[i] === '/' && line[i + 1] === '*') {
                // Extract data types from comment
                const comment = line.substring(i + 2, line.indexOf('*/', i + 2));
                const [type1, type2] = comment.split(',').map(t => t.trim());
                data_need.push([type1, type2]);
            }
        }
    }
    const function_to_call = new Function("return " + code_line);
    const data = [10, 2]; // Example data
    const result = function_to_call()(data);
    display_result(result);
});

document.addEventListener("DOMContentLoaded", () => {
    console.log("Hello, World! " + document.location);
    page_initialization(all_param, all_name, all_name_function);
});
