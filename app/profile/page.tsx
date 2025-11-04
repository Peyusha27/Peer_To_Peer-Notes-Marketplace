"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Wallet, BookOpen, ShoppingBag, Edit2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useUser } from "@/contexts/UserContext";
import { useNotes } from "@/contexts/NotesContext";
import NoteCard from "@/components/NoteCard";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateWallet } = useUser();
  const { notes } = useNotes();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || "");
  const [editedEmail, setEditedEmail] = useState(user?.email || "");

  if (!user) {
    router.push("/login");
    return null;
  }

  const uploadedNotes = notes.filter((note) =>
    user.uploadedNotes.includes(note.id)
  );
  const purchasedNotes = notes.filter((note) =>
    user.purchasedNotes.includes(note.id)
  );

  const handleSaveProfile = () => {
    // In a real app, this would update the backend
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedName(user.name);
    setEditedEmail(user.email);
    setIsEditing(false);
  };

  const handleAddFunds = () => {
    const amount = 500;
    updateWallet(amount);
    toast.success(`₹${amount} added to your wallet!`);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Profile Information
                  {!isEditing ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsEditing(true)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  ) : (
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleSaveProfile}
                      >
                        <Save className="h-4 w-4 text-green-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleCancelEdit}
                      >
                        <X className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar */}
                <div className="flex justify-center">
                  <div className="h-24 w-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold">
                    {user.avatar}
                  </div>
                </div>

                {/* User Details */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground flex items-center mb-2">
                      <User className="h-4 w-4 mr-2" />
                      Name
                    </label>
                    {isEditing ? (
                      <Input
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        placeholder="Your name"
                      />
                    ) : (
                      <p className="font-medium">{user.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground flex items-center mb-2">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </label>
                    {isEditing ? (
                      <Input
                        value={editedEmail}
                        onChange={(e) => setEditedEmail(e.target.value)}
                        placeholder="Your email"
                        type="email"
                      />
                    ) : (
                      <p className="font-medium">{user.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground flex items-center mb-2">
                      <Wallet className="h-4 w-4 mr-2" />
                      Wallet Balance
                    </label>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold text-primary">
                        ₹{user.walletBalance}
                      </p>
                      <Button size="sm" onClick={handleAddFunds}>
                        Add Funds
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Uploaded Notes
                    </span>
                    <span className="font-semibold">{user.uploadedNotes.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Purchased Notes
                    </span>
                    <span className="font-semibold">{user.purchasedNotes.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notes Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Uploaded Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-primary" />
                  My Uploaded Notes ({uploadedNotes.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {uploadedNotes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {uploadedNotes.map((note) => (
                      <NoteCard key={note.id} note={note} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground mb-4">
                      You haven't uploaded any notes yet.
                    </p>
                    <Button onClick={() => router.push("/upload")}>
                      Upload Your First Note
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Purchased Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingBag className="h-5 w-5 mr-2 text-primary" />
                  My Purchased Notes ({purchasedNotes.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {purchasedNotes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {purchasedNotes.map((note) => (
                      <NoteCard key={note.id} note={note} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground mb-4">
                      You haven't purchased any notes yet.
                    </p>
                    <Button onClick={() => router.push("/browse")}>
                      Browse Notes
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
