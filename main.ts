import fs from"fs"
const file=fs.readdirSync("/input")[0]
fs.writeFileSync("/output/"+file.replace("in","out"),
  fs.readFileSync("/input/"+file,"utf8").replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt()^32)))