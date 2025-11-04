"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser } from "@/contexts/UserContext";
import { useNotes } from "@/contexts/NotesContext";
import { SUBJECTS, Note } from "@/lib/data";
import toast from "react-hot-toast";

export default function UploadPage() {
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const { user, addUploadedNote } = useUser();
  const { addNote } = useNotes();
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setPdfFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("Please login to upload notes");
      router.push("/login");
      return;
    }

    if (!pdfFile) {
      toast.error("Please select a file to upload");
      return;
    }

    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const subject = formData.get("subject") as string;
    const description = formData.get("description") as string;
    const tagsString = formData.get("tags") as string;
    const price = parseInt(formData.get("price") as string);

    // Convert PDF to base64 for preview
    let pdfDataUrl = "";
    try {
      const reader = new FileReader();
      pdfDataUrl = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(pdfFile);
      });
    } catch (error) {
      toast.error("Failed to process PDF file");
      setLoading(false);
      return;
    }

    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create new note ID
    const newNoteId = `user-note-${Date.now()}`;

    // Create new note object
    const newNote: Note = {
      id: newNoteId,
      title,
      subject,
      description,
      price,
      tags: tagsString.split(",").map(tag => tag.trim()).filter(tag => tag),
      uploader: {
        name: user.name,
        avatar: user.avatar,
        rating: 4.5,
      },
      rating: 0,
      downloads: 0,
      preview: "/previews/default.pdf",
      pdfData: pdfDataUrl,
      fileUrl: `/files/${newNoteId}.pdf`,
      uploadDate: new Date().toISOString().split('T')[0],
      reviews: [],
    };

    // Add note to global notes list
    addNote(newNote);

    // Add to user's uploaded notes
    addUploadedNote(newNoteId);

    toast.success("Notes uploaded successfully!");
    setLoading(false);
    router.push("/profile");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>Login Required</CardTitle>
            <CardDescription>Please login to upload notes</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Upload Notes</h1>
          <p className="text-muted-foreground">Share your knowledge and earn rewards</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Note Details</CardTitle>
            <CardDescription>Fill in the information about your notes</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Title <span className="text-destructive">*</span>
                </label>
                <Input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="e.g., Advanced Calculus - Complete Notes"
                  required
                />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject <span className="text-destructive">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select a subject</option>
                  {SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Description <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  placeholder="Describe what your notes cover, topics included, etc."
                  required
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                />
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <label htmlFor="tags" className="text-sm font-medium">
                  Tags <span className="text-muted-foreground text-xs">(comma separated)</span>
                </label>
                <Input
                  id="tags"
                  name="tags"
                  type="text"
                  placeholder="e.g., Calculus, Integration, Differentiation"
                />
              </div>

              {/* Price */}
              <div className="space-y-2">
                <label htmlFor="price" className="text-sm font-medium">
                  Price <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="1"
                    placeholder="0 for free"
                    className="pl-10"
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Set to 0 to make your notes free
                </p>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <label htmlFor="file" className="text-sm font-medium">
                  Upload File <span className="text-destructive">*</span>
                </label>
                <div className="border-2 border-dashed border-input rounded-lg p-8 text-center hover:border-primary transition-colors">
                  <input
                    id="file"
                    name="file"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    required
                    className="hidden"
                  />
                  <label
                    htmlFor="file"
                    className="cursor-pointer flex flex-col items-center space-y-2"
                  >
                    <div className="bg-primary/10 rounded-full p-4">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    {fileName ? (
                      <div>
                        <p className="font-medium">{fileName}</p>
                        <p className="text-xs text-muted-foreground">Click to change file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (max 10MB)</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Preview Note */}
              <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                <h3 className="font-semibold flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Preview</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  Your notes will be reviewed before being published to ensure quality standards.
                  You'll receive 70% of the sale price for each purchase.
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? (
                    "Uploading..."
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Notes
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
