# Extracts the menu's link columns from the captured DOM as clean markup (content harvest, attributes reduced).
import re,sys,html
s=open(sys.argv[1],encoding='utf-8').read()
i=s.find('<div id="containerbox">'); j=s.find('</nav>',i); seg=s[i:j]
seg=re.sub(r'<script.*?</script>','',seg,flags=re.S)
seg=re.sub(r'\s(style|tabindex|data-[\w-]+)="[^"]*"','',seg)
seg=re.sub(r'\starget="+_blank"+','  target="_blank"',seg)
seg=re.sub(r'\starget=""','',seg)
seg=re.sub(r'\sclass=""','',seg)
seg=re.sub(r'\s+',' ',seg).replace('> <','><')
# containerbox close: trim to balanced
depth=0;out=[]
for m in re.finditer(r'<(/?)div\b[^>]*>',seg):
    depth+= -1 if m.group(1) else 1
    if depth==0: seg=seg[:m.end()]; break
print(seg)
