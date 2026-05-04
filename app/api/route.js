import { NextResponse } from 'next/server';
//Below this is showing how to make an api with next.js
export async function GET() {
    return NextResponse.json({ message: 'Hello from the API route!' });
}

export async function POST(request) {
    const data = await request.json();
    return NextResponse.json({ message: 'Data received', data });
}

export async function PUT(request) {
    const data = await request.json();
    return NextResponse.json({ message: 'Data updated', data });
}

export async function DELETE() {
    return NextResponse.json({ message: 'Data deleted' });
}