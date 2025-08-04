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
} from "@mui/material";

const ChatBot = () => {
  const theme = useTheme();
  const isNotMobile = useMediaQuery("(min-width: 1000px)");
  const [text, settext] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");
  const loggedIn = JSON.parse(localStorage.getItem("authToken"));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "https://chatgpt-clone-mern-2.onrender.com/api/v1/openai/chatbot",
        { text }
      );
      setResponse(data.message); // ✅ Fixed: correct field from backend
    } catch (err) {
      console.log(err);
      setError(err.message || "Chatbot failed to respond");
      setTimeout(() => setError(""), 5000);
    }
  };

  return !loggedIn ? (
    <Box p={10} display="flex" justifyContent="center">
      <Typography variant="h3">
        Please <Link to="/login">Log In</Link> to Continue
      </Typography>
    </Box>
  ) : (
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
        <Typography variant="h3">Ask with Chatbot</Typography>
        <TextField
          placeholder="Ask your question"
          multiline
          required
          margin="normal"
          fullWidth
          value={text}
          onChange={(e) => settext(e.target.value)}
        />
        <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
          Chat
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
        }}
      >
        <Typography p={2}>
          {response || "Bot's response will appear here. Please wait..."}
        </Typography>
      </Card>
    </Box>
  );
};

export default ChatBot;
