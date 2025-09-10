from flask import Flask, request, jsonify
from flask_cors import CORS
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import os
from utils import extract_text_from_pdf, extract_text_from_docx

app = Flask(__name__)
CORS(app)

# Load model
model = SentenceTransformer('all-MiniLM-L6-v2')

@app.route("/")
def home():
    return {"message": "AI Resume Matcher API running!"}

@app.route("/match", methods=["POST"])
def match_resume_jd():
    jd_text = request.form.get("job_description")
    resume_file = request.files.get("resume")

    if not jd_text or not resume_file:
        return jsonify({"error": "Please provide both job description and resume"}), 400

    # Extract text from resume
    ext = os.path.splitext(resume_file.filename)[1].lower()
    if ext == ".pdf":
        resume_text = extract_text_from_pdf(resume_file)
    elif ext == ".docx":
        resume_text = extract_text_from_docx(resume_file)
    else:
        return jsonify({"error": "Unsupported file type"}), 400

    # Encode and calculate similarity
    embeddings = model.encode([resume_text, jd_text])
    similarity = cosine_similarity([embeddings[0]], [embeddings[1]])[0][0]

    return jsonify({
        "match_score": round(float(similarity) * 100, 2),
        "resume_text": resume_text[:500]  # preview first 500 chars
    })

if __name__ == "__main__":
    app.run(debug=True)
    
    
