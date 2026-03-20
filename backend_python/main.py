import os
import uvicorn
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
import socketio

from app.config.settings import settings
from app.config.database import connect_to_mongo, close_mongo_connection

# Load environment variables
load_dotenv()

app = FastAPI(title=settings.PROJECT_NAME)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

# Socket.IO setup
sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')
socket_app = socketio.ASGIApp(sio, app)

# CORS Middleware
origins = [
    settings.FRONTEND_URL,
    "http://localhost:8080",
    "http://127.0.0.1:8080",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock error handler
@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"success": False, "message": str(exc)},
    )

# Routes (to be implemented)
# from app.routes import auth, restaurants, orders
# app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
# app.include_router(restaurants.router, prefix="/api/restaurants", tags=["restaurants"])

@app.get("/")
async def root():
    return {"message": "Welcome to Food Delivery API"}

# Socket.IO events
@sio.event
async def connect(sid, environ):
    print(f"Client connected: {sid}")

@sio.event
async def disconnect(sid):
    print(f"Client disconnected: {sid}")

@sio.on("updateLocation")
async def update_location(sid, data):
    # data format: {"orderId": "123", "lat": 12.9716, "lng": 77.5946}
    print(f"Location update for order {data['orderId']}: {data['lat']}, {data['lng']}")
    await sio.emit("locationUpdated", data, room=f"order_{data['orderId']}")

@sio.on("joinOrderRoom")
async def join_order_room(sid, orderId):
    print(f"Client {sid} joined room order_{orderId}")
    await sio.enter_room(sid, f"order_{orderId}")

@sio.on("updateOrderStatus")
async def update_order_status(sid, data):
    await sio.emit("orderStatusUpdated", data, room=f"order_{data['orderId']}")

if __name__ == "__main__":
    uvicorn.run("main:socket_app", host="0.0.0.0", port=int(os.getenv("PORT", 5000)), reload=True)
