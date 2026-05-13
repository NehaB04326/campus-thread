"use client"

import { StatsHOD } from "./StatsHOD"
import { DeptPerformanceTable } from "./DeptPerformanceTable"
import { PlacementTrendChart } from "./PlacementTrendChart"
import { SkillGapAnalysis } from "./SkillGapAnalysis"
import { AlertsPanel } from "./AlertsPanel"

export function HodDashboardView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Top Stats */}
      <StatsHOD />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (65%) */}
          <div className="lg:col-span-2 space-y-8">
              <PlacementTrendChart />
              <DeptPerformanceTable />
          </div>

          {/* Right Sidebar (35%) */}
          <div className="lg:col-span-1 space-y-8">
              <SkillGapAnalysis />
              <AlertsPanel />
          </div>

      </div>
    </div>
  )
}
