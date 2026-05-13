import os
import io
import fitz  # PyMuPDF
from docx import Document
import google.generativeai as genai
from typing import Dict, Any, List
import json

class ResumeAnalyzer:
    def __init__(self, api_key: str = None):
        self.api_key = api_key
        if api_key:
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel('gemini-1.5-flash')
        else:
            self.model = None

    def extract_text_from_pdf(self, file_content: bytes) -> str:
        text = ""
        with fitz.open(stream=file_content, filetype="pdf") as doc:
            for page in doc:
                text += page.get_text()
        return text

    def extract_text_from_docx(self, file_content: bytes) -> str:
        doc = Document(io.BytesIO(file_content))
        text = ""
        for para in doc.paragraphs:
            text += para.text + "\n"
        return text

    async def analyze(self, resume_text: str, job_description: str) -> Dict[str, Any]:
        if not self.api_key:
            return self._get_mock_response()

        prompt = f"""
        Analyze the following resume against the job description. 
        Provide a JSON response with the following structure:
        {{
            "ats_score": number (0-100),
            "match_details": {{
                "matched_skills": [string],
                "missing_skills": [string],
                "education_match": boolean,
                "experience_match": boolean
            }},
            "suggestions": [string],
            "section_analysis": {{
                "contact_info": boolean,
                "summary": boolean,
                "experience": boolean,
                "education": boolean,
                "skills": boolean
            }}
        }}

        Resume:
        {resume_text}

        Job Description:
        {job_description}
        """

        try:
            response = self.model.generate_content(prompt)
            # Extract JSON from response (handling potential markdown formatting)
            json_str = response.text.strip()
            if "```json" in json_str:
                json_str = json_str.split("```json")[1].split("```")[0].strip()
            return json.loads(json_str)
        except Exception as e:
            print(f"AI Analysis Error: {e}")
            return self._get_mock_response()

    def _get_mock_response(self) -> Dict[str, Any]:
        return {
            "ats_score": 75,
            "match_details": {
                "matched_skills": ["Python", "React", "FastAPI"],
                "missing_skills": ["AWS Lambda", "Terraform", "Docker"],
                "education_match": True,
                "experience_match": True
            },
            "suggestions": [
                "Include more details about your AWS experience.",
                "Quantify your achievements in previous roles.",
                "Add a summary section to highlight your key strengths."
            ],
            "section_analysis": {
                "contact_info": True,
                "summary": False,
                "experience": True,
                "education": True,
                "skills": True
            }
        }
