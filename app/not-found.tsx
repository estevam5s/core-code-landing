import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import PageNotFound from "@/components/ui/page-not-found";

export default function NotFound() {
  return (
    <div className="bg-radial-gradient min-h-screen">
      <Navbar />
      <main className="pt-14">
        <PageNotFound />
      </main>
      <Footer />
    </div>
  );
}
