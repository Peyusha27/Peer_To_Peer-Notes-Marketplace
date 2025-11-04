"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Filter } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import NoteCard from "@/components/NoteCard";
import { NoteCardSkeleton } from "@/components/SkeletonLoader";
import { Button } from "@/components/ui/button";
import { SUBJECTS } from "@/lib/data";
import { useNotes } from "@/contexts/NotesContext";

export default function BrowsePage() {
  const searchParams = useSearchParams();
  const { notes: sampleNotes } = useNotes();
  const [loading, setLoading] = useState(true);
  const [filteredNotes, setFilteredNotes] = useState(sampleNotes);
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("downloads");

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let notes = [...sampleNotes];

    // Filter by subject
    if (selectedSubject !== "All") {
      notes = notes.filter((note) => note.subject === selectedSubject);
    }

    // Filter by price
    if (priceFilter === "free") {
      notes = notes.filter((note) => note.price === 0);
    } else if (priceFilter === "paid") {
      notes = notes.filter((note) => note.price > 0);
    }

    // Sort
    if (sortBy === "rating") {
      notes.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price-low") {
      notes.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      notes.sort((a, b) => b.price - a.price);
    } else {
      notes.sort((a, b) => b.downloads - a.downloads);
    }

    setFilteredNotes(notes);
  }, [selectedSubject, priceFilter, sortBy, sampleNotes]);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Browse Notes</h1>
          <SearchBar placeholder="Search notes..." />
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Subject Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="All">All Subjects</option>
                {SUBJECTS.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Price</label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="all">All</option>
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="text-sm font-medium mb-2 block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="downloads">Most Downloaded</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-muted-foreground">
            Showing {filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"}
          </p>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <>
              <NoteCardSkeleton />
              <NoteCardSkeleton />
              <NoteCardSkeleton />
              <NoteCardSkeleton />
              <NoteCardSkeleton />
              <NoteCardSkeleton />
            </>
          ) : filteredNotes.length > 0 ? (
            filteredNotes.map((note) => <NoteCard key={note.id} note={note} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">No notes found matching your filters.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSelectedSubject("All");
                  setPriceFilter("all");
                  setSortBy("downloads");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
