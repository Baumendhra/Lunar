export function detectLegalText(){

const keywords = [
"terms",
"privacy policy",
"user agreement",
"terms and conditions",
"license agreement"
];

const text = document.body.innerText.toLowerCase();

return keywords.some(k => text.includes(k));

}