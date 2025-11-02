"use client"

import { useState } from "react"
import { XIcon, Upload, Users, Check, ImageIcon } from "lucide-react"

const CreateWorkspaceDialog = ({ isDialogOpen, setIsDialogOpen }) => {
  const [formData, setFormData] = useState({
    name: "",
    imageUrl: null,
    members: [],
  })

  const [previewLogo, setPreviewLogo] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newMemberEmail, setNewMemberEmail] = useState("")
  const [newMemberRole, setNewMemberRole] = useState("Member")

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, imageUrl: file }))

      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewLogo(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      console.log("Submitting workspace:", formData)
    } catch (error) {
      console.error("Error creating workspace:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const addMember = () => {
    if (newMemberEmail && !formData.members.some((m) => m.email === newMemberEmail)) {
      setFormData((prev) => ({
        ...prev,
        members: [
          ...prev.members,
          {
            userId: Date.now(),
            email: newMemberEmail,
            role: newMemberRole,
          },
        ],
      }))
      setNewMemberEmail("")
      setNewMemberRole("Member")
    }
  }

  const removeMember = (userId) => {
    setFormData((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.userId !== userId),
    }))
  }

  const updateMemberRole = (userId, newRole) => {
    setFormData((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.userId === userId ? { ...m, role: newRole } : m)),
    }))
  }

  const removeLogo = () => {
    setFormData((prev) => ({ ...prev, imageUrl: null }))
    setPreviewLogo(null)
  }

  if (!isDialogOpen) return null

  return (
    <div className="fixed inset-0 bg-black/20 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-2xl text-zinc-900 dark:text-zinc-200 relative max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 p-2 text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition"
          onClick={() => setIsDialogOpen(false)}
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-2xl font-semibold">Create New Workspace</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Set up your workspace and invite team members to collaborate
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Workspace Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">Workspace Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="My Awesome Workspace"
              className="w-full px-4 py-2.5 rounded-lg dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-200 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Workspace Logo
            </label>
            {previewLogo ? (
              <div className="relative w-full rounded-lg border border-zinc-300 dark:border-zinc-700 overflow-hidden bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-800 p-8 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <img
                    src={previewLogo || "/placeholder.svg"}
                    alt="Workspace logo preview"
                    className="h-32 w-32 object-contain rounded-lg border border-zinc-200 dark:border-zinc-700"
                  />
                  <button
                    type="button"
                    onClick={removeLogo}
                    className="px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition flex items-center gap-2"
                  >
                    <XIcon className="w-4 h-4" />
                    Remove Logo
                  </button>
                </div>
              </div>
            ) : (
              <label className="w-full h-40 rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-zinc-900/50 transition group">
                <div className="text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-zinc-400 group-hover:text-blue-500 transition" />
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Upload workspace logo
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-500">PNG, JPG up to 10MB</p>
                </div>
                <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
              </label>
            )}
          </div>

          {/* Members Section */}
          <div>
            <label className="block text-sm font-semibold mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Team Members ({formData.members.length})
            </label>

            {/* Add Member Form */}
            <div className="flex gap-2 mb-4 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg border border-zinc-200 dark:border-zinc-800">
              <input
                type="email"
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addMember()}
                placeholder="member@example.com"
                className="flex-1 px-3 py-2 rounded-lg dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
              <select
                value={newMemberRole}
                onChange={(e) => setNewMemberRole(e.target.value)}
                className="px-3 py-2 rounded-lg dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="Member">Member</option>
                <option value="Admin">Admin</option>
                <option value="Owner">Owner</option>
              </select>
              <button
                type="button"
                onClick={addMember}
                disabled={!newMemberEmail}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-300 dark:disabled:bg-zinc-700 text-white disabled:text-zinc-500 dark:disabled:text-zinc-400 text-sm font-medium transition"
              >
                Add
              </button>
            </div>

            {/* Members List */}
            {formData.members.length > 0 ? (
              <div className="space-y-2">
                {formData.members.map((member) => (
                  <div
                    key={member.userId}
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                      {member.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{member.email}</p>
                    </div>
                    <select
                      value={member.role}
                      onChange={(e) => updateMemberRole(member.userId, e.target.value)}
                      className="px-2 py-1 rounded-md text-xs border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                      <option value="Member">Member</option>
                      <option value="Admin">Admin</option>
                      <option value="Owner">Owner</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => removeMember(member.userId)}
                      className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400 transition"
                    >
                      <XIcon className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4">No team members added yet</p>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setIsDialogOpen(false)}
              className="px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-900 dark:text-zinc-200 text-sm font-medium transition"
            >
              Cancel
            </button>
            <button
              disabled={isSubmitting || !formData.name}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Creating...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Create Workspace
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateWorkspaceDialog
