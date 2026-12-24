import fs from 'node:fs'
import crypto from 'node:crypto'
const path='src/classroom/sampleTen.json'
if(!fs.existsSync(path)){
 const names=['Айдос Ерланұлы','Аружан Мұратқызы','Данияр Серікұлы','Мадина Асқарқызы','Әли Бекзатұлы','Дана Нұрланқызы','Нұрасыл Болатұлы','Аяулым Ермекқызы','Санжар Қанатұлы','Жансая Талғатқызы']
 const rows=names.map((name,i)=>{const token=crypto.randomBytes(24).toString('hex'),salt=crypto.randomBytes(24).toString('hex'),login='iq-'+crypto.randomBytes(5).toString('hex'),password='Iq-'+crypto.randomBytes(6).toString('hex');return{id:'student-sample-'+String(i+1).padStart(2,'0'),number:String(61001+i),name,group:'ЖИА-311 · Үлгі',login,password,token,salt,hash:crypto.pbkdf2Sync(password,salt,210000,32,'sha256').toString('hex'),secret:crypto.createHash('sha256').update('quest-sample:'+token).digest('hex'),createdAt:'2026-10-22T05:00:00.000Z'}})
 fs.writeFileSync(path,JSON.stringify(rows,null,2))
}
console.log('10 fictional sample identities prepared; no real student data.')
