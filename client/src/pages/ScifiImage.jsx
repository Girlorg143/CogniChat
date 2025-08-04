import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  TextField,
  Button,
  Alert,
  Collapse,
  Card,
  Stack,
} from "@mui/material";

const ScifiImage = () => {
  const theme = useTheme();
  const isNotMobile = useMediaQuery("(min-width: 1000px)");
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const loggedIn = JSON.parse(localStorage.getItem("authToken"));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://chatgpt-clone-mern-2.onrender.com/api/v1/openai/scifi-image",
        { text }
      );
      setImage(data.image);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to generate image");
      setTimeout(() => setError(""), 5000);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = "scifi-image.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!loggedIn) {
    return (
      <Box p={10} display="flex" justifyContent="center">
        <Typography variant="h3">
          Please <Link to="/login">Log In</Link> to Continue
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      width={isNotMobile ? "40%" : "80%"}
      p="2rem"
      m="2rem auto"
      borderRadius={5}
      boxShadow={5}
      bgcolor={theme.palette.background.alt}
    >
      <Collapse in={!!error}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Collapse>

      <form onSubmit={handleSubmit}>
        <Typography variant="h3">Scifi Image</Typography>
        <TextField
          placeholder="Describe your sci-fi image"
          multiline
          required
          margin="normal"
          fullWidth
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
          Generate
        </Button>
        <Typography mt={2}>
          Not this tool? <Link to="/">GO BACK</Link>
        </Typography>
      </form>

      <Card
        sx={{
          mt: 4,
          border: 1,
          height: "500px",
          borderRadius: 5,
          borderColor: "natural.medium",
          bgcolor: "background.default",
          overflow: "auto",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        {image ? (
          <>
            <img
              src={image}
              alt="Sci-fi generated"
              style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: 8 }}
            />
            <Stack
              direction="row"
              spacing={2}
              sx={{
                position: "absolute",
                bottom: 16,
                right: 16,
              }}
            >
              <Button onClick={handleDownload} variant="contained" color="secondary">
                Download
              </Button>
            </Stack>
          </>
        ) : (
          <Typography
            variant="h5"
            color="natural.main"
            sx={{ textAlign: "center", lineHeight: "450px" }}
          >
            Your sci-fi image will appear here. Please wait after submitting.
          </Typography>
        )}
      </Card>
    </Box>
  );
};

export default ScifiImage;
