import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

export default function AddPet() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    breed: "",
    image: "", // will hold uploaded image (as Base64 string)
  });

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Pet Data Submitted:", formData);
    alert("Pet details submitted successfully!");
    // Later: save to backend or context
  };

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 5,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" gutterBottom>
        🐾 Add a Pet for Adoption
      </Typography>
      <form onSubmit={handleSubmit}>
        {/* 1. Name of the Pet */}
        <TextField
          fullWidth
          label="Name of the Pet"
          name="name"
          value={formData.name}
          onChange={handleChange}
          margin="normal"
          required
        />

        {/* 2. Age */}
        <TextField
          fullWidth
          label="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          margin="normal"
          required
        />

        {/* 3. Breed */}
        <TextField
          fullWidth
          label="Breed"
          name="breed"
          value={formData.breed}
          onChange={handleChange}
          margin="normal"
          required
        />

        {/* 4. Pet Image Upload */}
        <Button variant="outlined" component="label" sx={{ mt: 2 }}>
          Upload Pet Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  setFormData({ ...formData, image: reader.result });
                };
                reader.readAsDataURL(file);
              }
            }}
          />
        </Button>

        {/* Preview uploaded image */}
        {formData.image && (
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <img
              src={formData.image}
              alt="Pet Preview"
              style={{
                width: "100%",
                maxHeight: "250px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
          </Box>
        )}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
        >
          Submit
        </Button>
      </form>
    </Box>
  );
}

