"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Phone, 
  Hash, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Award, 
  MapPin, 
  FileText, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  X,
  Plus,
  Loader2
} from "lucide-react";

interface StudentProfileSetupFormProps {
  user: any;
  onComplete: () => Promise<any>;
}

export function StudentProfileSetupForm({ user, onComplete }: StudentProfileSetupFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [rollNumber, setRollNumber] = useState(user?.rollNumber || "");
  const [department, setDepartment] = useState(user?.studentProfile?.department || "");
  const [branch, setBranch] = useState(user?.studentProfile?.branch || "");
  const [semester, setSemester] = useState(user?.studentProfile?.semester || "");
  const [batch, setBatch] = useState(user?.studentProfile?.batch || "");
  const [cgpa, setCgpa] = useState(user?.studentProfile?.cgpa || "");
  const [location, setLocation] = useState(user?.studentProfile?.location || "");
  const [about, setAbout] = useState(user?.studentProfile?.about || "");
  
  // Skills state
  const [skills, setSkills] = useState<string[]>(user?.studentProfile?.skills || []);
  const [skillInput, setSkillInput] = useState("");

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  // Basic step validations
  const validateStep = (currentStep: number) => {
    if (currentStep === 1) {
      if (!name.trim()) return "Full name is required.";
      if (!phone.trim()) return "Phone number is required.";
      if (!rollNumber.trim()) return "Roll number / College ID is required.";
    }
    if (currentStep === 2) {
      if (!department) return "Department is required.";
      if (!branch.trim()) return "Branch / Course is required (e.g. B.Tech CSE).";
      if (!semester) return "Current Semester is required.";
      if (!batch.trim()) return "Graduation Batch Year is required (e.g. 2026).";
      if (!cgpa.trim()) return "Current CGPA is required.";
      if (isNaN(Number(cgpa)) || Number(cgpa) < 0 || Number(cgpa) > 10) return "CGPA must be a number between 0.0 and 10.0.";
    }
    if (currentStep === 3) {
      if (!location.trim()) return "Current Location is required (e.g. Mumbai, India).";
      if (about.trim().length < 20) return "About Me description must be at least 20 characters.";
      if (skills.length === 0) return "Please add at least one core skill.";
    }
    return null;
  };

  const nextStep = () => {
    const validationError = validateStep(step);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setStep(step + 1);
  };

  const prevStep = () => {
    setError(null);
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateStep(3);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/profile/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          rollNumber,
          department,
          batch,
          branch,
          cgpa,
          semester,
          location,
          about,
          skills,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update profile details");
      }

      // Success animation delay, then trigger reload
      await onComplete();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const progressPercentage = (step / 3) * 100;

  return (
    <div className="max-w-2xl mx-auto py-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <Card className="border border-primary/20 shadow-xl shadow-primary/5 bg-gradient-to-b from-card to-background overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-muted">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out" 
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <CardHeader className="space-y-2 pt-8">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <Sparkles className="size-5" />
            </div>
            <span className="text-xs font-black tracking-widest text-primary uppercase">
              Profile Setup Wizard (Step {step} of 3)
            </span>
          </div>
          <CardTitle className="text-2xl font-black italic text-foreground leading-tight">
            Configure Your Student Profile <span className="text-primary not-italic">Details.</span>
          </CardTitle>
          <CardDescription className="text-sm font-medium text-muted-foreground">
            {step === 1 && "Fill out your account contact info and institutional identification details."}
            {step === 2 && "Enter your current academic standing, branch, department, and CGPA."}
            {step === 3 && "Tell us about yourself and highlight your professional skills."}
          </CardDescription>
        </CardHeader>

        <CardContent className="py-6 min-h-[340px]">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-destructive/10 text-destructive text-xs font-bold border border-destructive/20 animate-in fade-in">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: IDENTITY & CONTACT */}
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="font-bold">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="name"
                      placeholder="e.g. John Doe"
                      className="pl-10"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="phone" className="font-bold">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      className="pl-10"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="rollNumber" className="font-bold">Roll / Registration Number</Label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="rollNumber"
                      placeholder="e.g. 21CS101"
                      className="pl-10"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: ACADEMICS */}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="grid gap-2">
                  <Label htmlFor="department" className="font-bold">Department</Label>
                  <Select value={department} onValueChange={(val) => setDepartment(val)}>
                    <SelectTrigger id="department" className="w-full">
                      <span className="flex items-center gap-2">
                        <GraduationCap className="size-4 text-muted-foreground" />
                        <SelectValue placeholder="Select Department" />
                      </span>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science & Engineering">Computer Science & Engineering</SelectItem>
                      <SelectItem value="Information Technology">Information Technology</SelectItem>
                      <SelectItem value="Electronics & Communication">Electronics & Communication</SelectItem>
                      <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                      <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                      <SelectItem value="Civil Engineering">Civil Engineering</SelectItem>
                      <SelectItem value="Chemical Engineering">Chemical Engineering</SelectItem>
                      <SelectItem value="Business Administration">Business Administration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="branch" className="font-bold">Branch / Specialization</Label>
                    <div className="relative">
                      <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        id="branch"
                        placeholder="e.g. B.Tech CSE"
                        className="pl-10"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="semester" className="font-bold">Current Semester</Label>
                    <Select value={semester} onValueChange={(val) => setSemester(val)}>
                      <SelectTrigger id="semester" className="w-full">
                        <SelectValue placeholder="Select Semester" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1st">1st Semester</SelectItem>
                        <SelectItem value="2nd">2nd Semester</SelectItem>
                        <SelectItem value="3rd">3rd Semester</SelectItem>
                        <SelectItem value="4th">4th Semester</SelectItem>
                        <SelectItem value="5th">5th Semester</SelectItem>
                        <SelectItem value="6th">6th Semester</SelectItem>
                        <SelectItem value="7th">7th Semester</SelectItem>
                        <SelectItem value="8th">8th Semester</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="batch" className="font-bold">Graduation Batch Year</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        id="batch"
                        placeholder="e.g. 2026"
                        className="pl-10"
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="cgpa" className="font-bold">Current CGPA</Label>
                    <div className="relative">
                      <Award className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                      <Input
                        id="cgpa"
                        type="text"
                        placeholder="e.g. 8.5"
                        className="pl-10"
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: BIO & SKILLS */}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="grid gap-2">
                  <Label htmlFor="location" className="font-bold">Current Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="location"
                      placeholder="e.g. Bangalore, India"
                      className="pl-10"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="about" className="font-bold">About Me</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-4 size-4 text-muted-foreground" />
                    <Textarea
                      id="about"
                      placeholder="Share a brief overview of your academic achievements, engineering projects, career objectives, and what fields you are interested in..."
                      className="pl-10 min-h-[100px] py-3 rounded-2xl resize-none"
                      value={about}
                      onChange={(e) => setAbout(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label className="font-bold">Skills</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a skill (e.g. React, Node.js) and press Enter"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <Button type="button" size="icon" variant="outline" onClick={addSkill}>
                      <Plus className="size-4" />
                    </Button>
                  </div>
                  
                  {skills.length > 0 ? (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1 text-xs gap-1.5 flex items-center font-bold">
                          {skill}
                          <button 
                            type="button" 
                            onClick={() => removeSkill(skill)}
                            className="text-muted-foreground hover:text-foreground hover:scale-110 transition-transform"
                          >
                            <X className="size-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic">No skills added yet. Add at least one core skill to customize recommendations.</p>
                  )}
                </div>
              </div>
            )}
          </form>
        </CardContent>

        <CardFooter className="flex justify-between border-t border-border/40 p-6 bg-muted/20">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              className="font-bold border-2 rounded-xl h-11 px-5"
              disabled={loading}
            >
              <ChevronLeft className="size-4 mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button
              type="button"
              onClick={nextStep}
              className="font-bold rounded-xl h-11 px-6 gap-2"
            >
              Next Step
              <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              onClick={handleSubmit}
              className="font-bold rounded-xl h-11 px-8 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving Details...
                </>
              ) : (
                <>
                  <Check className="size-4" />
                  Complete Setup
                </>
              )}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
