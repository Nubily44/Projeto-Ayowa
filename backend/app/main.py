
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import httpx


from app.agents.aya.prompt import AYA_SYSTEM_PROMPT
from app.agents.owa.prompt import OWA_SYSTEM_PROMPT


app = FastAPI(
    title="Projeto Ayowa",
    description="Backend local dos agentes Aya e Owa",
    version="0.2.0"
)


# Prompts disponíveis
AGENT_PROMPTS = {
    "aya": AYA_SYSTEM_PROMPT,
    "owa": OWA_SYSTEM_PROMPT
}


# Modelo da requisição
class ChatRequest(BaseModel):
    agent: str
    message: str


# Modelo da resposta
class ChatResponse(BaseModel):
    agent: str
    response: str


@app.get("/")
async def root():
    return {
        "project": "Projeto Ayowa",
        "status": "online",
        "agents": list(AGENT_PROMPTS.keys())
    }


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):

    agent = request.agent.lower().strip()

    if agent not in AGENT_PROMPTS:
        raise HTTPException(
            status_code=400,
            detail="Agente inválido. Utilize 'aya' ou 'owa'."
        )

    payload = {
        "model": "qwen3:8b",
        "messages": [
            {
                "role": "system",
                "content": AGENT_PROMPTS[agent]
            },
            {
                "role": "user",
                "content": request.message
            }
        ],
        "stream": False
    }

    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            result = await client.post(
                "http://localhost:11434/api/chat",
                json=payload
            )

            result.raise_for_status()
            data = result.json()

            return ChatResponse(
                agent=agent,
                response=data["message"]["content"]
            )

    except httpx.HTTPError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Erro ao comunicar com o Ollama: {error}"
        )
