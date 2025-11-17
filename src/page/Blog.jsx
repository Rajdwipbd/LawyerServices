import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import BlogQuestion from './BlogQuestion';

const Blog = () => {
    const questions = useLoaderData();

    return (

        <Link to='/blog'>
            <div>
                {
                    questions.map(question => <BlogQuestion key={question.id} question={question}></BlogQuestion>)
                }
                <div className="text-center my-3">
                    <Link to="/">
                        <button className="btn btn-primary">Go Back Home</button>
                    </Link>
                </div>
            </div>
        </Link>
    );
};

export default Blog;