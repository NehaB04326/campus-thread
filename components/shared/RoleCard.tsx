import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { ReactNode } from "react";

interface RoleCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
}

export function RoleCard({ 
  icon, 
  title, 
  description, 
  features, 
  isPopular = false,
  ctaText = "Get Started"
}: RoleCardProps) {
  return (
    <Card className={`relative flex flex-col h-full transition-all duration-300 border-t-4 hover:border-t-primary`}>
      <CardHeader>
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary">
          {icon}
        </div>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-foreground/80">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full font-semibold border-primary/20 hover:bg-primary hover:text-white transition-all">
          {ctaText}
        </Button>
      </CardFooter>
    </Card>
  );
}
