import { createTheme, MantineProvider, type MantineColorsTuple } from '@mantine/core';
import { RouterProvider } from 'react-router';
import { router } from './routes';

const COLORS: MantineColorsTuple = [
  "#f0faf7",
  "#e2f1ed",
  "#c0e2da",
  "#9bd3c5",
  "#7cc7b4",
  "#69bfa9",
  "#5dbba3",
  "#4da58e",
  "#40937e",
  "#2e6b5c",
];

const theme = createTheme({
  colors: {
    COLORS,
  },
  primaryColor: "COLORS",
});

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <RouterProvider router={router} />
    </MantineProvider>
  )
}