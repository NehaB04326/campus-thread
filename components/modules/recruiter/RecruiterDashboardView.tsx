"use client"

import { StatsRecruiter } from "./StatsRecruiter"
import { JobPostsTable } from "./JobPostsTable"
import { CandidateList } from "./CandidateList"
import { InterviewForm } from "./InterviewForm"

export function RecruiterDashboardView() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Top Stats */}
      <StatsRecruiter />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (65%) */}
          <div className="lg:col-span-2 space-y-8">
              <JobPostsTable />
              <CandidateList />
          </div>

          {/* Right Sidebar (35%) */}
          <div className="lg:col-span-1 space-y-8">
              <InterviewForm />
          </div>

      </div>
    </div>
  )
}
