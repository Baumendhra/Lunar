export function highlightClauses(clauses){

clauses.forEach(clause=>{

document.body.innerHTML =
document.body.innerHTML.replace(
clause,
`<mark style="background:red">${clause}</mark>`
);

});

}