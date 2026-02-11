export async function explainExpression(expr, result) {


    //The file talks to ai using fetch

    if(!expr || !result){
        return "Type Something (e.g., (3+5), press =, then click ask AI)" 
    }
    //Read the  API Key
    const key = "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"
    
    if(!key){
        return "Missing API Key."
    }

    //This is our High level prompt with clear rules

    const systemPrompt = "You are a kind math tutor for absolute beginners. Explain like to a 10-year-old." + "Use 3-7 short bullet steps. Prefer everyday words. Do not invent new numbers. "
    + "Explain the order of operations if relevant. End with a one-line recap."

    //The User msg we send
    const userPrompt = 
    `Expression: ${expr}\n` +
    `Result: ${result}\n` +
    `Explain simply, in steps, without extra symbols.`


    //We build the request for body
    const body ={
        model:"google/gemini-flash-1.5",
        messages: [
        {
            "role": "system",
            "content": systemPrompt,
        },
        {
            "role": "user",
            "content": userPrompt
        }
    ]
    }
    try{
        //make the HTTP request with fetch

        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(body),
});
    if(!res.ok){
        return "AI request failed. Check your key, model name, or networks."

    }

    const data = await res.json()

    const text = data?.choices?.[0]?.message?.content?.trim()

    return text || "AI did not return any text"

}catch(err){
        return "Could not reach AI service. Please try again."
    }

}