from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.responses import StreamingResponse
import qrcode
from io import BytesIO

app = FastAPI()

class QRData(BaseModel):
    data: str

@app.post("/generate")
def generate(qr_data: QRData):
    qr = qrcode.QRCode(
        error_correction=qrcode.constants.ERROR_CORRECT_H
    )
    qr.add_data(qr_data.data)
    qr.make(fit=True)

    img = qr.make_image(fill_color='black', back_color='white')  # ✅ fixed

    buf = BytesIO()
    img.save(buf, format='PNG')
    buf.seek(0)

    return StreamingResponse(buf, media_type="image/png")