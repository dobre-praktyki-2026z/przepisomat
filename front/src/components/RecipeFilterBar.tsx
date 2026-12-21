import {
  FormControl,
  FormControlLabel,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
} from '@mui/material'
import { Search } from '@mui/icons-material'
import {
  PAGE_SIZE_OPTIONS,
  SORT_OPTIONS,
  type SortOption,
} from '../utils/recipes'

interface RecipeFilterBarProps {
  search: string
  favoritesOnly: boolean
  sort: SortOption
  pageSize: number
  onSearchChange: (value: string) => void
  onFavoritesOnlyChange: (value: boolean) => void
  onSortChange: (value: SortOption) => void
  onPageSizeChange: (value: number) => void
}

export default function RecipeFilterBar({
  search,
  favoritesOnly,
  sort,
  pageSize,
  onSearchChange,
  onFavoritesOnlyChange,
  onSortChange,
  onPageSizeChange,
}: RecipeFilterBarProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      useFlexGap
      sx={{ mb: 3, alignItems: { xs: 'stretch', md: 'center' } }}
    >
      <TextField
        fullWidth
        size="small"
        placeholder="Search recipes..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={favoritesOnly}
            onChange={(event) => onFavoritesOnlyChange(event.target.checked)}
          />
        }
        label="Favorites only"
      />
      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel id="sort-label">Sort by</InputLabel>
        <Select
          labelId="sort-label"
          label="Sort by"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
        >
          {SORT_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 120 }}>
        <InputLabel id="page-size-label">Per page</InputLabel>
        <Select
          labelId="page-size-label"
          label="Per page"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <MenuItem key={size} value={size}>
              {size}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  )
}
