from datetime import datetime
from uuid import UUID

from app.core.database import get_session
from app.models.project import (
    Project,
    ProjectCreate,
    ProjectRead,
    ProjectStatus,
    ProjectUpdate,
)
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select

router = APIRouter(prefix="/projects", tags=["Projects"])


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_project(project: ProjectCreate, session: Session = Depends(get_session)):
    db_project = Project.model_validate(project)

    session.add(db_project)
    session.commit()
    session.refresh(db_project)

    return db_project


@router.get("/")
def get_all_projects(session: Session = Depends(get_session)):
    statement = select(Project)
    all_projects = session.exec(statement).all()

    return all_projects


@router.get("/{id}", response_model=ProjectRead)
def get_project(id: UUID, session: Session = Depends(get_session)):
    project = session.get(Project, id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found",
        )

    return project


@router.patch("/{id}", response_model=ProjectRead)
def update_project(
    id: UUID, projects_update: ProjectUpdate, session: Session = Depends(get_session)
):
    project = session.get(Project, id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found",
        )
    if project.status == ProjectStatus.archived:
        raise HTTPException(
            status_code=400,
            detail="Archived project cannot be modified"
        )
    updates = projects_update.model_dump(exclude_unset=True)

    for key, value in updates.items():
        setattr(project, key, value)

    project.updated_at = datetime.utcnow()

    session.add(project)
    session.commit()
    session.refresh(project)

    return project


@router.delete("/{id}", status_code=status.HTTP_200_OK)
def delete_project(id: UUID, session: Session = Depends(get_session)):
    project = session.get(Project, id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="project Not Found",
        )
    project.status = ProjectStatus.archived
    project.updated_at = datetime.utcnow()
    session.add(project)
    session.commit()
    session.refresh(project)

    return {
        "message": "project archived",
        "project_id": id,
    }
