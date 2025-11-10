import React, { useEffect, useState } from 'react'
import moment from 'moment-timezone';
const App = () => {
  const [time, setTime] = useState(moment())

  const countries = [
    { "countryName": "United States", "timeZone": "America/New_York" },
    { "countryName": "Canada", "timeZone": "America/Toronto" },
    { "countryName": "Brazil", "timeZone": "America/Sao_Paulo" },
    { "countryName": "United Kingdom", "timeZone": "Europe/London" },
    { "countryName": "Germany", "timeZone": "Europe/Berlin" },
    { "countryName": "France", "timeZone": "Europe/Paris" },
    { "countryName": "India", "timeZone": "Asia/Kolkata" },
    { "countryName": "Nepal", "timeZone": "Asia/Kathmandu" },
    { "countryName": "China", "timeZone": "Asia/Shanghai" },
    { "countryName": "Japan", "timeZone": "Asia/Tokyo" },
    { "countryName": "Australia", "timeZone": "Australia/Sydney" },
    { "countryName": "Russia", "timeZone": "Europe/Moscow" },
    { "countryName": "South Africa", "timeZone": "Africa/Johannesburg" },
    { "countryName": "Mexico", "timeZone": "America/Mexico_City" },
    { "countryName": "Argentina", "timeZone": "America/Argentina/Buenos_Aires" },
    { "countryName": "New Zealand", "timeZone": "Pacific/Auckland" },
    { "countryName": "South Korea", "timeZone": "Asia/Seoul" },
    { "countryName": "Indonesia", "timeZone": "Asia/Jakarta" },
    { "countryName": "Saudi Arabia", "timeZone": "Asia/Riyadh" },
    { "countryName": "Egypt", "timeZone": "Africa/Cairo" },
    { "countryName": "Turkey", "timeZone": "Europe/Istanbul" },
    { "countryName": "Pakistan", "timeZone": "Asia/Karachi" },
    { "countryName": "Bangladesh", "timeZone": "Asia/Dhaka" },
    { "countryName": "Sri Lanka", "timeZone": "Asia/Colombo" }
  ]
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment())
    }, 1000)
    return () => {
      clearInterval(interval)
    }
  }, [])
  return (
    <>
      <div className='bg-[linear-gradient(0deg,_#667eea,_#764ba2)] min-h-screen'>
        <div className='w-9/12 mx-auto py-10'>
          <h2 className='text-white text-3xl font-bold text-center'>World`s Timer</h2>
          <div className='grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-10 mt-10'>
            {
              countries.map((item, index) => (
                <div key={index} className='bg-white/80 rounded-lg p-7 shadow-lg hover:scale-125 duration-300 transition-transform cursor-pointer'>
                  <h2 className='text-lg font-medium text-pink-600'>{item.countryName}</h2>
                  <h3 className='text-2xl font-bold text-black/80 mt-3'>{time.tz(item.timeZone).format('hh:mm:ss A')}</h3>
                </div>
              ))
            }
          </div>
        </div>
      </div>

    </>
  )
}

export default App
