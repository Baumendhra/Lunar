document.getElementById("analyze")
.addEventListener("click", async ()=>{

chrome.storage.local.get(["analysis"],(data)=>{

if(!data.analysis){
document.getElementById("summary").innerText =
"No terms detected.";
return;
}

const result = JSON.parse(data.analysis);

document.getElementById("summary").innerText =
"Summary: " + result.summary;

document.getElementById("risk").innerText =
"Risk Level: " + result.risk_level;

document.getElementById("clauses").innerHTML =
result.dangerous_clauses.join("<br>");

});

});