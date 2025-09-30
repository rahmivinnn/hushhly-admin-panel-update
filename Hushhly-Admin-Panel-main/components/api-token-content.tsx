"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Key, Plus, Trash, Copy, RefreshCw, Shield, AlertTriangle, Clock, CheckCircle2, XCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { getApiTokens, createApiToken, deleteApiToken, revokeApiToken } from "@/app/actions/token-actions"
import { format } from "date-fns"

interface ApiTokenData {
  id?: string
  name: string
  token: string
  permissions: string[]
  lastUsed?: Date
  expiresAt?: Date
  createdAt?: Date
  isActive: boolean
}

const AVAILABLE_PERMISSIONS = [
  { id: "theme:read", label: "Read Themes" },
  { id: "theme:write", label: "Write Themes" },
  { id: "theme:push", label: "Push Theme Updates" },
  { id: "media:read", label: "Read Media" },
  { id: "media:write", label: "Write Media" },
  { id: "media:push", label: "Push Media Updates" },
  { id: "admin:read", label: "Read Admin Settings" },
  { id: "admin:write", label: "Write Admin Settings" },
]

export default function ApiTokenContent() {
  const [tokens, setTokens] = useState<ApiTokenData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [newToken, setNewToken] = useState<ApiTokenData | null>(null)
  const [createdToken, setCreatedToken] = useState<string | null>(null)
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([])
  const { toast } = useToast()

  useEffect(() => {
    loadTokens()
  }, [])

  const loadTokens = async () => {
    setIsLoading(true)
    try {
      const tokensData = await getApiTokens()
      setTokens(tokensData)
    } catch (error) {
      console.error("Error loading API tokens:", error)
      toast({
        title: "Error",
        description: "Failed to load API tokens",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateToken = () => {
    setSelectedPermissions([])
    setNewToken({
      name: "",
      token: "",
      permissions: [],
      isActive: true,
    })
    setIsCreating(true)
  }

  const handleSaveToken = async () => {
    if (!newToken || !newToken.name) {
      toast({
        title: "Error",
        description: "Token name is required",
        variant: "destructive",
      })
      return
    }

    if (selectedPermissions.length === 0) {
      toast({
        title: "Error",
        description: "At least one permission is required",
        variant: "destructive",
      })
      return
    }

    try {
      const result = await createApiToken({
        name: newToken.name,
        permissions: selectedPermissions,
      })

      if (result.success) {
        toast({
          title: "Success",
          description: "API token created successfully",
        })
        setCreatedToken(result.token)
        await loadTokens()
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to create API token",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error creating API token:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const handleDeleteToken = async (id: string) => {
    if (!confirm("Are you sure you want to delete this API token? This action cannot be undone.")) return

    try {
      const result = await deleteApiToken(id)
      if (result.success) {
        toast({
          title: "Success",
          description: "API token deleted successfully",
        })
        await loadTokens()
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to delete API token",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error deleting API token:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const handleRevokeToken = async (id: string) => {
    if (!confirm("Are you sure you want to revoke this API token? It will no longer be usable.")) return

    try {
      const result = await revokeApiToken(id)
      if (result.success) {
        toast({
          title: "Success",
          description: "API token revoked successfully",
        })
        await loadTokens()
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to revoke API token",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error revoking API token:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      })
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copied",
        description: "Token copied to clipboard",
      })
    })
  }

  const handlePermissionChange = (permission: string, checked: boolean) => {
    if (checked) {
      setSelectedPermissions([...selectedPermissions, permission])
    } else {
      setSelectedPermissions(selectedPermissions.filter((p) => p !== permission))
    }
  }

  const closeTokenDialog = () => {
    setIsCreating(false)
    setNewToken(null)
    setCreatedToken(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">API Tokens</h2>
        <p className="text-muted-foreground">Manage API tokens for secure access to your application.</p>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleCreateToken}>
          <Plus className="mr-2 h-4 w-4" /> Create New Token
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-8">
          <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : tokens.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-6">
            <Key className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">No API tokens found</p>
            <p className="text-sm text-muted-foreground mb-4">Create your first API token to get started</p>
            <Button onClick={handleCreateToken}>
              <Plus className="mr-2 h-4 w-4" /> Create Token
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {tokens.map((token) => (
            <Card key={token.id} className={!token.isActive ? "border-red-200 bg-red-50" : ""}>
              <CardHeader className="pb-2">
                <CardTitle className="flex justify-between items-center">
                  <span className="flex items-center">
                    <Key className="mr-2 h-5 w-5" />
                    {token.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    {token.isActive ? (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center">
                        <CheckCircle2 className="mr-1 h-3 w-3" /> Active
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full flex items-center">
                        <XCircle className="mr-1 h-3 w-3" /> Revoked
                      </span>
                    )}
                  </div>
                </CardTitle>
                <CardDescription className="flex items-center">
                  <code className="bg-slate-100 px-1 py-0.5 rounded text-sm">{token.token}</code>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 ml-1"
                    onClick={() => copyToClipboard(token.token)}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-1">Permissions</h4>
                  <div className="flex flex-wrap gap-1">
                    {token.permissions.map((permission) => (
                      <span key={permission} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        {permission}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground flex items-center">
                      <Clock className="mr-1 h-3 w-3" /> Created:
                    </span>
                    <span>{token.createdAt ? format(new Date(token.createdAt), "PPp") : "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground flex items-center">
                      <Clock className="mr-1 h-3 w-3" /> Last used:
                    </span>
                    <span>{token.lastUsed ? format(new Date(token.lastUsed), "PPp") : "Never"}</span>
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  {token.isActive && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRevokeToken(token.id!)}
                      className="text-amber-600 border-amber-200 hover:bg-amber-50"
                    >
                      <Shield className="mr-1 h-3 w-3" /> Revoke
                    </Button>
                  )}
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteToken(token.id!)}>
                    <Trash className="mr-1 h-3 w-3" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Token Dialog */}
      <Dialog open={isCreating} onOpenChange={closeTokenDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create API Token</DialogTitle>
            <DialogDescription>Create a new API token for secure access to your application.</DialogDescription>
          </DialogHeader>

          {createdToken ? (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-amber-600 mr-2 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-amber-800">Save your token</h4>
                    <p className="text-sm text-amber-700">
                      This token will only be shown once. Make sure to copy it now.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Your API Token</Label>
                <div className="flex">
                  <Input value={createdToken} readOnly className="font-mono text-sm" />
                  <Button variant="outline" size="icon" className="ml-2" onClick={() => copyToClipboard(createdToken)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="token-name">Token Name</Label>
                <Input
                  id="token-name"
                  placeholder="e.g., Production API Token"
                  value={newToken?.name || ""}
                  onChange={(e) => setNewToken({ ...newToken!, name: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  Give your token a descriptive name to remember what it's for.
                </p>
              </div>

              <div className="space-y-2">
                <Label>Permissions</Label>
                <div className="border rounded-md p-4 space-y-2">
                  {AVAILABLE_PERMISSIONS.map((permission) => (
                    <div key={permission.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={permission.id}
                        checked={selectedPermissions.includes(permission.id)}
                        onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                      />
                      <Label htmlFor={permission.id} className="text-sm font-normal">
                        {permission.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            {createdToken ? (
              <Button onClick={closeTokenDialog}>Done</Button>
            ) : (
              <>
                <Button variant="outline" onClick={closeTokenDialog}>
                  Cancel
                </Button>
                <Button onClick={handleSaveToken}>Create Token</Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
