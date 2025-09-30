"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

interface VersionDiffViewerProps {
  oldVersion: ThemeVersionData
  newVersion: ThemeVersionData
}

export function VersionDiffViewer({ oldVersion, newVersion }: VersionDiffViewerProps) {
  const [activeTab, setActiveTab] = useState("colors")

  // Function to determine if a property has changed
  const hasChanged = (property: string) => {
    return oldVersion[property as keyof ThemeVersionData] !== newVersion[property as keyof ThemeVersionData]
  }

  // Function to count media differences
  const getMediaDifferences = () => {
    const oldMedia = oldVersion.mediaAssets || []
    const newMedia = newVersion.mediaAssets || []

    const added = newMedia.filter((newItem) => !oldMedia.some((oldItem) => oldItem.id === newItem.id))

    const removed = oldMedia.filter((oldItem) => !newMedia.some((newItem) => newItem.id === oldItem.id))

    return { added, removed }
  }

  const mediaDiff = getMediaDifferences()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          Changes from v{oldVersion.versionNumber} to v{newVersion.versionNumber}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="colors" onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-white border">
            <TabsTrigger value="colors" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              Colors{" "}
            </TabsTrigger>
            <TabsTrigger value="text" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              Text
            </TabsTrigger>
            <TabsTrigger value="media" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              Media
            </TabsTrigger>
            <TabsTrigger value="css" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              Custom CSS
            </TabsTrigger>
          </TabsList>

          <TabsContent value="colors" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Primary Color</h3>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full border ${hasChanged("primaryColor") ? "ring-2 ring-red-500" : ""}`}
                    style={{ backgroundColor: oldVersion.primaryColor }}
                  />
                  <div className="text-sm">{oldVersion.primaryColor}</div>
                </div>
                {hasChanged("primaryColor") && (
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-8 h-8 rounded-full border ring-2 ring-green-500"
                      style={{ backgroundColor: newVersion.primaryColor }}
                    />
                    <div className="text-sm">{newVersion.primaryColor}</div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Secondary Color</h3>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full border ${hasChanged("secondaryColor") ? "ring-2 ring-red-500" : ""}`}
                    style={{ backgroundColor: oldVersion.secondaryColor }}
                  />
                  <div className="text-sm">{oldVersion.secondaryColor}</div>
                </div>
                {hasChanged("secondaryColor") && (
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-8 h-8 rounded-full border ring-2 ring-green-500"
                      style={{ backgroundColor: newVersion.secondaryColor }}
                    />
                    <div className="text-sm">{newVersion.secondaryColor}</div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Accent Color</h3>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full border ${hasChanged("accentColor") ? "ring-2 ring-red-500" : ""}`}
                    style={{ backgroundColor: oldVersion.accentColor }}
                  />
                  <div className="text-sm">{oldVersion.accentColor}</div>
                </div>
                {hasChanged("accentColor") && (
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-8 h-8 rounded-full border ring-2 ring-green-500"
                      style={{ backgroundColor: newVersion.accentColor }}
                    />
                    <div className="text-sm">{newVersion.accentColor}</div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Background Color</h3>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full border ${hasChanged("backgroundColor") ? "ring-2 ring-red-500" : ""}`}
                    style={{ backgroundColor: oldVersion.backgroundColor }}
                  />
                  <div className="text-sm">{oldVersion.backgroundColor}</div>
                </div>
                {hasChanged("backgroundColor") && (
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-8 h-8 rounded-full border ring-2 ring-green-500"
                      style={{ backgroundColor: newVersion.backgroundColor }}
                    />
                    <div className="text-sm">{newVersion.backgroundColor}</div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Text Color</h3>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center ${hasChanged("textColor") ? "ring-2 ring-red-500" : ""}`}
                    style={{ backgroundColor: oldVersion.backgroundColor, color: oldVersion.textColor }}
                  >
                    T
                  </div>
                  <div className="text-sm">{oldVersion.textColor}</div>
                </div>
                {hasChanged("textColor") && (
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-8 h-8 rounded-full border ring-2 ring-green-500 flex items-center justify-center"
                      style={{ backgroundColor: newVersion.backgroundColor, color: newVersion.textColor }}
                    >
                      T
                    </div>
                    <div className="text-sm">{newVersion.textColor}</div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="text" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Name</h3>
                {hasChanged("name") ? (
                  <div className="space-y-1">
                    <div className="text-sm line-through text-red-500">{oldVersion.name}</div>
                    <div className="text-sm text-green-500">{newVersion.name}</div>
                  </div>
                ) : (
                  <div className="text-sm">{oldVersion.name}</div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Description</h3>
                {hasChanged("description") ? (
                  <div className="space-y-1">
                    <div className="text-sm line-through text-red-500">{oldVersion.description || "None"}</div>
                    <div className="text-sm text-green-500">{newVersion.description || "None"}</div>
                  </div>
                ) : (
                  <div className="text-sm">{oldVersion.description || "None"}</div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Logo URL</h3>
                {hasChanged("logoUrl") ? (
                  <div className="space-y-1">
                    <div className="text-sm line-through text-red-500">{oldVersion.logoUrl || "None"}</div>
                    <div className="text-sm text-green-500">{newVersion.logoUrl || "None"}</div>
                  </div>
                ) : (
                  <div className="text-sm">{oldVersion.logoUrl || "None"}</div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="media" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Media Assets</h3>
                <div className="text-sm">
                  Old version: {oldVersion.mediaAssets?.length || 0} assets
                  {hasChanged("mediaAssets") && (
                    <span className="ml-2">New version: {newVersion.mediaAssets?.length || 0} assets</span>
                  )}
                </div>
              </div>

              {mediaDiff.added.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-green-600">Added Media ({mediaDiff.added.length})</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {mediaDiff.added.map((asset) => (
                      <div key={asset.id} className="relative aspect-square bg-slate-100 rounded-md overflow-hidden">
                        <img
                          src={asset.url || "/placeholder.svg"}
                          alt={asset.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                          <div className="text-xs text-white truncate">{asset.name}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mediaDiff.removed.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-red-600">Removed Media ({mediaDiff.removed.length})</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {mediaDiff.removed.map((asset) => (
                      <div
                        key={asset.id}
                        className="relative aspect-square bg-slate-100 rounded-md overflow-hidden opacity-50"
                      >
                        <img
                          src={asset.url || "/placeholder.svg"}
                          alt={asset.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                          <div className="text-xs text-white truncate">{asset.name}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="css" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Custom CSS</h3>
              {hasChanged("customCss") ? (
                <div className="space-y-2">
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <h4 className="text-xs font-medium text-red-600 mb-1">Old CSS</h4>
                    <pre className="text-xs overflow-auto p-2 bg-white rounded border">
                      {oldVersion.customCss || "None"}
                    </pre>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                    <h4 className="text-xs font-medium text-green-600 mb-1">New CSS</h4>
                    <pre className="text-xs overflow-auto p-2 bg-white rounded border">
                      {newVersion.customCss || "None"}
                    </pre>
                  </div>
                </div>
              ) : (
                <pre className="text-xs overflow-auto p-2 bg-muted rounded">{oldVersion.customCss || "None"}</pre>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
