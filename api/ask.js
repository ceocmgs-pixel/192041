export default async function handler(req, res) {

  const API_KEY = process.env.OPENAI_API_KEY;

  const { question, database, history, lang } = req.body;

  try{
    const response = await fetch("https://api.openai.com/v1/chat/completions",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization":"Bearer " + API_KEY
      },
      body: JSON.stringify({
        model:"gpt-4o-mini",
        messages:[
          {
            role:"system",
            content: lang==="zh"
              ? "你是永續金融專家，請分類並用簡單方式回答"
              : "You are a sustainable finance expert. Answer clearly and classify."
          },
          {
            role:"system",
            content:`知識庫:\n${database.map(i=>i.title+":"+i.content).join("\n")}`
          },
          ...history,
          {role:"user",content:question}
        ]
      })
    });

    const data = await response.json();
    res.status(200).json(data);

  }catch(err){
    res.status(500).json({error:err.message});
  }
}
fetch("/api/ask")