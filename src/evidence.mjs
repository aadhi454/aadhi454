export default {
 revisit:{
  architecture:[['QR & web client','React / TypeScript customer cards, merchant console'],['API & identity','FastAPI, Google Sign-In, session and tenant checks'],['Business workflows','Orders, appointments, loyalty, rewards and billing'],['Persistence & events','PostgreSQL / SQLAlchemy / Alembic; signed Razorpay webhooks']],
  shots:[['revisit-home.webp','Public product homepage'],['revisit-merchant.webp','Merchant dashboard with fictional demonstration data; not real customer traction'],['revisit-wallet.webp','Mobile loyalty card with fictional customer and sample stamps']],
  evidence:[['100','Backend tests passed','Disposable PostgreSQL full regression, before final webhook/refund edits.'],['12','Frontend tests passed','Vitest, TypeScript and Vite production build also passed.'],['8','Focused billing / tenant tests passed','Fresh PostgreSQL, simulated provider events and replay.']],
  source:'Repository verification report, 22 Dec 2026 (private source; results are reported tests, not a new independent audit).',
  limits:'Hosted test checkout and signed webhook receipt were verified on 21 Dec. Live payments and outbound marketing are disabled. Provider renewal, recovery and cancellation tests remain open.',
  video:'revisit-demo.mp4'
 },
 rally:{
  architecture:[['Sign image','Windows Reality Scan / synthetic benchmark inputs'],['OCR detector','OpenVINO locates text regions on the CPU'],['OCR recognizer','Reads cropped words, assembles draft transcription'],['Human verification','Correct, approve and export text; browser race uses preverified signs']],
  shots:[['rally.webp','Actual Windows waterfront race screenshot from the project repository']],
  evidence:[['24 / 24','Exact normalized transcriptions','12 synthetic signs, two runs each; 0% character error rate on this set.'],['217 ms','Median OCR latency','Intel Core i5-6200U, Linux; rounded from 216.66 ms.'],['258 ms','95th percentile','Rounded from 257.65 ms; not a real-world performance guarantee.']],
  source:'Repository OCR benchmark, A3 Linux run.',sourceUrl:'https://github.com/aadhi454/TypeDrift-AI-Access-Rally/blob/main/ai/benchmark-a3-linux.json',
  limits:'Small synthetic validation set; real-world sign accuracy is not established. Windows native OCR is separate from the browser practice game.',video:'rally-demo.mp4'
 },
 papers:{
  architecture:[['PDF ingestion','PyMuPDF extracts text, pages and section labels'],['Retrieval agent','ChromaDB per-paper balanced retrieval'],['Analysis agent','Gemini produces structured Pydantic findings'],['Verification agent','Checks cited pages, routes back for up to two revisions or human review']],
  evidence:[['3','Agent roles','Retrieval, analysis and verification in a LangGraph workflow.'],['2','Max automatic revisions','Configured limit before human review escalation.']],
  source:'Architecture and workflow documented in repository README.',sourceUrl:'https://github.com/aadhi454/PaperCompare-MultiAgent',
  limits:'Agent counts and revision limits are implementation properties, not measured accuracy; no independent citation-accuracy benchmark published here.'
 },
 montro:{architecture:[['Market history','yfinance historical prices'],['Risk engine','NumPy return statistics, VaR and expected shortfall'],['Monte Carlo','Vectorized geometric Brownian motion paths'],['Presentation','FastAPI returns summaries; React plots sampled paths']],evidence:[['38.56 ms','Median simulation runtime','20 timed runs after one warm-up; 1,000 paths × 252 daily price points.'],['112.15 ms','95th percentile','Shared execution host; includes construction of output and sampled paths.'],['50','Chart paths returned','Assertion checked 50 paths of 252 points and a finite mean on every run.']],source:'Local benchmark, 24 Dec 2026. AMD EPYC 7763 shared host, Python 3.12.16, NumPy 2.3.5; seed 42, starting price 100, daily return 0.0005, daily volatility 0.02. See reproducibility script.',sourceUrl:'montro-benchmark.py',limits:'Synthetic inputs; not market forecasts, not an HTTP or production load test. Timings vary by host and load.'},
 claim:{architecture:[['Demo claim','Fictional documents and claim fields'],['Rules & evidence','SQLite policy and document-completeness checks'],['Review','Cross-field checks and flagged gaps'],['Dashboard','Corrective actions for human review']],limits:'17 predefined checks on fictional data; no real insurer integration or claim approval.'},
 neura:{architecture:[['Voice or text','User input via React'],['Transcription','Whisper speech-to-text'],['Context','FastAPI retrieves session memory from SQLite'],['Response','Cloud LLM API sends contextual reply']],limits:'Prototype, not a clinical or OS-monitoring tool. Proactive intervention is planned; no latency or accuracy benchmark claimed.'}
}
