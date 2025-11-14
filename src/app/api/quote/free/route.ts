import { NextResponse } from 'next/server'

// Collection of inspirational quotes
const freeQuotes = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Innovation distinguishes between a leader and a follower. - Steve Jobs",
  "Life is what happens to you while you're busy making other plans. - John Lennon",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "It is during our darkest moments that we must focus to see the light. - Aristotle",
  "The way to get started is to quit talking and begin doing. - Walt Disney",
  "Don't let yesterday take up too much of today. - Will Rogers",
  "You learn more from failure than from success. Don't let it stop you. Failure builds character. - Unknown",
  "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you. - Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
  "The only impossible journey is the one you never begin. - Tony Robbins",
  "In the end, we will remember not the words of our enemies, but the silence of our friends. - Martin Luther King Jr."
]

export async function GET() {
  try {
    // Select a random quote from our collection
    const randomIndex = Math.floor(Math.random() * freeQuotes.length)
    const quote = freeQuotes[randomIndex]
    
    return NextResponse.json({ 
      quote,
      type: 'free',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error generating free quote:', error)
    return NextResponse.json(
      { error: 'Failed to generate quote' },
      { status: 500 }
    )
  }
}
