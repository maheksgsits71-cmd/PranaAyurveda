import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { getBlogPosts } from '@/lib/storage';
import { BlogPost as BlogPostType } from '@/types';

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPostType | null>(null);

  useEffect(() => {
    const posts = getBlogPosts(true);
    const found = posts.find(p => p.id === id);
    setPost(found || null);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-muted-foreground">Blog post not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Button variant="outline" onClick={() => navigate('/blog')} className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>

          <article>
            <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h1 className="text-5xl font-bold mb-4">{post.title}</h1>

            <div className="flex items-center space-x-4 text-muted-foreground mb-8">
              <span className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </span>
              <span className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </span>
            </div>

            <Card>
              <CardContent className="prose prose-lg max-w-none pt-6">
                <div className="whitespace-pre-wrap">{post.content}</div>
              </CardContent>
            </Card>
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
