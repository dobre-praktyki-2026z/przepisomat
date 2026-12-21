import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Close, Delete, UploadFile } from '@mui/icons-material'
import type { Recipe, RecipeInput } from '../types'
import {
  emptyForm,
  formSchema,
  toFormErrors,
  toFormState,
  toRecipeInput,
  type FormErrors,
  type FormState,
} from '../utils/recipeForm'

interface RecipeFormProps {
  open: boolean
  recipe?: Recipe | null
  onClose: () => void
  onSave: (input: RecipeInput) => void
}

export default function RecipeForm({
  open,
  recipe,
  onClose,
  onSave,
}: RecipeFormProps) {
  const [form, setForm] = useState<FormState>(() =>
    recipe ? toFormState(recipe) : emptyForm,
  )
  const [errors, setErrors] = useState<FormErrors>({})
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isEdit = Boolean(recipe)

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result) }))
      setErrors((prev) => ({ ...prev, image: undefined }))
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  const clearImage = () => {
    setForm((prev) => ({ ...prev, image: '' }))
  }

  const handleChange =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const result = formSchema.safeParse(form)

    if (!result.success) {
      setErrors(toFormErrors(result.error))
      return
    }

    onSave(toRecipeInput(result.data, recipe?.favorite ?? false))
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <DialogTitle sx={{ pr: 7 }}>
          {isEdit ? 'Edit recipe' : 'Add a recipe'}
          <IconButton
            aria-label="Close"
            onClick={onClose}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            autoFocus
            fullWidth
            required
            margin="normal"
            label="Title"
            value={form.title}
            onChange={handleChange('title')}
            error={Boolean(errors.title)}
            helperText={errors.title}
          />
          <TextField
            fullWidth
            required
            margin="normal"
            multiline
            minRows={2}
            label="Short description"
            value={form.description}
            onChange={handleChange('description')}
            error={Boolean(errors.description)}
            helperText={errors.description}
          />
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Image
            </Typography>
            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              sx={{ flexWrap: 'wrap' }}
            >
              <Button
                variant="outlined"
                startIcon={<UploadFile />}
                onClick={() => fileInputRef.current?.click()}
              >
                Upload image
              </Button>
              {form.image && (
                <Button
                  variant="text"
                  color="error"
                  startIcon={<Delete />}
                  onClick={clearImage}
                >
                  Remove
                </Button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleFile}
              />
            </Stack>
            {form.image && (
              <Box
                component="img"
                src={form.image}
                alt="Recipe preview"
                sx={{
                  mt: 1.5,
                  width: '100%',
                  height: 160,
                  objectFit: 'cover',
                  borderRadius: 2,
                }}
              />
            )}
            <TextField
              fullWidth
              size="small"
              margin="normal"
              label="Or paste an image URL"
              value={form.image.startsWith('data:') ? '' : form.image}
              onChange={handleChange('image')}
              error={Boolean(errors.image)}
              helperText={
                errors.image || 'Leave empty for a generated placeholder'
              }
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              required
              margin="normal"
              type="number"
              label="Prep time (min)"
              value={form.prepTime}
              onChange={handleChange('prepTime')}
              error={Boolean(errors.prepTime)}
              helperText={errors.prepTime}
            />
            <TextField
              fullWidth
              required
              margin="normal"
              type="number"
              label="Servings"
              value={form.servings}
              onChange={handleChange('servings')}
              error={Boolean(errors.servings)}
              helperText={errors.servings}
            />
          </Box>
          <TextField
            fullWidth
            required
            margin="normal"
            multiline
            minRows={3}
            label="Ingredients"
            placeholder="One per line, or comma separated"
            value={form.ingredients}
            onChange={handleChange('ingredients')}
            error={Boolean(errors.ingredients)}
            helperText={
              errors.ingredients || 'One per line, or comma separated'
            }
          />
          <TextField
            fullWidth
            required
            margin="normal"
            multiline
            minRows={3}
            label="Steps"
            placeholder="One step per line"
            value={form.steps}
            onChange={handleChange('steps')}
            error={Boolean(errors.steps)}
            helperText={errors.steps || 'One step per line'}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {isEdit ? 'Save changes' : 'Add recipe'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}
