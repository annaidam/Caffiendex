import {
    Box,
    Card,
    CardContent,
    IconButton,
    Typography
  } from "@mui/material"
  
  import { useState } from "react"
  
  import Tooltip from "@mui/material/Tooltip"
  import Rating from "@mui/material/Rating"
  
  import StarBorderIcon from "@mui/icons-material/StarBorder"
  import StarIcon from "@mui/icons-material/Star"
  import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt"
  import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt"
  import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt"
  import ThumbDownAltIcon from "@mui/icons-material/ThumbDownAlt"
  
  import placeholder from "./assets/placeholder.png"
  
  export default function DrinkCard({ drink }) {
    const [agreeClicked, setAgreeClicked] = useState(false)
    const [disagreeClicked, setDisagreeClicked] = useState(false)
  
    const handleAgreeClick = () => {
      if (disagreeClicked) {
        setDisagreeClicked(false)
      }
      setAgreeClicked(!agreeClicked)
    }
  
    const handleDisagreeClick = () => {
      if (agreeClicked) {
        setAgreeClicked(false)
      }
      setDisagreeClicked(!disagreeClicked)
    }
  
    return (
      <Card
        variant="drinkCard"
        sx={{
          maxWidth: 270,
          transition: "0.3s",
          overflow: "hidden",
          "&:hover": {
            transform: "scale(1.03)"
          }
        }}
      >
        <CardContent
          sx={{
            p: 0,
            display: "flex",
            flexDirection: "column",
            gap: 1
          }}
        >
          {/* Image Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch"
            }}
          >
            {/* Brand Strip */}
            <Box
              sx={{
                width: 70,
                backgroundColor: "#004e5b",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  transform: "rotate(-90deg)",
                  whiteSpace: "nowrap"
                }}
              >
                {drink.brand}
              </Typography>
            </Box>
  
            {/* Drink Image */}
            <Box
              sx={{
                position: "relative",
                width: 200,
                height: 278,
                overflow: "hidden",
                backgroundColor: "#ffe0e0"
              }}
            >
              <img
                src={placeholder}
                alt={drink.brand}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />
  
              {/* Flavour Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 2,
                  background:
                    "linear-gradient(to top, rgba(255, 85, 85, 0.9), rgba(0,0,0,0))"
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    color: "white",
                    letterSpacing: 2,
                  }}
                >
                  {drink.flavour}
                </Typography>
              </Box>
            </Box>
          </Box>
  
          {/* Rating */}
          <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 1
            }}
            >
            <Rating
                value={drink.rating}
                precision={0.5}
                readOnly
                sx={{ color: "#5819B5" }}
            />

            <Typography variant="body2" color="text.secondary">
                {drink.rating}
            </Typography>
            </Box>
  
          {/* Description */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              px: 2
            }}
          >
            <Typography
              variant="body2"
              sx={{
                overflowWrap: "break-word",
                wordBreak: "break-word"
              }}
            >
              {drink.description}
            </Typography>
          </Box>
  
          {/* Voting Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 1,
              pb: 1
            }}
          >
            <Tooltip title="Agree">
              <IconButton onClick={handleAgreeClick}>
                {agreeClicked ? (
                  <ThumbUpAltIcon />
                ) : (
                  <ThumbUpOffAltIcon />
                )}
              </IconButton>
            </Tooltip>
  
            <Tooltip title="Disagree">
              <IconButton onClick={handleDisagreeClick}>
                {disagreeClicked ? (
                  <ThumbDownAltIcon />
                ) : (
                  <ThumbDownOffAltIcon />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </CardContent>
      </Card>
    )
  }