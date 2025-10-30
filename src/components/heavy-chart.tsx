'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'

export default function HeavyChart() {
  console.log('HeavyChart component rendering - this is expensive!')
  
  const chartData = useMemo(() => {
    console.log('Generating heavy chart data...')
    const data = []
    
    for (let i = 0; i < 1000; i++) {
      const heavyCalculation = Math.sin(i) * Math.cos(i) * Math.random()
      data.push({
        x: i,
        y: heavyCalculation * 100,
        label: `Point ${i}`
      })
    }
    
    return data
  }, [])

  const mockChartSvg = useMemo(() => {
    const width = 800
    const height = 400
    const points = chartData.slice(0, 100).map((point, index) => {
      const x = (index / 100) * width
      const y = height - (point.y + 50)
      return `${x},${y}`
    }).join(' ')

    return (
      <svg width="100%" height="400" viewBox={`0 0 ${width} ${height}`} className="border border-gray-200 rounded-lg">
        <rect width="100%" height="100%" fill="#fafafa" />
        
        <polyline
          points={points}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />
        
        <text x="20" y="30" className="text-sm font-medium" fill="#374151">
          Performance Chart (Heavy Component)
        </text>
        
        <text x="20" y="50" className="text-xs" fill="#6b7280">
          Data Points: {chartData.length}
        </text>
        
        {chartData.slice(0, 10).map((point, index) => (
          <circle
            key={index}
            cx={(index / 100) * width}
            cy={height - (point.y + 50)}
            r="3"
            fill="#dc2626"
          />
        ))}
      </svg>
    )
  }, [chartData])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Revenue Analytics (Heavy Component)
      </h3>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          This component simulates a heavy charting library like Chart.js or D3.
          It performs expensive calculations and would normally be lazy loaded.
        </p>
      </div>

      <div className="space-y-4">
        {mockChartSvg}
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {chartData.length}
            </div>
            <div className="text-sm text-blue-800">Data Points</div>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              ${(chartData.reduce((acc, point) => acc + Math.abs(point.y), 0) / 100).toFixed(0)}
            </div>
            <div className="text-sm text-green-800">Total Value</div>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {(chartData.reduce((acc, point) => acc + Math.abs(point.y), 0) / chartData.length).toFixed(1)}
            </div>
            <div className="text-sm text-purple-800">Average</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}