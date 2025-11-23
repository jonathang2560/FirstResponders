import os
from fastapi import UploadFile
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_core.documents import Document
import shutil

# NOTE: In a real app, use a persistent path and proper env vars
UPLOAD_DIR = "uploaded_protocols"
os.makedirs(UPLOAD_DIR, exist_ok=True)

class ProtocolService:
    def __init__(self):
        # Initialize vector store (mock or real)
        # For prototype without API key, we might need a fallback or just fail gracefully
        try:
            self.embeddings = OpenAIEmbeddings()
            self.vector_store = Chroma(embedding_function=self.embeddings, persist_directory="./chroma_db")
        except Exception as e:
            print(f"Warning: OpenAI Embeddings not available. Search will be limited. {e}")
            self.vector_store = None

    async def upload_protocol(self, file: UploadFile):
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Process PDF
        loader = PyPDFLoader(file_path)
        pages = loader.load_and_split()
        
        # Split text
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
        splits = text_splitter.split_documents(pages)
        
        # Add to vector store
        if self.vector_store:
            self.vector_store.add_documents(splits)
            return {"status": "success", "chunks": len(splits), "message": "Protocol indexed successfully"}
        else:
            return {"status": "warning", "message": "Protocol uploaded but not indexed (No API Key)"}

    async def search_protocol(self, query: str):
        if not self.vector_store:
            return ["Search unavailable - API Key missing"]
        
        results = self.vector_store.similarity_search(query, k=3)
        return [doc.page_content for doc in results]

protocol_service = ProtocolService()
