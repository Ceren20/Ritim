import express from'express';
const app=express();
app.use(express.json());
app.get('/',(req,res)=>{
    res.json({mesaj:'Ritim sunucusu çalışıyor'});
});
app.listen(3000,()=>console.log('Sunucu 3000 portunda'));