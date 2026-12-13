from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from PIL import Image
import io
import urllib.request
import urllib.error
import time

from backend.inference import analyze_image


app = FastAPI(
    title="BioPatch AI",
    description="AI-assisted skin-lesion screening prototype",
    version="1.0.0"
)

# Enable CORS for local development and frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "project": "BioPatch AI",
        "status": "running",
        "description": "AI-assisted skin-lesion screening prototype"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model1": "loaded",
        "model2": "loaded"
    }


@app.get("/esp32/test")
def test_esp32_connection(url: str):
    """
    Test link to ESP32-CAM from the backend, avoiding browser CORS/PNA restrictions.
    Pings common endpoints: /status, /jpg, /capture, /
    """
    base = url.rstrip("/")
    # Ensure scheme
    if not base.startswith("http://") and not base.startswith("https://"):
        base = f"http://{base}"

    endpoints_to_try = ["/jpg", "/capture", "/status", "/"]
    last_err = None

    for ep in endpoints_to_try:
        target = f"{base}{ep}"
        start_t = time.time()
        try:
            req = urllib.request.Request(
                target,
                headers={"User-Agent": "BioPatchAI-Backend/1.0"}
            )
            with urllib.request.urlopen(req, timeout=3.5) as resp:
                elapsed_ms = int((time.time() - start_t) * 1000)
                if resp.status in (200, 204):
                    return {
                        "success": True,
                        "endpoint": ep,
                        "device_url": base,
                        "latency_ms": elapsed_ms,
                        "message": f"Connected to ESP32-CAM at {base}{ep} ({elapsed_ms}ms)"
                    }
        except Exception as e:
            last_err = str(e)
            continue

    raise HTTPException(
        status_code=502,
        detail=f"Unable to reach ESP32 at {url}. Error: {last_err}. Check Wi-Fi connection and IP."
    )


@app.get("/esp32/frame")
def get_esp32_frame(url: str):
    """
    Relays a live JPEG snapshot from the ESP32 camera to the frontend.
    Tries /jpg and /capture.
    """
    base = url.rstrip("/")
    if not base.startswith("http://") and not base.startswith("https://"):
        base = f"http://{base}"

    for ep in ["/jpg", "/capture"]:
        target = f"{base}{ep}"
        try:
            req = urllib.request.Request(
                target,
                headers={"User-Agent": "BioPatchAI-Backend/1.0"}
            )
            with urllib.request.urlopen(req, timeout=4.0) as resp:
                if resp.status == 200:
                    data = resp.read()
                    return Response(
                        content=data,
                        media_type="image/jpeg",
                        headers={
                            "Cache-Control": "no-cache, no-store, must-revalidate",
                            "Access-Control-Allow-Origin": "*"
                        }
                    )
        except Exception:
            continue

    raise HTTPException(
        status_code=502,
        detail="Failed to retrieve camera frame from ESP32."
    )


@app.post("/analyze")
async def analyze(
    file: UploadFile = File(...)
):

    # Check that the uploaded file is an image
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload an image file."
        )

    try:

        # Read uploaded image
        contents = await file.read()

        image = Image.open(
            io.BytesIO(contents)
        ).convert("RGB")

        # Run BioPatch AI
        result = analyze_image(image)

        return {
            "filename": file.filename,
            "result": result
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )