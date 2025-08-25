import React, { useState, useCallback, useEffect } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { Container, Typography, Button, Box } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

// Tumor help info WITH links
const getTumorHelp = () => [
  {
    title: "Consult a Medical Professional",
    description: "Contact a neurologist or oncologist for further evaluation and treatment planning.",
    linkText: "Find a doctor on Practo",
    url: "https://www.practo.com/"
  },
  
  {
    title: "Precautions",
    description: "Do not ignore symptoms. Follow up with MRI, biopsy, or other scans as suggested. Maintain records.",
    linkText: "Brain Tumor Foundation India",
    url: "https://www.braintumourindia.com/"
  },
  {
    title: "Treatment Options",
    description: "Common treatments include surgery, radiotherapy, chemotherapy, or targeted therapy. Options depend on tumor type and location.",
    linkText: "Tata Memorial Cancer Care",
    url: "https://tmc.gov.in/"
  },
  {
    title: "Support & Counseling",
    description: "Consider psychological support, join patient groups, and consult hospital social workers for guidance.",
    linkText: "Cancer Support Groups in India",
    url: "https://www.cancercareindia.org/support-groups/"
  },
];

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  // particles init
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesOptions = {
    background: { color: "#0d1117" },
    fpsLimit: 60,
    interactivity: { events: { onHover: { enable: true, mode: "repulse" } }, modes: { repulse: { distance: 100, duration: 0.4 } } },
    particles: {
      color: { value: "#00ffcc" },
      links: { color: "#00ccff", distance: 120, enable: true, opacity: 0.6, width: 1 },
      move: { enable: true, speed: 2 },
      number: { value: 60 },
      opacity: { value: 0.5 },
      shape: { type: "circle" },
      size: { value: { min: 2, max: 5 } },
    },
    detectRetina: true,
  };

  // Get browser location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          setUserLocation(null);
        }
      );
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);
    setPreview(file ? URL.createObjectURL(file) : null);
    setResult(null);
  };

  const handleUpload = async () => {
    if (!selectedImage) return alert("Please select an image first!");
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("image", selectedImage);

    try {
      const res = await fetch("http://localhost:5000/api/brain-tumor/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Error analyzing image");
      const data = await res.json();
      setResult(data.result || data.prediction || JSON.stringify(data));
    } catch (err) {
      setResult("Error analyzing image. Please try again.");
    }
    setLoading(false);
  };

  // Helper: Only show tumor help if tumor detected in result
  const tumorDetected = (result) => {
    if (!result) return false;
    return result.toString().toLowerCase().includes("tumor");
  };

  return (
    <Box sx={{
      position: "relative",
      minHeight: "100vh", // allow vertical growth for scroll
      bgcolor: "#0d1117"
    }}>
      {/* Animated background */}
      <Particles id="tsparticles" init={particlesInit} options={particlesOptions} />

      <Container maxWidth="sm"
        sx={{ position: "relative", zIndex: 1, textAlign: "center", color: "white", pt: 5, pb: 5 }}
      >
        <LocalHospitalIcon sx={{ fontSize: 60, color: "#00ffcc", mb: 2 }} />
        <Typography variant="h3" gutterBottom>
          Medivision AI
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Brain Tumor Detection – AI Powered Analysis
        </Typography>

        {/* Modern file selector */}
        <Box mt={3} sx={{ width: "100%", textAlign: "center" }}>
          <input
            accept="image/*"
            id="select-image-file"
            type="file"
            style={{ display: "none" }}
            onChange={handleImageChange}
          />
          <label htmlFor="select-image-file">
            <Button
              variant="contained"
              component="span"
              sx={{ bgcolor: "#00ccff", fontWeight: "bold", color: "#fff", borderRadius: 2 }}
            >
              {selectedImage ? "Change Image" : "Select MRI Image"}
            </Button>
          </label>
          {selectedImage && (
            <Typography sx={{ mt: 1, color: "#90caf9" }}>
              Selected File: <b>{selectedImage.name}</b>
            </Typography>
          )}
        </Box>

        {/* Image Preview */}
        {preview && (
          <Box mt={3}>
            <img
              src={preview}
              alt="Preview"
              style={{
                maxWidth: "100%",
                borderRadius: "12px",
                border: "2px solid #00ccff"
              }}
            />
            <Typography variant="caption" display="block" sx={{ mt: 1, fontStyle: "italic" }}>
              *This tool is for educational and research purposes only, not a substitute for professional medical advice.*
            </Typography>
          </Box>
        )}

        <Box mt={3} sx={{ textAlign: "center" }}>
  <Button
    variant="contained"
    sx={{
      bgcolor: "#00ccff",
      color: "#000",
      fontWeight: "bold",
      borderRadius: 3,
      px: 5,
      py: 1.5,
      boxShadow: "0 0 15px #00ccff",
      transition: "background-color 0.3s, box-shadow 0.3s",
      "&:hover": {
        bgcolor: "#00b3e6",
        boxShadow: "0 0 30px #00b3e6",
      },
      "&:disabled": {
        bgcolor: "#95e4ff",
        color: "#777",
        boxShadow: "none",
        cursor: "not-allowed",
        opacity: 0.7,
      }
    }}
    onClick={handleUpload}
    disabled={loading || !selectedImage}
  >
    {loading ? "Analyzing..." : "Upload & Analyze"}
  </Button>
  {!selectedImage && (
    <Typography variant="body2" sx={{ color: "#90caf9", mt: 1 }}>
      Please select an MRI image to enable analysis.
    </Typography>
  )}
</Box>


        {/* Result and tumor help */}
        {result && (
          <Box mt={3}>
            <Typography
              variant="h6"
              sx={{
                bgcolor: "#1e1e2f",
                borderRadius: 2,
                p: 2,
                border: "1px solid #00ccff",
                color: tumorDetected(result) ? "#ff5252" : "#00e676",
                whiteSpace: "pre-line"
              }}
            >
              {result}
            </Typography>
            {tumorDetected(result) && (
              <Box mt={2} sx={{ textAlign: "left", color: "#90caf9" }}>
                <Typography variant="subtitle1" gutterBottom>
                  Next Steps & Resources:
                </Typography>
                {getTumorHelp().map((item, idx) => (
                  <Box key={idx} sx={{ mb: 2 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      {item.description}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#00ccff",
                            marginLeft: 6,
                            textDecoration: "underline"
                          }}
                        >
                          {item.linkText || item.url}
                        </a>
                      )}
                    </Typography>
                  </Box>
                ))}
                {/* Show Google map of hospitals near user */}
               {/* Show Google Maps link for hospitals near user */}
<Box mt={4}>
  <Typography variant="subtitle2" sx={{ mb: 1, color: "#b0bec5" }}>
    Hospitals near you:
  </Typography>
 {userLocation ? (
  <a
    href={`https://www.google.com/maps/search/brain+tumor+hospital/@${userLocation.lat},${userLocation.lng},14z`}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      color: "#00ccff",
      textDecoration: "underline",
      fontWeight: "bold",
      fontSize: "1rem"
    }}
  >
    View Brain Tumor Hospitals Near You on Google Maps
  </a>
) : (
  <Typography color="textSecondary">
    Unable to fetch your location. Please enable location services for nearby results.
  </Typography>
)}

</Box>

              </Box>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default App;
