import { Link } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { BlogDetails } from "../Component/blogdetails/BlogDetails";
import { RelatedBlog } from "../Component/blog/related-blog";

export default function BlogDetail() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <div className="relative h-64 w-full overflow-hidden sm:h-80 lg:h-[26rem]">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1800&h=800&fit=crop"
            alt="Students learning in a classroom"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#252641]/35" />
          <div className="absolute inset-x-0 bottom-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link to="/blog" className="text-sm font-semibold text-white hover:underline">
              ← Back to blog
            </Link>
          </div>
        </div>
        <BlogDetails />
        <RelatedBlog />
      </main>
      <Footer />
    </div>
  );
}
