export function extractTermsText(){

const elements = document.querySelectorAll("p,li,div");

let text = "";

elements.forEach(el=>{
text += el.innerText + "\n";
});

return text.slice(0,15000);

}