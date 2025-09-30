"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MEDITATION_CATEGORIES } from "@/lib/data"
import { Check, Edit, Grip, Trash } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ProgramDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  program?: any
  onSave: (program: any) => void
}

export function ProgramDialog({ open, onOpenChange, program, onSave }: ProgramDialogProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [days, setDays] = useState(7)
  const [meditations, setMeditations] = useState<any[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [meditationTitle, setMeditationTitle] = useState("")
  const [meditationDuration, setMeditationDuration] = useState(5)
  const { toast } = useToast()

  useEffect(() => {
    if (program) {
      setTitle(program.title)
      setDescription(program.description)
      setCategory(program.category)
      setDays(program.days)
      setMeditations(program.meditations)
    } else {
      resetForm()
    }
  }, [program, open])

  const resetForm = () => {
    setTitle("")
    setDescription("")
    setCategory("")
    setDays(7)
    setMeditations(
      Array.from({ length: 7 }, (_, i) => ({
        day: i + 1,
        title: "",
        duration: 5,
        isPublished: false,
      })),
    )
  }

  const handleAddMeditation = () => {
    if (editingIndex !== null) {
      // Update existing meditation
      const updatedMeditations = [...meditations]
      updatedMeditations[editingIndex] = {
        ...updatedMeditations[editingIndex],
        title: meditationTitle,
        duration: meditationDuration,
      }
      setMeditations(updatedMeditations)
    } else {
      // Add new meditation
      const newMeditation = {
        day: meditations.length + 1,
        title: meditationTitle,
        duration: meditationDuration,
        isPublished: false,
      }
      setMeditations([...meditations, newMeditation])
    }

    // Reset form
    setMeditationTitle("")
    setMeditationDuration(5)
    setIsEditing(false)
    setEditingIndex(null)
  }

  const handleEditMeditation = (index: number) => {
    const meditation = meditations[index]
    setMeditationTitle(meditation.title)
    setMeditationDuration(meditation.duration)
    setIsEditing(true)
    setEditingIndex(index)
  }

  const handleDeleteMeditation = (index: number) => {
    const updatedMeditations = meditations.filter((_, i) => i !== index)
    // Update day numbers
    const reorderedMeditations = updatedMeditations.map((med, i) => ({
      ...med,
      day: i + 1,
    }))
    setMeditations(reorderedMeditations)
  }

  const handleTogglePublished = (index: number) => {
    const updatedMeditations = [...meditations]
    updatedMeditations[index] = {
      ...updatedMeditations[index],
      isPublished: !updatedMeditations[index].isPublished,
    }
    setMeditations(updatedMeditations)
  }

  const handleSave = () => {
    if (!title) {
      toast({
        title: "Missing information",
        description: "Please provide a title for the program.",
        variant: "destructive",
      })
      return
    }

    if (!category) {
      toast({
        title: "Missing information",
        description: "Please select a category for the program.",
        variant: "destructive",
      })
      return
    }

    if (meditations.some((m) => !m.title)) {
      toast({
        title: "Incomplete meditations",
        description: "Please provide titles for all meditations in the program.",
        variant: "destructive",
      })
      return
    }

    const newProgram = {
      id: program?.id || `prog-${Date.now()}`,
      title,
      description,
      category,
      days,
      meditations,
      isPublished: program?.isPublished || false,
      createdAt: program?.createdAt || new Date(),
    }

    onSave(newProgram)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>{program ? "Edit" : "Create"} 7-Day Meditation Program</DialogTitle>
          <DialogDescription>
            {program
              ? "Update your meditation program details and daily sessions."
              : "Create a new 7-day meditation program for your users."}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-auto grid gap-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Program Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter program title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {MEDITATION_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter program description"
              className="min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label>Daily Meditations</Label>
              <Badge variant="outline" className="bg-blue-50 text-blue-700">
                {meditations.length} Days
              </Badge>
            </div>

            <Card>
              <CardContent className="p-4">
                <ScrollArea className="h-[200px] pr-4">
                  <div className="space-y-2">
                    {meditations.map((meditation, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 border rounded-md bg-slate-50 hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <div className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium">
                            {meditation.day}
                          </div>
                          <div>
                            {meditation.title ? (
                              <p className="font-medium text-sm">{meditation.title}</p>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">No title</p>
                            )}
                            <p className="text-xs text-muted-foreground">{meditation.duration} minutes</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => handleTogglePublished(index)}
                          >
                            {meditation.isPublished ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <Check className="h-4 w-4 text-muted-foreground" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => handleEditMeditation(index)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => handleDeleteMeditation(index)}
                          >
                            <Trash className="h-4 w-4 text-red-500" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 cursor-grab">
                            <Grip className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          <div className="border rounded-md p-4 bg-slate-50">
            <h4 className="text-sm font-medium mb-3">
              {isEditing ? `Edit Day ${editingIndex !== null ? meditations[editingIndex]?.day : ""}` : "Add New Day"}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="meditation-title">Meditation Title</Label>
                <Input
                  id="meditation-title"
                  value={meditationTitle}
                  onChange={(e) => setMeditationTitle(e.target.value)}
                  placeholder="Enter meditation title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meditation-duration">Duration (minutes)</Label>
                <Input
                  id="meditation-duration"
                  type="number"
                  min="1"
                  value={meditationDuration}
                  onChange={(e) => setMeditationDuration(Number.parseInt(e.target.value))}
                />
              </div>
            </div>
            <div className="flex justify-end mt-4">
              {isEditing && (
                <Button
                  variant="outline"
                  className="mr-2"
                  onClick={() => {
                    setIsEditing(false)
                    setEditingIndex(null)
                    setMeditationTitle("")
                    setMeditationDuration(5)
                  }}
                >
                  Cancel
                </Button>
              )}
              <Button onClick={handleAddMeditation}>{isEditing ? "Update" : "Add"} Meditation</Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Program</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
