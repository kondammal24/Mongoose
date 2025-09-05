const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/testdb")
.then(async () => {

    // Create a model
const Man = mongoose.model("Man", {name: String,
        age: Number,
        email: String,
        city: String},"kondu");

    // Insert 2 people with 4 fields each
    await Man.create({ name: "aaaa", age: 20, email: "aaaa@example.com", city: "New York" });
    await Man.create({ name: "bbbb", age: 24, email: "bbbb@example.com", city: "Los Angeles" });
    await Man.create({ name: "cccc", age: 25, email: "cccc@example.com", city: "china" });
    await Man.create({ name: "dddd",age: 26, email: "dddd@example.com", city: "japan" });
   console.log("Two persons inserted.");
   // read
    // const allpeople = await Man.find();
    // console.log("all people:",allpeople);
    //update
     await Man.updateOne({name:"bbbb"},{age:30});
     console.log("bbbb age updated");
     //delete
     await Man.deleteOne({name:"dddd"});
     console.log("name dddd was deleted");
     //youngest age//
     const small =await Man.find().sort({age:1}).limit(1);
     console.log("youngest age printed",small);
     //eldest age //
     const large=await Man.find().sort({age:-1}).limit(1);
     console.log("eldest age printed",large);

    await mongoose.disconnect();  
})
.catch(err => console.error(err));
