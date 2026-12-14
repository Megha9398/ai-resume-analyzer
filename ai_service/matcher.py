import re

SKILLS = [
    "python", "java", "javascript", "typescript", "c", "c++",
    "react", "node.js", "fastapi", "django", "spring boot",
    "sql", "mysql", "postgresql", "mongodb", "html", "css",
    "machine learning", "deep learning", "nlp", "generative ai",
    "llm", "rag", "aws", "docker", "kubernetes", "git",
    "data structures", "rest api", "microservices", "linux",
]


def normalize(text: str) -> str:
    return re.sub(r"\s+", " ", text.lower())


def analyze_resume(resume_text: str, job_description: str) -> dict:
    resume = normalize(resume_text)
    job = normalize(job_description)

    required_skills = [skill for skill in SKILLS if skill in job]
    matched = [skill for skill in required_skills if skill in resume]
    missing = [skill for skill in required_skills if skill not in resume]

    # If no known skills appear in the job description, compare meaningful words.
    if required_skills:
        score = round((len(matched) / len(required_skills)) * 100)
    else:
        job_words = {
            word for word in re.findall(r"[a-zA-Z]{3,}", job)
            if word not in {"the", "and", "for", "with", "you", "are", "our"}
        }
        resume_words = set(re.findall(r"[a-zA-Z]{3,}", resume))
        score = round((len(job_words & resume_words) / len(job_words)) * 100) if job_words else 0

    return {
        "match_score": score,
        "matched_skills": matched,
        "missing_skills": missing,
        "message": "This is an indicative keyword comparison, not an automated hiring decision."
    }
