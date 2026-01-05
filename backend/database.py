from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


db_url = "postgresql://postgres:0945@localhost:5432/fapi_test_db"

engine = create_engine(db_url)

db_session = sessionmaker(autocommit=False, autoflush=False, bind=engine)