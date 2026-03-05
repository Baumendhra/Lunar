export function createPanel(result){

const panel = document.createElement("div");

panel.style.position="fixed";
panel.style.bottom="20px";
panel.style.right="20px";
panel.style.background="white";
panel.style.padding="15px";
panel.style.border="1px solid #ccc";
panel.style.zIndex=9999;

panel.innerHTML = `
<h3>AI Terms Analysis</h3>
<p>${result.summary}</p>
<p>Risk: ${result.risk_level}</p>
`;

document.body.appendChild(panel);

}