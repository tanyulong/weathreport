/**
 * WelcomeView - Application welcome/landing page
 *
 * Minimal, blank-canvas landing view.
 * Fills available space and offers a subtle prompt without branding copy.
 */
import { Typography, Box } from '@mui/material';
import CanvasBackground from '../components/CanvasBackground';

/**
 * Renders Welcome view
 * url: /
 * @page Welcome
 */
const WelcomeView = () => {
  return (
    <CanvasBackground>
      <Box
        sx={{
          height: 'calc(100vh - 32px)',
          width: '100%',
          borderStyle: 'dashed',
          borderWidth: 1,
          borderColor: 'divider',
          borderRadius: 2,
          p: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="h6" color="text.disabled">A blank canvas. Bring your vision to life.</Typography>
      </Box>
    </CanvasBackground>
  );
};

export default WelcomeView;
