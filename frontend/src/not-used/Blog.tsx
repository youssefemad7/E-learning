import Navbar from "../Component/layout/Navbar";
import { BlogHero } from "./blog/blog-hero";
import { MarketingArticles } from "./blog/marketing-articles";
import { ReadingBlogList } from "./blog/reading-blog-list";
import { RelatedBlog } from "./blog/related-blog";
import Footer from "../Component/layout/Footer";

const Blog = () => {
  return (
    <div className="min-h-screen flex flex-col">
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
};

export default Blog;
