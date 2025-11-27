const vim = document.getElementById("vim");
const search = document.getElementById("submit");
const result = document.getElementById("results");
const vimAPI = "https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/";

async function getVim(a){
    const response = await fetch(`${vimAPI}${a}?format=json`);
    const dataset = await response.json();
    const data = dataset.Results;
    const makeResult = data.find(item => item.Variable === "Make");
    const modelResult = data.find(item => item.Variable === "Model");
    const yearResult = data.find(item => item.Variable === "Model Year");
    const typeResult = data.find(item => item.Variable === "Vehicle Type");
    const details =  [makeResult.Value,modelResult.Value,yearResult.Value,typeResult.Value];
    result.innerHTML = `Make: ${details[0]}<br>Model: ${details[1]}<br>Year: ${details[2]}<br>Type: ${details[3]}`
    console.log(details);
};

search.addEventListener("click", event => {
    getVim(vim.value);
});