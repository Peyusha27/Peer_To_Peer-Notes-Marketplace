"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TrendingUp, Star, BookOpen, Upload, Shield, Zap } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import NoteCard from "@/components/NoteCard";
import { NoteCardSkeleton } from "@/components/SkeletonLoader";
import { Button } from "@/components/ui/button";
import { SUBJECTS } from "@/lib/data";
import { useNotes } from "@/contexts/NotesContext";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { notes } = useNotes();

  const trendingNotes = notes.slice(0, 3);
  const topRatedNotes = [...notes].sort((a, b) => b.rating - a.rating).slice(0, 3);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (query: string) => {
    router.push(`/browse?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/10 via-background to-background py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Peer-to-Peer Notes Marketplace
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Share your knowledge, earn rewards. Access quality academic notes from students worldwide.
          </p>
          
          {/* Search Bar */}
          <div className="flex justify-center mb-12">
            <SearchBar placeholder="Search for notes, subjects, topics..." onSearch={handleSearch} />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-card rounded-lg p-6 border shadow-sm">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-2xl font-bold">1000+</h3>
              <p className="text-muted-foreground">Quality Notes</p>
            </div>
            <div className="bg-card rounded-lg p-6 border shadow-sm">
              <Star className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-2xl font-bold">4.8/5</h3>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
            <div className="bg-card rounded-lg p-6 border shadow-sm">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="text-2xl font-bold">50K+</h3>
              <p className="text-muted-foreground">Downloads</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Notes */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Trending Notes</h2>
            </div>
            <Link href="/browse">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <>
                <NoteCardSkeleton />
                <NoteCardSkeleton />
                <NoteCardSkeleton />
              </>
            ) : (
              trendingNotes.map((note) => <NoteCard key={note.id} note={note} />)
            )}
          </div>
        </div>
      </section>

      {/* Top Rated Notes */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <Star className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Top Rated Notes</h2>
            </div>
            <Link href="/browse?sort=rating">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <>
                <NoteCardSkeleton />
                <NoteCardSkeleton />
                <NoteCardSkeleton />
              </>
            ) : (
              topRatedNotes.map((note) => <NoteCard key={note.id} note={note} />)
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Browse by Subject</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SUBJECTS.map((subject) => (
              <Link key={subject} href={`/browse?subject=${encodeURIComponent(subject)}`}>
                <div className="bg-card hover:bg-accent border rounded-lg p-6 text-center transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
                  <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold">{subject}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose NotesHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Upload</h3>
              <p className="text-muted-foreground">
                Upload your notes in minutes and start earning from your knowledge.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
              <p className="text-muted-foreground">
                All notes are reviewed and rated by the community for quality.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Access</h3>
              <p className="text-muted-foreground">
                Download notes instantly after purchase. No waiting, no hassle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students sharing and accessing quality academic notes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upload">
              <Button size="lg" className="w-full sm:w-auto">
                <Upload className="mr-2 h-5 w-5" />
                Upload Notes
              </Button>
            </Link>
            <Link href="/browse">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <BookOpen className="mr-2 h-5 w-5" />
                Browse Notes
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
