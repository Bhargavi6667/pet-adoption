import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Button,
  List,
  ListItem,
  ListItemText,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions
} from '@mui/material';
import axios from 'axios';

export default function PetsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('All');
  const [pets, setPets] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [adoptFormOpen, setAdoptFormOpen] = useState(false);
  const [adopterName, setAdopterName] = useState('');
  const [reason, setReason] = useState('');

  // Fetch pets from backend on component load
  useEffect(() => {
    axios.get('http://localhost:8080/api/pets') // Your Spring Boot endpoint
      .then(response => setPets(response.data))
      .catch(error => console.error("Error fetching pets:", error));
  }, []);

  // Filter pets by category
  const filteredPets = selectedType === 'All'
    ? pets
    : pets.filter(pet => pet.type === selectedType);

  // Adoption submission
  const handleAdopt = () => {
    if (!adopterName.trim()) {
      alert("Please enter your name before submitting.");
      return;
    }

    axios.post('http://localhost:8080/api/adoptions', {
      petId: selectedPet.id,
      adopterName: adopterName,
      reason: reason
    })
    .then(() => {
      alert(`Thank you ${adopterName}! Your adoption request for ${selectedPet.name} has been submitted.`);
      setPets(pets.filter(p => p.id !== selectedPet.id)); // Remove adopted pet from list
      setAdopterName('');
      setReason('');
      setAdoptFormOpen(false);
      setSelectedPet(null);
    })
    .catch(error => {
      console.error("Error submitting adoption:", error);
      alert("Something went wrong while submitting adoption. Please try again.");
    });
  };

  return (
    <div>
      {/* Sidebar Button */}
      <Button 
        variant="contained" 
        sx={{ backgroundColor: '#4CAF50', color: 'white', fontWeight: 'bold', mb: 2 }}
        onClick={() => setDrawerOpen(true)}
      >
        Select Category
      </Button>

      {/* Sliding Sidebar */}
      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 200 }}>
          {['All', 'Dog', 'Cat', 'Bird', 'Fish', 'Rabbit', 'Snake'].map(option => (
            <ListItem
              button
              key={option}
              onClick={() => {
                setSelectedType(option);
                setDrawerOpen(false);
              }}
            >
              <ListItemText primary={option} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Grid of Pets */}
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {filteredPets.map(pet => (
          <Grid item xs={12} sm={6} md={4} key={pet.id}>
            <Card
              onClick={() => setSelectedPet(pet)}
              sx={{ cursor: 'pointer' }}
            >
              <CardMedia
                component="img"
                height="200"
                image={pet.image}
                alt={pet.name}
              />
              <CardContent>
                <Typography variant="h6">{pet.name}</Typography>
                <Typography variant="body2">{pet.type}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pet Details Modal */}
      {selectedPet && (
        <Dialog open={Boolean(selectedPet)} onClose={() => setSelectedPet(null)} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedPet.name} Details</DialogTitle>
          <DialogContent>
            <img src={selectedPet.image} alt={selectedPet.name} style={{ width: '100%', marginBottom: '1rem' }} />
            <Typography>Type: {selectedPet.type}</Typography>
            <Typography>Breed: {selectedPet.breed}</Typography>
            <Typography>Age: {selectedPet.age} years</Typography>
            <Typography>Description: {selectedPet.description}</Typography>
          </DialogContent>
          <DialogActions>
            <Button 
              variant="contained" 
              sx={{ backgroundColor: '#4CAF50', color: 'white' }}
              onClick={() => setAdoptFormOpen(true)}
            >
              Adopt Me
            </Button>
            <Button onClick={() => setSelectedPet(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Adoption Form Modal */}
      {adoptFormOpen && (
        <Dialog open={adoptFormOpen} onClose={() => setAdoptFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Adoption Questionnaire for {selectedPet.name}</DialogTitle>
          <DialogContent>
            <TextField
              label="Your Name"
              fullWidth
              margin="normal"
              value={adopterName}
              onChange={(e) => setAdopterName(e.target.value)}
            />
            <TextField
              label="Why do you want to adopt?"
              fullWidth
              margin="normal"
              multiline
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button 
              onClick={handleAdopt} 
              variant="contained" 
              sx={{ backgroundColor: '#4CAF50', color: 'white' }}
            >
              Submit
            </Button>
            <Button onClick={() => setAdoptFormOpen(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
}
