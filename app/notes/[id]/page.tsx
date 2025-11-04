"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star, Download, IndianRupee, FileText, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ReviewCard from "@/components/ReviewCard";
import { useUser } from "@/contexts/UserContext";
import { useNotes } from "@/contexts/NotesContext";
import toast from "react-hot-toast";

export default function NoteDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user, addPurchasedNote, updateWallet } = useUser();
  const { notes } = useNotes();
  const [loading, setLoading] = useState(false);

  const note = notes.find((n) => n.id === params.id);

  if (!note) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Note not found</h3>
            <p className="text-muted-foreground text-center mb-4">
              The note you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => router.push("/browse")}>
              Browse Notes
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isPurchased = user?.purchasedNotes.includes(note.id) || false;
  const isOwner = user?.uploadedNotes.includes(note.id) || false;

  const handlePurchase = async () => {
    if (!user) {
      toast.error("Please login to purchase notes");
      router.push("/login");
      return;
    }

    if (note.price === 0) {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      addPurchasedNote(note.id);
      toast.success("Note downloaded successfully!");
      setLoading(false);
      return;
    }

    if (user.walletBalance < note.price) {
      toast.error("Insufficient wallet balance");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    updateWallet(-note.price);
    addPurchasedNote(note.id);
    toast.success("Purchase successful! Note added to your library.");
    setLoading(false);
  };

  const handleDownload = () => {
    toast.success("Downloading note...");
    // Simulate download
    setTimeout(() => {
      toast.success("Download complete!");
    }, 1000);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary">
                  {note.subject}
                </span>
                {note.price === 0 && (
                  <span className="inline-block px-2 py-1 text-xs font-bold rounded bg-green-500 text-white">
                    FREE
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-4">{note.title}</h1>
              <div className="flex items-center space-x-6 text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{note.rating.toFixed(1)}</span>
                  <span>({note.reviews.length} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Download className="h-5 w-5" />
                  <span>{note.downloads} downloads</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {note.description}
                </p>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-3">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {note.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-3">Preview</h2>
                {note.pdfData ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg overflow-hidden bg-secondary/30">
                      <iframe
                        src={note.pdfData}
                        className="w-full h-[600px]"
                        title="PDF Preview"
                      />
                    </div>
                    {!isPurchased && !isOwner && (
                      <div className="text-center p-4 bg-secondary/50 rounded-lg">
                        <p className="text-muted-foreground mb-3">
                          This is the uploaded PDF preview. Purchase to download and access offline.
                        </p>
                        <Button onClick={handlePurchase} disabled={loading}>
                          {note.price === 0 ? "Download Full Notes" : "Purchase Full Notes"}
                        </Button>
                      </div>
                    )}
                  </div>
                ) : note.previewContent ? (
                  <div className="bg-secondary/30 rounded-lg p-6 max-h-96 overflow-y-auto">
                    <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                      {note.previewContent}
                    </pre>
                    {!isPurchased && !isOwner && (
                      <div className="mt-6 pt-6 border-t text-center">
                        <p className="text-muted-foreground mb-3">
                          This is just a preview. Purchase to access the complete notes with all chapters and examples.
                        </p>
                        <Button onClick={handlePurchase} disabled={loading}>
                          {note.price === 0 ? "Download Full Notes" : "Purchase Full Notes"}
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-secondary/50 rounded-lg p-8 text-center">
                    <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Preview not available. Purchase to access full content.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Reviews ({note.reviews.length})
                </h2>
                <div className="space-y-4">
                  {note.reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-6">
              {/* Purchase Card */}
              <Card>
                <CardContent className="p-6">
                  {/* Price */}
                  <div className="mb-6">
                    {note.price === 0 ? (
                      <div className="text-3xl font-bold text-green-600">FREE</div>
                    ) : (
                      <div className="flex items-center text-3xl font-bold">
                        <IndianRupee className="h-7 w-7" />
                        <span>{note.price}</span>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  {isOwner ? (
                    <Button className="w-full" disabled>
                      Your Upload
                    </Button>
                  ) : isPurchased ? (
                    <Button className="w-full" onClick={handleDownload}>
                      <Download className="mr-2 h-4 w-4" />
                      Download Again
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={handlePurchase}
                      disabled={loading}
                    >
                      {loading ? (
                        "Processing..."
                      ) : (
                        <>
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          {note.price === 0 ? "Download Free" : "Buy Now"}
                        </>
                      )}
                    </Button>
                  )}

                  {/* Info */}
                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Uploaded</span>
                      <span className="font-medium">{note.uploadDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Downloads</span>
                      <span className="font-medium">{note.downloads}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Rating</span>
                      <span className="font-medium flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        {note.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Uploader Card */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Uploaded by</h3>
                  <div className="flex items-center space-x-3">
                    <div className="h-12 w-12 rounded-full bg-primary/20 text-primary flex items-center justify-center text-lg font-medium">
                      {note.uploader.avatar}
                    </div>
                    <div>
                      <p className="font-medium">{note.uploader.name}</p>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{note.uploader.rating.toFixed(1)} rating</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
