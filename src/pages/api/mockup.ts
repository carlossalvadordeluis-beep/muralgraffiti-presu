import type { NextApiRequest, NextApiResponse } from 'next'

// Este endpoint actúa como PROXY a tu proveedor de IA para no exponer la API key en el navegador.
// Implementa aquí la integración real. Debajo tienes dos ejemplos (OpenAI y Stability) comentados.

export default async function handler(req:NextApiRequest, res:NextApiResponse){
  if(req.method !== 'POST') return res.status(405).end()
  const { prompt } = req.body as { prompt:string }
  try{
    // 1) EJEMPLO OpenAI Images (sustituye por el SDK oficial si lo prefieres)
    // const apiKey = process.env.OPENAI_API_KEY
    // const r = await fetch('https://api.openai.com/v1/images/generations', {
    //   method:'POST', headers:{ 'Content-Type':'application/json', 'Authorization':`Bearer ${apiKey}`},
    //   body: JSON.stringify({ model:'gpt-image-1', prompt, size:'1024x1024' })
    // })
    // const j = await r.json()
    // const imageUrl = j.data?.[0]?.url

    // 2) EJEMPLO Stability (SDXL) vía API REST
    // const r = await fetch('https://api.stability.ai/v1/generation/sdxl-1024-v1-0/text-to-image', {
    //   method:'POST', headers: { 'Content-Type':'application/json', 'Authorization':`Bearer ${process.env.STABILITY_API_KEY}` },
    //   body: JSON.stringify({ text_prompts:[{text: prompt}], cfg_scale:7, width:1024, height:1024, samples:1 })
    // })
    // const j = await r.json()
    // const imageUrl = j?.artifacts?.[0]?.url

    // Simulación si aún no has configurado IA:
    const imageUrl = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80'

    if(!imageUrl) throw new Error('No image returned')
    res.status(200).json({ imageUrl })
  }catch(e:any){
    res.status(500).json({ error: e.message })
  }
}
