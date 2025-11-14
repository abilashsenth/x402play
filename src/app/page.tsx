'use client'

import { useState } from 'react'
import { Quote, Sparkles, Zap } from 'lucide-react'
import { createWalletClient, http } from "viem"
import { privateKeyToAccount } from "viem/accounts"
import { baseSepolia } from "viem/chains"
import { withPaymentInterceptor, decodeXPaymentResponse } from "x402-axios"
import axios from "axios"

// Create a wallet client (using your private key)
// For testing only - Base Sepolia test wallet
const account = privateKeyToAccount("0x012ce6ec1b17408c0bab43a2d9a08f40ac7ba01785b9cde6fffc1a8b59f8d442")

// Create an Axios instance with payment handling
const api = withPaymentInterceptor(
  axios.create({
    baseURL: "http://localhost:3001", // Your Next.js dev server
  }),
  account,
);

export default function Home() {
  const [quote, setQuote] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const getFreeQuote = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/quote/free')
      const data = await response.json()
      setQuote(data.quote)
    } catch (err) {
      setError('Failed to fetch quote')
    } finally {
      setLoading(false)
    }
  }

  const getPersonalizedQuote = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.post('/api/quote/personalized', {
        mood: 'inspirational',
        topic: 'success' 
      })
      
      console.log('Quote response:', response.data)
      setQuote(response.data.quote)

      // Decode payment information if available
      const paymentResponse = decodeXPaymentResponse(response.headers["x-payment-response"])
      if (paymentResponse) {
        console.log('Payment details:', paymentResponse)
      }
    } catch (err: any) {
      console.error('Error details:', err.response?.data?.error)
      setError('Failed to fetch personalized quote')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center mb-4">
            <Quote className="w-12 h-12 text-indigo-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
              AI Quote Generator
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover inspiration with our AI-powered quote generator. Get curated quotes or 
            personalized AI-generated quotes tailored to your mood and interests.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Free Quote Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Sparkles className="w-6 h-6 text-blue-500 mr-2" />
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Free Quotes</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Get inspirational quotes from our curated collection. Perfect for daily motivation!
              </p>
              <button
                onClick={getFreeQuote}
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Loading...' : 'Get Free Quote'}
              </button>
            </div>

            {/* Personalized Quote Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 border-indigo-500">
              <div className="flex items-center mb-4">
                <Zap className="w-6 h-6 text-indigo-500 mr-2" />
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">Personalized Quotes</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                AI-generated quotes tailored to your mood and interests. Powered by advanced AI.
              </p>
              <button
                onClick={getPersonalizedQuote}
                disabled={loading}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Loading...' : 'Get Personalized Quote'}
              </button>
            </div>
          </div>

          {/* Quote Display */}
          {quote && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
              <Quote className="w-8 h-8 text-gray-400 mx-auto mb-4" />
              <blockquote className="text-2xl font-medium text-gray-800 dark:text-white mb-4 italic">
                "{quote}"
              </blockquote>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4 text-center">
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}

          {/* How It Works */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-8">How It Works</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">1</span>
                </div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Choose Your Quote Type</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Select between curated inspirational quotes or personalized AI-generated quotes</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">2</span>
                </div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Get Your Quote</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Enjoy your inspirational or personalized quote instantly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
