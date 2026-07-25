from flask import Flask, send_from_directory, jsonify
import os

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def index():
    # Serve the existing project.html from the same folder
    return send_from_directory(os.getcwd(), 'project.html')

@app.route('/api/message')
def api_message():
    # Example server-side endpoint (logic stays on server)
    return jsonify({'message': 'Hello from the server. Your client code remains minimal.'})

if __name__ == '__main__':
    # Do not enable debug=True for production
    app.run(host='0.0.0.0', port=5000)
