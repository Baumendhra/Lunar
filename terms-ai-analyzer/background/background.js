import { analyzeWithOpenAI } from "./openaiService.js";

chrome.runtime.onMessage.addListener(async (msg,sender,sendResponse)=>{

if(msg.type==="TERMS_DETECTED"){

const result = await analyzeWithOpenAI(msg.text);

chrome.storage.local.set({
analysis:result
});

}

});