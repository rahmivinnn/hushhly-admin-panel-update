"use client"

import { DialogTitle } from "@/components/ui/dialog"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Palette,
  Plus,
  Trash,
  Edit,
  Check,
  Upload,
  ImageIcon,
  RefreshCw,
  Globe,
  Bell,
  User,
  Clock,
  History,
  RotateCcw,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader } from "@/components/ui/dialog"
import {
  getThemes,
  createTheme,
  updateTheme,
  deleteTheme,
  setActiveTheme,
  addMediaToTheme,
  removeMediaFromTheme,
  getThemeVersions,
  revertToVersion,
} from "@/app/actions/theme-actions"
import { MediaUploadDialog } from "@/components/media-upload-dialog"
import { AutoSaveIndicator } from "@/components/auto-save-indicator"
import { VersionDiffViewer } from "@/components/version-diff-viewer"

interface ThemeData {
  id?: string
  name: string
  description: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logoUrl?: string
  customCss?: string
  isActive: boolean
  currentVersion?: number
  mediaAssets: {
    id: string
    url: string
    type: string
    name: string
    description?: string
  }[]
}

interface ThemeVersionData {
  themeId: string
  versionNumber: number
  name: string
  description?: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logoUrl?: string
  customCss?: string
  mediaAssets: {
    id: string
    url: string
    type: string
    name: string
    description?: string
  }[]
  createdAt: Date
  changeDescription?: string
}

export default function ThemeManagementContent() {
  const [themes, setThemes] = useState<ThemeData[]>([])
  const [activeTab, setActiveTab] = useState("themes")
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<ThemeData | null>(null)
  const [showMediaUpload, setShowMediaUpload] = useState(false)
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [previewTheme, setPreviewTheme] = useState<ThemeData | null>(null)
  const { toast } = useToast()
  const [showVersionHistory, setShowVersionHistory] = useState(false)
  const [selectedThemeForHistory, setSelectedThemeForHistory] = useState<ThemeData | null>(null)
  const [themeVersions, setThemeVersions] = useState<ThemeVersionData[]>([])
  const [isLoadingVersions, setIsLoadingVersions] = useState(false)
  const [changeDescription, setChangeDescription] = useState("")
  const [selectedVersions, setSelectedVersions] = useState<{
    oldVersion: any
    newVersion: any
  } | null>(null)

  // Initial empty theme
  const emptyTheme: ThemeData = {
    name: "",
    description: "",
    primaryColor: "#4a69dd",
    secondaryColor: "#56b4d3",
    accentColor: "#9c59b6",
    backgroundColor: "#ffffff",
    textColor: "#333333",
    customCss: "",
    isActive: false,
    mediaAssets: [],
  }

  useEffect(() => {
    loadThemes()
  }, [])

  const loadThemes = async () => {
    setIsLoading(true)
    try {
      const themesData = await getThemes()
      setThemes(themesData)
    } catch (error) {
      console.error("Error loading themes:", error)
      toast({
        title: "Error",
        description: "Failed to load themes",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateTheme = () => {
    setCurrentTheme(emptyTheme)
    setIsCreating(true)
  }

  const handleEditTheme = (theme: ThemeData) => {
    setCurrentTheme(theme)
    setIsEditing(true)
  }

  const handleSaveTheme = async () => {
    if (!currentTheme) return

    setIsSaving(true)
    try {
      if (isCreating) {
        const result = await createTheme(currentTheme)
        if (result.success) {
          toast({
            title: "Success",
            description: "Theme created successfully",
          })
          await loadThemes()
          setIsCreating(false)
        } else {
          toast({
            title: "Error",
            description: result.message || "Failed to create theme",
            variant: "destructive",
          })
        }
      } else if (isEditing && currentTheme.id) {
        const result = await updateTheme(currentTheme.id, {
          ...currentTheme,
          changeDescription: changeDescription || "Updated theme",
        })
        if (result.success) {
          toast({
            title: "Success",
            description: "Theme updated successfully",
          })
          await loadThemes()
          setIsEditing(false)
        } else {
          toast({
            title: "Error",
            description: result.message || "Failed to update theme",
            variant: "destructive",
          })
        }
      }
    } catch (error) {
      console.error("Error saving theme:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteTheme = async (id: string) => {
    if (!confirm("Are you sure you want to delete this theme?")) return

    try {
      const result = await deleteTheme(id)
      if (result.success) {
        toast({
          title: "Success",
          description: "Theme deleted successfully",
        })
        await loadThemes()
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to delete theme",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error deleting theme:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const handleSetActiveTheme = async (id: string) => {
    try {
      const result = await setActiveTheme(id)
      if (result.success) {
        toast({
          title: "Success",
          description: "Active theme set successfully",
        })
        await loadThemes()
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to set active theme",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error setting active theme:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const handleMediaUpload = (themeId: string) => {
    setSelectedThemeId(themeId)
    setShowMediaUpload(true)
  }

  const handleMediaUploaded = async (data: any) => {
    if (!selectedThemeId) return

    try {
      // Process each uploaded file
      if (data.files && data.files.length > 0) {
        for (const file of data.files) {
          const mediaAsset = {
            name: file.name,
            type: file.type,
            url: `/api/media/${file.id}`, // This would be the URL to your media API
            description: `Uploaded on ${new Date().toLocaleDateString()}`,
          }

          await addMediaToTheme(selectedThemeId, mediaAsset)
        }

        toast({
          title: "Success",
          description: `${data.files.length} media files added to theme`,
        })

        await loadThemes()
      }
    } catch (error) {
      console.error("Error processing uploaded media:", error)
      toast({
        title: "Error",
        description: "Failed to add media to theme",
        variant: "destructive",
      })
    }

    setShowMediaUpload(false)
  }

  const handleRemoveMedia = async (themeId: string, mediaId: string) => {
    if (!confirm("Are you sure you want to remove this media asset?")) return

    try {
      const result = await removeMediaFromTheme(themeId, mediaId)
      if (result.success) {
        toast({
          title: "Success",
          description: "Media removed from theme",
        })
        await loadThemes()
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to remove media",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error removing media:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const handlePreviewTheme = (theme: ThemeData | ThemeVersionData) => {
    setPreviewTheme(theme as ThemeData)
  }

  const closePreview = () => {
    setPreviewTheme(null)
  }

  const handleViewVersionHistory = async (theme: ThemeData) => {
    setSelectedThemeForHistory(theme)
    setShowVersionHistory(true)
    setIsLoadingVersions(true)

    try {
      if (theme.id) {
        const versions = await getThemeVersions(theme.id)
        setThemeVersions(versions)
      }
    } catch (error) {
      console.error("Error loading theme versions:", error)
      toast({
        title: "Error",
        description: "Failed to load theme version history",
        variant: "destructive",
      })
    } finally {
      setIsLoadingVersions(false)
    }
  }

  const handleRevertToVersion = async (themeId: string, versionNumber: number) => {
    if (!confirm(`Are you sure you want to revert to version ${versionNumber}?`)) return

    try {
      const result = await revertToVersion(themeId, versionNumber)
      if (result.success) {
        toast({
          title: "Success",
          description: `Reverted to version ${versionNumber}`,
        })
        await loadThemes()
        setShowVersionHistory(false)
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to revert to version",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error reverting to version:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const handleCompareVersions = (oldVersion: any, newVersion: any) => {
    setSelectedVersions({
      oldVersion,
      newVersion,
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Theme Management</h2>
        <p className="text-muted-foreground">Customize the look and feel of your application.</p>
      </div>

      <Tabs defaultValue="themes" onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-white border">
          <TabsTrigger value="themes" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            <Palette className="mr-2 h-4 w-4" />
            Themes
          </TabsTrigger>
          <TabsTrigger value="media" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            <ImageIcon className="mr-2 h-4 w-4" />
            Media Assets
          </TabsTrigger>
          <TabsTrigger value="push" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
            <RefreshCw className="mr-2 h-4 w-4" />
            Push Updates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="themes" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={handleCreateTheme}>
              <Plus className="mr-2 h-4 w-4" /> Create New Theme
            </Button>
          </div>

          {isLoading ? (
            <div className="flex justify-center p-8">
              <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : themes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-6">
                <Palette className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium">No themes found</p>
                <p className="text-sm text-muted-foreground mb-4">Create your first theme to get started</p>
                <Button onClick={handleCreateTheme}>
                  <Plus className="mr-2 h-4 w-4" /> Create Theme
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {themes.map((theme) => (
                <Card key={theme.id} className={theme.isActive ? "border-blue-500" : ""}>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex justify-between items-center">
                      <span>{theme.name}</span>
                      {theme.isActive && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Active</span>
                      )}
                    </CardTitle>
                    <CardDescription>{theme.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <div
                        className="w-8 h-8 rounded-full border"
                        style={{ backgroundColor: theme.primaryColor }}
                        title="Primary Color"
                      />
                      <div
                        className="w-8 h-8 rounded-full border"
                        style={{ backgroundColor: theme.secondaryColor }}
                        title="Secondary Color"
                      />
                      <div
                        className="w-8 h-8 rounded-full border"
                        style={{ backgroundColor: theme.accentColor }}
                        title="Accent Color"
                      />
                      <div
                        className="w-8 h-8 rounded-full border"
                        style={{ backgroundColor: theme.backgroundColor }}
                        title="Background Color"
                      />
                      <div
                        className="w-8 h-8 rounded-full border flex items-center justify-center"
                        style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}
                        title="Text Color"
                      >
                        T
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEditTheme(theme)}>
                        <Edit className="mr-1 h-3 w-3" /> Edit
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handlePreviewTheme(theme)}>
                        <Globe className="mr-1 h-3 w-3" /> Preview
                      </Button>
                      {!theme.isActive && (
                        <Button variant="outline" size="sm" onClick={() => handleSetActiveTheme(theme.id!)}>
                          <Check className="mr-1 h-3 w-3" /> Set Active
                        </Button>
                      )}
                      <Button variant="outline" size="sm" onClick={() => handleMediaUpload(theme.id!)}>
                        <Upload className="mr-1 h-3 w-3" /> Add Media
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteTheme(theme.id!)}>
                        <Trash className="mr-1 h-3 w-3" /> Delete
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleViewVersionHistory(theme)}>
                        <History className="mr-1 h-3 w-3" /> History
                      </Button>
                    </div>

                    {theme.mediaAssets && theme.mediaAssets.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Media Assets ({theme.mediaAssets.length})</p>
                        <div className="grid grid-cols-3 gap-2">
                          {theme.mediaAssets.slice(0, 3).map((asset) => (
                            <div
                              key={asset.id}
                              className="relative group aspect-square bg-slate-100 rounded-md overflow-hidden"
                            >
                              <img
                                src={asset.url || "/placeholder.svg"}
                                alt={asset.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Button
                                  variant="destructive"
                                  size="icon"
                                  className="h-7 w-7"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleRemoveMedia(theme.id!, asset.id)
                                  }}
                                >
                                  <Trash className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                          {theme.mediaAssets.length > 3 && (
                            <div className="aspect-square bg-slate-100 rounded-md flex items-center justify-center">
                              <span className="text-sm text-muted-foreground">
                                +{theme.mediaAssets.length - 3} more
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    {theme.currentVersion && (
                      <div className="text-xs text-muted-foreground mt-2">Version: {theme.currentVersion}</div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <ImageIcon className="inline-block mr-2 h-5 w-5" />
                Media Assets
              </CardTitle>
              <CardDescription>Manage media assets for your themes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  Upload and manage images and other media assets that can be used in your themes.
                </p>
                <Button onClick={() => setShowMediaUpload(true)}>
                  <Upload className="mr-2 h-4 w-4" /> Upload Media
                </Button>
              </div>

              {themes.length > 0 && (
                <div className="space-y-4">
                  {themes.map((theme) => (
                    <div key={theme.id} className="border rounded-md p-4">
                      <h3 className="text-lg font-medium mb-2">{theme.name}</h3>
                      {theme.mediaAssets && theme.mediaAssets.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {theme.mediaAssets.map((asset) => (
                            <div key={asset.id} className="relative group">
                              <div className="aspect-square bg-slate-100 rounded-md overflow-hidden">
                                <img
                                  src={asset.url || "/placeholder.svg"}
                                  alt={asset.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="mt-1">
                                <p className="text-sm font-medium truncate">{asset.name}</p>
                                <p className="text-xs text-muted-foreground">{asset.type}</p>
                              </div>
                              <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  variant="destructive"
                                  size="icon"
                                  className="h-7 w-7"
                                  onClick={() => handleRemoveMedia(theme.id!, asset.id)}
                                >
                                  <Trash className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 border border-dashed rounded-md">
                          <ImageIcon className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                          <p className="text-muted-foreground">No media assets for this theme</p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="mt-2"
                            onClick={() => handleMediaUpload(theme.id!)}
                          >
                            <Upload className="mr-1 h-3 w-3" /> Add Media
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="push" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <RefreshCw className="inline-block mr-2 h-5 w-5" />
                Push Updates
              </CardTitle>
              <CardDescription>Push theme updates to connected applications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="push-token">API Token</Label>
                <Input id="push-token" placeholder="Enter your API token" />
                <p className="text-xs text-muted-foreground">
                  Use an API token with the "theme:push" permission to push theme updates.
                </p>
              </div>

              <div className="space-y-2">
                <Label>Select Theme to Push</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {themes.map((theme) => (
                    <div
                      key={theme.id}
                      className="border rounded-md p-3 flex items-center space-x-3 cursor-pointer hover:border-blue-500"
                    >
                      <div className="w-6 h-6 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
                      <div className="flex-1">
                        <p className="font-medium">{theme.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{theme.description}</p>
                      </div>
                      {theme.isActive && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Active</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Push Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Switch id="push-active" />
                    <Label htmlFor="push-active">Set as active theme</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="push-media" />
                    <Label htmlFor="push-media">Include media assets</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="push-all" />
                    <Label htmlFor="push-all">Push to all connected instances</Label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button>
                  <RefreshCw className="mr-2 h-4 w-4" /> Push Theme Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Theme Editor Dialog */}
      <Dialog
        open={isCreating || isEditing}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreating(false)
            setIsEditing(false)
          }
        }}
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isCreating ? "Create New Theme" : "Edit Theme"}</DialogTitle>
            <DialogDescription>
              {isCreating ? "Create a new theme for your application." : "Make changes to your theme."}
            </DialogDescription>
          </DialogHeader>

          {currentTheme && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme-name">Theme Name</Label>
                  <Input
                    id="theme-name"
                    value={currentTheme.name}
                    onChange={(e) => setCurrentTheme({ ...currentTheme, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="theme-description">Description</Label>
                  <Textarea
                    id="theme-description"
                    value={currentTheme.description}
                    onChange={(e) => setCurrentTheme({ ...currentTheme, description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="primary-color">Primary Color</Label>
                  <div className="flex space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border"
                      style={{ backgroundColor: currentTheme.primaryColor }}
                    />
                    <Input
                      id="primary-color"
                      type="color"
                      value={currentTheme.primaryColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, primaryColor: e.target.value })}
                    />
                    <Input
                      value={currentTheme.primaryColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, primaryColor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondary-color">Secondary Color</Label>
                  <div className="flex space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border"
                      style={{ backgroundColor: currentTheme.secondaryColor }}
                    />
                    <Input
                      id="secondary-color"
                      type="color"
                      value={currentTheme.secondaryColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, secondaryColor: e.target.value })}
                    />
                    <Input
                      value={currentTheme.secondaryColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, secondaryColor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accent-color">Accent Color</Label>
                  <div className="flex space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border"
                      style={{ backgroundColor: currentTheme.accentColor }}
                    />
                    <Input
                      id="accent-color"
                      type="color"
                      value={currentTheme.accentColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, accentColor: e.target.value })}
                    />
                    <Input
                      value={currentTheme.accentColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, accentColor: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="background-color">Background Color</Label>
                  <div className="flex space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border"
                      style={{ backgroundColor: currentTheme.backgroundColor }}
                    />
                    <Input
                      id="background-color"
                      type="color"
                      value={currentTheme.backgroundColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, backgroundColor: e.target.value })}
                    />
                    <Input
                      value={currentTheme.backgroundColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, backgroundColor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="text-color">Text Color</Label>
                  <div className="flex space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border flex items-center justify-center"
                      style={{ backgroundColor: currentTheme.backgroundColor, color: currentTheme.textColor }}
                    >
                      T
                    </div>
                    <Input
                      id="text-color"
                      type="color"
                      value={currentTheme.textColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, textColor: e.target.value })}
                    />
                    <Input
                      value={currentTheme.textColor}
                      onChange={(e) => setCurrentTheme({ ...currentTheme, textColor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="logo-url">Logo URL (optional)</Label>
                  <Input
                    id="logo-url"
                    value={currentTheme.logoUrl || ""}
                    onChange={(e) => setCurrentTheme({ ...currentTheme, logoUrl: e.target.value })}
                    placeholder="https://example.com/logo.png"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="custom-css">Custom CSS (optional)</Label>
                  <Textarea
                    id="custom-css"
                    value={currentTheme.customCss || ""}
                    onChange={(e) => setCurrentTheme({ ...currentTheme, customCss: e.target.value })}
                    placeholder=".custom-class { color: red; }"
                    className="font-mono text-sm h-32"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="is-active"
                    checked={currentTheme.isActive}
                    onCheckedChange={(checked) => setCurrentTheme({ ...currentTheme, isActive: checked })}
                  />
                  <Label htmlFor="is-active">Set as active theme</Label>
                </div>
              </div>
            </div>
          )}
          {isEditing && (
            <div className="mt-4 space-y-2">
              <Label htmlFor="change-description">Change Description</Label>
              <Textarea
                id="change-description"
                value={changeDescription}
                onChange={(e) => setChangeDescription(e.target.value)}
                placeholder="Describe what changed in this version..."
                className="h-20"
              />
              <p className="text-xs text-muted-foreground">
                This helps track the purpose of each version in the history.
              </p>
            </div>
          )}

          <DialogFooter className="flex items-center justify-between">
            <div className="flex items-center">
              <AutoSaveIndicator status={isSaving ? "saving" : "saved"} />
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => {
                  setIsCreating(false)
                  setIsEditing(false)
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleSaveTheme} disabled={isSaving}>
                {isSaving && <RefreshCw className="mr-2 h-4 w-4 animate-spin" />}
                {isCreating ? "Create Theme" : "Save Changes"}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Theme Preview Dialog */}
      {previewTheme && (
        <Dialog open={!!previewTheme} onOpenChange={closePreview}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Theme Preview: {previewTheme.name}</DialogTitle>
              <DialogDescription>Preview how your theme will look in the application.</DialogDescription>
            </DialogHeader>

            <div className="p-4 rounded-md" style={{ backgroundColor: previewTheme.backgroundColor }}>
              <div className="mb-4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  {previewTheme.logoUrl ? (
                    <img src={previewTheme.logoUrl || "/placeholder.svg"} alt="Logo" className="h-8" />
                  ) : (
                    <div
                      className="h-8 w-8 rounded-md flex items-center justify-center font-bold"
                      style={{ backgroundColor: previewTheme.primaryColor, color: "#ffffff" }}
                    >
                      H
                    </div>
                  )}
                  <span style={{ color: previewTheme.textColor }} className="font-bold text-lg">
                    Hushhly
                  </span>
                </div>
                <div className="flex space-x-2">
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: previewTheme.secondaryColor, color: "#ffffff" }}
                  >
                    <Bell className="h-4 w-4" />
                  </div>
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: previewTheme.accentColor, color: "#ffffff" }}
                  >
                    <User className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-4 rounded-md" style={{ backgroundColor: "#ffffff", color: previewTheme.textColor }}>
                  <h3 className="font-bold mb-2" style={{ color: previewTheme.primaryColor }}>
                    Card Title
                  </h3>
                  <p className="text-sm">This is a sample card with the theme's text color.</p>
                </div>
                <div className="p-4 rounded-md" style={{ backgroundColor: "#ffffff", color: previewTheme.textColor }}>
                  <h3 className="font-bold mb-2" style={{ color: previewTheme.secondaryColor }}>
                    Another Card
                  </h3>
                  <p className="text-sm">This card uses the secondary color for its title.</p>
                </div>
                <div className="p-4 rounded-md" style={{ backgroundColor: "#ffffff", color: previewTheme.textColor }}>
                  <h3 className="font-bold mb-2" style={{ color: previewTheme.accentColor }}>
                    Third Card
                  </h3>
                  <p className="text-sm">This card uses the accent color for its title.</p>
                </div>
              </div>

              <div className="flex space-x-2 mb-4">
                <button
                  className="px-4 py-2 rounded-md"
                  style={{ backgroundColor: previewTheme.primaryColor, color: "#ffffff" }}
                >
                  Primary Button
                </button>
                <button
                  className="px-4 py-2 rounded-md"
                  style={{ backgroundColor: previewTheme.secondaryColor, color: "#ffffff" }}
                >
                  Secondary Button
                </button>
                <button
                  className="px-4 py-2 rounded-md"
                  style={{ backgroundColor: previewTheme.accentColor, color: "#ffffff" }}
                >
                  Accent Button
                </button>
              </div>

              {previewTheme.mediaAssets && previewTheme.mediaAssets.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-bold mb-2" style={{ color: previewTheme.textColor }}>
                    Theme Media Assets
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {previewTheme.mediaAssets.map((asset) => (
                      <div key={asset.id} className="aspect-square rounded-md overflow-hidden">
                        <img
                          src={asset.url || "/placeholder.svg"}
                          alt={asset.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {previewTheme.customCss && (
                <div className="p-4 rounded-md font-mono text-sm" style={{ backgroundColor: "#f8f9fa", color: "#333" }}>
                  <h3 className="font-bold mb-2">Custom CSS</h3>
                  <pre>{previewTheme.customCss}</pre>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={closePreview}>
                Close Preview
              </Button>
              {!previewTheme.isActive && (
                <Button
                  onClick={() => {
                    handleSetActiveTheme(previewTheme.id!)
                    closePreview()
                  }}
                >
                  <Check className="mr-2 h-4 w-4" /> Set as Active Theme
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Version History Dialog */}
      <Dialog open={showVersionHistory} onOpenChange={setShowVersionHistory}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              <History className="inline-block mr-2 h-5 w-5" />
              Version History: {selectedThemeForHistory?.name}
            </DialogTitle>
            <DialogDescription>View and restore previous versions of this theme.</DialogDescription>
          </DialogHeader>

          {isLoadingVersions ? (
            <div className="flex justify-center p-8">
              <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : themeVersions.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-lg font-medium">No version history found</p>
              <p className="text-sm text-muted-foreground">This theme doesn't have any recorded versions yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="border rounded-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-2 text-left">Version</th>
                      <th className="px-4 py-2 text-left">Date</th>
                      <th className="px-4 py-2 text-left">Changes</th>
                      <th className="px-4 py-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {themeVersions.map((version) => (
                      <tr key={version.versionNumber} className="border-t">
                        <td className="px-4 py-3">
                          <div className="font-medium">v{version.versionNumber}</div>
                          {version.versionNumber === selectedThemeForHistory?.currentVersion && (
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Current</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm">{new Date(version.createdAt).toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <div className="text-sm">{version.changeDescription || "No description"}</div>
                          <div className="flex mt-1 space-x-1">
                            <div
                              className="w-4 h-4 rounded-full border"
                              style={{ backgroundColor: version.primaryColor }}
                              title="Primary Color"
                            />
                            <div
                              className="w-4 h-4 rounded-full border"
                              style={{ backgroundColor: version.secondaryColor }}
                              title="Secondary Color"
                            />
                            <div
                              className="w-4 h-4 rounded-full border"
                              style={{ backgroundColor: version.accentColor }}
                              title="Accent Color"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" onClick={() => handlePreviewTheme(version)}>
                              <Globe className="mr-1 h-3 w-3" /> Preview
                            </Button>
                            {version.versionNumber !== selectedThemeForHistory?.currentVersion && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleRevertToVersion(version.themeId, version.versionNumber)}
                              >
                                <RotateCcw className="mr-1 h-3 w-3" /> Restore
                              </Button>
                            )}
                            {version.versionNumber > 1 && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  // Find the previous version
                                  const prevVersion = themeVersions.find(
                                    (v) => v.versionNumber === version.versionNumber - 1,
                                  )
                                  if (prevVersion) {
                                    handleCompareVersions(prevVersion, version)
                                  }
                                }}
                              >
                                Compare
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selectedVersions && (
                <div className="mt-4">
                  <VersionDiffViewer
                    oldVersion={selectedVersions.oldVersion}
                    newVersion={selectedVersions.newVersion}
                  />
                  <div className="flex justify-end mt-2">
                    <Button variant="outline" size="sm" onClick={() => setSelectedVersions(null)}>
                      Close Comparison
                    </Button>
                  </div>
                </div>
              )}

              <div className="bg-muted p-4 rounded-md">
                <h3 className="text-sm font-medium mb-2">About Version History</h3>
                <ul className="text-sm space-y-1 list-disc pl-5">
                  <li>Each time you edit a theme, a new version is created</li>
                  <li>You can preview any version to see how it looked</li>
                  <li>Restoring a version creates a new version with the restored content</li>
                  <li>Adding or removing media also creates new versions</li>
                </ul>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowVersionHistory(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Media Upload Dialog */}
      <MediaUploadDialog
        open={showMediaUpload}
        onOpenChange={setShowMediaUpload}
        type="meditation"
        onUpload={handleMediaUploaded}
      />
    </div>
  )
}
