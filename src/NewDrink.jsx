import { drink } from "./drink"
import { useState } from "react"
import { Box, TextField, Button } from "@mui/material"
import allDrinks from "./models/allDrinks"

export default function NewDrink() {
    const [flavour, setFlavour] = useState("")
    const [brand, setBrand] = useState("")
    const [caffeine, setCaffeine] = useState("")
    const [sugar, setSugar] = useState("")
    const [rating, setRating] = useState("")
    const [description, setDescription] = useState("")

    const handleSave = () => {
        const newDrink = new drink(flavour, brand, caffeine, sugar, rating, description)
        allDrinks.push(newDrink)
    }

    return (
        <Box>
            <TextField label="Flavour" value={flavour} onChange={(e) => setFlavour(e.target.value)} />
            <TextField label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
            <TextField label="Caffeine (mg)" value={caffeine} onChange={(e) => setCaffeine(e.target.value)} />
            <TextField label="Sugar (g)" value={sugar} onChange={(e) => setSugar(e.target.value)} />
            <TextField label="Rating (1-5)" value={rating} onChange={(e) => setRating(e.target.value)} />
            <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline rows={4} />
            <Button onClick={handleSave}>Save</Button>
        </Box>
    )
}