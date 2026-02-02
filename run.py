import uvicorn
import os
import sys

if __name__ == "__main__":
    # Add the current directory to sys.path to ensure 'backend' module is found
    # This fixes the "ModuleNotFoundError: No module named 'backend'"
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

    print("Starting Saksham Server...")
    print("Project Root:", os.getcwd())
    
    # Run the application
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
