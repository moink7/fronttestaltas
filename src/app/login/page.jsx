import Image from "next/image"
import React from "react"
import greenGradient from "../../../public/images/greengradient.jpg"

export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 w-full min-h-screen">

      {/* IMAGE SECTION – DESKTOP ONLY */}
      <div className="hidden md:block relative w-full h-screen p-3">
        <Image
          src={greenGradient}
          alt="Green Gradient"
          fill
          priority
          className=" p-3 object-cover"
          style={{
            borderRadius:"1.5rem"
          }}
        />



        {/* Text Over Image */}
        <div
          className="absolute inset-0 flex flex-col justify-end p-10 text-white"
          style={{ fontFamily: "ObvBlack" }}
        >
          <h2 className="text-7xl lg:text-8xl font-bold leading-15">
            EMPOWERING
          </h2>
          <h2 className="text-7xl lg:text-8xl font-bold">
            INDIA&apos;S YOUTH
          </h2>
        </div>
      </div>

      {/* LOGIN SECTION – MOBILE & DESKTOP */}
      <div className="flex w-full min-h-screen items-center justify-center">
        <div className="w-full max-w-md px-6 sm:px-10 flex flex-col items-center">

          {/* Title */}
          <div className="flex flex-col gap-2 items-center mb-8">
            <h1
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "ObvBlack" }}
            >
              Altas AI
            </h1>
            <p
              className="text-sm md:text-md text-center"
              style={{ fontFamily: "PPNeue" }}
            >
              AI-Powered Sports Recommendation System
            </p>
          </div>

          {/* Google Button */}
          <button
            className="
              flex items-center justify-center gap-3
              w-full px-6 py-3
              bg-white text-gray-700 font-medium
              border border-gray-300 rounded-lg
              shadow-sm
              transition-all duration-200 ease-in-out
              hover:shadow-md hover:bg-gray-50
              active:scale-95
            "
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          {/* Description */}
          <p
            className="text-sm text-[#808080] pt-4 text-center leading-tight"
            style={{ fontFamily: "PPNeue" }}
          >
            Sign in with your Google account to access your personalized sports
            recommendations and fitness insights.
          </p>
        </div>
      </div>

    </div>
  )
}
