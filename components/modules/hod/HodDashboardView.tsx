"use client"

import { useState } from "react"
import { StatsHOD } from "./StatsHOD"
import { DeptPerformanceTable } from "./DeptPerformanceTable"
import { PlacementTrendChart } from "./PlacementTrendChart"
import { SkillGapAnalysis } from "./SkillGapAnalysis"
import { AlertsPanel } from "./AlertsPanel"
import { PlacementBroadcastConsole } from "./PlacementBroadcastConsole"
import { LivePlacementTicker } from "./LivePlacementTicker"

export function HodDashboardView() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleBroadcastSuccess = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Top Stats - Linked to trigger */}
      <StatsHOD refreshTrigger={refreshTrigger} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (65%) */}
          <div className="lg:col-span-2 space-y-8">
              {/* Broadcast Console - Allows HOD to feed live data */}
              <PlacementBroadcastConsole onBroadcastSuccess={handleBroadcastSuccess} />
              
              <PlacementTrendChart />
              <DeptPerformanceTable refreshTrigger={refreshTrigger} />
          </div>

          {/* Right Sidebar (35%) */}
          <div className="lg:col-span-1 space-y-8">
              {/* Live Placement feed ticker */}
              <LivePlacementTicker refreshTrigger={refreshTrigger} />
              
              <SkillGapAnalysis />
              <AlertsPanel />
          </div>

      </div>
    </div>
  )
}

