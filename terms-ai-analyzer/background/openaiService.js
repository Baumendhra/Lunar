const API_KEY = "YOUR_API_KEY";

export async function analyzeWithOpenAI(text){

const prompt = `
You are a legal risk analyzer.

Analyze the following Terms and Conditions.

Return JSON in this format:

{
  "summary": "short explanation of the terms",
  "risk_level": "Low | Medium | High",
  "dangerous_clauses": ["list of risky sentences"]
}

Focus on detecting:
- data sharing
- third party access
- tracking
- selling personal data
- automatic payments
- location tracking
- account suspension rights

Terms:
${text}
`;
s

const response = await fetch(
"https://api.openai.com/v1/chat/completions",
{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":`Bearer ${API_KEY}`
},
body:JSON.stringify({
model:"gpt-4.1-mini",
messages:[
{role:"user",content:prompt}
]
})
}
);

const data = await response.json();

return data.choices[0].message.content;

}