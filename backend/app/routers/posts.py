from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, crud, database, utils, models
from fastapi.security import OAuth2PasswordBearer
from ..utils import decode_token

router = APIRouter(prefix="/posts", tags=["posts"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

def get_current_user_from_token(token: str = Depends(oauth2_scheme), db: Session = Depends(database.get_db)):
    payload = decode_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    username = payload.get("sub")
    user = crud.get_user_by_username(db, username)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

@router.post("/", response_model=schemas.PostOut)
def create_post_endpoint(post: schemas.PostCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user_from_token)):
    return crud.create_post(db, post, current_user.id)

@router.get("/", response_model=List[schemas.PostOut])
def list_posts(skip: int = 0, limit: int = 50, db: Session = Depends(database.get_db)):
    return crud.get_posts(db, skip, limit)

@router.get("/{post_id}", response_model=schemas.PostOut)
def get_post(post_id: int, db: Session = Depends(database.get_db)):
    post = crud.get_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post

@router.put("/{post_id}", response_model=schemas.PostOut)
def update_post_endpoint(post_id: int, post_data: schemas.PostCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user_from_token)):
    updated = crud.update_post(db, post_id, post_data, current_user.id)
    if not updated:
        raise HTTPException(status_code=403, detail="Not allowed or not found")
    return updated

@router.delete("/{post_id}")
def delete_post_endpoint(post_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user_from_token)):
    ok = crud.delete_post(db, post_id, current_user.id)
    if not ok:
        raise HTTPException(status_code=403, detail="Not allowed or not found")
    return {"detail": "deleted"}
