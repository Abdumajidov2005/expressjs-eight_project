const express = require("express");
const app = express();
app.use(express.json());
app.listen(3000, () => {
    console.log("ishlayapti");
});
const users = [
    {
        id: 1,
        name: "Ali",
        age: 20,
        email: "ali@gmail.com",
    },
    {
        id: 2,
        name: "Ali",
        age: 14,
        email: "ali@gmail.com",
    },
    {
        id: 2,
        name: "Ali",
        age: 12,
        email: "ali@gmail.com",
    },
];
//Get-users
app.get("/users", (req, res) => {
    const age = req.query.age

    const filterAge = users.filter((item) => {
        return item.age == age
    })

    if (!age) {
        res.json({
            message: "Filter qilinmadi",
            data: users
        })
    }

    if (filterAge.length === 0) {
        res.status(404).json({
            success: false,
            messgae: "user topilmadi",
        })
    }

    res.status(200).json({
        success: true,
        data: filterAge
    })


})

//ID orqali bitta userni topish. Topilmasa 404.
app.get("/users/:id", (req, res) => {
    const id = req.params.id
    const findID = users.find((item) => {
        return item.id == id
    });
    if (!findID) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    } else {
        res.status(200).json({
            success: true,
            data: findID
        })
    }
})



//POST /users
function Logger(req, res, next) {
    const { name, age, email } = req.body

    if (name == "") {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }
    if (age < 18) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }
    if (!email) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }

    next()
}
app.post("/users/post", Logger, Logger1, (req, res) => {
    const newuser = req.body
    users.push(newuser)
    res.status(201).json({
        success: true,
        data: newuser
    })
})

//Get products
const products = [
    {
        id: 1,
        name: "iPhone 15",
        brand: "Apple",
        category: "phone",
        price: 1200,
    },
    {
        id: 2,
        name: "iPhone 15",
        brand: "Apple",
        category: "phone",
        price: 1200,
    },
    {
        id: 3,
        name: "iPhone 15",
        brand: "Apple",
        category: "phone",
        price: 1200,
    },
    {
        id: 4,
        name: "iPhone 15",
        brand: "xiomi",
        category: "phone",
        price: 1200,
    },

];
app.get("/products", (req, res) => {
    const { brand, category, maxPrice } = req.query;

    let result = products;

    if (brand) {
        result = result.filter((item) => {
            return item.brand == brand;
        });
    }

    if (category) {
        result = result.filter((item) => {
            return item.category == category;
        });
    }

    if (maxPrice) {
        result = result.filter((item) => {
            return item.price <= maxPrice;
        });

    } else {
        res.status(200).json({
            success: true,
            data: result
        });

    }

    if (!brand || !maxPrice || !category) {
        res.json({
            products: products
        })
    }
});

//ID orqali productni topish
app.get("/products/:id", (req, res) => {
    const id = req.params.id
    const findID = products.find((item) => {
        return item.id == id
    });
    if (!findID) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    } else {
        res.status(200).json({
            success: true,
            data: findID
        })
    }
})


// POst /products
function Loggers(req, res, next) {
    const { name, brand, category, price } = req.body

    if (!name) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }
    if (!brand) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }
    if (!category) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }
    if (price > 0) {
        res.status(404).json({
            success: false,
            message: "Xato"
        })
    }

    next()
}
app.post("/products/post", Loggers, (req, res) => {
    const newproduct = req.body
    products.push(newproduct)
    res.status(201).json({
        success: true,
        data: newproduct
    })
})

// //3-Middleware
function Logger1(req, res, next) {
    console.log(req.method, req.url);
    next();
}

function Admin(req, res, next) {
    const token = req.query.token;

    if (token != "12345") {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    next();
}

app.get("/admin", Admin, (req, res) => {
    res.json({
        success: true,
        message: "Admin page",
    });
});

app.get("/admin/users", Admin, (req, res) => {
    res.json({ message: "admin/users page" });
});

app.get("/admin/products", Admin, (req, res) => {
    res.json({ message: "admin/products page" });
});
