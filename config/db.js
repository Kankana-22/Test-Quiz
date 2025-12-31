import mongoose from 'mongoose';
export const connectDB =async()=>{
    await mongoose.connect('mongodb+srv://kankanadas2482_db_user:kkkkand123@cluster0.yqhlq4h.mongodb.net/Quiz')
    .then(()=>{ console.log('DB CONNECTED')})
}