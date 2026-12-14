#!/bin/bash
cd /home/user/moodiac/source-assets/wix-moodiac
while read u; do
  slug=$(echo "$u" | sed 's#https://moodiac.wixsite.com/moodiac##; s#^/##; s#/#__#g'); [ -z "$slug" ] && slug=home
  [ -s "pages/$slug.json" ] && continue
  mb go "$u" >/dev/null 2>&1; mb wait networkidle --timeout 15000 >/dev/null 2>&1
  mb js "$(cat extract.js)" --timeout 60000 > "pages/$slug.json" 2>/dev/null
  mb shot "shots/$slug.png" --width 1440 --height 1000 >/dev/null 2>&1
  echo "done $slug $(wc -c < pages/$slug.json)"
done < urls.txt
echo CRAWL_COMPLETE
