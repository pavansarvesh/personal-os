from datetime import datetime
from uuid import UUID

from app.core.database import get_session
from app.models.capture import (
    Capture,
    CaptureCreate,
    CaptureRead,
    CaptureStatus,
    CaptureUpdate,
)
from app.services.capture_process import process_capture
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select

router = APIRouter(prefix="/captures", tags=["Captures"])


@router.post(
    "/",
    response_model=CaptureRead,
    status_code=status.HTTP_201_CREATED,
)
def create_capture(capture: CaptureCreate, session: Session = Depends(get_session)):
    db_capture = Capture.model_validate(capture)

    session.add(db_capture)
    session.commit()
    session.refresh(db_capture)

    return db_capture


@router.get("/", response_model=list[CaptureRead])
def get_captures(session: Session = Depends(get_session)):
    statement = select(Capture)
    all_captures = session.exec(statement).all()

    return all_captures


@router.get("/{id}", response_model=CaptureRead)
def get_capture(id: UUID, session: Session = Depends(get_session)):
    capture = session.get(Capture, id)

    if capture is None:
        raise HTTPException(
            status_code=404,
            detail="Capture not found",
        )
    return capture


@router.patch("/{id}", response_model=CaptureRead)
def update_capture(
    id: UUID, capture_update: CaptureUpdate, session: Session = Depends(get_session)
):
    capture = session.get(Capture, id)

    if capture is None:
        raise HTTPException(
            status_code=404,
            detail="Capture not found",
        )

    updates = capture_update.model_dump(exclude_unset=True)

    for key, value in updates.items():
        setattr(capture, key, value)

    if capture.status == CaptureStatus.processed:
        capture.processed_at = datetime.utcnow()
    elif capture.status != CaptureStatus.processed:
        capture.processed_at = None

    session.add(capture)
    session.commit()
    session.refresh(capture)

    return capture


@router.delete("/{id}", status_code=status.HTTP_200_OK)
def delete_capture(id: UUID, session: Session = Depends(get_session)):
    capture = session.get(Capture, id)

    if capture is None:
        raise HTTPException(
            status_code=404,
            detail="Capture not found",
        )

    capture.status = CaptureStatus.archived

    session.add(capture)
    session.commit()
    session.refresh(capture)

    return {
        "message": "Capture archived",
        "capture_id": id,
    }


@router.post("/{id}/process", response_model=CaptureRead)
def process(id: UUID, session: Session = Depends(get_session)):
    capture = get_capture(id, session)
    return process_capture(session, capture)
