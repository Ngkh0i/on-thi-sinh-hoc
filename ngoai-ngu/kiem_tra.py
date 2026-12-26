"""Python 3.10+. Check the local structure, text of each matching task and audio data. No network access."""
from pathlib import Path
from collections import Counter
import json,re,sys,math
root=Path(__file__).resolve().parent
def compare(a,b):
 def clean(s):return re.sub(r'[¶\s]+','',s)
 return clean(a)==clean(b)
def load(l):
 prefix='COURSES.'+l+'='
 s=(root/'data'/(l+'.js')).read_text(encoding='utf8').strip()
 assert s.startswith(prefix) and s.endswith(';')
 return json.loads(s[len(prefix):-1])
def inspect(l,c):
 lessons=c['lessons'];audio=c['audio']
 assert [v['n'] for v in lessons]==list(range(1,19))
 assert len(c['stages'])==9 and len(audio)==55
 assert len(c['book'])==3900 and len(c['advanced'])==8
 ids={r[0] for r in c['directory'][3]};refs=set()
 assert all(set(s['anchor'])<=ids for s in c['stages'])
 for u in lessons:
  n=u['n']
  def message(typ):return l+' | '+str(n)+' | '+typ
  assert u['chapter']==(n+1)//2 and len(u['teach'])==3 and len(u['vocab'])==6,message('Cấu trúc')
  assert len(u['refs'])==3 and set(u['refs'])<=ids,message('Nguồn')
  refs.update(u['refs'])
  assert Counter(q[0] for q in u['questions'])==Counter('RRLLVGWWSS'),message('Trắc nghiệm')
  for q in u['questions']:
   assert len(q)==8 and len(set(q[2:5]))==3 and len(set(q[5:]))==3 and all(t.strip() for t in q),message('Phương án hoặc lời giải')
  assert len(u['order'])==5 and len(set(u['order'][:4]))==4,message('Xếp ý')
  assert len(u['speak'])==len(u['write'])==6,message('Mẫu viết, nói')
  for k,f in [('R','reading'),('L','listening'),('W','write'),('S','speak')]:
   pairs=u['links'][k]
   assert len(pairs)==3 and len({v[0] for v in pairs})==len({v[1] for v in pairs})==3,message('Ghép '+k)
   assert all(t in u[f][1] and why.strip() for t,_,_,why in pairs),message('Trích đoạn '+k)
  for k,text in [('l',u['listening'][1]),('s',u['speak'][1]),('v',''.join(v[2]for v in u['vocab']))]:
   a=audio[f'{l}-{n:02}-{k}']['steps']
   assert compare(text,''.join(s[2] for s in a)),message('Lệch bản chép '+k)
  assert len(audio[f'{l}-{n:02}-v']['steps'])==6,message('Tệp ví dụ')
 for tag,r in audio.items():
  assert (root/'audio'/(tag+'.mp3')).stat().st_size>1200,tag
  assert all(0<=start<end<=r['duration']+.15 for start,end,t in r['steps']),tag
  assert all(a[1]<=b[0]+.01 for a,b in zip(r['steps'],r['steps'][1:])),tag
 assert len(refs)==54
 assert compare(''.join(v[1] for v in c['foundations']['lessons']),''.join(t[2] for t in audio[l+'-phon']['steps']))
 print(l.upper(),len(lessons),'bài ·',sum(len(x['questions']) for x in lessons),'câu ·',sum(len(v) for x in lessons for v in x['links'].values()),'cặp theo kỹ năng ·',len(audio),'tệp âm thanh')
if __name__=='__main__':
 for l in ['en','zh','ja','fr','de']:inspect(l,load(l))
 print('Đã kiểm tra cấu trúc, tham chiếu và bản chép của cả 5 môn.')
