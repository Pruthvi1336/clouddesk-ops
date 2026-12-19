import express from 'express'; import mongoose from 'mongoose'; import cors from 'cors'; import 'dotenv/config';
import {validate,priorities,statuses,services} from './domain.js';
const app=express(); app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'})); app.use(express.json({limit:'32kb'}));
const schema=new mongoose.Schema({title:{type:String,required:true},description:{type:String,required:true},priority:{type:String,enum:priorities,required:true},status:{type:String,enum:statuses,required:true},service:{type:String,enum:services,required:true},resolvedAt:Date,history:[{status:String,at:Date}]},{timestamps:true});
const Incident=mongoose.model('Incident',schema); const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
const parse=(body)=>{try{return validate(body)}catch(e){e.status=400;throw e}};
app.get('/api/health',(req,res)=>res.status(mongoose.connection.readyState===1?200:503).json({database:mongoose.connection.readyState===1?'connected':'unavailable'}));
app.get('/api/incidents',wrap(async(req,res)=>res.json(await Incident.find().sort({createdAt:-1}).limit(500))));
app.post('/api/incidents',wrap(async(req,res)=>{const data=parse(req.body);const now=new Date();res.status(201).json(await Incident.create({...data,resolvedAt:data.status==='Resolved'?now:null,history:[{status:data.status,at:now}]}))}));
app.param('id',(req,res,next,id)=>mongoose.isValidObjectId(id)?next():res.status(400).json({message:'Invalid incident ID'}));
app.put('/api/incidents/:id',wrap(async(req,res)=>{const data=parse(req.body);const item=await Incident.findById(req.params.id);if(!item)return res.status(404).json({message:'Incident not found'});if(item.status!==data.status){item.history.push({status:data.status,at:new Date()});item.resolvedAt=data.status==='Resolved'?new Date():null}Object.assign(item,data);res.json(await item.save())}));
app.delete('/api/incidents/:id',wrap(async(req,res)=>{const item=await Incident.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Incident not found'});res.status(204).end()}));
app.use((req,res)=>res.status(404).json({message:'Route not found'}));app.use((err,req,res,next)=>{const status=err.status|| (err.name==='ValidationError'?400:500);if(status>=500)console.error(err.message);res.status(status).json({message:status>=500?'Server error':err.message})});
if(!process.env.MONGODB_URI){console.error('Set MONGODB_URI in server/.env');process.exit(1)}
try{await mongoose.connect(process.env.MONGODB_URI);app.listen(process.env.PORT||5000,()=>console.log('CloudDesk API ready'))}catch(e){console.error('Database connection failed:',e.message);process.exit(1)}
