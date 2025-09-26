from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine
from . import models
from .routers import auth, posts, comments

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Simple Blog API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(posts.router)
app.include_router(comments.router)

@app.get("/")
def root():
    return {"status": "ok", "message": "Simple Blog API"}
