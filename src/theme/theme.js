import { createTheme } from "@mui/material/styles"

const audiowide = "'Audiowide', sans-serif";

const theme = createTheme({
  palette: {
    primary: {
      main: "#5e7a4d" // sage green
    },
    secondary: {
      main: "#c49a6c" // leather tan
    },
    background: {
      default: "#f8f5f0"
    }
  },

  components: {
    MuiTypography: {
      styleOverrides: {
        root: {
        },
        h1: {
          fontFamily: audiowide,
        },
        h2: {
          fontFamily: audiowide,
        },
        h3: {
          fontFamily: audiowide,
          fontSize: "2rem",
          textTransform: "uppercase"
        },
        h4: {
          fontFamily: audiowide,
          fontSize: "1.1rem",
          fontStyle: "italic",
        },
        h5: {
          fontFamily: audiowide,
          fontSize: "1rem",
          fontWeight: 800,
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: "drinkCard" },
              style: {
                backgroundColor: "#f9f8f8",
                color: "#3D3D3D",
                borderRadius: 0,
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              }
            }
          ]
        }
      }
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          color: "#737373",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderRadius: "10px",
              borderColor: "#333333",
            },
            "&:hover fieldset": {
              borderColor: "#5e7a4d",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#5e7a4d",
            },
          },
          "& .MuiInputLabel-root": {
            color: "#737373",
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          color: "#737373",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
            borderRadius: "10px",
            borderColor: "#333333",
            },
            "&:hover fieldset": {
              borderColor: "#5e7a4d",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#5e7a4d",
            },
          },
          "& .MuiInputLabel-root": {
            color: "#737373",
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          color: "#fff",
          fontWeight: 600,
          transition: "all 0.2s ease",
          backgroundColor: "#1976d2",
          "&:hover": {
            backgroundColor: "#ffd4d4",
          },
          variants: [
            {
              props: { variant: "menu" },
              style: {
                fontSize: "0.8rem",
                textTransform: "uppercase",
                color: "#303030",
                borderRadius: '3rem',
                backgroundColor: "transparent",
                marginBottom: "0.5rem",
                "&:hover": {
                  backgroundColor: "#f0f0f0",
                  color: '#303030',
                  opacity: 0.9
                }
              }
            },
            {
              props: { variant: "link" },
              style: {
                fontSize: "1rem",
                textTransform: "uppercase",
                backgroundColor: "transparent",
                color: "#333333",
                marginRight: "1rem",
                "&:hover": {
                  color: "#c49a6c",
                  backgroundColor: "transparent",
                }
              }
            },
            {
              props: { variant: "action" },
              style: {
                fontSize: "1rem",
                textTransform: "uppercase",
                backgroundColor: "#c49a6c",
                color: "#fff",
                "&:hover": {
                  color: "white",
                  backgroundColor: "#2e2e2e",
                }
              }
            },
            {
              props: { variant: "iconBtn" },
              style: {
                fontSize: "0.8rem",
                textTransform: "none",
                backgroundColor: "#c49a6c",
                color: "#fff",
                "&:hover": {
                  color: "white",
                  backgroundColor: "#2e2e2e",
                }
              }
            }
          ]
        }
      }
    }
  }
});

export default theme