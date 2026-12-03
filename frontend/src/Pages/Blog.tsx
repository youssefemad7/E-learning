import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { BlogHero } from "../Component/blog/blog-hero";
import { ReadingBlogList } from "../Component/blog/reading-blog-list";
import { RelatedBlog } from "../Component/blog/related-blog";
import { MarketingArticles } from "../Component/blog/marketing-articles";

export default function Blog() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <BlogHero />
        <ReadingBlogList />
        <RelatedBlog />
        <MarketingArticles />
      </main>
      <Footer />
    </div>
  );
}
