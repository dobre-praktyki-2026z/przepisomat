import {
  AppBar,
  Button,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import type { PaletteMode } from '@mui/material'
import { Add, DarkMode, LightMode, RestaurantMenu } from '@mui/icons-material'

interface AppHeaderProps {
  mode: PaletteMode
  onToggleMode: () => void
  onAdd: () => void
}

export default function AppHeader({
  mode,
  onToggleMode,
  onAdd,
}: AppHeaderProps) {
  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar>
        <RestaurantMenu color="primary" sx={{ mr: 1.5 }} />
        <Typography
          variant="h6"
          component="h1"
          sx={{ flexGrow: 1, fontWeight: 700 }}
        >
          Przepisomat
        </Typography>
        <Tooltip title={mode === 'light' ? 'Dark mode' : 'Light mode'}>
          <IconButton
            color="inherit"
            aria-label="Toggle dark mode"
            onClick={onToggleMode}
            sx={{ mr: 1 }}
          >
            {mode === 'light' ? <DarkMode /> : <LightMode />}
          </IconButton>
        </Tooltip>
        <Button variant="contained" startIcon={<Add />} onClick={onAdd}>
          Add recipe
        </Button>
      </Toolbar>
    </AppBar>
  )
}
