import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function PostDetail () {
    const router = useRouter()
    const { id } = router.query

    const [post, setPosts] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (id) {
            fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setPosts(data)
                setLoading(false)
            })
        }
    }, [id])

    if (loading)
        return <p className="text-center text-lg mt-10 text-gray-600">Loading ...</p>
    
    if (!post)
        return <p className="text-center text-lg mt-10 text-red-500">Artikel tidak ditemukan.</p>
    
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-3xl mx-auto px-6 py-10">
                <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
                    <p className="text-gray-700 leading-relaxed mb-6">{ post.body }</p>
                    <p className="text-sm text-gray-500">User ID: {post.userId}</p>
                </div>

                <div className="mt-6">
                    <Link
                        href="/"
                        className="inline-block px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                    >
                        Kembali
                    </Link>
                </div>
            </div>
        </div>
    )
}