from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import LargeBinary

from database import Base

class Employee(Base):

    __tablename__ = "employees"

    id = Column(String, primary_key=True, index=True)

    name = Column(String)

    email = Column(String)

    department = Column(String)

    photo = Column(LargeBinary)


class Intern(Base):

    __tablename__ = "interns"

    id = Column(String, primary_key=True, index=True)

    name = Column(String)

    email = Column(String)

    department = Column(String)

    photo = Column(LargeBinary)