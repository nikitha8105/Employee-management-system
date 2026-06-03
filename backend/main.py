from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, Response
from fastapi import Depends
from fastapi import UploadFile
from fastapi import File
from fastapi import Form
from fastapi import Header
from fastapi import Cookie

from sqlalchemy.orm import Session
import base64

import models
import schemas

from database import engine
from database import SessionLocal

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)
def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()
        
@app.get("/")
def home():

    return {
        "message": "Employee Management System"
    }
@app.post("/employees")
def add_employee(
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):

    new_employee = models.Employee(
        id=employee.id,
        name=employee.name,
        email=employee.email,
        department=employee.department
    )

    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    return new_employee

@app.get("/employees/{employee_id}")
def get_employee(
    employee_id: str,
    db: Session = Depends(get_db)
):

    employee = db.query(
        models.Employee
    ).filter(
        models.Employee.id == employee_id
    ).first()

    return {"id": employee.id, "name": employee.name, "email": employee.email, "department": employee.department} if employee else None

@app.get("/employees")
def search_employee(
    department: str,
    db: Session = Depends(get_db)
):

    employees = db.query(
        models.Employee
    ).filter(
        models.Employee.department == department
    ).all()

    result = []
    for emp in employees:
        emp_dict = {
            "id": emp.id,
            "name": emp.name,
            "email": emp.email,
            "department": emp.department,
            "photo": base64.b64encode(emp.photo).decode('utf-8') if emp.photo else None
        }
        result.append(emp_dict)
    return result

@app.post("/login")
def login(
    username: str = Form(...),
    password: str = Form(...)
):

    if username == "admin" and password == "1234":

        return {
            "message": "Login Successful"
        }

    return {
        "message": "Invalid Credentials"
    }
    
@app.get("/profile")
def profile(
    authorization: str = Header(None)
):

    return {
        "token": authorization
    }
    
    
@app.post("/set-cookie")    
def set_cookie(response: Response):

    response.set_cookie(
        key="user",
        value="nikitha"
    )

    return {
        "message": "cookie set"
    }
    
@app.get("/get-cookie")
def get_cookie(
    user: str = Cookie(None)
):

    return {
        "cookie": user
    }
    
@app.post("/upload/{employee_id}")
async def upload_photo(
    employee_id: str,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    employee = db.query(
        models.Employee
    ).filter(
        models.Employee.id == employee_id
    ).first()

    employee.photo = await file.read()

    db.commit()

    return {
        "message": "uploaded successfully"
    }
    
@app.get("/all-employees")
def get_all_employees(
    db: Session = Depends(get_db)
):

    employees = db.query(
        models.Employee
    ).all()

    result = []
    for emp in employees:
        emp_dict = {
            "id": emp.id,
            "name": emp.name,
            "email": emp.email,
            "department": emp.department,
            "photo": base64.b64encode(emp.photo).decode('utf-8') if emp.photo else None
        }
        result.append(emp_dict)
    return result


@app.post("/interns")
def add_intern(
    intern: schemas.InternCreate,
    db: Session = Depends(get_db)
):

    new_intern = models.Intern(
        id=intern.id,
        name=intern.name,
        email=intern.email,
        department=intern.department
    )

    db.add(new_intern)
    db.commit()
    db.refresh(new_intern)

    return new_intern


@app.get("/interns/{intern_id}")
def get_intern(
    intern_id: str,
    db: Session = Depends(get_db)
):

    intern = db.query(
        models.Intern
    ).filter(
        models.Intern.id == intern_id
    ).first()

    return {"id": intern.id, "name": intern.name, "email": intern.email, "department": intern.department} if intern else None


@app.get("/interns")
def search_intern(
    department: str,
    db: Session = Depends(get_db)
):

    interns = db.query(
        models.Intern
    ).filter(
        models.Intern.department == department
    ).all()

    result = []
    for intern in interns:
        intern_dict = {
            "id": intern.id,
            "name": intern.name,
            "email": intern.email,
            "department": intern.department,
            "photo": base64.b64encode(intern.photo).decode('utf-8') if intern.photo else None
        }
        result.append(intern_dict)
    return result


@app.post("/upload-intern/{intern_id}")
async def upload_intern_photo(
    intern_id: str,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    intern = db.query(
        models.Intern
    ).filter(
        models.Intern.id == intern_id
    ).first()

    intern.photo = await file.read()

    db.commit()

    return {
        "message": "uploaded successfully"
    }


@app.get("/all-interns")
def get_all_interns(
    db: Session = Depends(get_db)
):

    interns = db.query(
        models.Intern
    ).all()

    result = []
    for intern in interns:
        intern_dict = {
            "id": intern.id,
            "name": intern.name,
            "email": intern.email,
            "department": intern.department,
            "photo": base64.b64encode(intern.photo).decode('utf-8') if intern.photo else None
        }
        result.append(intern_dict)
    return result


@app.delete("/employees/{employee_id}")
def delete_employee(
    employee_id: str,
    db: Session = Depends(get_db)
):
    employee = db.query(
        models.Employee
    ).filter(
        models.Employee.id == employee_id
    ).first()
    
    if not employee:
        return {"message": "Employee not found"}
    
    db.delete(employee)
    db.commit()
    
    return {"message": "Employee deleted successfully"}


@app.put("/employees/{employee_id}")
def update_employee(
    employee_id: str,
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):
    existing_employee = db.query(
        models.Employee
    ).filter(
        models.Employee.id == employee_id
    ).first()
    
    if not existing_employee:
        return {"message": "Employee not found"}
    
    existing_employee.name = employee.name
    existing_employee.email = employee.email
    existing_employee.department = employee.department
    
    db.commit()
    db.refresh(existing_employee)
    
    return existing_employee


@app.delete("/interns/{intern_id}")
def delete_intern(
    intern_id: str,
    db: Session = Depends(get_db)
):
    intern = db.query(
        models.Intern
    ).filter(
        models.Intern.id == intern_id
    ).first()
    
    if not intern:
        return {"message": "Intern not found"}
    
    db.delete(intern)
    db.commit()
    
    return {"message": "Intern deleted successfully"}


@app.put("/interns/{intern_id}")
def update_intern(
    intern_id: str,
    intern: schemas.InternCreate,
    db: Session = Depends(get_db)
):
    existing_intern = db.query(
        models.Intern
    ).filter(
        models.Intern.id == intern_id
    ).first()
    
    if not existing_intern:
        return {"message": "Intern not found"}
    
    existing_intern.name = intern.name
    existing_intern.email = intern.email
    existing_intern.department = intern.department
    
    db.commit()
    db.refresh(existing_intern)
    
    return existing_intern
