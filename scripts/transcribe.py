import json,sys,numpy as np
from faster_whisper import WhisperModel
off=float(sys.argv[2])
a=np.fromfile(sys.argv[1],dtype=np.float32)[int(off*16000):]
m=WhisperModel("large-v3",device="cpu",compute_type="int8",cpu_threads=4)
segs,_=m.transcribe(a,language="kk",word_timestamps=True,beam_size=5,condition_on_previous_text=False,vad_filter=True,vad_parameters={"min_silence_duration_ms":300})
out=[]
for s in segs:
    print(f"[{s.start+off:.2f}-{s.end+off:.2f}] {s.text}",flush=True)
    for w in s.words: out.append({"text":w.word.strip(),"startMs":round((w.start+off)*1000),"endMs":round((w.end+off)*1000)})
json.dump(out,open(sys.argv[3],"w"),ensure_ascii=False,indent=1)
