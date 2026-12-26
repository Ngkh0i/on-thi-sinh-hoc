"""Đọc nguồn JSON của 45 chương, kiểm tra cả bộ trước khi cập nhật data/*.js. Python 3.10+."""
from kiem_tra import root,inspect,load
from pathlib import Path
import json,os
if __name__=='__main__':
 pending={}
 for lang in ['en','zh','ja','fr','de']:
  pack=load(lang);rows=[];units=[]
  folder=root/'nguon'/lang
  for i in range(1,10):
   obj=json.loads((folder/f'chuong-{i:02}.json').read_text(encoding='utf8'))
   rows.append(obj['stage']);units.extend(obj['lessons'])
  pack['stages']=rows;pack['lessons']=units
  inspect(lang,pack)
  js=json.dumps(pack,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
  pending[root/'data'/(lang+'.js')]='COURSES.'+lang+'='+js+';\n'
 for target,text in pending.items():
  tmp=target.with_suffix('.new')
  tmp.write_text(text,encoding='utf8')
  os.replace(tmp,target)
 print('Đã cập nhật năm môn. Mở lại index.html để xem các thay đổi.')
