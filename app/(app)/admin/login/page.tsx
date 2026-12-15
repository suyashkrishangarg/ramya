import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin sign-in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <main id="top" className="admin-login">
      <div className="admin-login__card card m-nolift">
        <a className="nav__logo" href="/">
          <img className="brand-mark" src="/ramya_logo_blackbg.png" width={28} height={28} alt="" />
          ramya ai
        </a>
        <h1 className="t-h3">Sign in to the admin console</h1>
        <p className="t-small muted">For the ramya ai team only.</p>
        <LoginForm />
      </div>
      <a className="link t-small" href="/">Back to ramyaai.tech</a>
    </main>
  );
}
