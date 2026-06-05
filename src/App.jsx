import { useState, useEffect } from 'react'
import Grid from "@mui/material/Grid"
import { Box, Typography, Button } from '@mui/material'
import logo from './assets/caffiendex-logo.png'
import './App.css'
import DrinkCard from './DrinkCard'
import loadedDrinks from './models/allDrinks'

export default function App() {

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        p: 5,
        minHeight: '80vh'
      }}
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          my: 5
        }}
      >
        <img
          src={logo}
          className="base"
          width="450"
          height="100%"
          alt="Caffiendex logo"
        />
      </Box>

      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          my: 5
        }}
      >
        <Typography>Search bar here + filtering</Typography>
      </Box>

      <Box>
        <Grid
            container
            spacing={4}
            sx={{
              display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          {loadedDrinks.map((drink) => (
            <Grid size xs={12} md={4} key={drink.id}>
                <DrinkCard drink={drink} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
          my: 5
        }}
      >
        <Button>Scroll to top button</Button>
      </Box>
    </Box>
  )
}