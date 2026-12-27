"""Local-first API. Request values are never returned or logged."""
from typing import Annotated

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, StringConstraints

from .parser import diff_env, parse_env, validate_env

app = FastAPI(title="gon-api", version="0.1.0")
EnvContent = Annotated[str, StringConstraints(max_length=262_144)]
EnvKey = Annotated[str, StringConstraints(pattern=r"^[A-Za-z_][A-Za-z0-9_]*$", max_length=256)]


class DiffRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    actual: EnvContent
    example: EnvContent


class ValidateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    actual: EnvContent
    required_keys: list[EnvKey] = Field(max_length=4096)


@app.exception_handler(RequestValidationError)
async def invalid_request(_request: Request, _exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(status_code=422, content={"detail": "Invalid request"})


def safe_parse(content: str) -> dict[str, str]:
    try:
        return parse_env(content)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from None


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/v1/diff")
def diff(payload: DiffRequest) -> dict[str, list[str]]:
    return diff_env(safe_parse(payload.actual), safe_parse(payload.example))


@app.post("/v1/validate")
def validate(payload: ValidateRequest) -> dict[str, bool | list[str]]:
    return validate_env(safe_parse(payload.actual), payload.required_keys)

