import time
from dotenv import load_dotenv; load_dotenv()
from langchain_groq import ChatGroq

llm = ChatGroq(model="openai/gpt-oss-120b", timeout=15, max_retries=0)
t = time.time()
print(llm.invoke("say hi").content, f"({time.time() - t:.1f}s)")