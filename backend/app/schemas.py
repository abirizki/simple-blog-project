from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class UserCreate(BaseModel):
    username: str
    email: Optional[str] = None
    password: str

class UserOut(BaseModel):
    id: int
    username: str
    email: Optional[str] = None
    created_at: datetime

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class PostCreate(BaseModel):
    title: str
    body: str

class PostOut(BaseModel):
    id: int
    title: str
    body: str
    owner_id: int
    created_at: datetime

    class Config:
        orm_mode = True

class CommentCreate(BaseModel):
    body: str

class CommentOut(BaseModel):
    id: int
    body: str
    post_id: int
    owner_id: int
    created_at: datetime

    class Config:
        orm_mode = True
