from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from . import schemas, models
from .database import SessionLocal, engine, Base

# Create the database tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Dependency to get a DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# One-time seeding of the database
@app.on_event("startup")
def seed_db():
    db = SessionLocal()
    if db.query(models.Project).count() == 0:
        initial_projects = [
            models.Project(
                name="AI-Powered Video Transcriber",
                description="Una solución de BPA (Business Process Automation) en Python que automatiza la transcripción de video, liberando recursos y permitiendo a los equipos de contenido analizar grandes volúmenes de información.",
                image="img-projects/automatic-transcription.webp",
                liveUrl="#",
                sourceUrl="#"
            ),
            models.Project(
                name="Proyecto 2",
                description="Una breve descripción del proyecto, las tecnologías utilizadas y el problema que resolvió.",
                image="img-projects/AI-Powered-Mobile-Application.webp",
                liveUrl="#",
                sourceUrl="#"
            ),
            models.Project(
                name="Mi Portafolio Personal",
                description="Una breve descripción del proyecto, las tecnologías utilizadas y el problema que resolvió.",
                image="img-projects/portafolio.png",
                liveUrl="#",
                sourceUrl="#"
            )
        ]
        db.add_all(initial_projects)
        db.commit()
    db.close()


@app.get("/api/v1/projects", response_model=list[schemas.Project])
def get_projects(db: Session = Depends(get_db)):
    projects = db.query(models.Project).all()
    return projects