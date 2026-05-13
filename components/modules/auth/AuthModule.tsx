"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GraduationCap, Mail, Lock, User, Phone, Hash } from "lucide-react";

export function AuthModule() {
  const [role, setRole] = useState<string>("");

  return (
    <div className="w-full max-w-md mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-black tracking-tight text-foreground">Welcome to CampusThread</h1>
        <p className="text-muted-foreground font-medium">
          The official engagement platform for your institution.
        </p>
      </div>

      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 !h-11 p-1">
          <TabsTrigger value="login" className="font-bold">Sign In</TabsTrigger>
          <TabsTrigger value="register" className="font-bold">Sign Up</TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="mt-6 space-y-4">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="login-email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="login-email" type="email" placeholder="name@college.edu" className="pl-10" />
              </div>
            </div>
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="login-password">Password</Label>
                <Link href="#" className="text-sm font-bold text-primary hover:underline">
                    Forgot Password ?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="login-password" type="password" placeholder="••••••••" className="pl-10" />
              </div>
            </div>
            <Button className="w-full h-11 font-bold mt-2" asChild>
                <Link href="/dashboard">Sign In to Platform</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="register" className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="reg-name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="reg-name" placeholder="John Doe" className="pl-10" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reg-email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="reg-email" type="email" placeholder="john@college.edu" className="pl-10" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="reg-phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="reg-phone" placeholder="+91 00000 00000" className="pl-10" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reg-id">Roll Number</Label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="reg-id" placeholder="e.g. 21CS101" className="pl-10" />
              </div>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="reg-role">I am a...</Label>
            <Select onValueChange={setRole}>
              <SelectTrigger id="reg-role" className="h-11 w-full px-3">
                <div className="flex items-center gap-3">
                  <GraduationCap className="size-4 text-muted-foreground shrink-0" />
                  <SelectValue placeholder="Select your role" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="alumni">Alumni</SelectItem>
                <SelectItem value="teacher">Teacher</SelectItem>
                <SelectItem value="tnp">TnP Cell</SelectItem>
                <SelectItem value="recruiter">Recruiter</SelectItem>
                <SelectItem value="hod">HOD / Principal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="reg-pass">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="reg-pass" type="password" placeholder="••••••••" className="pl-10" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reg-conf">Confirm</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="reg-conf" type="password" placeholder="••••••••" className="pl-10" />
              </div>
            </div>
          </div>

          <Button className="w-full h-11 font-bold mt-2" asChild>
            <Link href="/dashboard">Create Account</Link>
          </Button>
          <p className="text-[10px] text-center text-muted-foreground italic">
            * Verification required by your institutional TnP Cell.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
