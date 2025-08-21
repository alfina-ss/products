import React, { useState } from "react"
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'

const Add = () => {
    const [form, setForm] = useState({
        name: "",
        image: "",
        price: "",
        rating: ""
    });
const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    // validation logic
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "⚠ Product Name is required";
    }
    if (!form.image.trim() || !/^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i.test(form.image)) {
      newErrors.image = "⚠ Enter a valid image URL ";
    }
    if (!form.price || Number(form.price) <= 0) {
      newErrors.price = "⚠ Price must be greater than 0";
    }
    if (!form.rating || Number(form.rating) < 1 || Number(form.rating) > 5) {
      newErrors.rating = "⚠ Rating must be between 1 and 5";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
 if (validate()) {
    
        console.log("New Product Added:", form);
        alert("Product Added Successfully!");
        setForm({ name: "", image: "", price: "", rating: "" })
 }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2 style={{ color: "#9dc411ff" }}>ADD PRODUCTS</h2>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ '& > :not(style)': { m: 1, width: '70ch' } }}
                noValidate
                autoComplete="off"
            >
                <TextField
                 type="text"
                    name="name"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    variant="outlined" /><br />
                    {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

                <TextField
                 type="text"
                    name="image"
                    placeholder="Image URL"
                    value={form.image}
                    onChange={handleChange}
                    required
                    variant="outlined" /><br />
                     {errors.image && <p style={{ color: "red" }}>{errors.image}</p>}


                <TextField
                 type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                    variant="outlined"
                /><br /><br />

                 {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
                <TextField
                    type="number"
                    step="0.1"
                    name="rating"
                    placeholder="Rating"
                    value={form.rating}
                    onChange={handleChange}
                    variant="outlined"
                    required /><br /><br />
                    {errors.rating && <p style={{ color: "red" }}>{errors.rating}</p>}

                <Button variant="contained" type='submit' style={{ backgroundColor: "#85bf29ff",border:"none",color:"white" }}>ADD </Button>

            </Box>
        </div>
    )
}

export default Add