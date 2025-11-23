from services.protocol_service import protocol_service

class AssistantService:
    async def analyze_transcript(self, transcript: str):
        # 1. Search for relevant protocols
        # We use the last chunk of text or keywords for search
        relevant_docs = await protocol_service.search_protocol(transcript[-200:]) # Search with last 200 chars
        
        # 2. Generate Suggestion (Mock LLM for now)
        # In a real app, send `transcript` + `relevant_docs` to GPT-4
        
        suggestions = []
        
        # Simple keyword-based mock logic for demonstration
        transcript_lower = transcript.lower()
        
        if "chest pain" in transcript_lower:
            suggestions.append({
                "type": "critical",
                "text": "Possible Cardiac Event. Protocol: ACS. Check: 12-Lead ECG, Aspirin (324mg)."
            })
        elif "breathing" in transcript_lower or "short of breath" in transcript_lower:
             suggestions.append({
                "type": "warning",
                "text": "Assess Respiratory Status. Check: O2 Sat, Lung Sounds."
            })
        elif "bleeding" in transcript_lower:
             suggestions.append({
                "type": "action",
                "text": "Control Hemorrhage. Apply Tourniquet if arterial."
            })
            
        # If we found relevant docs from the vector store, maybe show a snippet
        if relevant_docs and relevant_docs[0] != "Search unavailable - API Key missing":
             suggestions.append({
                "type": "info",
                "text": f"Relevant Protocol Found: {relevant_docs[0][:100]}..."
            })

        return {
            "suggestions": suggestions,
            "context": "Analysis based on keywords (Mock AI)"
        }

assistant_service = AssistantService()
