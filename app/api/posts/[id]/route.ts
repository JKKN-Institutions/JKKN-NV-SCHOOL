import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../lib/auth';

// Mock posts data - this should match the data in the main posts route
let posts = [
  {
    id: 1,
    title: 'Annual Sports Day 2024',
    slug: 'annual-sports-day-2024',
    excerpt: 'Join us for our annual sports day celebration with exciting competitions and activities for all students.',
    content: '<h2>Annual Sports Day 2024</h2><p>We are excited to announce our Annual Sports Day 2024...</p>',
    status: 'published',
    author: 'John Doe',
    authorId: 1,
    publishedAt: '2024-01-15T10:00:00Z',
    createdAt: '2024-01-14T15:30:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    tags: ['sports', 'events', 'students'],
    featured: true,
    featuredImage: '/images/sports/sport.png',
    seoTitle: 'Annual Sports Day 2024 - JKKN School',
    seoDescription: 'Join us for our annual sports day celebration with exciting competitions and activities for all students.',
  },
  {
    id: 2,
    title: 'New Library Books Available',
    slug: 'new-library-books-available',
    excerpt: 'We have added 200+ new books to our library collection across various subjects and genres.',
    content: '<h2>New Library Books Available</h2><p>We are pleased to announce that our library has been enriched with over 200 new books...</p>',
    status: 'published',
    author: 'Jane Smith',
    authorId: 2,
    publishedAt: '2024-01-12T09:00:00Z',
    createdAt: '2024-01-11T14:20:00Z',
    updatedAt: '2024-01-12T09:00:00Z',
    tags: ['library', 'books', 'education'],
    featured: false,
    featuredImage: '/images/library.png',
    seoTitle: 'New Library Books Available - JKKN School',
    seoDescription: 'We have added 200+ new books to our library collection across various subjects and genres.',
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    const resolvedParams = await params;
    const postId = parseInt(resolvedParams.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
      return NextResponse.json(
        { message: 'Post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ post });
  } catch (error) {
    console.error('Error fetching post:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    // Verify authentication
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const user = verifyToken(token);
    if (!user) {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const postId = parseInt(resolvedParams.id);
    const postIndex = posts.findIndex(p => p.id === postId);

    if (postIndex === -1) {
      return NextResponse.json(
        { message: 'Post not found' },
        { status: 404 }
      );
    }

    const postData = await request.json();
    const existingPost = posts[postIndex];

    // Check if user has permission to edit this post
    if (user.role !== 'super_admin' && existingPost.authorId !== user.userId) {
      return NextResponse.json(
        { message: 'Forbidden: You can only edit your own posts' },
        { status: 403 }
      );
    }

    // Validate required fields
    if (!postData.title || !postData.content) {
      return NextResponse.json(
        { message: 'Title and content are required' },
        { status: 400 }
      );
    }

    // Update post
    const updatedPost = {
      ...existingPost,
      title: postData.title,
      slug: postData.slug || existingPost.slug,
      excerpt: postData.excerpt || '',
      content: postData.content,
      status: postData.status || existingPost.status,
      publishedAt: postData.status === 'published' && !existingPost.publishedAt 
        ? new Date().toISOString() 
        : postData.publishedAt || existingPost.publishedAt,
      updatedAt: new Date().toISOString(),
      tags: postData.tags || [],
      featured: postData.featured || false,
      featuredImage: postData.featuredImage || '',
      seoTitle: postData.seoTitle || postData.title,
      seoDescription: postData.seoDescription || postData.excerpt || '',
    };

    posts[postIndex] = updatedPost;

    return NextResponse.json({
      message: 'Post updated successfully',
      post: updatedPost,
    });
  } catch (error) {
    console.error('Error updating post:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    // Verify authentication
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const user = verifyToken(token);
    if (!user) {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const postId = parseInt(resolvedParams.id);
    const postIndex = posts.findIndex(p => p.id === postId);

    if (postIndex === -1) {
      return NextResponse.json(
        { message: 'Post not found' },
        { status: 404 }
      );
    }

    const post = posts[postIndex];

    // Check if user has permission to delete this post
    if (user.role !== 'super_admin' && post.authorId !== user.userId) {
      return NextResponse.json(
        { message: 'Forbidden: You can only delete your own posts' },
        { status: 403 }
      );
    }

    // Remove post from array
    posts.splice(postIndex, 1);

    return NextResponse.json({
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting post:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
