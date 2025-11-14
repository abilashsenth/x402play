// Basic pass-through middleware
// Add x402 middleware here when ready to integrate payments

import { NextResponse } from 'next/server'
import { paymentMiddleware, Network} from 'x402-next'


// Configure the payment middleware
export const middleware = paymentMiddleware(
  "0x30119d8ffacb27de386fb6ad825fe7b0e84e6d44", // your test wallet address (receiving payments)
  {  // Route configurations for protected endpoints
    '/api/quote/personalized': {
      price: '$0.01',
      network: "base-sepolia",
      config: {
        description: 'Access to AI-powered personalized quotes',
        mimeType: 'application/json',
        maxTimeoutSeconds: 60
      }
    },
  },
  {
    url: "https://x402.org/facilitator", // Facilitator URL for Base Sepolia testnet.
  }
);

//configure which paths the middleware should run on 
export const config = {
  matcher: [
    '/api/quote/personalized',
  ]
};
