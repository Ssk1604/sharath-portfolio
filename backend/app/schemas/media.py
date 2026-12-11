from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class MediaAssetOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    filename: str
    stored_filename: str
    file_url: str
    file_type: str
    mime_type: str
    file_size: int
    alt_text: Optional[str]
    created_at: datetime
