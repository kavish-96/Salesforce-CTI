from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import os
import requests
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# Allow all origins for CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CallData(BaseModel):
    customer_name: str
    phone: str
    ticket_id: str

class ClickToCallData(BaseModel):
    phone: str
    contact_name: str | None = None
    source: str | None = None

class ForceCloseTaskData(BaseModel):
    workerId: str

# Store connected clients
connected_clients: list[WebSocket] = []

@app.get("/")
async def health_check():
    return {"message": "CTI Backend Running"}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket Endpoint"""
    await websocket.accept()
    connected_clients.append(websocket)
    try:
        while True:
            data_text = await websocket.receive_text()
            try:
                data = json.loads(data_text)
                msg_type = data.get("type")
                
                if msg_type == "dial_call":
                    phone = data.get("phone")
                    print(f"Dial Request Received: {phone}")
                    response = {
                        "type": "outbound_call_started",
                        "phone": phone
                    }
                    for client in connected_clients:
                        try:
                            await client.send_text(json.dumps(response))
                        except Exception:
                            pass
                            
                elif msg_type == "end_outbound_call":
                    phone = data.get("phone")
                    response = {
                        "type": "outbound_call_ended",
                        "phone": phone
                    }
                    for client in connected_clients:
                        try:
                            await client.send_text(json.dumps(response))
                        except Exception:
                            pass
                            
            except json.JSONDecodeError:
                pass
    except WebSocketDisconnect:
        connected_clients.remove(websocket)

@app.post("/incoming-call")
async def incoming_call(data: CallData):
    """Incoming Call API"""
    message = {
        "type": "incoming_call",
        "customer_name": data.customer_name,
        "phone": data.phone,
        "ticket_id": data.ticket_id
    }
    
    # Broadcast to all connected clients
    for client in connected_clients:
        try:
            await client.send_text(json.dumps(message))
        except Exception:
            pass

    return {"status": "success"}

@app.post("/click-to-call")
async def click_to_call(data: ClickToCallData):
    print("=" * 50)
    print("CLICK TO CALL API HIT")
    print(data.phone)
    print("=" * 50)
    """Click-to-Call API"""
    message = {
        "type": "dial_call",
        "phone": data.phone,
        "contact_name": data.contact_name,
        "source": data.source
    }
    
    # Broadcast to all connected clients
    for client in connected_clients:
        try:
            await client.send_text(json.dumps(message))
        except Exception:
            pass

    return {"status": "success"}

@app.post("/api/taskrouter/force-close")
async def force_close_task(data: ForceCloseTaskData):
    worker_id = data.workerId
    
    # if a .env file is introduced in the future, these values should be read from:
    # TASKROUTER_AUTHORIZATION
    auth_header = os.environ.get("TASKROUTER_AUTHORIZATION", "Basic SDQ5VEM3QVVTQ0JMWE05RDVaUFc6NE9rUDZoMU5FTktPY0V2M1pNeHo0WGZNQmhKTEF1a1N0ejcyTkdndA==")
    
    headers = {
        "Authorization": auth_header
    }
    
    url = f"https://taskrouter.dev.r1.scb-global.com/v1/Workspaces/WSBA0A49A999774C7EBE0A775D6DB655B5/Tasks?assignment_status=assigned&routing_target={worker_id}&page=1&limit=5"
    
    try:
        print(f"[TaskRouter] Fetching assigned task... workerId: {worker_id}")
        response = requests.get(url, headers=headers)
        print(f"Status: {response.status_code}")
        print(f"Response:\n{response.text}")
        
        response.raise_for_status()
        resp_data = response.json()
        
        task_sid = None
        tasks_list = None
        
        if isinstance(resp_data, list):
            tasks_list = resp_data
        elif isinstance(resp_data, dict):
            tasks_list = resp_data.get('Tasks') or resp_data.get('tasks') or resp_data.get('data')
            if tasks_list is None:
                if 'sid' in resp_data:
                    tasks_list = [resp_data]
                    
        if tasks_list and isinstance(tasks_list, list) and len(tasks_list) > 0:
            first_task = tasks_list[0]
            if isinstance(first_task, dict):
                task_sid = first_task.get('sid')
                
        if not task_sid:
            print("[TaskRouter] No assigned task found.")
            return {
                "success": True,
                "message": "No assigned task found."
            }
            
        print(f"[TaskRouter] Assigned task SID: {task_sid}")
        print("[TaskRouter] Closing task...")
        
        put_url = f"https://taskrouter.dev.r1.scb-global.com/v1/Workspaces/WSBA0A49A999774C7EBE0A775D6DB655B5/Tasks/{task_sid}"
        
        # if a .env file is introduced in the future, these values should be read from:
        # TASKROUTER_X_AUTH_ID
        x_auth_id = os.environ.get("TASKROUTER_X_AUTH_ID", "I3UWNP7NXTSYIMPH25Q8")
        
        put_headers = {
            "Authorization": auth_header,
            "X-Auth-ID": x_auth_id,
            "Content-Type": "application/json"
        }
        
        payload = {
            "status": "completed",
            "additionalAttributes": {
                "contactId": "113154554787",
                "crmType": "hubSpot",
                "crmInteractionId": "79774518957"
            },
            "workerSid": "",
            "reason": ""
        }
        
        put_response = requests.put(put_url, headers=put_headers, json=payload)
        put_response.raise_for_status()
        
        print("[TaskRouter] Task closed successfully.")
        return {
            "success": True,
            "message": "Task closed successfully."
        }
        
    except Exception as e:
        print("[TaskRouter] Error calling backend.")
        print(e)
        return {
            "success": False,
            "error": str(e)
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)