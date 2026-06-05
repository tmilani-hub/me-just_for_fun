

/*   name is always type + input index   */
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
        input.name = tab_param[i].name;
        if (tab_param[i].hover) {
            input.placeholder = tab_param[i].hover;
        }
        form.appendChild(input);
        tab_name.push(input.type + i);
    }
    form.appendChild(btn);
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const Fdata = new FormData(form);
        let data = [];
        for (let i = 0; i < tab_name.length; i++) {
            data.push(Fdata.get(tab_name[i]));
        }
        function_to_call(data);
    });
    return form;
}

function page_initialization(tab_off_all_param, tab_off_all_name, tab_off_all_name_function) {
    let count = 0;
    if (!(tab_off_all_param.length === tab_off_all_name.length && tab_off_all_name.length === tab_off_all_name_function.length)) {
        count = "critical error: lengths of input arrays do not match";
        return count;
    }
    for (let i = 0; i < tab_off_all_param.length; i++) {
        const form = create_form(tab_off_all_param[i].params, tab_off_all_name[i], tab_off_all_name_function[i]);
        $form_land.appendChild(form);
        count++;
    }
    return count;
}


/*
const $ = document.querySelector("");
*/

const $console_content = document.querySelector("#console_content");
const $view_content = document.querySelector("#view_content");
const $form_land = document.querySelector("#form_land");

/*   \/ !!!  test zone !!! \/   */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Hello, World! " + document.location);
    $form_land.appendChild(create_form(fun_test_need, "test", fun_test));
});

/*
for next time:
    finish the page_initialization (test it and make it work),
    create the function to display the result of the FUN function,
    create the function to display the different stage of the FUN function,

    and make FUN !!!!
*/
