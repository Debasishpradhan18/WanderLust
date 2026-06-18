const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const listingSchema = new Schema({
    title:{
        type: String,
        required: true,
    },
    description:{
        type: String,
    },
    image:{
        type: String,
        default: "https://media.istockphoto.com/id/1442179368/photo/maldives-island.jpg?s=2048x2048&w=is&k=20&c=wi39rl8i15jpaRuEQSceOYNlHYVTsa901ld8Wtq0q-0=" ,
        
        set: (v) => v=== "" ? "https://media.istockphoto.com/id/1442179368/photo/maldives-island.jpg?s=2048x2048&w=is&k=20&c=wi39rl8i15jpaRuEQSceOYNlHYVTsa901ld8Wtq0q-0=" : v,
    },
    price:{
        type: Number,
    },
    location:{
        type: String,
    },
    country:{
        type: String,
    },
});


const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;

