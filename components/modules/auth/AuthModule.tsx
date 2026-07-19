"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useUser, RoleId } from "@/hooks/use-user";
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
import { GraduationCap, Mail, Lock, User, Phone, Hash, Loader2 } from "lucide-react";

export function AuthModule() {
  const { setRole } = useUser();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [loginRole, setLoginRole] = useState<RoleId>("student");
  const [regRole, setRegRole] = useState<RoleId>("student");

  // Sign In inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Sign Up inputs
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regId, setRegId] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  // UI state
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
          role: loginRole,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Sign in failed");
      }

      queryClient.setQueryData(["currentUser"], data);
      router.push("/dashboard");
    } catch (err: any) {
      setAuthError(err.message || "Failed to sign in. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (regPassword !== regConfirm) {
      setAuthError("Passwords do not match.");
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          password: regPassword,
          phone: regPhone,
          rollNumber: regId,
          role: regRole,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      queryClient.setQueryData(["currentUser"], data);
      router.push("/dashboard");
    } catch (err: any) {
      setAuthError(err.message || "Failed to create account. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-black tracking-tight text-foreground">Welcome to CampusThread</h1>
        <p className="text-muted-foreground font-medium">
          The official engagement platform for your institution.
        </p>
      </div>

      {authError && (
        <div className="p-4 rounded-2xl bg-destructive/10 text-destructive text-xs font-bold border border-destructive/20 animate-in fade-in duration-300">
          {authError}
        </div>
      )}

      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 !h-11 p-1">
          <TabsTrigger value="login" className="font-bold">Sign In</TabsTrigger>
          <TabsTrigger value="register" className="font-bold">Sign Up</TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="mt-6">
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="login-role">Sign In as...</Label>
              <Select value={loginRole} onValueChange={(val) => setLoginRole(val as RoleId)}>
                <SelectTrigger id="login-role" className="h-11 w-full px-3">
                  <span className="flex items-center gap-3">
                    <GraduationCap className="size-4 text-muted-foreground shrink-0" />
                    <SelectValue placeholder="Select your role" />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="alumni">Alumni</SelectItem>
                  <SelectItem value="tnp">TnP Cell</SelectItem>
                  <SelectItem value="recruiter">Recruiter / Company</SelectItem>
                  <SelectItem value="hod">HOD / Principal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="login-email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="login-email" 
                  type="email" 
                  placeholder="name@college.edu" 
                  className="pl-10" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required 
                />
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
                <Input 
                  id="login-password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required 
                />
              </div>
            </div>
            <Button type="submit" className="w-full h-11 font-bold mt-2" disabled={authLoading}>
              {authLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In to Platform"
              )}
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="register" className="mt-6">
          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="reg-name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="reg-name" 
                    placeholder="John Doe" 
                    className="pl-10" 
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reg-email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="reg-email" 
                    type="email" 
                    placeholder="john@college.edu" 
                    className="pl-10" 
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="reg-phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="reg-phone" 
                    placeholder="+91 00000 00000" 
                    className="pl-10" 
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reg-id">Roll / Employee ID</Label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="reg-id" 
                    placeholder="e.g. 21CS101" 
                    className="pl-10" 
                    value={regId}
                    onChange={(e) => setRegId(e.target.value)}
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="reg-role">I am a...</Label>
              <Select value={regRole} onValueChange={(val) => setRegRole(val as RoleId)}>
                <SelectTrigger id="reg-role" className="h-11 w-full px-3">
                  <span className="flex items-center gap-3">
                    <GraduationCap className="size-4 text-muted-foreground shrink-0" />
                    <SelectValue placeholder="Select your role" />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="alumni">Alumni</SelectItem>
                  <SelectItem value="tnp">TnP Cell</SelectItem>
                  <SelectItem value="recruiter">Recruiter / Company</SelectItem>
                  <SelectItem value="hod">HOD / Principal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="reg-pass">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="reg-pass" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10" 
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reg-conf">Confirm</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    id="reg-conf" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10" 
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    required 
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full h-11 font-bold mt-2" disabled={authLoading}>
              {authLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
            <p className="text-[10px] text-center text-muted-foreground italic">
              * Verification required by your institutional TnP Cell.
            </p>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
