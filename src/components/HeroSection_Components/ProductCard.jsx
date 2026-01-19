import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(() => ({
  maxWidth: 360,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
  borderRadius: '16px',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(31, 38, 135, 0.5)',
  },
}));

const StyledChip = styled(Chip)(() => ({
  background: 'linear-gradient(45deg, #667eea, #764ba2)',
  color: 'white',
  fontWeight: 600,
  '&:hover': {
    background: 'linear-gradient(45deg, #764ba2, #667eea)',
    transform: 'scale(1.05)',
  },
  transition: 'all 0.3s ease',
}));

export function ProductCard( {name, price, description, types} ) {
  return (
    <StyledCard variant="outlined">
      <Box sx={{ p: 3 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}
        >
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {name}
          </Typography>
          <Typography
            gutterBottom
            variant="h6"
            component="div"
            sx={{
              fontWeight: 600,
              color: '#764ba2',
              fontSize: '1.2rem'
            }}
          >
            ${price}
          </Typography>
        </Stack>
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            lineHeight: 1.6,
            mb: 2
          }}
        >
          {description}
        </Typography>
      </Box>
      <Divider sx={{ mx: 2 }} />
      <Box sx={{ p: 3 }}>
        <Typography
          gutterBottom
          variant="body2"
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            mb: 2
          }}
        >
          Select type
        </Typography>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          {types.map((type, index) => (
            <StyledChip key={index} label={type} size="small" />
          ))}
        </Stack>
      </Box>
    </StyledCard>
  );
}
