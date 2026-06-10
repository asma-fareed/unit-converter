function convert() {
    let v = document.getElementById("value").value;
    if (v == "") {
        alert("Please enter a value");
    }
    let selectunit = document.getElementById("selectunit").value;
    let selectunit2 = document.getElementById("selectunit2").value;
    let result;
    if (selectunit == "temperature") {
        if (selectunit2 == "celcius") {
            result = (v * 9 / 5) + 32;
        }
        else if (selectunit2 == "fahrenheit") {
            result = (v - 32) * 5 / 9;
        }
    }

    else if (selectunit == "distance") {
        if (selectunit2 == "meter") {
            result = v * 1000;
        }
        else if (selectunit2 == "kilometer") {
            result = v / 1000;
        }
    }
    document.getElementById("result").innerHTML = "Result: " + result;
}