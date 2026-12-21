import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'
import type { Recipe } from '../types'

interface DeleteRecipeDialogProps {
  recipe: Recipe | null
  onClose: () => void
  onConfirm: () => void
}

export default function DeleteRecipeDialog({
  recipe,
  onClose,
  onConfirm,
}: DeleteRecipeDialogProps) {
  return (
    <Dialog open={recipe !== null} onClose={onClose}>
      <DialogTitle>Delete recipe</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Delete "{recipe?.title}"? This cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color="error" variant="contained" onClick={onConfirm}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}
