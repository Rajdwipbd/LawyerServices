import React, { useState, useRef, useEffect } from "react";


const BlogQuestion = ({ question }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [height, setHeight] = useState("0px");
    const contentRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setHeight(`${contentRef.current.scrollHeight}px`);
        } else {
            setHeight("0px");
        }
    }, [isOpen]);

    return (
        <div className="border border-gray-300 bg-gray-100 rounded-md my-2 mx-8">
            <div
                className="cursor-pointer bg-blue-500 text-white p-4 rounded-md"
                onClick={() => setIsOpen(!isOpen)}
            >
                {question.question}
            </div>

            <div
                ref={contentRef}
                style={{ maxHeight: height }}
                className="overflow-hidden transition-max-height duration-800 ease-in-out bg-blue-100 text-gray-800 rounded-md mt-2 p-1"
            >
                {question.answer}
            </div>

        </div>
    );
};

export default BlogQuestion;
