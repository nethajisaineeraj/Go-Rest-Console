let consoleForm = document.getElementById("consoleForm");
let url = document.getElementById("requestUrl");
let requestMethod = document.getElementById("requestMethod");
let requestBody = document.getElementById("requestBody");
let requestUrlErrMsg = document.getElementById("requestUrlErrMsg");
let responseStatus = document.getElementById("responseStatus");
let responseBody = document.getElementById("responseBody");

let options = {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: "Bearer 43033a62f66a721a87c21c796595c8d62a904a5396883343eed5a165a0b6322f"
    },
    body: requestBody.value
};


requestMethod.addEventListener("change", function(event) {
    if (event.target.value === "POST") {
        options.method = "POST";
    } else {
        options.method = "PUT";
    }
})

consoleForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (url.value === "") {
        requestUrlErrMsg.textContent = "Required*";
    } else {
        requestUrlErrMsg.textContent = "";
    }
    fetch(url.value, options)
        .then(function(response) {
            return response.text();
        })
        .then(function(data) {
            let jsonData = JSON.parse(data);
            responseStatus.value = jsonData.code + "";
            responseBody.textContent = data;
        });
});