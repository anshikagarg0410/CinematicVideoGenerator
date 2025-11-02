import os
import time
import uuid
import threading
from flask import Flask, request, jsonify, send_from_directory, Blueprint # 1. IMPORT BLUEPRINT
from flask_cors import CORS
from werkzeug.utils import secure_filename

# --- Configuration ---
UPLOAD_FOLDER = 'uploads'
RESULT_FOLDER = 'results'
# 7. ADDED 'webm' TO MATCH YOUR 'allowedVideoTypes'
ALLOWED_EXTENSIONS = {'mp4', 'mov', 'avi', 'mkv', 'webm'} 

app = Flask(__name__)
# Allow requests from your React frontend
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['RESULT_FOLDER'] = RESULT_FOLDER
# 6. ADDED MAX_CONTENT_LENGTH FROM YOUR config.ts
app.config['MAX_CONTENT_LENGTH'] = 1 * 1024 * 1024 * 1024 # 1GB

# Ensure upload and result directories exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(RESULT_FOLDER, exist_ok=True)

# In-memory dictionary to track job statuses
JOBS = {}

# 2. CREATE A BLUEPRINT with the /api prefix
api_bp = Blueprint('api', __name__, url_prefix='/api')

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# --- AI Model Processing (Simulated) ---
def process_video(job_id, input_path, output_filename):
    """
    This is the background thread function.
    It simulates video processing and is where you'll add your AI model.
    """
    try:
        print(f"Job {job_id}: Starting processing for {input_path}")
        JOBS[job_id]['status'] = 'processing'
        JOBS[job_id]['progress'] = 10

        # --- TODO: ADD YOUR AI MODEL CODE HERE ---
        time.sleep(5) 
        JOBS[job_id]['progress'] = 50
        print(f"Job {job_id}: Processing 50%")
        time.sleep(5) 
        
        output_path = os.path.join(app.config['RESULT_FOLDER'], output_filename)
        import shutil
        shutil.copy(input_path, output_path)
        # --- END OF YOUR AI CODE ---
        
        # This URL is correct. It points to the file serving route, NOT the api.
        # INSIDE process_video function
        result_url = f"http://127.0.0.1:5000/results/{output_filename}"
        JOBS[job_id].update({
            'status': 'completed',
            'progress': 100,
            'resultUrl': result_url
        })
        print(f"Job {job_id}: Processing complete. Result: {result_url}")

    except Exception as e:
        print(f"Job {job_id}: FAILED. Error: {e}")
        JOBS[job_id].update({
            'status': 'failed',
            'error': str(e)
        })

# --- API Endpoints ---

# 3. CHANGED @app.route to @api_bp.route
@api_bp.route('/upload', methods=['POST'])
def upload_file():
    """
    Handles the video file upload from the frontend.
    Now served at /api/upload
    """
    if 'video' not in request.files:
        return jsonify({'success': False, 'message': 'No video file found'}), 400
    
    file = request.files['video']
    
    if file.filename == '':
        return jsonify({'success': False, 'message': 'No selected file'}), 400

    if file and allowed_file(file.filename):
        ext = file.filename.rsplit('.', 1)[1].lower()
        original_filename = secure_filename(file.filename.rsplit('.', 1)[0])
        unique_id = str(uuid.uuid4().hex[:8])
        
        input_filename = f"{original_filename}_{unique_id}.{ext}"
        output_filename = f"{original_filename}_{unique_id}_cinematic.{ext}"
        
        input_path = os.path.join(app.config['UPLOAD_FOLDER'], input_filename)
        file.save(input_path)

        job_id = str(uuid.uuid4())
        
        JOBS[job_id] = {
            'jobId': job_id,
            'status': 'pending',
            'progress': 0
        }
        
        threading.Thread(
            target=process_video,
            args=(job_id, input_path, output_filename)
        ).start()
        
        return jsonify({
            'success': True,
            'jobId': job_id,
            'message': 'Video uploaded successfully'
        })

    return jsonify({'success': False, 'message': 'File type not allowed'}), 400

# 4. CHANGED @app.route to @api_bp.route
@api_bp.route('/status/<jobId>', methods=['GET'])
def get_status(jobId):
    """
    Called by the frontend to poll for the job's status.
    Now served at /api/status/<jobId>
    """
    job = JOBS.get(jobId)
    if not job:
        return jsonify({'status': 'failed', 'error': 'Job not found'}), 404
    
    return jsonify(job)

# 5. REGISTER THE BLUEPRINT with the main app
app.register_blueprint(api_bp)

# --- File Serving Endpoint ---
# We LEAVE THIS at the root. It serves files, it's not part of the "api".
# The resultUrl (http://localhost:5000/results/...) points here.
@app.route('/results/<filename>', methods=['GET'])
def get_result(filename):
    """
    Serves the final processed video file with correct headers.
    """
    try:
        return send_from_directory(
            app.config['RESULT_FOLDER'],
            filename,
            mimetype='video/mp4',  # Explicitly set the content type
            as_attachment=False    # Ensure it's not sent as a download
        )
    except FileNotFoundError:
        return jsonify({"error": "File not found"}), 404

# --- Run the App ---
if __name__ == '__main__':
    app.run(debug=True, port=5000)