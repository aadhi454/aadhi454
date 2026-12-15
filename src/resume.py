from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
c=Canvas('dist/Adikeshava-Reddy.pdf',pagesize=(595,842));c.setTitle('Salagundi Adikeshava Reddy | AI & Software Developer');c.setAuthor('Salagundi Adikeshava Reddy')
y=792
def p(s,size=11,b=False,gap=6,color='#232326',url=None):
 global y
 f='Helvetica-Bold' if b else 'Helvetica'
 c.setFont(f,size);c.setFillColor(color)
 for l in simpleSplit(s,f,size,505):
  c.drawString(45,y,l)
  if url:c.linkURL(url,(45,y-3,45+c.stringWidth(l,f,size),y+size))
  y-=size+4
 y-=gap
def section(t):
 global y
 y-=8
 p(t,13,True,5,'#bc2715')
p('Salagundi Adikeshava Reddy',26,True)
p('AI & Software Developer   /   Bengaluru, India',12,True)
p('salagundiadikeshavareddy@gmail.com',11,False,2,url='mailto:salagundiadikeshavareddy@gmail.com')
p('github.com/aadhi454',11,False,2,'#31313a','https://github.com/aadhi454')
p('linkedin.com/in/aadhi-keshava-reddy-79896b354',11,False,4,'#31313a','https://www.linkedin.com/in/aadhi-keshava-reddy-79896b354')
section('Education')
p('B.E. in Artificial Intelligence and Data Science   /   2024–2028 (expected)',12,True,2)
p('CMR Institute of Technology, Bengaluru   |   CGPA 8.1/10')
p('Class XII   |   ICS Mahesh PU College, Dharwad   |   93.33%',11,False,1)
p('Class X   |   SES School, Siruguppa   |   94.72%')
section('Selected projects')
for title,repo,body in [
('TypeDrift — AI Access Rally   /   Intel Game for Good 2026','TypeDrift-AI-Access-Rally','Built the native OpenVINO OCR pipeline for a racing game where players correct sign transcriptions. Benchmarked character errors and latency, worked on shared API contracts and coordinated release integration with the team.'),
('MONTRO   /   Quantitative risk analysis','quant-risk-analysis','Vectorised Monte Carlo price simulations with NumPy and connected FastAPI to a React dashboard. Sampled paths for display while retaining all simulated outcomes for the mean.'),
('PaperCompare AI   /   Research paper comparison','PaperCompare-MultiAgent','Built a LangGraph workflow with Gemini and ChromaDB to compare research papers, cite source passages and flag incompatible experimental setups.'),
('ClaimKavach   /   Colossus 3.0 Hackathon, 2026','CLAIMKAVACH-INSURANCE','Prototyped a SQLite rules engine and dashboard showing missing documents and corrective actions. Demonstrated 17 checks on fictional insurance claims with the team.'),
('NEURA   /   Voice assistant prototype','neura-ai','Connected Whisper with a cloud language model for spoken study support. Built a FastAPI backend and React interface with SQLite memory for conversation history.')]:
 p(title,12,True,2,'#202333','https://github.com/aadhi454/'+repo);p(body,11,False,8)
section('Technical skills')
p('Python, FastAPI, REST APIs, React, SQLite, Git, GitHub, Linux, NumPy, OpenVINO, speech recognition, LLM integration, retrieval and rule-based validation.')
section('Certification and languages')
p('Cloud Computing, NPTEL   |   Completed 20 November 2026',11,False,2)
p('Kannada, Telugu, Hindi and English')
assert y>28,y
print(y);c.save()
