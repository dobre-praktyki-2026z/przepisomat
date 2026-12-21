import { useMemo, useState } from 'react'
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  CssBaseline,
  Grid,
  Pagination,
  Stack,
  Typography,
  type PaletteMode,
} from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import AppHeader from './components/AppHeader'
import DeleteRecipeDialog from './components/DeleteRecipeDialog'
import RecipeCard from './components/RecipeCard'
import RecipeDialog from './components/RecipeDialog'
import RecipeFilterBar from './components/RecipeFilterBar'
import RecipeForm from './components/RecipeForm'
import { useRecipeMutations, useRecipes } from './hooks/useRecipes'
import { createAppTheme } from './theme'
import {
  DEFAULT_PAGE_SIZE,
  filterRecipes,
  paginate,
  type SortOption,
} from './utils/recipes'
import type { Recipe, RecipeInput } from './types'

export default function App() {
  const [mode, setMode] = useState<PaletteMode>('light')
  const [search, setSearch] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [sort, setSort] = useState<SortOption>('recent')
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [formSession, setFormSession] = useState(0)
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Recipe | null>(null)

  const { data: recipes = [], isLoading, isError, error } = useRecipes()
  const { create, update, remove, setFavorite } = useRecipeMutations()

  const theme = useMemo(() => createAppTheme(mode), [mode])

  const favoriteIds = useMemo(
    () =>
      recipes.filter((recipe) => recipe.favorite).map((recipe) => recipe.id),
    [recipes],
  )

  const filtered = useMemo(
    () =>
      filterRecipes(recipes, {
        search,
        favoritesOnly,
        favorites: favoriteIds,
        sort,
      }),
    [recipes, search, favoritesOnly, favoriteIds, sort],
  )

  const {
    items: pageRecipes,
    pageCount,
    currentPage,
  } = paginate(filtered, page, pageSize)

  const selectedRecipe =
    recipes.find((recipe) => recipe.id === selectedId) ?? null

  const mutationError =
    create.error ?? update.error ?? remove.error ?? setFavorite.error

  const resetPage = () => setPage(1)

  const toggleMode = () =>
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))

  const openAdd = () => {
    setEditingRecipe(null)
    setFormSession((prev) => prev + 1)
    setFormOpen(true)
  }

  const openEdit = (recipe: Recipe) => {
    setSelectedId(null)
    setEditingRecipe(recipe)
    setFormSession((prev) => prev + 1)
    setFormOpen(true)
  }

  const openDelete = (recipe: Recipe) => {
    setSelectedId(null)
    setDeleteTarget(recipe)
  }

  const handleSave = (input: RecipeInput) => {
    if (editingRecipe) {
      update.mutate({ id: editingRecipe.id, input })
    } else {
      create.mutate(input)
      resetPage()
    }
  }

  const handleToggleFavorite = (recipe: Recipe) => {
    setFavorite.mutate({ id: recipe.id, favorite: !recipe.favorite })
  }

  const confirmDelete = () => {
    if (deleteTarget) {
      remove.mutate(deleteTarget.id)
    }
    setDeleteTarget(null)
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppHeader mode={mode} onToggleMode={toggleMode} onAdd={openAdd} />

        <Container maxWidth="lg" sx={{ py: 4 }}>
          <RecipeFilterBar
            search={search}
            favoritesOnly={favoritesOnly}
            sort={sort}
            pageSize={pageSize}
            onSearchChange={(value) => {
              setSearch(value)
              resetPage()
            }}
            onFavoritesOnlyChange={(value) => {
              setFavoritesOnly(value)
              resetPage()
            }}
            onSortChange={(value) => {
              setSort(value)
              resetPage()
            }}
            onPageSizeChange={(value) => {
              setPageSize(value)
              resetPage()
            }}
          />

          {mutationError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {mutationError.message}
            </Alert>
          )}

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : isError ? (
            <Alert severity="error">
              Could not load recipes: {error.message}
            </Alert>
          ) : pageRecipes.length === 0 ? (
            <Alert severity="info">
              No recipes match your filters yet. Try adjusting the search.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {pageRecipes.map((recipe) => (
                <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <RecipeCard
                    recipe={recipe}
                    onOpen={(item) => setSelectedId(item.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onEdit={openEdit}
                    onDelete={openDelete}
                  />
                </Grid>
              ))}
            </Grid>
          )}

          {filtered.length > 0 && (
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              useFlexGap
              sx={{
                mt: 4,
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {filtered.length} recipe
                {filtered.length === 1 ? '' : 's'}
              </Typography>
              <Pagination
                count={pageCount}
                page={currentPage}
                onChange={(_, value) => setPage(value)}
                color="primary"
              />
            </Stack>
          )}
        </Container>

        <RecipeDialog
          recipe={selectedRecipe}
          onClose={() => setSelectedId(null)}
          onToggleFavorite={handleToggleFavorite}
          onEdit={openEdit}
          onDelete={openDelete}
        />

        <RecipeForm
          key={formSession}
          open={formOpen}
          recipe={editingRecipe}
          onClose={() => setFormOpen(false)}
          onSave={handleSave}
        />

        <DeleteRecipeDialog
          recipe={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      </Box>
    </ThemeProvider>
  )
}
