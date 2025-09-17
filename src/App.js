import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  Link,
  CssBaseline,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#ff9800',
    },
  },
});

const courses = [
  { title: 'Computer Engineering', description: 'Focuses on software development and computer systems.' },
  { title: 'Mechanical Engineering', description: 'Deals with design and manufacturing of mechanical systems.' },
  { title: 'Civil Engineering', description: 'Involves construction and infrastructure development.' },
  { title: 'Electrical Engineering', description: 'Covers electrical systems and power generation.' },
];

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Header */}
      <AppBar position="sticky">
        <Toolbar>
          <Container
            maxWidth="lg"
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              D.Y. Patil College of Engineering & Technology
            </Typography>
            <Box>
              <Link href="#home" color="inherit" underline="none">
                <Button color="inherit">Home</Button>
              </Link>
              <Link href="#about" color="inherit" underline="none">
                <Button color="inherit">About</Button>
              </Link>
              <Link href="#courses" color="inherit" underline="none">
                <Button color="inherit">Courses</Button>
              </Link>
              <Link href="#contact" color="inherit" underline="none">
                <Button color="inherit">Contact</Button>
              </Link>
            </Box>
          </Container>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        id="home"
        sx={{
          backgroundImage: 'url("https://coek.dypgroup.edu.in/wp-content/uploads/2017/06/t1538554792_OJmiiK8OlI-1.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          color: 'white',
          py: 10,
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: -1,
          },
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Welcome to D.Y. Patil College of Engineering & Technology
          </Typography>
          <Typography variant="h6" paragraph>
            Empowering the next generation of engineers with knowledge and innovation.
          </Typography>
          <Button variant="contained" color="secondary" size="large" href="#courses">
            Explore Courses
          </Button>
        </Container>
      </Box>

      {/* About Section */}
      <Box id="about" sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" gutterBottom fontWeight="bold" align="center">
            About Us
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph>
                D.Y. Patil College of Engineering & Technology, established in 1984, is a premier
                institution in Kolhapur, Maharashtra, offering quality education in engineering
                disciplines.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph>
                Affiliated with Shivaji University and accredited with 'A' grade by NAAC, the
                college provides state-of-the-art facilities and a conducive learning environment.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Courses Section */}
      <Box id="courses" sx={{ py: 8, backgroundColor: '#f4f6f8' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" gutterBottom fontWeight="bold" align="center">
            Our Courses
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {courses.map((course, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {course.title}
                    </Typography>
                    <Typography variant="body2">{course.description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Footer / Contact Section */}
      <Box id="contact" sx={{ backgroundColor: 'primary.main', color: 'white', py: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                D.Y. Patil College of Engineering & Technology
              </Typography>
              <Typography variant="body2">
                Kasaba Bawda, Kolhapur, Maharashtra
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Link href="#home" color="inherit" underline="hover">
                  Home
                </Link>
                <Link href="#about" color="inherit" underline="hover">
                  About
                </Link>
                <Link href="#courses" color="inherit" underline="hover">
                  Courses
                </Link>
                <Link href="#contact" color="inherit" underline="hover">
                  Contact
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
