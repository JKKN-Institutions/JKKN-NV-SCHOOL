import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../lib/auth';

// Mock posts data - in production, this would be stored in a database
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

let nextId = 3;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    let filteredPosts = [...posts];

    // Filter by status
    if (status && status !== 'all') {
      filteredPosts = filteredPosts.filter(post => post.status === status);
    }

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filteredPosts = filteredPosts.filter(post => 
        post.title.toLowerCase().includes(searchLower) ||
        post.excerpt.toLowerCase().includes(searchLower) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Sort by creation date (newest first)
    filteredPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

    return NextResponse.json({
      posts: paginatedPosts,
      pagination: {
        page,
        limit,
        total: filteredPosts.length,
        totalPages: Math.ceil(filteredPosts.length / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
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

    const postData = await request.json();

    // Validate required fields
    if (!postData.title || !postData.content) {
      return NextResponse.json(
        { message: 'Title and content are required' },
        { status: 400 }
      );
    }

    // Generate slug if not provided
    if (!postData.slug) {
      postData.slug = postData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    // Create new post
    const newPost = {
      id: nextId++,
      title: postData.title,
      slug: postData.slug,
      excerpt: postData.excerpt || '',
      content: postData.content,
      status: postData.status || 'draft',
      author: user.name,
      authorId: user.userId,
      publishedAt: postData.status === 'published' ? new Date().toISOString() : postData.publishedAt || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: postData.tags || [],
      featured: postData.featured || false,
      featuredImage: postData.featuredImage || '',
      seoTitle: postData.seoTitle || postData.title,
      seoDescription: postData.seoDescription || postData.excerpt || '',
    };

    posts.push(newPost);

    return NextResponse.json({
      message: 'Post created successfully',
      post: newPost,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
