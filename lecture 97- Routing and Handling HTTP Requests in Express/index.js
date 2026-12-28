import express from "express";
import products from "./products.json" with { type: "json" };

const app = express();

app.use(express.text())
app.use(express.json())

const students = [
    {
        id: 1,
        name: "Arvindk",
        age: 23
    },
    {
        id: 2,
        name: "Arjun",
        age: 22
    },
    {
        id: 3,
        name: "rohit",
        age: 19
    },
    {
        id: 4,
        name: "arun",
        age: 20
    },
    {
        id: 5,
        name: "muskan",
        age: 21
    }
]

app.get("/", (req, res) => {
    // res.end("hii");
    res.status(201);
    res.send("hii");

})

app.get("/about", (req, res) => {
    res.send("About");
});

app.get("/contact", (req, res) => {
    res.send("contact");
});

// app.get("/students/1", (req, res) => {
//     let student = students.find((std) => std.id === 1)
//     res.send(student)
// });

// app.get("/students/2", (req, res) => {
//     let student = students.find((std) => std.id === 2)
//     res.send(student)
// });
app.get("/students/:id", (req, res) => {

    // console.log(req.url); // if code in node js
    // console.log(req.params); // an object of parameters
    const { id } = req.params;
    let student = students.find((std) => std.id === Number(id))
    if (student) {
        return res.send(student)
    }
    res.status(404).json("student not found")
});

app.get("/products", (req, res) => {
    // console.log(req.url); // if code in node js
    // console.log(req.query);

    // console.log(req.headers["token"]);

    let { name } = req.query;

    let result = [...products]
    if (name) {
        result = result.filter((p) =>
            p.name.toLowerCase().includes(name.toLowerCase()),
        );
        if (result.length) {
            return res.json(result);
        }
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(result);

});

app.post("/products", (req, res) => {
    // console.log(req.headers["content-type"]);
    // console.log(req.body);
    const { name, category, price } = req.body;

    let newId = products.length + 1;
    let newProduct = {
        id: newId,
        name,
        category,
        price,
        rating: 0,
    };

    products.push(newProduct);

    res.status(201).json({
        data: newProduct,
        message: "Product created Successfuly"
    })
});


app.listen(5050, () => {
    console.log("Server running on PORT :", 5050);

})