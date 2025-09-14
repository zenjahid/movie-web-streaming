"use client";

import React, { useEffect, useState } from 'react';
import { RecommendedMovies } from './RecommendedMovies';

interface RecommendedMovie {
    id: number;
    title: string;
    poster_path: string;
}

interface RecommendedMoviesClientProps {
    movieId: number;
}

export const RecommendedMoviesClient = ({ movieId }: RecommendedMoviesClientProps) => {
    const [recommendedMovies, setRecommendedMovies] = useState<RecommendedMovie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRecommendedMovies = async () => {
            try {
                setLoading(true);
                setError(null);
                
                // Sử dụng API route nội bộ thay vì gọi trực tiếp external API
                const res = await fetch(`/api/recommendations-content-based?movie_id=${movieId}&top_n=10`);
                
                if (!res.ok) {
                    throw new Error(`Failed to fetch recommended movies: ${res.status} ${res.statusText}`);
                }
                
                const data = await res.json();
                setRecommendedMovies(data);
            } catch (err) {
                console.error('Error fetching recommended movies:', err);
                setError(err instanceof Error ? err.message : 'Failed to load recommended movies');
                setRecommendedMovies([]); // Đảm bảo hiển thị thông báo "Không có phim được gợi ý"
            } finally {
                setLoading(false);
            }
        };

        fetchRecommendedMovies();
    }, [movieId]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold mb-4">Phim gợi ý</h2>
                <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold mb-4">Phim gợi ý</h2>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-md">
                    <p className="text-yellow-700 dark:text-yellow-400">
                        Không thể tải phim gợi ý. {error}
                    </p>
                </div>
            </div>
        );
    }

    return <RecommendedMovies recommendedMovies={recommendedMovies} />;
};