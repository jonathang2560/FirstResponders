import re

class ReportService:
    async def generate_report(self, transcript: str):
        # Mock extraction logic using Regex/Heuristics
        # In production, use an LLM (e.g., "Extract patient age, gender, chief complaint...")
        
        report = {
            "patient_age": "Unknown",
            "patient_gender": "Unknown",
            "chief_complaint": "Unknown",
            "interventions": [],
            "vitals": {
                "bp": "Not recorded",
                "hr": "Not recorded",
                "o2": "Not recorded"
            },
            "narrative": f"Automated Summary:\n{transcript[:500]}..." # Truncate for summary
        }
        
        # Simple heuristics
        age_match = re.search(r'(\d+)\s*(year|yr|yo)', transcript, re.IGNORECASE)
        if age_match:
            report["patient_age"] = age_match.group(1)
            
        if "male" in transcript.lower() or "man" in transcript.lower():
            report["patient_gender"] = "Male"
        elif "female" in transcript.lower() or "woman" in transcript.lower():
            report["patient_gender"] = "Female"
            
        if "chest pain" in transcript.lower():
            report["chief_complaint"] = "Chest Pain"
        elif "breath" in transcript.lower():
            report["chief_complaint"] = "Respiratory Distress"
            
        if "aspirin" in transcript.lower():
            report["interventions"].append("Administered Aspirin 324mg PO")
        if "nitro" in transcript.lower():
            report["interventions"].append("Administered Nitroglycerin 0.4mg SL")
            
        return report

report_service = ReportService()
