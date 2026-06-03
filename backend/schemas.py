from pydantic import BaseModel
from typing import Optional

class EmployeeCreate(BaseModel):

    id: str
    name: str
    email: str
    department: str
class EmployeeResponse(BaseModel):
    id: int
    name: str
    email: str
    department: str
    photo: Optional[str] = None
    
    class Config:
        from_attributes = True


class InternCreate(BaseModel):

    id: str
    name: str
    email: str
    department: str
    
class InternResponse(BaseModel):
    id: int
    name: str
    email: str
    department: str
    photo: Optional[str] = None
    
    class Config:
        from_attributes = True
