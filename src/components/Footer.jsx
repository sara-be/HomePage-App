import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 -8px 32px rgba(31, 38, 135, 0.37)',
        width: '100%',
      }}
    >
      <Typography
        variant="body2"
        sx={{
          textAlign: "center",
          color: 'rgba(255, 255, 255, 0.8)',
          fontWeight: 500,
        }}
      >
        © 2026 My App. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
