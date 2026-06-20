import SignInForm from "@/src/admin/components/auth/SignInForm";

export const metadata = { title: "Admin Sign In — MK Digital" };

export default function AdminSignInPage() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#0a0908",
      padding: "24px 16px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient orange glow */}
      <div aria-hidden style={{
        position: "absolute", top: "30%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 480, height: 380,
        background: "radial-gradient(ellipse at center, rgba(249,115,22,0.12) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />
      {/* Grid pattern */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.025,
        backgroundImage: "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }} />
      <SignInForm />
    </div>
  );
}
