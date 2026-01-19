import {ProductCard} from './HeroSection_Components/ProductCard.jsx';
import products from '../utils/data.js';
import { Typography } from '@mui/material';

function HeroSection() {
  return (
    <div style={{ padding: '4rem 2rem', width: '100%', boxSizing: 'border-box' }}>
      <Typography
        variant="h2"
        component="h1"
        sx={{
          textAlign: 'center',
          mb: 4,
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 700,
        }}
      >
        Our Products
      </Typography>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        padding: '2rem 0',
        justifyItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {products.map((product) => (
          <ProductCard key={product.id} id={product.id} name={product.name} price={product.price} description={product.description} types={product.types} />
        ))}
      </div>
    </div>
  );
}
export default HeroSection;