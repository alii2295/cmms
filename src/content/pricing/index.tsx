import { Box, Container, styled, useTheme } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import NavBar from '../../components/NavBar';
import Faq from './components/Faq';

const PricingWrapper = styled(Box)(
  ({ theme }) => `
    overflow: auto;
    background: ${theme.palette.common.white};
    flex: 1;
    overflow-x: hidden;
`
);

function Pricing() {
  const { t }: { t: any } = useTranslation();
  const theme = useTheme();

  return (
    <PricingWrapper>
      <Helmet>
        <title>Pricing - CMMS</title>
      </Helmet>
      <NavBar />

      <Container maxWidth="lg" sx={{ mt: 8 }}>
        {/* Only FAQ section remains */}
        <Faq />
      </Container>
    </PricingWrapper>
  );
}

export default Pricing;
