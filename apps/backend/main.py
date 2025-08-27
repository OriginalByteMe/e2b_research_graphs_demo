from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "E2B × LangChain(Gemini) Demo API"}


@app.post("/research")
async def research():
    return {"status": "TODO"}


@app.post("/analyze") 
async def analyze():
    return {"status": "TODO"}


@app.post("/charts")
async def charts():
    return {"status": "TODO"}