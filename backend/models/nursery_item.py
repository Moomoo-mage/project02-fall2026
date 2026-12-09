from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Integer, String

from .base import Base


# Your model inherits from Base
class NurseryItem(Base):
    __tablename__ = "NurseryItem"  # This becomes the table name

    id = Column(Integer, primary_key=True, index=True)  # This becomes a column
    genus = Column(String, nullable=False)
    species = Column(String, nullable=False)
    hardiness = Column(String, nullable=True)
    available = Column(Boolean, default=False)
    deer_resistant = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
