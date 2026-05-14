import express from 'express';
import { supabase } from '../config/supabase.js';

const app = express();
const PORT = 3000;
app.use(express.json())
app.get('/events', async (req, res) => {
  const {data,error} = await supabase.from("events").select("*");
    if(error){
        console.error("Error fetching events:", error);
        return res.status(500).json({ error: "Failed to fetch events" });
    }
  res.status(200).json(data);
});

app.get("/events/:id", async (req,res)=>{
    const id = req.params.id
    const event_id = parseInt(id)
    if (Number.isFinite(event_id) && event_id > 0 ) {               
    const {data,error}= await supabase.from("events").select("*").eq("id",1);
    if (error) {
        return res.status(500).json({ error: "Failed to fetch events" });
    }
    res.status(200).json({data:data})
    }else{
        res.status(400).json({message:"invalid Input"})
    }    
})

app.post('/events/:id/book', async (req,res)=>{
    const id = req.params.id
    const {quantity,userId} = req.body
   
    
    const event_id = parseInt(id)  
     console.log(event_id);
    if(Number.isNaN(event_id) || event_id < 0){
        res.status(400).json({message:"invalid Input"})
    }  
    const {data:remaining_tickets, error:ticket_error}= await supabase.from("events").select("remaining").eq("id",event_id);
    if (ticket_error) {
        return res.status(500).json({ error: "Failed to fetch events" });
    }
   
    if (remaining_tickets[0].remaining < quantity) {
         return res.status(400).json({ message: `sorry we have only ${remaining_tickets[0].remaining} tickets` });
    }

    const {data,error}= supabase.from("Booking").insert({event_id:event_id,quantity:quantity,user_id:userId})
    if (error) {
        return res.status(500).json({ error: "Failed to confirm booking" });
    }
    const {data:remaining,error:remaining_error} = supabase.from("events").update({remaining:remaining_tickets[0].remaining - quantity}).eq("id",1)
    res.status(200).json({message:"tickets are successfully booked"})
    
})






app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
