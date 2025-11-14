import { NextRequest, NextResponse } from 'next/server'

// Quote templates for different moods and topics
const quoteTemplates = {
  inspirational: {
    success: [
      "Your journey to {topic} begins with believing in yourself and taking that first brave step forward.",
      "Every great achievement in {topic} started as an impossible dream that someone refused to give up on.",
      "The path to {topic} is paved with determination, persistence, and the courage to keep going when others quit.",
      "Your potential for {topic} is limitless when you combine passion with relentless action.",
      "Remember, every expert in {topic} was once a beginner who refused to give up on their vision."
    ],
    motivation: [
      "Today is the perfect day to turn your {topic} dreams into actionable plans and unstoppable momentum.",
      "Your {topic} journey is unique to you - embrace the challenges as stepping stones to greatness.",
      "The fire within you burns brighter than any obstacle on your path to {topic} mastery.",
      "Every small step you take toward {topic} today builds the foundation for tomorrow's breakthrough.",
      "Your commitment to {topic} today determines the legacy you'll leave tomorrow."
    ],
    growth: [
      "Personal {topic} happens not in your comfort zone, but in the moments you dare to stretch beyond it.",
      "Each challenge in your {topic} journey is a disguised opportunity to discover your true strength.",
      "The person you become while pursuing {topic} is more valuable than the goal itself.",
      "Growth in {topic} requires patience with the process and faith in your ability to evolve.",
      "Your {topic} journey is not about perfection, but about consistent progress and learning from every step."
    ]
  },
  motivational: {
    success: [
      "Success in {topic} isn't just about reaching the destination - it's about who you become along the way.",
      "Your {topic} goals are not too big; your habits and mindset just need to catch up to your vision.",
      "Every setback in {topic} is a setup for a comeback that will be worth the wait.",
      "The difference between dreaming about {topic} and achieving it is the decision to start today.",
      "Your {topic} success story is being written with every choice you make right now."
    ]
  }
}

// Function to generate a personalized quote
function generatePersonalizedQuote(mood: string, topic: string): string {
  const moodTemplates = quoteTemplates[mood as keyof typeof quoteTemplates]
  if (!moodTemplates) {
    return `Embrace your journey toward ${topic} with confidence and determination.`
  }
  
  const topicTemplates = moodTemplates[topic as keyof typeof moodTemplates]
  if (!topicTemplates) {
    // Fallback to first available topic templates
    const firstTopic = Object.keys(moodTemplates)[0]
    const fallbackTemplates = moodTemplates[firstTopic as keyof typeof moodTemplates]
    const randomTemplate = fallbackTemplates[Math.floor(Math.random() * fallbackTemplates.length)]
    return randomTemplate.replace(/{topic}/g, topic)
  }
  
  const randomTemplate = topicTemplates[Math.floor(Math.random() * topicTemplates.length)]
  return randomTemplate.replace(/{topic}/g, topic)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { mood = 'inspirational', topic = 'success' } = body
    
    // Generate the personalized quote
    const quote = generatePersonalizedQuote(mood, topic)
    
    // Add some AI-like personalization elements
    const personalizedQuote = `${quote} Remember, your unique journey in ${topic} is what makes all the difference.`
    
    return NextResponse.json({ 
      quote: personalizedQuote,
      type: 'personalized',
      mood,
      topic,
      timestamp: new Date().toISOString(),
      generated: true
    })
  } catch (error) {
    console.error('Error generating personalized quote:', error)
    return NextResponse.json(
      { error: 'Failed to generate personalized quote' },
      { status: 500 }
    )
  }
}
