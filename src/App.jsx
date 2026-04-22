import React from 'react'


const App = () => {
  return (
    <div>
      <div class="min-h-screen bg-slate-900 flex items-center justify-center">
        <div class="relative group">
          <div class="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>

          <div class="relative px-8 py-6 bg-black rounded-lg leading-none flex items-center divide-x divide-gray-600">
            <span class="flex items-center space-x-5">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-cyan-400 -rotate-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span class="pr-6 text-gray-100 font-medium">Tailwind CSS muvaffaqiyatli ishlayapti!</span>
            </span>
            <span class="pl-6 text-cyan-400 group-hover:text-gray-100 transition duration-200">Tayyor &rarr;</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App