from datetime import datetime
from enum import Enum
from typing import Optional
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class ProjectStatus(str, Enum):
    active = "active"
    completed = "completed"
    archived = "archived"


class ProjectBase(SQLModel):
    name: str
    goal: Optional[str] = None
    deadline: Optional[datetime] = None


class Project(ProjectBase, table=True):
    __tablename__ = "projects"

    id: UUID = Field(default_factory=uuid4, primary_key=True, index=True)
    status: ProjectStatus = Field(default=ProjectStatus.active)

    created_at: datetime = Field(
        default_factory=datetime.utcnow,
    )

    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
    )


class ProjectCreate(ProjectBase):
    """
    Used for POST /projects
    """

    pass


class ProjectUpdate(SQLModel):
    name: Optional[str] = None
    goal: Optional[str] = None
    deadline: Optional[datetime] = None
    status: Optional[ProjectStatus] = None


class ProjectRead(ProjectBase):
    id: UUID
    status: ProjectStatus
    created_at: datetime
    updated_at: datetime
