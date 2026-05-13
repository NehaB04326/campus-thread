import { AuthLayout } from "@/components/layouts/AuthLayout";
import { AuthModule } from "@/components/modules/auth/AuthModule";

export default function UnifiedAuthPage() {
  return (
    <AuthLayout>
        <AuthModule />
    </AuthLayout>
  );
}
