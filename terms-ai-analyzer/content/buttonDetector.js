export function detectAgreeButton(){

const buttons = document.querySelectorAll("button");

for(let btn of buttons){

const text = btn.innerText.toLowerCase();

if(
text.includes("agree") ||
text.includes("accept") ||
text.includes("continue")
){
return btn;
}

}

return null;

}