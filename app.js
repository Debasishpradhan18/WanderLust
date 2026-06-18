const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path")
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError");
const Port = 8085;

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust"

main()
  .then(()=>{
    console.log("successfully connected...");
})
  .catch((err)=>{
    console.log(err);
});


async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"/public")));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);


app.get("/", (req,res)=>{
    res.send("hii , i am root.... ");
    
});

app.get("/listings", async (req, res) => {

    const AllListing = await Listing.find({});

    res.render("listing/index", { AllListing });

});


app.get("/listings/new", (req, res) => {
    res.render("listing/new");
});


// Show Route
app.get("/listings/:id", async (req, res) => {

    let { id } = req.params;

    const listing = await Listing.findById(id);

    res.render("listing/show", { listing });

});


app.post("/listings", wrapAsync(async (req, res) => {

    const newListing = new Listing(req.body.listing);

    await newListing.save();

    res.redirect("/listings");

}));


app.get("/listings/:id/edit", async (req, res) => {

    let { id } = req.params;

    const listing = await Listing.findById(id);

    res.render("listing/edit", { listing });

});

app.put("/listings/:id", async (req, res) => {

    let { id } = req.params;

    await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    res.redirect("/listings");

});


app.delete("/listings/:id", async (req, res) => {
    
    let { id } = req.params;

    let deletedListing = await Listing.findByIdAndDelete(id);

    console.log(deletedListing);

    res.redirect("/listings");
});


// app.get("/testListing" , async(req,res)=>{
//     let sampleListing = new Listing({
//         title: "My new villa..",
//         description: "By the Beach",
//         price: 20000,
//         location: "Bhubaneswar",
//         country: "India"
//     });


//     await sampleListing.save();
//     console.log("smaple is saved");
//     res.send("Successful testing... ");
// });

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("error", { message });
});


app.listen(Port,()=>{
    console.log(`server is starting on port no ${Port} `);
});
