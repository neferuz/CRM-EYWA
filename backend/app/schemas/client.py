from __future__ import annotations

from enum import Enum
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict


class ClientStatus(str, Enum):
    ACTIVE = "Активный"
    NEW = "Новый"
    CHURNED = "Ушедший"


class ClientDirection(str, Enum):
    BODY = "Body"
    COWORKING = "Coworking"
    COFFEE = "Coffee"


class Subscription(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str = Field(..., description="Subscription name")
    validTill: str = Field(..., alias="valid_till", description="ISO date string when the sub expires")


class Client(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    name: str
    phone: str
    instagram: str | None = None
    source: Literal["Instagram", "Telegram", "Рекомендации", "Google"]
    direction: ClientDirection
    status: ClientStatus
    subscriptions: list[Subscription]
    visits: list[str]
    contraindications: str | None = None
    coachNotes: str | None = Field(default=None, alias="coach_notes")

