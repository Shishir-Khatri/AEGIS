from fastapi import FastAPI

app = FastAPI(
    title="AEGIS ML Service",
    version="0.1.0",
    description="Machine learning service for incident triage, severity prediction, and resource allocation.",
)


@app.get("/health")
def health_check() -> dict[str, str]:
    """Return service health status."""
    return {"status": "ok", "service": "aegis-ml-service"}
