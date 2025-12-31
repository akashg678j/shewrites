import BlogCard from "./BlogCard";
import { Sparkles } from "lucide-react";

const blogs = [
  {
    title: "Healing from What I Never Hated",
    excerpt:
      "I've heard people talk about the whole healing process millions of times. I've come across thousands of people passing on their own words of wisdom about it.",
    url: "https://medium.com/@aarshimehtaa2244/healing-from-what-i-never-hated-e13702a6aef5",
    image: "image1.png",
  },
  {
    title: "Afraid of the Zero",
    excerpt:
      "I'm afraid of zero. Of starting back from nothing. I've been there before...",
    url: "https://medium.com/@aarshimehtaa2244/afraid-of-the-zero-b5414c55e170",
    image: "image2.png",
  },
  {
    title: "The Subtle Art of Sucking It Up",
    excerpt:
      "Yep, you read that right. Yep, I mean it when I say you have to suck it up.",
    url: "https://medium.com/@aarshimehtaa2244/the-subtle-art-of-sucking-it-up-be475294b710",
    image: "image3.png",
  },
  {
    title: '"It\'s the mighty Dhauladhar," he said.',
    excerpt:
      '"The pride, the treasure, and the beauty," he added. I nodded, and for the first time, I felt at home.',
    url: "https://medium.com/@aarshimehtaa2244/its-the-mighty-dhauladhar-he-said-bcac5711db41",
    image: "image4.png",
  },
];

const BlogsSection = () => {
  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground/80">Her Stories</span>
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl text-foreground">
            Words from the <span className="italic text-primary">Heart</span>
          </h2>
        </div>

        {/* Blog cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {blogs.map((blog, index) => (
            <BlogCard
              key={index}
              title={blog.title}
              excerpt={blog.excerpt}
              url={blog.url}
              index={index}
              image={blog.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;
